export type EmployeeStatus = "aktiv" | "krank" | "urlaub" | "elternzeit" | "inaktiv";
export type ContractType = "Vollzeit" | "Teilzeit" | "Minijob" | "Werkstudent" | "Praktikum" | "Befristet";
export type Department = "Engineering" | "People & Culture" | "Produkt" | "Design" | "Vertrieb" | "Marketing" | "Finance";
export type AbsenceType = "Urlaub" | "Krank" | "Elternzeit" | "Sonderurlaub" | "Homeoffice";
export type AbsenceStatus = "ausstehend" | "genehmigt" | "aktiv" | "abgelehnt";

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  department: Department;
  status: EmployeeStatus;
  startDate: string;
  birthDate: string;
  gender: string;
  contractType: ContractType;
  manager: string;
  salary: number;
  iban: string;
  taxClass: string;
  vacationDays: number;
  location: string;
  initials: string;
  avatarColor: string;
}

export interface Absence {
  id: string;
  employeeId: string;
  employeeName: string;
  type: AbsenceType;
  from: string;
  to: string;
  days: number;
  status: AbsenceStatus;
  avatarColor: string;
  initials: string;
}

export interface TimeEntry {
  id: string;
  date: string;
  start: string;
  end: string;
  breakMin: number;
  totalMinutes: number;
  project: string;
  note: string;
}
