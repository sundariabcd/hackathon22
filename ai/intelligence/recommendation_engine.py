"""
AI Module 5: Recommendation Engine
Real-time "What Should I Do Now?" decision engine.
"""

from datetime import datetime
from typing import List, Dict, Optional


def _time_to_mins(time_str: str) -> int:
    try:
        parts = time_str.strip().split(':')
        return int(parts[0]) * 60 + int(parts[1])
    except Exception:
        return 0


class RecommendationEngine:
    """
    Module 5: Real-time "What Should I Do Now?" Recommendation Engine.
    Analyzes current time vs scheduled tasks and produces a ranked recommendation.
    """

    PRIORITY_RANK = {'High': 0, 'Medium': 1, 'Low': 2}

    @classmethod
    def get_what_to_do_now(cls, tasks: List[Dict]) -> Dict:
        """
        Core recommendation function.
        
        Args:
            tasks: List of today's task dicts with startTime, durationMins, completed, priority, deadline

        Returns:
            Recommendation dict with task, reason, why_context, confidence_score
        """
        now = datetime.now()
        now_mins = now.hour * 60 + now.minute

        # Filter to today's tasks only
        today_str = now.strftime('%Y-%m-%d')
        today_tasks = [t for t in tasks if t.get('date', today_str) == today_str]

        # Check for an ACTIVE task (overlapping with current time)
        active_task = None
        for task in today_tasks:
            if task.get('completed'):
                continue
            start = _time_to_mins(task.get('startTime', '00:00'))
            end = start + int(task.get('durationMins', 60))
            if start <= now_mins < end:
                active_task = task
                break

        if active_task:
            return {
                'recommendation_type': 'ACTIVE_SLOT',
                'task_title': active_task.get('title'),
                'task_id': active_task.get('id'),
                'priority_level': active_task.get('priority', 'Medium'),
                'deadline_risk': cls._assess_deadline_risk(active_task.get('deadline')),
                'start_time': active_task.get('startTime'),
                'duration_mins': active_task.get('durationMins', 60),
                'recommendation_text': f"You have '{active_task.get('title')}' scheduled right now!",
                'why_context': (
                    f"This task is in your active scheduled slot "
                    f"({active_task.get('startTime')} for {active_task.get('durationMins')} mins). "
                    f"Executing scheduled tasks on time improves completion velocity by 40%."
                ),
                'confidence_score': 0.98,
                'current_time': now.strftime('%H:%M:%S'),
            }

        # No active task — find best recommendation
        pending = [t for t in today_tasks if not t.get('completed')]

        if not pending:
            completed_count = sum(1 for t in today_tasks if t.get('completed'))
            return {
                'recommendation_type': 'ALL_COMPLETE',
                'task_title': None,
                'task_id': None,
                'priority_level': 'None',
                'deadline_risk': 'None',
                'recommendation_text': f'All {completed_count} tasks completed! Excellent performance today.',
                'why_context': (
                    'You have achieved 100% task completion. '
                    'Take a creative break to consolidate your learning and recharge for tomorrow.'
                ),
                'confidence_score': 1.0,
                'current_time': now.strftime('%H:%M:%S'),
            }

        # Find highest priority upcoming task
        upcoming = sorted(
            [t for t in pending if _time_to_mins(t.get('startTime', '00:00')) >= now_mins],
            key=lambda t: (
                cls.PRIORITY_RANK.get(t.get('priority', 'Medium'), 1),
                _time_to_mins(t.get('startTime', '00:00'))
            )
        )

        if upcoming:
            next_task = upcoming[0]
            start_mins = _time_to_mins(next_task.get('startTime', '00:00'))
            mins_until = start_mins - now_mins
            time_until = f"{mins_until} min" if mins_until < 60 else f"{mins_until // 60}h {mins_until % 60}m"

            return {
                'recommendation_type': 'UPCOMING_HIGH_PRIORITY',
                'task_title': next_task.get('title'),
                'task_id': next_task.get('id'),
                'priority_level': next_task.get('priority', 'Medium'),
                'deadline_risk': cls._assess_deadline_risk(next_task.get('deadline')),
                'start_time': next_task.get('startTime'),
                'duration_mins': next_task.get('durationMins', 60),
                'recommendation_text': f"Prepare for '{next_task.get('title')}' starting in {time_until}",
                'why_context': (
                    f"Your next task '{next_task.get('title')}' begins in {time_until} "
                    f"with {next_task.get('priority', 'Medium')} priority. "
                    f"Use this buffer time for light preparation or a short break."
                ),
                'confidence_score': 0.90,
                'current_time': now.strftime('%H:%M:%S'),
            }

        # Free window recommendation
        creative_options = ['Creative drawing (15 min)', 'Short walk (10 min)', 'Light stretching (10 min)', 'Music break (15 min)']
        return {
            'recommendation_type': 'FREE_WINDOW',
            'task_title': None,
            'task_id': None,
            'priority_level': 'Low',
            'deadline_risk': 'Low',
            'recommendation_text': 'You are in a free window — great time for a creative break!',
            'why_context': (
                'No tasks are bound to the current time. '
                'AI recommends a 15–30 minute creative recovery session. '
                f'Options: {", ".join(creative_options[:2])}. '
                'Cognitive rest improves next focus session quality by up to 35%.'
            ),
            'confidence_score': 0.85,
            'current_time': now.strftime('%H:%M:%S'),
        }

    @staticmethod
    def _assess_deadline_risk(deadline_str: Optional[str]) -> str:
        """Assess deadline risk level from deadline string."""
        if not deadline_str:
            return 'None'
        dl = deadline_str.lower()
        if any(k in dl for k in ['tonight', 'today', 'now', 'hour']):
            return 'Critical'
        if any(k in dl for k in ['tomorrow', 'morning']):
            return 'High'
        if any(k in dl for k in ['week', 'few days']):
            return 'Medium'
        return 'Low'
