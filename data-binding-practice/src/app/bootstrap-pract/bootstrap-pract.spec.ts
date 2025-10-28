import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BootstrapPract } from './bootstrap-pract';

describe('BootstrapPract', () => {
  let component: BootstrapPract;
  let fixture: ComponentFixture<BootstrapPract>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BootstrapPract]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BootstrapPract);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
