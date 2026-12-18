
import React, { useEffect, useState } from "react";

import {
    getAllEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee
} from "./services/employeeServices";

import EmployeeForm from "./EmployeeForm.jsx";

function App() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [editEmployee, setEditEmployee] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDepartment, setSelectedDepartment] = useState("All");

    // Load Employees
    useEffect(() => {
        const loadEmployees = async () => {
            try {
                const data = await getAllEmployees();
                setEmployees(data);
                setError("");
            } catch (err) {
                setError("Unable to load employees. Please try again.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadEmployees();
    }, []);

    // Get Unique Departments
    const departments = [
        ...new Set(
            employees
                .map((employee) => employee.department?.trim())
                .filter(Boolean)
        )
    ].sort();

    // Dashboard Statistics
    const totalEmployees = employees.length;

    const totalDepartments = departments.length;

    const activeEmployees = employees.filter(
        (employee) => employee.status === "Active"
    ).length;

    const newEmployees = employees.filter((employee) => {
        if (!employee.createdAt) return false;

        const joiningDate = new Date(employee.createdAt);

        if (Number.isNaN(joiningDate.getTime())) return false;

        const today = new Date();
        const thirtyDaysAgo = new Date();

        thirtyDaysAgo.setDate(today.getDate() - 30);

        return joiningDate >= thirtyDaysAgo && joiningDate <= today;
    }).length;

    // Search and Department Filter
    const filteredEmployees = employees.filter((employee) => {
        const search = searchTerm.trim().toLowerCase();

        const fullName =
            `${employee.firstName || ""} ${employee.lastName || ""}`
                .toLowerCase();

        const email = (employee.email || "").toLowerCase();

        const matchesSearch =
            fullName.includes(search) || email.includes(search);

        const matchesDepartment =
            selectedDepartment === "All" ||
            employee.department?.trim() === selectedDepartment;

        return matchesSearch && matchesDepartment;
    });

    // Add Employee
    const handleAddEmployee = async (employee) => {
        try {
            const savedEmployee = await createEmployee(employee);

            setEmployees((previous) => [
                ...previous,
                savedEmployee
            ]);

            setShowForm(false);
            setError("");
        } catch (err) {
            setError(
                "Unable to save employee. Please check the details and try again."
            );
            console.error(err);
        }
    };

    // Update Employee
    const handleUpdateEmployee = async (employee) => {
        try {
            const updatedEmployee = await updateEmployee(
                editEmployee.id,
                employee
            );

            setEmployees((previous) =>
                previous.map((item) =>
                    item.id === updatedEmployee.id
                        ? updatedEmployee
                        : item
                )
            );

            setEditEmployee(null);
            setError("");
        } catch (err) {
            setError("Unable to update employee. Please try again.");
            console.error(err);
        }
    };

    // Delete Employee
    const handleDeleteEmployee = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) return;

        try {
            await deleteEmployee(id);

            setEmployees((previous) =>
                previous.filter((employee) => employee.id !== id)
            );

            if (selectedEmployee?.id === id) {
                setSelectedEmployee(null);
            }

            setError("");
            alert("Employee deleted successfully!");
        } catch (err) {
            setError("Unable to delete employee. Please try again.");
            console.error(err);
        }
    };

    // Close Forms
    const closeForm = () => {
        setShowForm(false);
        setEditEmployee(null);
    };

    // Open Add Form
    const openAddForm = () => {
        setEditEmployee(null);
        setShowForm(true);
        setError("");
    };

    // Open Edit Form
    const openEditForm = (employee) => {
        setShowForm(false);
        setEditEmployee(employee);
        setError("");
    };

    // Close Employee Details Modal
    const closeEmployeeModal = () => {
        setSelectedEmployee(null);
    };

    return (
        <div className="d-flex min-vh-100 bg-light">

            {/* Sidebar */}
            <aside
                className="sidebar bg-dark text-white p-4"
                style={{ width: "250px", flexShrink: 0 }}
            >
                <h4 className="fw-bold mb-5">
                    <i className="bi bi-buildings me-2 text-primary"></i>
                    EMS Portal
                </h4>

                <small className="text-secondary fw-bold">
                    MAIN MENU
                </small>

                <div className="bg-primary rounded p-3 mt-3 mb-3">
                    <i className="bi bi-grid me-2"></i>
                    Dashboard
                </div>

                <div className="p-3 text-white-50">
                    <i className="bi bi-people me-2"></i>
                    Employees
                </div>

                <div className="p-3 text-white-50">
                    <i className="bi bi-diagram-3 me-2"></i>
                    Departments
                </div>

                <div className="p-3 text-white-50">
                    <i className="bi bi-bar-chart me-2"></i>
                    Reports
                </div>

                <hr className="border-secondary my-4" />

                <small className="text-secondary fw-bold">
                    PREFERENCES
                </small>

                <div className="p-3 text-white-50 mt-2">
                    <i className="bi bi-gear me-2"></i>
                    Settings
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow-1">

                {/* Navbar */}
                <nav className="navbar bg-white shadow-sm px-4 py-3">
                    <h5 className="fw-semibold mb-0">
                        Dashboard
                    </h5>

                    <span className="text-secondary">
                        <i className="bi bi-person-circle me-2"></i>
                        Admin
                    </span>
                </nav>

                <div className="dashboard-content p-4">

                    {/* Welcome Section */}
                    <h3 className="fw-bold mb-1">
                        Welcome Back, Admin!
                    </h3>

                    <p className="text-secondary">
                        Here's what's happening with your organization.
                    </p>

                    {/* Dashboard Statistics */}
                    <div className="row g-4 mt-2">

                        <div className="col-sm-6 col-xl-3">
                            <div className="card border-0 shadow-sm p-3 h-100">
                                <div className="d-flex justify-content-between">
                                    <span className="text-secondary">
                                        Total Employees
                                    </span>
                                    <i className="bi bi-people fs-4 text-primary"></i>
                                </div>

                                <h2 className="fw-bold mt-3">
                                    {totalEmployees}
                                </h2>

                                <small className="text-secondary">
                                    Employee records
                                </small>
                            </div>
                        </div>

                        <div className="col-sm-6 col-xl-3">
                            <div className="card border-0 shadow-sm p-3 h-100">
                                <div className="d-flex justify-content-between">
                                    <span className="text-secondary">
                                        Departments
                                    </span>
                                    <i className="bi bi-diagram-3 fs-4 text-success"></i>
                                </div>

                                <h2 className="fw-bold mt-3">
                                    {totalDepartments}
                                </h2>

                                <small className="text-secondary">
                                    Unique departments
                                </small>
                            </div>
                        </div>

                        <div className="col-sm-6 col-xl-3">
                            <div className="card border-0 shadow-sm p-3 h-100">
                                <div className="d-flex justify-content-between">
                                    <span className="text-secondary">
                                        New Employees
                                    </span>
                                    <i className="bi bi-person-plus fs-4 text-warning"></i>
                                </div>

                                <h2 className="fw-bold mt-3">
                                    {newEmployees}
                                </h2>

                                <small className="text-secondary">
                                    Joined in last 30 days
                                </small>
                            </div>
                        </div>

                        <div className="col-sm-6 col-xl-3">
                            <div className="card border-0 shadow-sm p-3 h-100">
                                <div className="d-flex justify-content-between">
                                    <span className="text-secondary">
                                        Active Employees
                                    </span>
                                    <i className="bi bi-person-check fs-4 text-success"></i>
                                </div>

                                <h2 className="fw-bold mt-3">
                                    {activeEmployees}
                                </h2>

                                <small className="text-secondary">
                                    Currently active
                                </small>
                            </div>
                        </div>

                    </div>

                    {/* Error Message */}
                    {error && (
                        <div
                            className="alert alert-danger mt-4"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}

                    {/* Add Employee Form */}
                    {showForm && (
                        <EmployeeForm
                            onSave={handleAddEmployee}
                            onCancel={closeForm}
                        />
                    )}

                    {/* Edit Employee Form */}
                    {editEmployee && (
                        <EmployeeForm
                            key={editEmployee.id}
                            initialData={editEmployee}
                            onSave={handleUpdateEmployee}
                            onCancel={closeForm}
                        />
                    )}

                    {/* Employee Management */}
                    <div className="card border-0 shadow-sm mt-4">

                        <div className="card-body p-4">

                            {/* Heading and Add Button */}
                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                                <div>
                                    <h5 className="fw-bold mb-1">
                                        Employee Management
                                    </h5>

                                    <small className="text-secondary">
                                        Manage your organization's employees
                                    </small>
                                </div>

                                <button
                                    className="btn btn-primary"
                                    onClick={openAddForm}
                                >
                                    <i className="bi bi-plus-lg me-2"></i>
                                    Add Employee
                                </button>

                            </div>

                            {/* Search and Department Filter */}
                            <div className="row g-3 mb-4">

                                <div className="col-md-6">
                                    <div className="input-group">

                                        <span className="input-group-text bg-white">
                                            <i className="bi bi-search"></i>
                                        </span>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Search by name or email..."
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                        />

                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <select
                                        className="form-select"
                                        value={selectedDepartment}
                                        onChange={(e) =>
                                            setSelectedDepartment(e.target.value)
                                        }
                                    >
                                        <option value="All">
                                            All Departments
                                        </option>

                                        {departments.map((department) => (
                                            <option
                                                key={department}
                                                value={department}
                                            >
                                                {department}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                            </div>

                            {/* Employee Table */}
                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-light">
                                        <tr>
                                            <th>Employee</th>
                                            <th>Department</th>
                                            <th>Job Title</th>
                                            <th>Email</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {loading ? (
                                            <tr>
                                                <td
                                                    colSpan="6"
                                                    className="text-center py-5"
                                                >
                                                    <div className="spinner-border text-primary"></div>

                                                    <p className="mt-2 mb-0">
                                                        Loading employees...
                                                    </p>
                                                </td>
                                            </tr>
                                        ) : filteredEmployees.length === 0 ? (
                                            <tr>
                                                <td
                                                    colSpan="6"
                                                    className="text-center text-secondary py-5"
                                                >
                                                    <i className="bi bi-inbox fs-2 d-block mb-2"></i>

                                                    {searchTerm || selectedDepartment !== "All"
                                                        ? "No matching employees found."
                                                        : "No employees found. Add your first employee!"}
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredEmployees.map((employee) => (
                                                <tr key={employee.id}>

                                                    <td className="fw-semibold">
                                                        {employee.firstName}{" "}
                                                        {employee.lastName}
                                                    </td>

                                                    <td>
                                                        {employee.department || "-"}
                                                    </td>

                                                    <td>
                                                        {employee.jobTitle || "-"}
                                                    </td>

                                                    <td>
                                                        {employee.email}
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={`badge rounded-pill ${
                                                                employee.status === "Active"
                                                                    ? "bg-success-subtle text-success"
                                                                    : "bg-secondary-subtle text-secondary"
                                                            }`}
                                                        >
                                                            {employee.status || "N/A"}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <div className="d-flex gap-2">

                                                            <button
                                                                className="btn btn-sm btn-outline-primary"
                                                                title="View Employee"
                                                                onClick={() =>
                                                                    setSelectedEmployee(employee)
                                                                }
                                                            >
                                                                <i className="bi bi-eye"></i>
                                                            </button>

                                                            <button
                                                                className="btn btn-sm btn-outline-success"
                                                                title="Edit Employee"
                                                                onClick={() =>
                                                                    openEditForm(employee)
                                                                }
                                                            >
                                                                <i className="bi bi-pencil"></i>
                                                            </button>

                                                            <button
                                                                className="btn btn-sm btn-outline-danger"
                                                                title="Delete Employee"
                                                                onClick={() =>
                                                                    handleDeleteEmployee(employee.id)
                                                                }
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                            </button>

                                                        </div>
                                                    </td>

                                                </tr>
                                            ))
                                        )}

                                    </tbody>

                                </table>

                            </div>

                            {/* Table Footer */}
                            <div className="text-secondary small mt-3">
                                Showing {filteredEmployees.length} of{" "}
                                {employees.length} employees
                            </div>

                        </div>
                    </div>

                </div>
            </main>

            {/* Employee Details Modal */}
            {selectedEmployee && (
                <div
                    className="modal d-block"
                    style={{
                        backgroundColor: "rgba(0,0,0,0.5)",
                        zIndex: 1050
                    }}
                    onClick={closeEmployeeModal}
                >
                    <div
                        className="modal-dialog modal-dialog-centered"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-content border-0 shadow">

                            <div className="modal-header">
                                <h5 className="modal-title fw-bold">
                                    Employee Details
                                </h5>

                                <button
                                    className="btn-close"
                                    onClick={closeEmployeeModal}
                                ></button>
                            </div>

                            <div className="modal-body">

                                <p>
                                    <strong>Employee ID:</strong>{" "}
                                    {selectedEmployee.id}
                                </p>

                                <p>
                                    <strong>Name:</strong>{" "}
                                    {selectedEmployee.firstName}{" "}
                                    {selectedEmployee.lastName}
                                </p>

                                <p>
                                    <strong>Email:</strong>{" "}
                                    {selectedEmployee.email}
                                </p>

                                <p>
                                    <strong>Department:</strong>{" "}
                                    {selectedEmployee.department}
                                </p>

                                <p>
                                    <strong>Job Title:</strong>{" "}
                                    {selectedEmployee.jobTitle}
                                </p>

                                <p>
                                    <strong>Salary:</strong>{" "}
                                    ₹{selectedEmployee.salary}
                                </p>

                                <p>
                                    <strong>Status:</strong>{" "}
                                    {selectedEmployee.status || "N/A"}
                                </p>

                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={closeEmployeeModal}
                                >
                                    Close
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default App;
