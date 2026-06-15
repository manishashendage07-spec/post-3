import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetConmfirmationComponent } from './get-confirmation.component';

describe('GetConmfirmationComponent', () => {
  let component: GetConmfirmationComponent;
  let fixture: ComponentFixture<GetConmfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetConmfirmationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetConmfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
