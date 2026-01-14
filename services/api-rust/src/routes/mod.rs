mod api;

use axum::routing::Router;

pub fn create_router() -> Router {
    api::create_api_routes()
}
