import api from "../api";

function EmployeeList({ employees, fetchEmployees, onEdit }) {
  const deleteEmployee = async (id) => {
    if (window.confirm("Delete this employee?")) {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    }
  };

  return (
    <div className="table-container">
      <h2>Employee List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => onEdit(emp)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;