import { Employee } from "../../model/employee.model";

export class AddEmployee {
  static readonly type = '[Employee] Add Employee';
  constructor(public payload: Employee ) {}
}

export class GetEmployee {
   static readonly type = '[Employee] Get Employee List';
}

export class SetSelectedEmployee {
   static readonly type = '[Employee] Set Employee List';
  constructor(public id: string) {}

}

export class UpdateEmployee {
  static readonly type = '[Employee] Update Employee';
  constructor(public payload: { id: string; employee: Employee }) {}
}

export class DeleteEmployee {
  static readonly type = '[Employee] Delete Employee';
  constructor(public id: string) {}
}


// onAddEmployee() {
//   new AddEmployee(this.employeeForm.value);
// }

// getEmployeeList() {
//   return this._core.ajaxCall('get', 'employees');
// }

// updateEmployee(id: number, employee: Employee) {
//   return this._core.ajaxCall('put', `employees/${id}`, employee);
// }

// deleteEmployee(id: string) {
//   return this._core.ajaxCall('delete', `employees/${id}`);
// }
