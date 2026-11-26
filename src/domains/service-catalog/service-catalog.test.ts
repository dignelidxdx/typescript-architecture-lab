import { describe, expect, it } from 'vitest';

import { ServiceCatalog, ServiceNotFoundError } from './service-catalog.js';

describe('service catalog bounded context', () => {
  it('returns ownership and runbook details for a registered service', () => {
    const catalog = new ServiceCatalog([
      {
        id: 'payments-api',
        ownerTeam: 'payments-team',
        criticality: 'critical',
        runbook: 'restart-payments',
      },
    ]);

    expect(catalog.findById('payments-api')).toEqual({
      id: 'payments-api',
      ownerTeam: 'payments-team',
      criticality: 'critical',
      runbook: 'restart-payments',
    });
  });

  it('rejects unknown services instead of returning incomplete ownership data', () => {
    const catalog = new ServiceCatalog();

    expect(() => catalog.findById('unknown-service')).toThrow(ServiceNotFoundError);
  });
});
