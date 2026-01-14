use axum::{
    extract::rejection::{JsonRejection, PathRejection},
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde_json::json;
use std::fmt;

/// Application error types
#[derive(Debug)]
pub enum AppError {
    /// Bad request - validation errors, malformed input
    BadRequest(String),
    /// Not found - resource not found
    NotFound(String),
    /// Internal server error
    Internal(String),
    /// JSON deserialization error
    JsonRejection(JsonRejection),
    /// Path parameter error
    PathRejection(PathRejection),
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AppError::BadRequest(msg) => write!(f, "Bad request: {msg}"),
            AppError::NotFound(msg) => write!(f, "Not found: {msg}"),
            AppError::Internal(msg) => write!(f, "Internal error: {msg}"),
            AppError::JsonRejection(err) => write!(f, "JSON error: {err}"),
            AppError::PathRejection(err) => write!(f, "Path error: {err}"),
        }
    }
}

impl std::error::Error for AppError {}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let (status, error_message) = match self {
            AppError::BadRequest(msg) => (StatusCode::BAD_REQUEST, msg),
            AppError::NotFound(msg) => (StatusCode::NOT_FOUND, msg),
            AppError::Internal(msg) => (StatusCode::INTERNAL_SERVER_ERROR, msg),
            AppError::JsonRejection(err) => {
                (StatusCode::BAD_REQUEST, format!("Invalid JSON: {err}"))
            },
            AppError::PathRejection(err) => (
                StatusCode::BAD_REQUEST,
                format!("Invalid path parameter: {err}"),
            ),
        };

        let body = Json(json!({
            "error": error_message,
            "status_code": status.as_u16(),
        }));

        (status, body).into_response()
    }
}

// Convert JSON rejections to AppError
impl From<JsonRejection> for AppError {
    fn from(rejection: JsonRejection) -> Self {
        AppError::JsonRejection(rejection)
    }
}

// Convert path rejections to AppError
impl From<PathRejection> for AppError {
    fn from(rejection: PathRejection) -> Self {
        AppError::PathRejection(rejection)
    }
}

// Generic error conversion
impl From<Box<dyn std::error::Error + Send + Sync>> for AppError {
    fn from(err: Box<dyn std::error::Error + Send + Sync>) -> Self {
        AppError::Internal(err.to_string())
    }
}
