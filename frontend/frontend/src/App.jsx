import { useEffect, useState } from "react";
import api from "./api";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const fetchEmployees = async () => {
    const res = await api.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <EmployeeForm
        fetchEmployees={fetchEmployees}
        editingEmployee={editingEmployee}
        clearEdit={() => setEditingEmployee(null)}
      />

      <EmployeeList
        employees={employees}
        fetchEmployees={fetchEmployees}
        onEdit={setEditingEmployee}
      />
    </div>
  );
}

export default App;