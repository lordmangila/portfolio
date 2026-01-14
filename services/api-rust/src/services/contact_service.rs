use crate::models::{ContactRequest, ContactResponse};

#[must_use]
pub fn create_contact(data: ContactRequest) -> ContactResponse {
    ContactResponse {
        success: true,
        email: data.email,
        message: data.message,
        service: "rust".to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_create_contact() {
        let request = ContactRequest {
            email: "test@example.com".to_string(),
            message: "Hello, World!".to_string(),
        };

        let response = create_contact(request);

        assert_eq!(response.success, true);
        assert_eq!(response.email, "test@example.com");
        assert_eq!(response.message, "Hello, World!");
        assert_eq!(response.service, "rust");
    }

    #[test]
    fn test_create_contact_preserves_data() {
        let request = ContactRequest {
            email: "user@test.com".to_string(),
            message: "Test message".to_string(),
        };

        let response = create_contact(request);

        assert!(response.success);
        assert_eq!(response.email, "user@test.com");
        assert_eq!(response.message, "Test message");
        assert_eq!(response.service, "rust");
    }
}
