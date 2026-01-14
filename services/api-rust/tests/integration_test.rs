use api_rust::create_router;
use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use http_body_util::BodyExt;
use serde_json::json;
use tower::util::ServiceExt;

#[tokio::test]
async fn test_health_endpoint() {
    let app = create_router();

    let request = Request::builder()
        .uri("/health")
        .body(Body::empty())
        .unwrap();

    let response = app.oneshot(request).await.unwrap();

    assert_eq!(response.status(), StatusCode::OK);

    let body = response.into_body().collect().await.unwrap().to_bytes();
    let body_str = std::str::from_utf8(&body).unwrap();
    let json: serde_json::Value = serde_json::from_str(body_str).unwrap();

    assert_eq!(json["status"], "ok");
    assert_eq!(json["service"], "rust");
}

#[tokio::test]
async fn test_about_endpoint() {
    let app = create_router();

    let request = Request::builder()
        .uri("/about")
        .body(Body::empty())
        .unwrap();

    let response = app.oneshot(request).await.unwrap();

    assert_eq!(response.status(), StatusCode::OK);

    let body = response.into_body().collect().await.unwrap().to_bytes();
    let body_str = std::str::from_utf8(&body).unwrap();
    let json: serde_json::Value = serde_json::from_str(body_str).unwrap();

    assert_eq!(json["name"], "Your Name");
    assert_eq!(json["backend"], "Rust (Axum)");
}

#[tokio::test]
async fn test_contact_endpoint() {
    let app = create_router();

    let payload = json!({
        "email": "test@example.com",
        "message": "Hello, World!"
    });

    let request = Request::builder()
        .uri("/contact")
        .method("POST")
        .header("Content-Type", "application/json")
        .body(Body::from(serde_json::to_string(&payload).unwrap()))
        .unwrap();

    let response = app.oneshot(request).await.unwrap();

    assert_eq!(response.status(), StatusCode::OK);

    let body = response.into_body().collect().await.unwrap().to_bytes();
    let body_str = std::str::from_utf8(&body).unwrap();
    let json: serde_json::Value = serde_json::from_str(body_str).unwrap();

    assert_eq!(json["success"], true);
    assert_eq!(json["email"], "test@example.com");
    assert_eq!(json["message"], "Hello, World!");
    assert_eq!(json["service"], "rust");
}

#[tokio::test]
async fn test_contact_endpoint_invalid_json() {
    let app = create_router();

    let request = Request::builder()
        .uri("/contact")
        .method("POST")
        .header("Content-Type", "application/json")
        .body(Body::from("invalid json"))
        .unwrap();

    let response = app.oneshot(request).await.unwrap();

    // Should return 400 Bad Request for invalid JSON
    assert_eq!(response.status(), StatusCode::BAD_REQUEST);
}

#[tokio::test]
async fn test_contact_endpoint_missing_fields() {
    let app = create_router();

    let payload = json!({
        "email": "test@example.com"
        // missing "message" field
    });

    let request = Request::builder()
        .uri("/contact")
        .method("POST")
        .header("Content-Type", "application/json")
        .body(Body::from(serde_json::to_string(&payload).unwrap()))
        .unwrap();

    let response = app.oneshot(request).await.unwrap();

    // Should return 422 Unprocessable Entity for missing required fields
    assert_eq!(response.status(), StatusCode::UNPROCESSABLE_ENTITY);
}

#[tokio::test]
async fn test_not_found_endpoint() {
    let app = create_router();

    let request = Request::builder()
        .uri("/nonexistent")
        .body(Body::empty())
        .unwrap();

    let response = app.oneshot(request).await.unwrap();

    assert_eq!(response.status(), StatusCode::NOT_FOUND);
}
