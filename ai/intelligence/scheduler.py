"""
AI Module 6: Smart Routine-Aware Scheduler
Generates conflict-free daily schedules by avoiding fixed routine blocks.
"""

from typing import List, Dict, Optional
import re


def _time_to_mins(time_str: str) -> int:
    """Convert 'HH:MM' string to total minutes from midnight."""
    try:
        parts = time_str.strip().split(':')
        return int(parts[0]) * 60 + int(parts[1])
    except (IndexError, ValueError):
        return 0


def _mins_to_time(mins: int) -> str:
    """Convert total minutes to 'HH:MM' string."""
    h = (mins // 60) % 24
    m = mins % 60
    return f"{h:02d}:{m:02d}"


def _parse_range(range_str: str) -> Optional[Dict]:
    """Parse 'HH:MM - HH:MM' range string into {start, end} in minutes."""
    if not range_str:
        return None
    parts = re.split(r'[-–]', range_str)
    if len(parts) < 2:
        return None
    try:
        return {
            'start': _time_to_mins(parts[0].strip()),
            'end': _time_to_mins(parts[1].strip()),
        }
    except Exception:
        return None


# Category-based slot preference: 0 = morning, 1 = afternoon, 2 = evening
SLOT_PREFERENCE = {
    'Study': [0, 2],     # Morning or evening
    'Work':  [0, 2],     # Morning or evening
    'Health': [1, 0],    # Afternoon first, or morning
    'Hobby': [1, 2],     # Afternoon or evening
    'Personal': [1, 2],  # Afternoon or evening
}


class SmartScheduler:
    """
    Module 6: Routine-Aware Smart Scheduler
    Builds a conflict-free daily schedule around user's fixed routine blocks.
    """

    @staticmethod
    def _build_free_windows(routine: Dict) -> List[Dict]:
        """Identify free time windows by subtracting fixed routine blocks."""
        wake = _time_to_mins(routine.get('wakeUpTime', '06:30'))
        bed  = _time_to_mins(routine.get('bedTime', '23:00'))

        college = _parse_range(routine.get('collegeHours', '09:00 - 16:00')) or {'start': 9*60, 'end': 16*60}
        lunch   = _parse_range(routine.get('lunchTime', '13:00 - 14:00'))   or {'start': 13*60, 'end': 14*60}
        play    = _parse_range(routine.get('playTime', '17:30 - 19:00'))    or {'start': 17*60+30, 'end': 19*60}

        # All blocked periods
        blocked = sorted([college, lunch, play], key=lambda x: x['start'])

        free_windows = []
        cursor = wake

        for block in blocked:
            if cursor < block['start']:
                free_windows.append({'start': cursor, 'end': block['start']})
            cursor = max(cursor, block['end'])

        if cursor < bed:
            free_windows.append({'start': cursor, 'end': bed})

        # Assign human-readable labels
        for win in free_windows:
            mid = (win['start'] + win['end']) / 2
            if mid < 12 * 60:
                win['label'] = 'morning'
            elif mid < 17 * 60:
                win['label'] = 'afternoon'
            else:
                win['label'] = 'evening'

        return free_windows

    @classmethod
    def generate_routine_aware_schedule(cls, parsed_tasks: List[Dict], routine: Dict) -> List[Dict]:
        """
        Allocate parsed tasks into free time windows, respecting category preferences.

        Args:
            parsed_tasks: List of task dicts (from NLU engine)
            routine: User routine dict with wakeUpTime, collegeHours, lunchTime, playTime, bedTime

        Returns:
            List of scheduled task dicts with startTime assigned
        """
        import uuid
        from datetime import date

        free_windows = cls._build_free_windows(routine)
        if not free_windows:
            return []

        today = date.today().isoformat()
        scheduled = []
        window_state = [dict(win) for win in free_windows]  # mutable copy

        # Sort tasks: High priority first, then by category preference
        PRIORITY_ORDER = {'High': 0, 'Medium': 1, 'Low': 2}
        tasks_sorted = sorted(
            parsed_tasks,
            key=lambda t: PRIORITY_ORDER.get(t.get('suggested_priority', 'Medium'), 1)
        )

        for task in tasks_sorted:
            category = task.get('category', 'Study')
            duration = task.get('suggested_duration_mins', 60)
            prefs = SLOT_PREFERENCE.get(category, [0, 1, 2])

            # Try preferred windows first, then any available
            label_order = ['morning', 'afternoon', 'evening']
            preferred_labels = [label_order[i] for i in prefs if i < len(label_order)]
            all_labels = preferred_labels + [l for l in label_order if l not in preferred_labels]

            placed = False
            for label in all_labels:
                for win in window_state:
                    if win.get('label') != label:
                        continue
                    available = win['end'] - win['start']
                    if available >= duration + 10:  # 10-min buffer
                        start_mins = win['start']
                        scheduled.append({
                            'id': f"gen-{uuid.uuid4().hex[:8]}",
                            'title': task['title'],
                            'category': category,
                            'date': today,
                            'startTime': _mins_to_time(start_mins),
                            'durationMins': duration,
                            'completed': False,
                            'priority': task.get('suggested_priority', 'Medium'),
                        })
                        win['start'] += duration + 15  # Consume slot + 15-min gap
                        placed = True
                        break
                if placed:
                    break

            if not placed:
                # Force into last available window
                for win in reversed(window_state):
                    if win['end'] - win['start'] >= duration:
                        scheduled.append({
                            'id': f"gen-{uuid.uuid4().hex[:8]}",
                            'title': task['title'],
                            'category': category,
                            'date': today,
                            'startTime': _mins_to_time(win['start']),
                            'durationMins': duration,
                            'completed': False,
                            'priority': task.get('suggested_priority', 'Medium'),
                        })
                        win['start'] += duration + 10
                        break

        # Sort by start time
        return sorted(scheduled, key=lambda t: t['startTime'])
