use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct HealthResponse {
    pub status: String,
    pub service: String,
}

#[derive(Serialize, Deserialize, Debug, Clone)]
pub struct AboutResponse {
    pub name: String,
    pub backend: String,
}

use validator::Validate;

#[derive(Deserialize, Debug, Clone, Validate)]
pub struct ContactRequest {
    #[validate(email)]
    pub email: String,
    #[validate(length(
        min = 1,
        max = 5000,
        message = "Message must be between 1 and 5000 characters"
    ))]
    pub message: String,
}

#[derive(Serialize, Debug, Clone)]
pub struct ContactResponse {
    pub success: bool,
    pub email: String,
    pub message: String,
    pub service: String,
}
