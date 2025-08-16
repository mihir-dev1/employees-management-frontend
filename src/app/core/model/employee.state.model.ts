import { Employee } from "./employee.model";

export class EmployeeStateModel {
  employees!: Employee[];
  employeesLoad: boolean = false;
  selectedEmployee?: Employee; // Optional property to hold the selected employee
  // You can add more properties as needed
}
