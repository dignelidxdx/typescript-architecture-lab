module "app" {
  source = "../../modules/app"

  image        = var.app_image
  container_name = "architecture-lab-api"
  host_port    = var.app_port
  container_port = 80
  network_name = "architecture-lab"

  depends_on = [docker_network.dev]
}

module "database" {
  source = "../../modules/database"

  container_name = "architecture-lab-db"
  host_port      = var.postgres_port
  network_name   = "architecture-lab"

  depends_on = [docker_network.dev]
}

module "mailpit" {
  source = "../../modules/mailpit"

  container_name = "architecture-lab-mailpit"
  host_port      = var.mailpit_port
  network_name   = "architecture-lab"

  depends_on = [docker_network.dev]
}
