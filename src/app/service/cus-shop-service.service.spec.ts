import { TestBed } from '@angular/core/testing';

import { CusShopServiceService } from './cus-shop-service.service';

describe('CusShopServiceService', () => {
  let service: CusShopServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CusShopServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
