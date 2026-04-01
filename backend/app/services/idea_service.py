from .mentor_matcher import match_mentors

def analyze_idea(idea_text):

    result = match_mentors(idea_text)

    return {
        "idea_score": 8.5,
        "domain": result["domain"],
        "mentors": result["mentors"]
    }