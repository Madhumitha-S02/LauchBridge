from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import routers
from app.routes.idea_routes import router as idea_router
from app.routes.mentor_routes import router as mentor_router
from app.routes.analytics_routes import router as analytics_router
from app.routes.investor_routes import router as investor_router



# Create FastAPI app
app = FastAPI(
    title="Startup Incubator API",
    description="Backend API for Idea Validation, Mentor Matching, and Investor Matching",
    version="1.0.0"
)


# Allow requests from Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production replace with frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# # Register API routes
# app.include_router(idea_router, prefix="/ideas", tags=["Ideas"])
# app.include_router(mentor_router, prefix="/mentors", tags=["Mentors"])
# app.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])


# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Startup Incubator Backend API is running 🚀"
    }
app.include_router(mentor_router)
app.include_router(investor_router)
app.include_router(idea_router)