export interface ContactRequestBody {
  email: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  email: string;
  message: string;
  service: string;
}

export interface HealthResponse {
  status: string;
  service: string;
}

export interface AboutResponse {
  name: string;
  backend: string;
}
