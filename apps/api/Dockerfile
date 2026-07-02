# syntax=docker/dockerfile:1

# Build context is the monorepo root (see docker-compose.yml).

FROM python:3.12-slim AS base
COPY --from=ghcr.io/astral-sh/uv:0.5.14 /uv /uvx /bin/
ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY apps/api/pyproject.toml ./
RUN uv sync --no-install-project

COPY apps/api/app ./app

RUN uv sync

EXPOSE 8000
CMD ["uv", "run", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
