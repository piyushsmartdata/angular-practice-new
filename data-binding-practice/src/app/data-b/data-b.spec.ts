import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataB } from './data-b';

describe('DataB', () => {
  let component: DataB;
  let fixture: ComponentFixture<DataB>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataB]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataB);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
