from fastapi import APIRouter
from collections import defaultdict
from app.services.mentor_matcher import MENTORS, match_mentors

router = APIRouter()


# EXISTING ROUTE (DO NOT REMOVE)
@router.get("/mentors")
def get_mentors():

    grouped = defaultdict(list)

    for mentor in MENTORS:
        grouped[mentor["domain"]].append({
            "name": mentor["name"],
            "expertise": mentor["expertise"]
        })

    result = []

    for domain, mentors in grouped.items():
        result.append({
            "domain": domain,
            "mentors": mentors
        })

    return result


# NEW ROUTE (for NLP mentor matching)
@router.post("/match-mentor")
def match_mentor_api(data: dict):

    idea = data["idea"]

    mentors = match_mentors(idea)

    return {
        "idea": idea,
        "mentors": mentors
    }