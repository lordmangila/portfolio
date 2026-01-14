package services

import (
	"api-go/models"
	"testing"
)

func TestGetAbout(t *testing.T) {
	result := GetAbout()

	expected := models.AboutResponse{
		Name:    "Your Name",
		Backend: "Go (chi)",
	}

	if result.Name != expected.Name {
		t.Errorf("Expected name %s, got %s", expected.Name, result.Name)
	}

	if result.Backend != expected.Backend {
		t.Errorf("Expected backend %s, got %s", expected.Backend, result.Backend)
	}
}
