import { Routes } from '@angular/router';
import { EmployeeComponent } from './components/employee/employee.component';
import { EmployeesDetailsComponent } from './components/employees-details/employees-details.component';
import { Comp1Component } from './components/comp1/comp1.component';
import { Comp2Component } from './components/comp2/comp2.component';

export const routes: Routes = [
  {
    path:'',
    component:EmployeeComponent
  },
  {
    path:'employee/:id',
    component:EmployeesDetailsComponent
  },
  {
    path:'comp1',
    component:Comp1Component
  },
  {
    path:'comp2',
    component:Comp2Component
  }
];
