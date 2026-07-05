import { useEffect, useState } from "react";
import api from "../api";

function EmployeeForm({ fetchEmployees, editingEmployee, clearEdit }) {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    if (editingEmployee) {
      setEmployee(editingEmployee);
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingEmployee) {
      await api.put(`/employees/${editingEmployee.id}`, employee);
      clearEdit();
    } else {
      await api.post("/employees", employee);
    }

    fetchEmployees();

    setEmployee({
      name: "",
      email: "",
      department: "",
    });
  };

  return (
    <div className="form-container">
      <h2>{editingEmployee ? "Update Employee" : "Add Employee"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
        />

        <button className="save-btn">
          {editingEmployee ? "Update" : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;