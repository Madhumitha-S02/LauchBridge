from fastapi import APIRouter

router = APIRouter()

# Dashboard analytics endpoint
@router.get("/dashboard")
def get_dashboard_analytics():
    """
    Returns dashboard statistics for the frontend dashboard.
    """

    analytics_data = {
        "ideas_submitted": 1200,
        "startups_incubated": 85,
        "active_mentors": 40,
        "funding_raised": "$2.4M"
    }

    return analytics_data


# Idea category analytics
@router.get("/idea-categories")
def idea_category_stats():
    """
    Returns distribution of startup ideas by category.
    """

    return {
        "AI": 320,
        "FinTech": 210,
        "HealthTech": 180,
        "EdTech": 140,
        "ClimateTech": 90
    }


# Investor interest analytics
@router.get("/investor-interest")
def investor_interest():
    """
    Returns investor interest statistics.
    """

    return {
        "high_interest": 45,
        "medium_interest": 30,
        "low_interest": 15
    }


# Incubation success analytics
@router.get("/incubation-success")
def incubation_success():
    """
    Returns incubation success statistics.
    """

    return {
        "successful_startups": 60,
        "ongoing_incubations": 25,
        "failed_startups": 10
    }