package services

import (
	"api-go/models"
	"testing"
)

func TestGetHealth(t *testing.T) {
	result := GetHealth()

	expected := models.HealthResponse{
		Status:  "ok",
		Service: "go",
	}

	if result.Status != expected.Status {
		t.Errorf("Expected status %s, got %s", expected.Status, result.Status)
	}

	if result.Service != expected.Service {
		t.Errorf("Expected service %s, got %s", expected.Service, result.Service)
	}
}
