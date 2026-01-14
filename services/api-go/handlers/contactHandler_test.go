package handlers

import (
	"api-go/models"
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestContactHandler(t *testing.T) {
	testCases := []struct {
		name           string
		requestBody    models.ContactRequestBody
		expectedStatus int
		validateFunc   func(t *testing.T, response models.ContactResponse)
	}{
		{
			name: "valid contact request",
			requestBody: models.ContactRequestBody{
				Email:   "test@example.com",
				Message: "Hello, this is a test message",
			},
			expectedStatus: http.StatusOK,
			validateFunc: func(t *testing.T, response models.ContactResponse) {
				if !response.Success {
					t.Error("Expected success to be true")
				}
				if response.Email != "test@example.com" {
					t.Errorf("Expected email test@example.com, got %s", response.Email)
				}
				if response.Message != "Hello, this is a test message" {
					t.Errorf("Expected message 'Hello, this is a test message', got %s", response.Message)
				}
			},
		},
		{
			name: "empty email",
			requestBody: models.ContactRequestBody{
				Email:   "",
				Message: "Test message",
			},
			expectedStatus: http.StatusBadRequest,
			validateFunc: func(t *testing.T, response models.ContactResponse) {
				// Validation error - handler returns 400
			},
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			bodyBytes, err := json.Marshal(tc.requestBody)
			if err != nil {
				t.Fatalf("Failed to marshal request body: %v", err)
			}

			req := httptest.NewRequest(http.MethodPost, "/contact", bytes.NewBuffer(bodyBytes))
			req.Header.Set("Content-Type", "application/json")
			w := httptest.NewRecorder()

			ContactHandler(w, req)

			res := w.Result()
			defer res.Body.Close()

			if res.StatusCode != tc.expectedStatus {
				t.Errorf("Expected status code %d, got %d", tc.expectedStatus, res.StatusCode)
			}

			if res.StatusCode == http.StatusOK {
				if res.Header.Get("Content-Type") != "application/json" {
					t.Errorf("Expected Content-Type application/json, got %s", res.Header.Get("Content-Type"))
				}

				var response models.ContactResponse
				if err := json.NewDecoder(res.Body).Decode(&response); err != nil {
					t.Fatalf("Failed to decode response: %v", err)
				}

				tc.validateFunc(t, response)
			}
		})
	}
}

func TestContactHandler_InvalidJSON(t *testing.T) {
	req := httptest.NewRequest(http.MethodPost, "/contact", bytes.NewBufferString("invalid json"))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()

	ContactHandler(w, req)

	res := w.Result()
	defer res.Body.Close()

	if res.StatusCode != http.StatusBadRequest {
		t.Errorf("Expected status code %d, got %d", http.StatusBadRequest, res.StatusCode)
	}
}
