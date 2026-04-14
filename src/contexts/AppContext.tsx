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
import {
  INITIAL_EMPLOYEES,
  INITIAL_ABSENCES,
  INITIAL_TIME_ENTRIES,
} from "@/lib/initialData";

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T) {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

interface AppContextValue {
  employees: Employee[];
  absences: Absence[];
  timeEntries: TimeEntry[];
  addEmployee: (emp: Omit<Employee, "id">) => Employee;
  updateAbsenceStatus: (id: string, status: Absence["status"]) => void;
  addAbsence: (absence: Omit<Absence, "id">) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(() =>
    load("hr_employees", INITIAL_EMPLOYEES)
  );
  const [absences, setAbsences] = useState<Absence[]>(() =>
    load("hr_absences", INITIAL_ABSENCES)
  );
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>(() =>
    load("hr_time_entries", INITIAL_TIME_ENTRIES)
  );

  useEffect(() => { save("hr_employees", employees); }, [employees]);
  useEffect(() => { save("hr_absences", absences); }, [absences]);
  useEffect(() => { save("hr_time_entries", timeEntries); }, [timeEntries]);

  const addEmployee = useCallback((data: Omit<Employee, "id">): Employee => {
    const emp: Employee = { ...data, id: crypto.randomUUID() };
    setEmployees((prev) => [...prev, emp]);
    return emp;
  }, []);

  const updateAbsenceStatus = useCallback(
    (id: string, status: Absence["status"]) => {
      setAbsences((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
    },
    []
  );

  const addAbsence = useCallback((data: Omit<Absence, "id">) => {
    const absence: Absence = { ...data, id: crypto.randomUUID() };
    setAbsences((prev) => [...prev, absence]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        employees,
        absences,
        timeEntries,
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
