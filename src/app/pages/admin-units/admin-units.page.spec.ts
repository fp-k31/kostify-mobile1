import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminUnitsPage } from './admin-units.page';

describe('AdminUnitsPage', () => {
  let component: AdminUnitsPage;
  let fixture: ComponentFixture<AdminUnitsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminUnitsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
