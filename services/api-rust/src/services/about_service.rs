use crate::models::AboutResponse;

#[must_use]
pub fn get_about() -> AboutResponse {
    AboutResponse {
        name: "Your Name".to_string(),
        backend: "Rust (Axum)".to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_get_about() {
        let response = get_about();
        assert_eq!(response.name, "Your Name");
        assert_eq!(response.backend, "Rust (Axum)");
    }
}
