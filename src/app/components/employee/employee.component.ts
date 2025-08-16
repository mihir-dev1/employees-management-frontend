import { Component } from '@angular/core';
import {
  Form,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CoreService } from '../../core/core.service';
import { Employee } from '../../core/model/employee.model';
import { RouterLink } from '@angular/router';
import { Select, Store } from '@ngxs/store';
import { AddEmployee, DeleteEmployee, GetEmployee, UpdateEmployee } from '../../core/stores/actions/employees.action';
import { Observable, Subscription } from 'rxjs';
import { EmployeeState } from '../../core/stores/state/employees.state';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss',
})
export class EmployeeComponent {
  showModal = false;
  editModal = false;
  // employeeList: Employee[] = [];
  empId!: string;
  employees$!: Observable<Employee[]>; // no decorator
  employeesLoad$!: Observable<boolean>;
  subscribeLoad!: Subscription;

  empForm = new FormGroup({
    name: new FormControl('', Validators.required),
    position: new FormControl('', Validators.required),
    department: new FormControl('', Validators.required),
    salary: new FormControl('', Validators.required),
  });

  constructor(private _core: CoreService, private store: Store) {}

  ngOnInit(): void {
    this.getEmployeeFormControl();
  }

  getEmployeeFormControl() {
    this.employeesLoad$ = this.store.select(EmployeeState.employeesLoaded);
    this.subscribeLoad = this.employeesLoad$.subscribe((res) => {
      console.log('Employees loaded:', res);

      if (!res) {
        this.store.dispatch(new GetEmployee());
      }

      this.employees$ = this.store.select(EmployeeState.employeesList);
    });
  }

  editEmployee(item: any) {
    this.editModal = true;
    this.empId = item._id;
    this.empForm.patchValue({
      name: item.name,
      position: item.position,
      department: item.department,
      salary: item.salary,
    });
    // this.empForm.addControl('id', new FormControl(item.id, Validators.required));
  }
  deleteEmployee(item: any) {
    console.log(item,'item.....');
    this.store.dispatch(new DeleteEmployee(item._id));
    // this._core.ajaxCall('delete', `employees/${item._id}`).subscribe(
    //   (res: any) => {
    //     console.log('Employee deleted successfully:', res);
    //     this.getEmployeeFormControl();
    //   },
    //   (err: any) => {
    //     console.error('Error deleting employee:', err);
    //   }
    // );
  }

  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.
    // const myModal = document.getElementById('myModal') as HTMLElement;
    // const myInput = document.getElementById('myInput') as HTMLElement;
    // myModal.addEventListener('shown.bs.modal', () => {
    //   myInput.focus()
    // })
  }

  addEmployee() {
    // Logic to add an employee
    // this.openDialog();
    // console.log(this.empForm.value,'sdf');
  }

  onSubmit() {
    if (this.empForm.invalid) {
      console.error('Form is invalid');
      return;
    }
    let emp: Employee = {
      name: this.empForm.value.name ? this.empForm.value.name : '',
      position: this.empForm.value.position ? this.empForm.value.position : '',
      department: this.empForm.value.department
        ? this.empForm.value.department
        : '',
      salary: this.empForm.value.salary ? this.empForm.value.salary : 0,
    };
    if (this.editModal) {
      // emp.id = this.empForm.value.id; // Assuming id is part of the form
      // this._core.ajaxCall('put', `employees/${this.empId}`, emp).subscribe(
      //   (res: any) => {
      //     // console.log('Employee updated successfully:', res);
      //     // this.openDialog();
      //     this.getEmployeeFormControl();
      //     this.empForm.reset();
      //     this.empId = undefined;
      //     this.editModal = false;
      //   },
      //   (err: any) => {
      //     console.error('Error updating employee:', err);
      //   }
      // );
      this.store.dispatch(new UpdateEmployee({ id: this.empId ?? '', employee: emp }));
      return;
    } else {
      this.store.dispatch(new AddEmployee(emp));
      // this._core.ajaxCall('post', 'employees/', emp).subscribe(
      //   (res: any) => {
      //     console.log('Employee added successfully:', res);
      //     this.getEmployeeFormControl();
      //     // this.openDialog();
      //     this.empForm.reset();
      //   },
      //   (err: any) => {
      //     console.error('Error adding employee:', err);
      //   }
      // );
    }
  }

  openDialog() {
    // this.showModal = !this.showModal;
    // let body = document.getElementsByTagName('body')[0];
    // let modalClass = document.getElementsByClassName('fade')[0] as HTMLElement;
    // console.log(modalClass);
    // if(this.showModal) {
    //   body.classList.add('modal-open');
    //   body.style.overflow = 'hidden';
    //   body.style.paddingRight = '0px';
    //   modalClass.classList.remove('modal')
    //   modalClass.classList.add('modal-backdrop');
    //   modalClass.classList.add('fade');
    //   modalClass.classList.add('show');
    // } else {
    //   body.classList.remove('modal-open');
    //   body.style.overflow = 'unset';
    //   body.style.paddingRight = 'unset';
    //   modalClass.classList.add('modal')
    //   modalClass.classList.remove('modal-backdrop');
    //   modalClass.classList.remove('fade');
    //   modalClass.classList.remove('show');
    // }
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    this.subscribeLoad.unsubscribe();
  }
}
