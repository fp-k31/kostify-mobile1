import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminMaintenancesPage } from './admin-maintenances.page';

describe('AdminMaintenancesPage', () => {
  let component: AdminMaintenancesPage;
  let fixture: ComponentFixture<AdminMaintenancesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminMaintenancesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
