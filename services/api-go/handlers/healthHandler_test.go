package handlers

import (
	"api-go/models"
	"api-go/services"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestHealthHandler(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/health", nil)
	w := httptest.NewRecorder()

	HealthHandler(w, req)

	res := w.Result()
	defer res.Body.Close()

	if res.StatusCode != http.StatusOK {
		t.Errorf("Expected status code %d, got %d", http.StatusOK, res.StatusCode)
	}

	if res.Header.Get("Content-Type") != "application/json" {
		t.Errorf("Expected Content-Type application/json, got %s", res.Header.Get("Content-Type"))
	}

	var response models.HealthResponse
	if err := json.NewDecoder(res.Body).Decode(&response); err != nil {
		t.Fatalf("Failed to decode response: %v", err)
	}

	expected := services.GetHealth()
	if response.Status != expected.Status {
		t.Errorf("Expected status %s, got %s", expected.Status, response.Status)
	}

	if response.Service != expected.Service {
		t.Errorf("Expected service %s, got %s", expected.Service, response.Service)
	}
}
