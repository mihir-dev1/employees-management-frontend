import { Action, select, Selector, State, StateContext } from '@ngxs/store';
import { EmployeeStateModel } from '../../model/employee.state.model';
import { inject, Injectable } from '@angular/core';
import { AddEmployee, DeleteEmployee, GetEmployee, SetSelectedEmployee, UpdateEmployee } from '../actions/employees.action';
// import { EmailValidator } from '@angular/forms';
import { CoreService } from '../../core.service';
// import { Employee } from '../../model/employee.model';
import { tap } from 'rxjs/operators';

@State<EmployeeStateModel>({
  name: 'employees',
  defaults: {
    employees: [],
    employeesLoad: false,
    selectedEmployee: undefined, // Initialize selected employee as undefined
  },
})
@Injectable()
export class EmployeeState {
  private _core = inject(CoreService);

  // Get Employee list from state
  @Selector()
  static employeesList(state: EmployeeStateModel) {
    return state.employees;
  }

  // Get loaded employees info
  @Selector()
  static employeesLoaded(state: EmployeeStateModel) {
    return state.employeesLoad;
  }

  // Get selected employee
  @Selector()
  static selectedEmployee(state: EmployeeStateModel) {
    return state.selectedEmployee;
  }

  // Get all employees
  @Action(GetEmployee)
  getEmployeeList({ getState, setState }: StateContext<EmployeeStateModel>) {
    return this._core.ajaxCall('get', 'employees').pipe(
      tap((res: any) => {
        const state = getState();
        setState({
          ...state,
          employees: res,
          employeesLoad: true, // Set to true after loading employees
        });
      })
    );
  }

  // Set selected employee
  @Action(SetSelectedEmployee)
  setSelectedEmployee(
    { getState, setState }: StateContext<EmployeeStateModel>,
    { id }: SetSelectedEmployee
  ) {
    const state = getState();
    const selectedEmployee = state.employees.find((emp) => emp._id === id);
    console.log(selectedEmployee,'selectedEmployee.....');
    if(selectedEmployee) {
     return setState({
        ...state,
        selectedEmployee: selectedEmployee || undefined, // Set to undefined if not found
      });
    } else {
     return  this._core.ajaxCall('get', `employees/${id}`).pipe(tap(
        (res: any) => {
          setState({
            ...state,
            selectedEmployee: res || undefined, // Set to undefined if not found
          });
        }
       ))
    }
  }

  // Add new employee
  @Action(AddEmployee)
  addEmployee(
    { getState, patchState }: StateContext<EmployeeStateModel>,
    { payload }: AddEmployee
  ) {
    return this._core.ajaxCall('post', 'employees', payload).pipe(
      tap((res: any) => {
        const state = getState();
        patchState({
          ...state,
          employees: [...state.employees, res],
        });
      })
    );
  }

  // Update employee
  @Action(UpdateEmployee)
  updateEmployee(
    { getState, setState }: StateContext<EmployeeStateModel>,
    { payload }: UpdateEmployee
  ) {
    return this._core.ajaxCall('put', `employees/${payload.id}`, payload.employee).pipe(
      tap((res: any) => {
        const state = getState();
        const employees = state.employees.map(emp =>
          emp._id === payload.id ? res : emp
        );
        setState({
          ...state,
          employees: employees,
        });
      })
    );
  }

  // delete employee
  @Action(DeleteEmployee)
  deleteEmployee(
    { getState, setState }: StateContext<EmployeeStateModel>,
    { id }: DeleteEmployee
  ) {
    // return console.log(id,'id`');
    return this._core.ajaxCall('delete', `employees/${id}`).pipe(
      tap(() => {
        const state = getState();
        const filteredEmployees = state.employees.filter(emp => emp._id !== id);
        setState({
          ...state,
          employees: filteredEmployees,
        });
      })
    );
  }
}
