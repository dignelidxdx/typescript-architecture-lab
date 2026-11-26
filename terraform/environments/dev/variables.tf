variable "app_image" {
  description = "Container image used by the local application service."
  type        = string
  default     = "nginx:latest"
}

variable "app_port" {
  description = "Host port exposed by the application service."
  type        = number
  default     = 8080
}

variable "postgres_port" {
  description = "Host port exposed by PostgreSQL."
  type        = number
  default     = 5434
}

variable "mailpit_port" {
  description = "Host port exposed by the Mailpit web interface."
  type        = number
  default     = 8026
}
