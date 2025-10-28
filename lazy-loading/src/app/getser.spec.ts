import { TestBed } from '@angular/core/testing';

import { Getser } from './getser';

describe('Getser', () => {
  let service: Getser;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Getser);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
