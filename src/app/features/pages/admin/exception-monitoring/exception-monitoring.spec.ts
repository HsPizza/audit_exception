import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpectionMonitoring } from './exception-monitoring';

describe('ExpectionMonitoring', () => {
  let component: ExpectionMonitoring;
  let fixture: ComponentFixture<ExpectionMonitoring>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpectionMonitoring],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpectionMonitoring);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
