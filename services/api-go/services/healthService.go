package services

import "api-go/models"

// GetHealth returns the health status of the service
func GetHealth() models.HealthResponse {
	return models.HealthResponse{
		Status:  "ok",
		Service: "go",
	}
}
