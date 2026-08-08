"""
AI Module 3: Smart Priority Engine
Deterministic weighted priority scoring using the formula:
Score = 0.30*Urgency + 0.20*Importance + 0.15*Dependency + 0.15*DeadlineRisk + 0.10*ContextRelevance + 0.10*UserPreference
"""

import re
from datetime import datetime

# Keyword dictionaries for scoring
URGENCY_KEYWORDS = {
    'exam': 9.0, 'test': 8.5, 'quiz': 8.0, 'urgent': 9.5, 'deadline': 9.0,
    'submission': 8.5, 'due': 8.5, 'asap': 9.5, 'immediately': 10.0,
    'today': 7.5, 'tonight': 8.0, 'morning': 6.5, 'afternoon': 5.5,
    'tomorrow': 7.0, 'this week': 5.0, 'next week': 3.5, 'soon': 5.5,
    'critical': 9.0, 'important': 7.0, 'priority': 7.5, 'final': 8.5,
}

IMPORTANCE_KEYWORDS = {
    'project': 7.5, 'assignment': 7.0, 'homework': 6.5, 'presentation': 8.0,
    'interview': 9.0, 'report': 7.5, 'thesis': 8.5, 'research': 7.5,
    'dbms': 8.0, 'dsa': 8.0, 'os': 7.5, 'network': 7.0, 'algorithm': 8.0,
    'database': 7.5, 'machine learning': 8.5, 'ai': 8.0, 'coding': 7.5,
    'development': 7.5, 'implementation': 7.0, 'design': 6.5,
    'review': 6.0, 'preparation': 7.0, 'study': 7.0, 'revision': 7.5,
    'practice': 6.5, 'exercise': 5.0, 'workout': 5.0, 'health': 5.5,
    'cleaning': 4.0, 'cooking': 4.5, 'shopping': 4.0, 'drawing': 4.5,
    'reading': 5.5, 'music': 4.0, 'game': 3.5, 'hobby': 4.0,
}

CATEGORY_SCORES = {
    'Study':    {'urgency': 7.5, 'importance': 8.0, 'preference': 7.0},
    'Work':     {'urgency': 7.0, 'importance': 7.5, 'preference': 6.5},
    'Health':   {'urgency': 5.0, 'importance': 7.0, 'preference': 6.0},
    'Hobby':    {'urgency': 3.0, 'importance': 4.5, 'preference': 7.5},
    'Personal': {'urgency': 4.0, 'importance': 5.0, 'preference': 5.0},
}


class SmartPriorityEngine:
    """
    Multi-dimensional priority scoring engine.
    Score = 0.30*U + 0.20*I + 0.15*D + 0.15*R + 0.10*C + 0.10*P
    All component scores are on scale 0–10.
    """

    @staticmethod
    def _keyword_score(text: str, keyword_dict: dict, default: float = 5.0) -> float:
        text_lower = text.lower()
        best_score = default
        for keyword, score in keyword_dict.items():
            if keyword in text_lower:
                best_score = max(best_score, score)
        return min(best_score, 10.0)

    @staticmethod
    def _deadline_risk_score(deadline_str: str | None) -> float:
        """
        Estimate deadline risk based on time proximity.
        Returns 0–10 (10 = deadline is NOW or overdue).
        """
        if not deadline_str:
            return 3.0  # No deadline = low risk

        dl = deadline_str.lower()
        if any(kw in dl for kw in ['tonight', 'today', 'now', 'hours']):
            return 10.0
        if 'tomorrow' in dl or 'morning' in dl:
            return 8.5
        if 'week' in dl:
            return 5.0
        if 'month' in dl:
            return 2.5
        # Try parsing date string
        for fmt in ('%Y-%m-%d', '%d/%m/%Y', '%m/%d/%Y'):
            try:
                deadline_date = datetime.strptime(deadline_str.strip(), fmt)
                delta = (deadline_date - datetime.now()).days
                if delta <= 0:
                    return 10.0
                elif delta <= 1:
                    return 9.0
                elif delta <= 3:
                    return 7.0
                elif delta <= 7:
                    return 5.0
                elif delta <= 30:
                    return 3.0
                else:
                    return 1.5
            except (ValueError, AttributeError):
                pass
        return 4.0

    @classmethod
    def calculate_priority(cls, title: str, category: str = 'Study', deadline: str | None = None) -> dict:
        """
        Calculate priority score for a task.
        Returns: { 'score': float(0-100), 'level': 'High'|'Medium'|'Low', 'breakdown': dict }
        """
        combined_text = f"{title} {deadline or ''} {category}"

        # Component scores (0-10)
        urgency_score = cls._keyword_score(combined_text, URGENCY_KEYWORDS, 5.0)
        importance_score = cls._keyword_score(combined_text, IMPORTANCE_KEYWORDS, 5.0)

        # Augment with category defaults
        cat_defaults = CATEGORY_SCORES.get(category, CATEGORY_SCORES['Study'])
        urgency_score = max(urgency_score, cat_defaults['urgency'] * 0.5)
        importance_score = max(importance_score, cat_defaults['importance'] * 0.6)

        dependency_score = 5.0  # Default — no dependency tracking in phase 0
        deadline_risk = cls._deadline_risk_score(deadline)
        context_score = cat_defaults.get('importance', 5.0)
        preference_score = cat_defaults.get('preference', 5.0)

        # Weighted formula (components 0–10, result 0–100)
        raw_score = (
            0.30 * urgency_score +
            0.20 * importance_score +
            0.15 * dependency_score +
            0.15 * deadline_risk +
            0.10 * context_score +
            0.10 * preference_score
        )
        final_score = round(min(raw_score * 10, 100), 2)  # Scale to 0-100

        # Map to level
        if final_score >= 65:
            level = 'High'
        elif final_score >= 40:
            level = 'Medium'
        else:
            level = 'Low'

        return {
            'score': final_score,
            'level': level,
            'breakdown': {
                'urgency': round(urgency_score, 2),
                'importance': round(importance_score, 2),
                'dependency': round(dependency_score, 2),
                'deadline_risk': round(deadline_risk, 2),
                'context': round(context_score, 2),
                'preference': round(preference_score, 2),
            }
        }
