package services

import (
	"api-go/models"
	"testing"
)

func TestCreateContact(t *testing.T) {
	testCases := []struct {
		name     string
		input    models.ContactRequestBody
		expected models.ContactResponse
	}{
		{
			name: "valid contact request",
			input: models.ContactRequestBody{
				Email:   "test@example.com",
				Message: "Hello, this is a test message",
			},
			expected: models.ContactResponse{
				Success: true,
				Email:   "test@example.com",
				Message: "Hello, this is a test message",
				Service: "go",
			},
		},
		{
			name: "empty email",
			input: models.ContactRequestBody{
				Email:   "",
				Message: "Test message",
			},
			expected: models.ContactResponse{
				Success: true,
				Email:   "",
				Message: "Test message",
				Service: "go",
			},
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			result := CreateContact(tc.input)

			if result.Success != tc.expected.Success {
				t.Errorf("Expected success %v, got %v", tc.expected.Success, result.Success)
			}

			if result.Email != tc.expected.Email {
				t.Errorf("Expected email %s, got %s", tc.expected.Email, result.Email)
			}

			if result.Message != tc.expected.Message {
				t.Errorf("Expected message %s, got %s", tc.expected.Message, result.Message)
			}

			if result.Service != tc.expected.Service {
				t.Errorf("Expected service %s, got %s", tc.expected.Service, result.Service)
			}
		})
	}
}
