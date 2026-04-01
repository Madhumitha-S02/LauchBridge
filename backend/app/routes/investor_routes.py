from fastapi import APIRouter
from app.services.investor_matcher import INVESTORS, match_investors

router = APIRouter()


# EXISTING ROUTE (DO NOT REMOVE)
@router.get("/investors")
def get_investors():
    return INVESTORS


# NEW ROUTE (for NLP investor matching)
@router.post("/match-investor")
def match_investor_api(data: dict):

    idea = data["idea"]

    investors = match_investors(idea)

    return {
        "idea": idea,
        "investors": investors
    }