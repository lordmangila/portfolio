package handlers

import (
	"api-go/models"
	"api-go/services"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestAboutHandler(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/about", nil)
	w := httptest.NewRecorder()

	AboutHandler(w, req)

	res := w.Result()
	defer res.Body.Close()

	if res.StatusCode != http.StatusOK {
		t.Errorf("Expected status code %d, got %d", http.StatusOK, res.StatusCode)
	}

	if res.Header.Get("Content-Type") != "application/json" {
		t.Errorf("Expected Content-Type application/json, got %s", res.Header.Get("Content-Type"))
	}

	var response models.AboutResponse
	if err := json.NewDecoder(res.Body).Decode(&response); err != nil {
		t.Fatalf("Failed to decode response: %v", err)
	}

	expected := services.GetAbout()
	if response.Name != expected.Name {
		t.Errorf("Expected name %s, got %s", expected.Name, response.Name)
	}

	if response.Backend != expected.Backend {
		t.Errorf("Expected backend %s, got %s", expected.Backend, response.Backend)
	}
}
