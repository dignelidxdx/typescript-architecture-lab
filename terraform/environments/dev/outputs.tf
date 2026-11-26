output "app_url" {
  value = "http://localhost:${var.app_port}"
}

output "postgres_connection" {
  value = "postgresql://architecture:architecture@localhost:${var.postgres_port}/architecture"
}

output "mailpit_url" {
  value = "http://localhost:${var.mailpit_port}"
}
