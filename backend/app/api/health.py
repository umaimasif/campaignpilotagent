import logging

from fastapi import APIRouter, HTTPException

from app.core.config import get_settings
from app.db import mongo
from app.schemas.health import DatabaseHealthResponse, HealthResponse, RootResponse

logger = logging.getLogger(__name__)
router = APIRouter()


@router.get("/", response_model=RootResponse, tags=["meta"])
async def root() -> RootResponse:
    settings = get_settings()
    return RootResponse(name=settings.app_name, message="CampaignPilot API is running")


@router.get("/health", response_model=HealthResponse, tags=["health"])
async def health() -> HealthResponse:
    """Is the API process alive? (Does not touch the database.)"""
    return HealthResponse(status="ok")


@router.get("/health/database", response_model=DatabaseHealthResponse, tags=["health"])
async def health_database() -> DatabaseHealthResponse:
    """Can the API really reach MongoDB? Sends a real `ping` command."""
    try:
        await mongo.ping()
    except Exception:
        logger.exception("MongoDB health check failed")
        # Generic message on purpose: no URI, host or driver details.
        raise HTTPException(status_code=503, detail="Database is unavailable")
    return DatabaseHealthResponse(status="ok", database=get_settings().mongodb_db_name)
