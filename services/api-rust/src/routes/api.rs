use crate::{handlers, middleware};
use axum::routing::Router;
use tower_http::trace::TraceLayer;

pub fn create_api_routes() -> Router {
    Router::new()
        .route("/health", axum::routing::get(handlers::health_handler))
        .route("/about", axum::routing::get(handlers::about_handler))
        .route("/contact", axum::routing::post(handlers::contact_handler))
        .layer(middleware::cors())
        .layer(middleware::timeout())
        .layer(TraceLayer::new_for_http())
}
