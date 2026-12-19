"""Application settings.

All configuration comes from environment variables (or a local .env file).
Nothing secret is hardcoded here.
"""
from functools import lru_cache

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_name: str = "CampaignPilot AI"
    app_env: str = "development"

    mongodb_uri: str = "mongodb://localhost:27017"
    mongodb_db_name: str = "campaignpilot"
    mongodb_timeout_ms: int = 3000

    # Stored as a plain string so it can be written as "a,b" in .env;
    # use `cors_origin_list` to get a clean Python list.
    cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000"

    @field_validator("mongodb_timeout_ms")
    @classmethod
    def _timeout_must_be_positive(cls, v: int) -> int:
        if v <= 0:
            raise ValueError("MONGODB_TIMEOUT_MS must be greater than 0")
        return v

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
