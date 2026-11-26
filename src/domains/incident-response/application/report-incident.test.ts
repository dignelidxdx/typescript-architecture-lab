import { describe, expect, it } from 'vitest';

import { ServiceCatalog } from '../../service-catalog/service-catalog.js';
import {
  IncidentResponseService,
  ServiceIncidentNotFoundError,
} from './report-incident.js';

describe('incident response application flow', () => {
  it('uses the service catalog owner when assigning an incident', () => {
    const catalog = new ServiceCatalog([
      {
        id: 'payments-api',
        ownerTeam: 'payments-team',
        criticality: 'critical',
        runbook: 'restart-payments',
      },
    ]);
    const response = new IncidentResponseService(catalog);

    expect(
      response.report({
        id: 'INC-500',
        title: 'Payment outage',
        severity: 'critical',
        summary: 'Payments unavailable.',
        serviceId: 'payments-api',
      }),
    ).toEqual({
      incidentId: 'INC-500',
      assignedTo: 'payments-team',
      runbook: 'restart-payments',
    });
  });

  it('rejects incidents for services absent from the catalog', () => {
    const response = new IncidentResponseService(new ServiceCatalog());

    expect(() =>
      response.report({
        id: 'INC-501',
        title: 'Unknown failure',
        severity: 'high',
        summary: 'The affected service is unknown.',
        serviceId: 'unknown-service',
      }),
    ).toThrow(ServiceIncidentNotFoundError);
  });
});
