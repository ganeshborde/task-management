import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { userSettingGuardGuard } from './user-setting-guard-guard';

describe('userSettingGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => userSettingGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
