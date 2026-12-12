from supabase import Client, create_client

from app.core.config import settings


def create_supabase_public_client() -> Client:
    publishable_key = settings.supabase_publishable_key
    if publishable_key is None:
        raise RuntimeError(
            "SUPABASE_PUBLISHABLE_KEY must be configured in the backend environment."
        )

    return create_client(
        settings.supabase_url,
        publishable_key.get_secret_value(),
    )


def create_supabase_admin_client() -> Client:
    service_role_key = settings.supabase_service_role_key
    if service_role_key is None:
        raise RuntimeError(
            "SUPABASE_SERVICE_ROLE_KEY must be configured in the backend environment."
        )

    return create_client(
        settings.supabase_url,
        service_role_key.get_secret_value(),
    )
