package routes

import (
	"api-go/models"
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/go-chi/chi/v5"
)

func TestRegisterAllRoutes(t *testing.T) {
	r := chi.NewRouter()
	RegisterAllRoutes(r)

	testCases := []struct {
		name           string
		method         string
		path           string
		body           interface{}
		expectedStatus int
	}{
		{
			name:           "health endpoint",
			method:         http.MethodGet,
			path:           "/health",
			expectedStatus: http.StatusOK,
		},
		{
			name:           "about endpoint",
			method:         http.MethodGet,
			path:           "/about",
			expectedStatus: http.StatusOK,
		},
		{
			name:   "contact endpoint",
			method: http.MethodPost,
			path:   "/contact",
			body: models.ContactRequestBody{
				Email:   "test@example.com",
				Message: "Test message",
			},
			expectedStatus: http.StatusOK,
		},
	}

	for _, tc := range testCases {
		t.Run(tc.name, func(t *testing.T) {
			var req *http.Request
			var err error

			if tc.body != nil {
				bodyBytes, marshalErr := json.Marshal(tc.body)
				if marshalErr != nil {
					t.Fatalf("Failed to marshal body: %v", marshalErr)
				}
				req, err = http.NewRequest(tc.method, tc.path, bytes.NewBuffer(bodyBytes))
				req.Header.Set("Content-Type", "application/json")
			} else {
				req, err = http.NewRequest(tc.method, tc.path, nil)
			}

			if err != nil {
				t.Fatalf("Failed to create request: %v", err)
			}

			w := httptest.NewRecorder()
			r.ServeHTTP(w, req)

			if w.Code != tc.expectedStatus {
				t.Errorf("Expected status code %d, got %d", tc.expectedStatus, w.Code)
			}
		})
	}
}
