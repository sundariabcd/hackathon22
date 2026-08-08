"""
AI Module 1: Natural Language Understanding (NLU) Engine
Parses cumulative task descriptions from natural text input.
"""

import re
from typing import List, Dict

# Task type patterns with category and duration hints
TASK_PATTERNS = [
    # Study tasks
    {'pattern': r'(read|revise|study|review|prepare|learn).+?(dbms|database|sql|mongodb)',
     'category': 'Study', 'duration': 90, 'priority_boost': 'High'},
    {'pattern': r'(read|revise|study|review|prepare|learn).+?(dsa|data structure|algorithm)',
     'category': 'Work', 'duration': 75, 'priority_boost': 'High'},
    {'pattern': r'(read|revise|study|review|prepare|learn|do).+?(exam|test|quiz|assignment)',
     'category': 'Study', 'duration': 60, 'priority_boost': 'High'},
    {'pattern': r'(read|revise|study|learn|course|lecture|class)',
     'category': 'Study', 'duration': 60, 'priority_boost': 'Medium'},

    # Work/Code tasks
    {'pattern': r'(code|program|develop|build|implement|debug|write).+?(app|website|api|backend|frontend|project)',
     'category': 'Work', 'duration': 90, 'priority_boost': 'High'},
    {'pattern': r'(code|program|develop|build|implement|debug|commit)',
     'category': 'Work', 'duration': 60, 'priority_boost': 'Medium'},
    {'pattern': r'(meeting|standup|presentation|demo|report)',
     'category': 'Work', 'duration': 45, 'priority_boost': 'High'},

    # Health tasks
    {'pattern': r'(run|jog|exercise|workout|gym|yoga|swim|walk|sports)',
     'category': 'Health', 'duration': 45, 'priority_boost': 'Medium'},
    {'pattern': r'(eat|lunch|dinner|breakfast|meal)',
     'category': 'Personal', 'duration': 30, 'priority_boost': 'Low'},

    # Hobby/Personal
    {'pattern': r'(draw|sketch|paint|art|doodle)',
     'category': 'Hobby', 'duration': 45, 'priority_boost': 'Low'},
    {'pattern': r'(music|play guitar|sing|compose)',
     'category': 'Hobby', 'duration': 45, 'priority_boost': 'Low'},
    {'pattern': r'(clean|wash|tidy|organize|room|house)',
     'category': 'Personal', 'duration': 30, 'priority_boost': 'Low'},
    {'pattern': r'(game|gaming|play|netflix|movie|show)',
     'category': 'Hobby', 'duration': 60, 'priority_boost': 'Low'},
    {'pattern': r'(read novel|fiction|book)',
     'category': 'Hobby', 'duration': 45, 'priority_boost': 'Low'},
]

# Splitting delimiters for cumulative text
SPLIT_PATTERN = re.compile(
    r',\s*|\band\b|\n|;\s*|\bthen\b|\bafter\s+that\b|\balso\b|\bplus\b',
    re.IGNORECASE
)

# Prefixes to strip from extracted task text
STRIP_PREFIXES = re.compile(
    r'^(today i (have to|need to|want to|will|should|plan to|am going to|must)\s*|'
    r'i need to|i have to|i will|i want to|i should|also|then|next|first|finally|'
    r'let me|going to|gotta|gonna)\s*',
    re.IGNORECASE
)


class NaturalLanguageUnderstanding:
    """Module 1: Parses cumulative natural language task input into structured task objects."""

    @staticmethod
    def _match_category_and_duration(text: str) -> Dict:
        """Match text against known patterns to determine category & duration."""
        text_lower = text.lower()
        for pat in TASK_PATTERNS:
            if re.search(pat['pattern'], text_lower):
                return {
                    'category': pat['category'],
                    'duration': pat['duration'],
                    'suggested_priority': pat['priority_boost']
                }
        # Default fallback
        return {'category': 'Study', 'duration': 60, 'suggested_priority': 'Medium'}

    @staticmethod
    def _clean_task_text(text: str) -> str:
        """Remove filler prefixes and capitalize task title."""
        cleaned = STRIP_PREFIXES.sub('', text.strip())
        # Remove trailing punctuation
        cleaned = cleaned.rstrip('.!?,;')
        # Capitalize first letter
        return cleaned[0].upper() + cleaned[1:] if cleaned else text

    @classmethod
    def parse_cumulative_tasks(cls, cumulative_text: str) -> List[Dict]:
        """
        Parse a natural language sentence like:
        "Today I have to read DBMS, write DSA course, clean my room, and go for evening run"
        
        Returns a list of structured task dictionaries.
        """
        if not cumulative_text or not cumulative_text.strip():
            return []

        # Split on common separators
        raw_items = SPLIT_PATTERN.split(cumulative_text)

        parsed_tasks = []
        for item in raw_items:
            item = item.strip()
            if len(item) < 3:
                continue

            # Clean the task text
            title = cls._clean_task_text(item)
            if not title or len(title) < 3:
                continue

            # Detect category and duration
            meta = cls._match_category_and_duration(item)

            parsed_tasks.append({
                'title': title,
                'category': meta['category'],
                'suggested_duration_mins': meta['duration'],
                'suggested_priority': meta['suggested_priority'],
                'raw_input': item,
            })

        return parsed_tasks

    @staticmethod
    def extract_intent(text: str) -> Dict:
        """
        Extract the high-level intent from a chat message or prompt.
        Returns: { 'intent': str, 'entities': list, 'confidence': float }
        """
        text_lower = text.lower()

        if any(kw in text_lower for kw in ['schedule', 'plan', 'generate', 'create schedule']):
            return {'intent': 'GENERATE_SCHEDULE', 'entities': [], 'confidence': 0.92}

        if any(kw in text_lower for kw in ['what should', 'what to do', 'next task', 'recommend']):
            return {'intent': 'GET_RECOMMENDATION', 'entities': [], 'confidence': 0.95}

        if any(kw in text_lower for kw in ['reschedule', 'postpone', 'move task', 'delay']):
            return {'intent': 'RESCHEDULE_TASK', 'entities': [], 'confidence': 0.88}

        if any(kw in text_lower for kw in ['priority', 'urgent', 'important', 'critical']):
            return {'intent': 'CHECK_PRIORITY', 'entities': [], 'confidence': 0.85}

        if any(kw in text_lower for kw in ['break', 'rest', 'tired', 'fatigue', 'pause']):
            return {'intent': 'RECOMMEND_BREAK', 'entities': [], 'confidence': 0.90}

        return {'intent': 'GENERAL_QUERY', 'entities': [], 'confidence': 0.70}
