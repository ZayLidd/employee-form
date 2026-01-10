import "./App.css";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

const STORAGE_KEY = "employees";

function App() {
  const [employees, setEmployees] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    setEmployees((prev) => [...prev, employee]);
  };

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((e) => e.EmployeeId !== id));
  };

  return (
    <BrowserRouter>
      <div className="page">
        <div className="container">
          <EmployeeForm onAddEmployee={addEmployee} />

          <Routes>
            <Route
              path="/"
              element={
                <EmployeeList employees={employees} onDelete={deleteEmployee} />
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
