"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Employee, Absence, TimeEntry } from "@/lib/types";
import { supabase } from "@/lib/supabase";

// ── DB row → TypeScript mappers ──────────────────────────────────────────────

function mapEmployee(row: Record<string, unknown>): Employee {
  return {
    id: row.id as string,
    firstName: row.first_name as string,
    lastName: row.last_name as string,
    email: row.email as string,
    phone: (row.phone as string) ?? "",
    role: (row.role as string) ?? "",
    department: row.department as Employee["department"],
    status: row.status as Employee["status"],
    startDate: (row.start_date as string) ?? "",
    birthDate: (row.birth_date as string) ?? "",
    gender: (row.gender as string) ?? "",
    contractType: (row.contract_type as Employee["contractType"]) ?? "Vollzeit",
    manager: (row.manager as string) ?? "",
    salary: (row.salary as number) ?? 0,
    iban: (row.iban as string) ?? "",
    taxClass: (row.tax_class as string) ?? "",
    vacationDays: (row.vacation_days as number) ?? 30,
    location: (row.location as string) ?? "",
    initials: (row.initials as string) ?? "",
    avatarColor: (row.avatar_color as string) ?? "bg-slate-500",
  };
}

function mapAbsence(row: Record<string, unknown>): Absence {
  return {
    id: row.id as string,
    employeeId: row.employee_id as string,
    employeeName: row.employee_name as string,
    type: row.type as Absence["type"],
    from: row.from_date as string,
    to: row.to_date as string,
    days: row.days as number,
    status: row.status as Absence["status"],
    avatarColor: (row.avatar_color as string) ?? "bg-slate-500",
    initials: (row.initials as string) ?? "",
  };
}

function mapTimeEntry(row: Record<string, unknown>): TimeEntry {
  return {
    id: row.id as string,
    date: row.date as string,
    start: row.start_time as string,
    end: row.end_time as string,
    breakMin: row.break_min as number,
    totalMinutes: row.total_minutes as number,
    project: row.project as string,
    note: row.note as string,
  };
}

// ── Context types ─────────────────────────────────────────────────────────────

interface AppContextValue {
  employees: Employee[];
  absences: Absence[];
  timeEntries: TimeEntry[];
  loading: boolean;
  addEmployee: (emp: Omit<Employee, "id">) => Promise<Employee>;
  updateAbsenceStatus: (id: string, status: Absence["status"]) => Promise<void>;
  addAbsence: (absence: Omit<Absence, "id">) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

// ── Provider ──────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      const [empRes, absRes, teRes] = await Promise.all([
        supabase.from("employees").select("*").order("first_name"),
        supabase.from("absences").select("*").order("created_at"),
        supabase.from("time_entries").select("*").order("created_at"),
      ]);
      if (empRes.data) setEmployees(empRes.data.map(mapEmployee));
      if (absRes.data) setAbsences(absRes.data.map(mapAbsence));
      if (teRes.data) setTimeEntries(teRes.data.map(mapTimeEntry));
      setLoading(false);
    }
    fetchAll();
  }, []);

  const addEmployee = useCallback(async (data: Omit<Employee, "id">): Promise<Employee> => {
    const { data: row, error } = await supabase
      .from("employees")
      .insert({
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        role: data.role,
        department: data.department,
        status: data.status,
        start_date: data.startDate || null,
        birth_date: data.birthDate || null,
        gender: data.gender,
        contract_type: data.contractType,
        manager: data.manager,
        salary: data.salary,
        iban: data.iban,
        tax_class: data.taxClass,
        vacation_days: data.vacationDays,
        location: data.location,
        initials: data.initials,
        avatar_color: data.avatarColor,
      })
      .select()
      .single();

    if (error || !row) throw new Error(error?.message ?? "Insert failed");
    const emp = mapEmployee(row as Record<string, unknown>);
    setEmployees((prev) => [...prev, emp]);
    return emp;
  }, []);

  const updateAbsenceStatus = useCallback(async (id: string, status: Absence["status"]) => {
    const { error } = await supabase
      .from("absences")
      .update({ status })
      .eq("id", id);
    if (error) throw new Error(error.message);
    setAbsences((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  }, []);

  const addAbsence = useCallback(async (data: Omit<Absence, "id">) => {
    const { data: row, error } = await supabase
      .from("absences")
      .insert({
        employee_id: data.employeeId,
        employee_name: data.employeeName,
        type: data.type,
        from_date: data.from,
        to_date: data.to,
        days: data.days,
        status: data.status,
        avatar_color: data.avatarColor,
        initials: data.initials,
      })
      .select()
      .single();
    if (error || !row) throw new Error(error?.message ?? "Insert failed");
    setAbsences((prev) => [...prev, mapAbsence(row as Record<string, unknown>)]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        employees,
        absences,
        timeEntries,
        loading,
        addEmployee,
        updateAbsenceStatus,
        addAbsence,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
