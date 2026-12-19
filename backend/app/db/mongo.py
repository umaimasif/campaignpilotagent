"""MongoDB connection using PyMongo's asynchronous API.

One client is created when the app starts and closed when it stops.
PyMongo connects lazily, so creating the client does NOT fail if MongoDB is
down; the failure shows up when we actually talk to the database
(for example in the /health/database check).
"""
import logging

from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase

from app.core.config import Settings

logger = logging.getLogger(__name__)

_client: AsyncMongoClient | None = None
_db_name: str | None = None


def connect(settings: Settings) -> None:
    global _client, _db_name
    _client = AsyncMongoClient(
        settings.mongodb_uri,
        serverSelectionTimeoutMS=settings.mongodb_timeout_ms,
    )
    _db_name = settings.mongodb_db_name
    logger.info("MongoDB client created (database=%s)", _db_name)


async def close() -> None:
    global _client
    if _client is not None:
        await _client.close()
        _client = None


def get_client() -> AsyncMongoClient:
    if _client is None:
        raise RuntimeError("MongoDB client is not initialised")
    return _client


def get_database() -> AsyncDatabase:
    return get_client()[_db_name]


async def ping() -> None:
    """Really talk to MongoDB. Raises an exception if it is unreachable."""
    await get_client().admin.command("ping")
