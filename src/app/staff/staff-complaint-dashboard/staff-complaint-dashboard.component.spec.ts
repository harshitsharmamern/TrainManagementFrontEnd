import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffComplaintDashboardComponent } from './staff-complaint-dashboard.component';

describe('StaffComplaintDashboardComponent', () => {
  let component: StaffComplaintDashboardComponent;
  let fixture: ComponentFixture<StaffComplaintDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffComplaintDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaffComplaintDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
