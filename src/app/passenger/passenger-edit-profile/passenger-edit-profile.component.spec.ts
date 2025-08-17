import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassengerEditProfileComponent } from './passenger-edit-profile.component';

describe('PassengerEditProfileComponent', () => {
  let component: PassengerEditProfileComponent;
  let fixture: ComponentFixture<PassengerEditProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PassengerEditProfileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassengerEditProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
