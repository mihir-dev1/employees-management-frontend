export interface Employee {
  _id?: string; // Optional for new employees
  name: string;
  position: string;
  department: string;
  salary: number | string; // Allowing string for flexibility in salary format
}
