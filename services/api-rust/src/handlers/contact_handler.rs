use crate::error::AppError;
use crate::models::{ContactRequest, ContactResponse};
use crate::services::create_contact;
use axum::Json;
use validator::Validate;

/// Contact form handler
///
/// # Errors
///
/// Returns `AppError::BadRequest` if validation fails (invalid email format or message length).
pub async fn contact_handler(
    Json(payload): Json<ContactRequest>,
) -> Result<Json<ContactResponse>, AppError> {
    payload
        .validate()
        .map_err(|e: validator::ValidationErrors| {
            AppError::BadRequest(format!(
                "Validation error: {}",
                e.to_string().replace('\n', ", ")
            ))
        })?;

    Ok(Json(create_contact(payload)))
}
