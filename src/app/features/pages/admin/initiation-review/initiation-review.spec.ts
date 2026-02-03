import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntiationReview } from './initiation-review';

describe('IntiationReview', () => {
  let component: IntiationReview;
  let fixture: ComponentFixture<IntiationReview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntiationReview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntiationReview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
