import hashlib
import hmac
import json
import os
import re
import sqlite3
import time
import uuid

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "sky_pulse_leaderboard.db")
TOKEN_SECRET = os.environ.get("SKYPULSE_TOKEN_SECRET", "change-this-secret-in-prod")

app = Flask(__name__, static_folder=BASE_DIR, static_url_path="")
CORS(app)


def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=15)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA foreign_keys=ON;")
    return conn


def _safe_int(val, default=0, min_val=None, max_val=None):
    try:
        n = int(float(val))
    except (TypeError, ValueError):
        n = default
    if min_val is not None and n < min_val:
        n = min_val
    if max_val is not None and n > max_val:
        n = max_val
    return n


def normalize_email(raw_email):
    email = (raw_email or "").strip().lower()
    if not re.match(r"^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$", email):
        return ""
    return email


def clean_username(raw_name):
    cleaned = re.sub(r"\s+", " ", (raw_name or "").strip())[:18]
    return cleaned if len(cleaned) >= 2 else ""


def issue_token(player_id):
    nonce = uuid.uuid4().hex
    payload = f"{player_id}:{nonce}:{int(time.time())}"
    sig = hmac.new(TOKEN_SECRET.encode("utf-8"), payload.encode("utf-8"), hashlib.sha256).hexdigest()[:16]
    return f"tok_{nonce}_{sig}"


def make_player_id(email):
    digest = hashlib.sha256(f"email:{email}".encode("utf-8")).hexdigest()[:10]
    return f"sp_{digest}"


