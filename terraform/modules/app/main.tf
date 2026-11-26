variable "image" {
  type = string
}

variable "container_name" {
  type = string
}

variable "host_port" {
  type = number
}

variable "container_port" {
  type = number
}

variable "network_name" {
  type = string
}

resource "docker_image" "app" {
  name = var.image
}

resource "docker_container" "app" {
  name  = var.container_name
  image = docker_image.app.image_id

  ports {
    internal = var.container_port
    external = var.host_port
  }

  networks_advanced {
    name = var.network_name
  }
}
