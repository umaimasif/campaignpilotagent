from typing import Literal

from pydantic import BaseModel


class RootResponse(BaseModel):
    name: str
    message: str


class HealthResponse(BaseModel):
    status: Literal["ok"]


class DatabaseHealthResponse(BaseModel):
    status: Literal["ok"]
    database: str
