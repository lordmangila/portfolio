use axum::http::Method;
use tower_http::{
    cors::{Any, CorsLayer},
    timeout::TimeoutLayer,
};

/// Configure CORS middleware
pub fn cors() -> CorsLayer {
    CorsLayer::new()
        .allow_origin(Any)
        .allow_methods([
            Method::GET,
            Method::POST,
            Method::PUT,
            Method::DELETE,
            Method::OPTIONS,
        ])
        .allow_headers(Any)
        .max_age(std::time::Duration::from_secs(3600))
}

/// Configure request timeout middleware
#[must_use]
pub fn timeout() -> TimeoutLayer {
    TimeoutLayer::new(std::time::Duration::from_secs(30))
}
