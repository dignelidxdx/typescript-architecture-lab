variable "container_name" {
  type = string
}

variable "host_port" {
  type = number
}

variable "network_name" {
  type = string
}

resource "docker_image" "postgres" {
  name = "postgres:16-alpine"
}

resource "docker_container" "postgres" {
  name  = var.container_name
  image = docker_image.postgres.image_id

  env = [
    "POSTGRES_USER=architecture",
    "POSTGRES_PASSWORD=architecture",
    "POSTGRES_DB=architecture",
  ]

  ports {
    internal = 5432
    external = var.host_port
  }

  networks_advanced {
    name = var.network_name
  }
}
