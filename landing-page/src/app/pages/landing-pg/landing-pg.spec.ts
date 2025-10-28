import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingPg } from './landing-pg';

describe('LandingPg', () => {
  let component: LandingPg;
  let fixture: ComponentFixture<LandingPg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LandingPg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