def init_db():
    conn = get_db()
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS players (
                player_id TEXT PRIMARY KEY,
                email TEXT UNIQUE NOT NULL,
                auth_token TEXT UNIQUE NOT NULL,
                player_name TEXT COLLATE NOCASE UNIQUE,
                best_score INTEGER NOT NULL DEFAULT 0,
                total_coins INTEGER NOT NULL DEFAULT 0,
                total_diamonds INTEGER NOT NULL DEFAULT 0,
                level INTEGER NOT NULL DEFAULT 1,
                mission_level INTEGER NOT NULL DEFAULT 1,
                profile_json TEXT NOT NULL,
                updated_at INTEGER NOT NULL
            )
            """
        )
        conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_players_lb ON players (best_score DESC, total_coins DESC, updated_at ASC)"
        )
        conn.commit()
    finally:
        conn.close()


def _row_to_profile(row):
    prof = {}
    try:
        prof = json.loads(row["profile_json"] or "{}")
    except Exception:
        prof = {}

    best_score = max(_safe_int(row["best_score"], 0, 0), _safe_int(prof.get("bestScore"), 0, 0))
    total_coins = max(_safe_int(row["total_coins"], 0, 0), _safe_int(prof.get("totalCoins"), 0, 0))
    total_diamonds = max(_safe_int(row["total_diamonds"], 0, 0), _safe_int(prof.get("totalDiamonds"), 0, 0))
    level = max(_safe_int(row["level"], 1, 1), _safe_int(prof.get("level"), 1, 1))
    mission_level = max(_safe_int(row["mission_level"], 1, 1), _safe_int(prof.get("missionLevel"), 1, 1))

    prof["playerId"] = row["player_id"]
    prof["email"] = row["email"]
    prof["playerName"] = row["player_name"] or ""
    prof["bestScore"] = best_score
    prof["totalCoins"] = total_coins
    prof["totalDiamonds"] = total_diamonds
    prof["level"] = level
    prof["missionLevel"] = mission_level
    return prof


def _get_player_by_token(cur, token):
    clean_tok = (token or "").strip()
    if not clean_tok:
        return None
    return cur.execute("SELECT * FROM players WHERE auth_token = ?", (clean_tok,)).fetchone()


def _get_top_one(cur):
    row = cur.execute(
        """
        SELECT * FROM players
        WHERE player_name IS NOT NULL AND TRIM(player_name) != ''
        ORDER BY best_score DESC, total_coins DESC, updated_at ASC
        LIMIT 1
        """
    ).fetchone()
    if not row:
        return None
    return {
        "rank": 1,
        "playerId": row["player_id"],
        "playerName": row["player_name"],
        "bestScore": _safe_int(row["best_score"], 0, 0),
        "totalCoins": _safe_int(row["total_coins"], 0, 0),
        "totalDiamonds": _safe_int(row["total_diamonds"], 0, 0),
        "level": _safe_int(row["level"], 1, 1),
    }


@app.get("/")
def serve_index():
    return send_from_directory(BASE_DIR, "index.html")


@app.post("/api/auth/email-login")
def api_auth_email_login():
    data = request.get_json(silent=True) or {}
    email = normalize_email(data.get("email") or "")
    if not email:
        return jsonify({"ok": False, "error": "Sahi Gmail / email address daalo."}), 400

    now_ts = int(time.time())
    conn = get_db()
    try:
        cur = conn.cursor()
        row = cur.execute("SELECT * FROM players WHERE email = ?", (email,)).fetchone()
        if row:
            new_token = issue_token(row["player_id"])
            cur.execute(
                "UPDATE players SET auth_token = ?, updated_at = ? WHERE player_id = ?",
                (new_token, now_ts, row["player_id"]),
            )
            updated = cur.execute("SELECT * FROM players WHERE player_id = ?", (row["player_id"],)).fetchone()
            conn.commit()
            prof = _row_to_profile(updated)
            has_username = bool((updated["player_name"] or "").strip())
            return jsonify(
                {
                    "ok": True,
                    "playerId": updated["player_id"],
                    "authToken": new_token,
                    "email": email,
                    "playerName": updated["player_name"] or "",
                    "needsUsername": not has_username,
                    "profile": prof,
                }
            )

        pid = make_player_id(email)
        if cur.execute("SELECT 1 FROM players WHERE player_id = ?", (pid,)).fetchone():
            pid = f"{pid[:12]}_{uuid.uuid4().hex[:4]}"

        token = issue_token(pid)
        default_prof = {
            "playerId": pid,
            "email": email,
            "playerName": "",
            "level": 1,
            "bestScore": 0,
            "totalCoins": 0,
            "totalDiamonds": 0,
            "missionLevel": 1,
        }
        cur.execute(
            """
            INSERT INTO players (
                player_id, email, auth_token, player_name,
                best_score, total_coins, total_diamonds,
                level, mission_level, profile_json, updated_at
            ) VALUES (?, ?, ?, NULL, 0, 0, 0, 1, 1, ?, ?)
            """,
            (pid, email, token, json.dumps(default_prof), now_ts),
        )
        created = cur.execute("SELECT * FROM players WHERE player_id = ?", (pid,)).fetchone()
        conn.commit()
        return jsonify(
            {
                "ok": True,
                "playerId": created["player_id"],
                "authToken": token,
                "email": email,
                "playerName": "",
                "needsUsername": True,
                "profile": _row_to_profile(created),
            }
        )
    finally:
        conn.close()


@app.post("/api/auth/set-username")
def api_auth_set_username():
    data = request.get_json(silent=True) or {}
    token = data.get("authToken") or request.headers.get("X-Auth-Token") or ""
    username = clean_username(data.get("username") or data.get("playerName") or "")

    if not username:
        return jsonify({"ok": False, "error": "Username kam se kam 2 characters ka hona chahiye."}), 400

    conn = get_db()
    try:
        cur = conn.cursor()
        row = _get_player_by_token(cur, token)
        if not row:
            return jsonify({"ok": False, "error": "Pehle email se login karo."}), 401

        taken = cur.execute(
            "SELECT player_id FROM players WHERE LOWER(player_name) = LOWER(?) AND player_id != ?",
            (username, row["player_id"]),
        ).fetchone()
        if taken:
            return jsonify({"ok": False, "error": f"'{username}' pehle se liya gaya hai, koi aur username chuno."}), 409

        prof = _row_to_profile(row)
        prof["playerName"] = username
        now_ts = int(time.time())

        try:
            cur.execute(
                """
                UPDATE players
                SET player_name = ?,
                    profile_json = ?,
                    updated_at = ?
                WHERE player_id = ?
                """,
                (username, json.dumps(prof), now_ts, row["player_id"]),
            )
        except sqlite3.IntegrityError:
            return jsonify({"ok": False, "error": f"'{username}' pehle se liya gaya hai, koi aur username chuno."}), 409

        updated = cur.execute("SELECT * FROM players WHERE player_id = ?", (row["player_id"],)).fetchone()
        top_one = _get_top_one(cur)
        conn.commit()

        return jsonify(
            {
                "ok": True,
                "playerId": updated["player_id"],
                "playerName": updated["player_name"],
                "profile": _row_to_profile(updated),
                "topOne": top_one,
            }
        )
    finally:
        conn.close()


@app.post("/api/score/submit")
def api_score_submit():
    data = request.get_json(silent=True) or {}
    token = data.get("authToken") or request.headers.get("X-Auth-Token") or ""
    prof_in = data.get("profile") if isinstance(data.get("profile"), dict) else {}

    run_score = _safe_int(data.get("score"), 0, 0, 100000000)
    run_coins = _safe_int(data.get("coins"), 0, 0, 100000000)
    run_level = _safe_int(data.get("level"), 1, 1, 10000)

    conn = get_db()
    try:
        cur = conn.cursor()
        row = _get_player_by_token(cur, token)
        if not row:
            return jsonify({"ok": False, "error": "Invalid ya expired session token. Dobara email login karo."}), 401
        if not (row["player_name"] or "").strip():
            return jsonify({"ok": False, "error": "Score submit karne se pehle unique username set karo."}), 403

        merged = _row_to_profile(row)
        for k, v in prof_in.items():
            if v is not None and k not in ("playerId", "email", "playerName"):
                merged[k] = v

        new_best = max(_safe_int(row["best_score"], 0, 0), run_score)
        new_coins = max(_safe_int(row["total_coins"], 0, 0), _safe_int(merged.get("totalCoins"), 0, 0, 100000000), run_coins)
        new_diamonds = max(_safe_int(row["total_diamonds"], 0, 0), _safe_int(merged.get("totalDiamonds"), 0, 0, 100000000))
        new_level = max(_safe_int(row["level"], 1, 1), run_level)

        merged["playerId"] = row["player_id"]
        merged["email"] = row["email"]
        merged["playerName"] = row["player_name"]
        merged["bestScore"] = new_best
        merged["totalCoins"] = new_coins
        merged["totalDiamonds"] = new_diamonds
        merged["level"] = new_level

        cur.execute(
            """
            UPDATE players
            SET best_score = ?,
                total_coins = ?,
                total_diamonds = ?,
                level = ?,
                profile_json = ?,
                updated_at = ?
            WHERE player_id = ?
            """,
            (new_best, new_coins, new_diamonds, new_level, json.dumps(merged), int(time.time()), row["player_id"]),
        )

        above = cur.execute(
            """
            SELECT COUNT(*) AS cnt FROM players
            WHERE player_name IS NOT NULL AND TRIM(player_name) != ''
              AND (best_score > ? OR (best_score = ? AND total_coins > ?))
            """,
            (new_best, new_best, new_coins),
        ).fetchone()["cnt"]
        my_rank = _safe_int(above, 0, 0) + 1
        top_one = _get_top_one(cur)
        conn.commit()

        return jsonify({"ok": True, "playerId": row["player_id"], "myRank": my_rank, "topOne": top_one})
    finally:
        conn.close()


@app.get("/api/leaderboard")
def api_leaderboard():
    limit = max(1, min(100, _safe_int(request.args.get("limit"), 50, 1, 100)))
    sort_mode = (request.args.get("sort") or "score").strip().lower()
    req_player_id = (request.args.get("playerId") or "").strip()
    req_player_name = (request.args.get("player") or "").strip().lower()

    if sort_mode == "coins":
        order_sql = "ORDER BY total_coins DESC, best_score DESC, updated_at ASC"
    elif sort_mode == "level":
        order_sql = "ORDER BY level DESC, best_score DESC, updated_at ASC"
    else:
        order_sql = "ORDER BY best_score DESC, total_coins DESC, updated_at ASC"

    where_valid = "WHERE player_name IS NOT NULL AND TRIM(player_name) != ''"

    conn = get_db()
    try:
        cur = conn.cursor()
        total_players = _safe_int(
            cur.execute(f"SELECT COUNT(*) AS cnt FROM players {where_valid}").fetchone()["cnt"], 0, 0
        )
        rows = cur.execute(
            f"SELECT * FROM players {where_valid} {order_sql} LIMIT ?", (limit,)
        ).fetchall()

        entries = []
        top_one = None
        for idx, r in enumerate(rows, start=1):
            item = {
                "rank": idx,
                "playerId": r["player_id"],
                "playerName": r["player_name"],
                "bestScore": _safe_int(r["best_score"], 0, 0),
                "totalCoins": _safe_int(r["total_coins"], 0, 0),
                "totalDiamonds": _safe_int(r["total_diamonds"], 0, 0),
                "level": _safe_int(r["level"], 1, 1),
                "missionLevel": _safe_int(r["mission_level"], 1, 1),
            }
            entries.append(item)
            if idx == 1:
                top_one = item

        my_rank = None
        my_entry = None
        target_row = None

        if req_player_id:
            target_row = cur.execute(
                f"SELECT * FROM players {where_valid} AND player_id = ?", (req_player_id,)
            ).fetchone()
        if not target_row and req_player_name:
            target_row = cur.execute(
                f"SELECT * FROM players {where_valid} AND LOWER(player_name) = ? ORDER BY best_score DESC LIMIT 1",
                (req_player_name,),
            ).fetchone()

        if target_row:
            t_score = _safe_int(target_row["best_score"], 0, 0)
            t_coins = _safe_int(target_row["total_coins"], 0, 0)
            t_level = _safe_int(target_row["level"], 1, 1)

            if sort_mode == "coins":
                above = cur.execute(
                    f"SELECT COUNT(*) AS cnt FROM players {where_valid} AND (total_coins > ? OR (total_coins = ? AND best_score > ?))",
                    (t_coins, t_coins, t_score),
                ).fetchone()["cnt"]
            elif sort_mode == "level":
                above = cur.execute(
                    f"SELECT COUNT(*) AS cnt FROM players {where_valid} AND (level > ? OR (level = ? AND best_score > ?))",
                    (t_level, t_level, t_score),
                ).fetchone()["cnt"]
            else:
                above = cur.execute(
                    f"SELECT COUNT(*) AS cnt FROM players {where_valid} AND (best_score > ? OR (best_score = ? AND total_coins > ?))",
                    (t_score, t_score, t_coins),
                ).fetchone()["cnt"]

            my_rank = _safe_int(above, 0, 0) + 1
            my_entry = {
                "rank": my_rank,
                "playerId": target_row["player_id"],
                "playerName": target_row["player_name"],
                "bestScore": t_score,
                "totalCoins": t_coins,
                "totalDiamonds": _safe_int(target_row["total_diamonds"], 0, 0),
                "level": t_level,
                "missionLevel": _safe_int(target_row["mission_level"], 1, 1),
            }

        return jsonify(
            {
                "ok": True,
                "totalPlayers": total_players,
                "entries": entries,
                "topOne": top_one,
                "myRank": my_rank,
                "myEntry": my_entry,
            }
        )
    finally:
        conn.close()


init_db()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)