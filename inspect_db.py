"""
TaskPulse AI — Database Inspection Script
Run this script to view all tables and records stored in SQLite:
    python inspect_db.py
"""

import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), "database", "taskpulse.db")

def inspect():
    if not os.path.exists(db_path):
        print(f"[!] Database file not found at: {db_path}")
        print("💡 Run the backend server (`python start_backend.py`) to initialize the database.")
        return

    print("=" * 70)
    print(f"  Inspecting TaskPulse SQLite Database: {db_path}")
    print("=" * 70)

    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    # Get all tables
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = cursor.fetchall()

    if not tables:
        print("[-] No tables found in database yet.")
        return

    print(f"Found {len(tables)} tables:\n")
    for table_name_tuple in tables:
        table_name = table_name_tuple[0]
        cursor.execute(f"SELECT COUNT(*) FROM {table_name}")
        count = cursor.fetchone()[0]

        print("-" * 50)
        print(f"Table: '{table_name}' ({count} rows)")
        print("-" * 50)

        cursor.execute(f"SELECT * FROM {table_name} LIMIT 5")
        rows = cursor.fetchall()

        # Get column names
        cursor.execute(f"PRAGMA table_info({table_name})")
        columns = [col[1] for col in cursor.fetchall()]
        print(f"Columns: {', '.join(columns)}")

        if rows:
            print("Sample Rows (Up to 5):")
            for idx, row in enumerate(rows, 1):
                print(f"  [{idx}] {row}")
        else:
            print("  (Empty table)")
        print()

    conn.close()

if __name__ == "__main__":
    inspect()
