use crate::models::HealthResponse;
use crate::services::get_health;
use axum::Json;

pub async fn health_handler() -> Json<HealthResponse> {
    Json(get_health())
}
