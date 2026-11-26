export type ServiceCriticality = 'low' | 'high' | 'critical';

export interface ServiceDefinition {
  readonly id: string;
  readonly ownerTeam: string;
  readonly criticality: ServiceCriticality;
  readonly runbook: string;
}

export class ServiceNotFoundError extends Error {
  constructor(serviceId: string) {
    super(`Service not found: ${serviceId}`);
    this.name = 'ServiceNotFoundError';
  }
}

export class ServiceCatalog {
  private readonly services: ReadonlyMap<string, ServiceDefinition>;

  constructor(definitions: readonly ServiceDefinition[] = []) {
    this.services = new Map(definitions.map((service) => [service.id, service]));
  }

  findById(serviceId: string): ServiceDefinition {
    const service = this.services.get(serviceId);
    if (!service) throw new ServiceNotFoundError(serviceId);
    return service;
  }
}
