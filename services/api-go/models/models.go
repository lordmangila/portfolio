package models

// HealthResponse represents the health check response
type HealthResponse struct {
	Status  string `json:"status"`
	Service string `json:"service"`
}

// AboutResponse represents the about endpoint response
type AboutResponse struct {
	Name    string `json:"name"`
	Backend string `json:"backend"`
}

// ContactRequestBody represents the contact request payload
type ContactRequestBody struct {
	Email   string `json:"email"`
	Message string `json:"message"`
}

// ContactResponse represents the contact endpoint response
type ContactResponse struct {
	Success bool   `json:"success"`
	Email   string `json:"email"`
	Message string `json:"message"`
	Service string `json:"service"`
}
