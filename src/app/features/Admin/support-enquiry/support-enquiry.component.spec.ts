import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportEnquiryComponent } from './support-enquiry.component';

describe('SupportEnquiryComponent', () => {
  let component: SupportEnquiryComponent;
  let fixture: ComponentFixture<SupportEnquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SupportEnquiryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SupportEnquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
