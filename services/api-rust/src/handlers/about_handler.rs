use crate::models::AboutResponse;
use crate::services::get_about;
use axum::Json;

pub async fn about_handler() -> Json<AboutResponse> {
    Json(get_about())
}
