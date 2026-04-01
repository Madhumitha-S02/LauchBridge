from fastapi import APIRouter
from app.services.mentor_matcher import match_mentors
from app.services.investor_matcher import match_investors

router = APIRouter()


@router.post("/ideas/analyze")
def analyze_idea(data: dict):

    idea = data["idea"]

    mentors = match_mentors(idea)
    investors = match_investors(idea)

    return {
        "idea": idea,
        "mentors": mentors,
        "investors": investors
    }