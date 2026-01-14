use crate::models::HealthResponse;

#[must_use]
pub fn get_health() -> HealthResponse {
    HealthResponse {
        status: "ok".to_string(),
        service: "rust".to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_get_health() {
        let response = get_health();
        assert_eq!(response.status, "ok");
        assert_eq!(response.service, "rust");
    }
}
