from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "ALTHORIA Studio OS API"
    environment: str = "development"

    supabase_url: str = ""
    supabase_service_role_key: str = ""
    supabase_anon_key: str = ""

    cors_origins: list[str] = ["http://localhost:3000"]


settings = Settings()
