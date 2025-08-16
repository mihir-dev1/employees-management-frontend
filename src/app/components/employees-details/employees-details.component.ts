import { Component } from '@angular/core';
import { Employee } from '../../core/model/employee.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoreService } from '../../core/core.service';
import { Store } from '@ngxs/store';
import { SetSelectedEmployee } from '../../core/stores/actions/employees.action';
import { EmployeeState } from '../../core/stores/state/employees.state';
import { Subscribable, Subscription } from 'rxjs';

@Component({
  selector: 'app-employees-details',
  imports: [RouterLink],
  templateUrl: './employees-details.component.html',
  styleUrl: './employees-details.component.scss'
})
export class EmployeesDetailsComponent {
  employee!:Employee;
  subscribeEmp!: Subscription;

  constructor(private _route:ActivatedRoute, private _core:CoreService,private store: Store) {
    // Initialization logic can go here if needed
    this._route.params.subscribe(params => {
      const empId = params['id'];
      // Fetch employee details based on empId


      this.store.dispatch(new SetSelectedEmployee(empId));
      this.subscribeEmp = this.store.select(EmployeeState.selectedEmployee).subscribe((employee: Employee | undefined) => {
        if (employee) {
          this.employee = employee;
        }
      });

      // this.fetchEmployeeDetails(empId);
    });
  }
  fetchEmployeeDetails(empId: string) {
    // Logic to fetch employee details using empId
    // This could be a service call to get the employee data
    this._core.ajaxCall('get', `employees/${empId}`).subscribe((res: any) => {
      this.employee = res;
      console.log('Employee details fetched successfully:', this.employee);
    }, (err: any) => {
      console.error('Error fetching employee details:', err);
    });
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    this.subscribeEmp.unsubscribe()
  }
}
