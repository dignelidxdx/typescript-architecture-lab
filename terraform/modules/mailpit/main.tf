variable "container_name" {
  type = string
}

variable "host_port" {
  type = number
}

variable "network_name" {
  type = string
}

resource "docker_image" "mailpit" {
  name = "axllent/mailpit:v1.21"
}

resource "docker_container" "mailpit" {
  name  = var.container_name
  image = docker_image.mailpit.image_id

  ports {
    internal = 8025
    external = var.host_port
  }

  networks_advanced {
    name = var.network_name
  }
}
