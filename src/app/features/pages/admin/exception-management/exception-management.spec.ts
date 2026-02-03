import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExceptionManagement } from './exception-management';

describe('ExceptionManagement', () => {
  let component: ExceptionManagement;
  let fixture: ComponentFixture<ExceptionManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExceptionManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExceptionManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
