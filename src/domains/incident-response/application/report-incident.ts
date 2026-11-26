import type { Incident } from '../incident-response.js';
import type { ServiceCatalog } from '../../service-catalog/service-catalog.js';

export interface ServiceIncident extends Incident {
  readonly serviceId: string;
}

export interface IncidentAssignment {
  readonly incidentId: string;
  readonly assignedTo: string;
  readonly runbook: string;
}

export class ServiceIncidentNotFoundError extends Error {
  constructor(serviceId: string) {
    super(`Cannot report incident for unknown service: ${serviceId}`);
    this.name = 'ServiceIncidentNotFoundError';
  }
}

export class IncidentResponseService {
  constructor(private readonly serviceCatalog: Pick<ServiceCatalog, 'findById'>) {}

  report(incident: ServiceIncident): IncidentAssignment {
    try {
      const service = this.serviceCatalog.findById(incident.serviceId);
      return {
        incidentId: incident.id,
        assignedTo: service.ownerTeam,
        runbook: service.runbook,
      };
    } catch {
      throw new ServiceIncidentNotFoundError(incident.serviceId);
    }
  }
}
