package config

import (
	"fmt"
	"os"
	"strconv"
)

// Config holds application configuration
type Config struct {
	Port        int
	Host        string
	Environment string
	LogLevel    string
}

// LoadFromEnv loads configuration from environment variables
func LoadFromEnv() (*Config, error) {
	port, err := getEnvInt("PORT", 4000)
	if err != nil {
		return nil, fmt.Errorf("invalid PORT: %w", err)
	}

	if port <= 0 || port > 65535 {
		return nil, fmt.Errorf("PORT must be between 1 and 65535, got %d", port)
	}

	host := getEnvString("HOST", "0.0.0.0")
	environment := getEnvString("ENVIRONMENT", "development")
	logLevel := getEnvString("LOG_LEVEL", "info")

	return &Config{
		Port:        port,
		Host:        host,
		Environment: environment,
		LogLevel:    logLevel,
	}, nil
}

// IsProduction returns true if the environment is production
func (c *Config) IsProduction() bool {
	return c.Environment == "production"
}

// IsDevelopment returns true if the environment is development
func (c *Config) IsDevelopment() bool {
	return c.Environment == "development"
}

// GetAddress returns the formatted address string
func (c *Config) GetAddress() string {
	return fmt.Sprintf("%s:%d", c.Host, c.Port)
}

// Helper functions
func getEnvString(key, defaultValue string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return defaultValue
}

func getEnvInt(key string, defaultValue int) (int, error) {
	if value := os.Getenv(key); value != "" {
		parsed, err := strconv.Atoi(value)
		if err != nil {
			return 0, err
		}
		return parsed, nil
	}
	return defaultValue, nil
}
