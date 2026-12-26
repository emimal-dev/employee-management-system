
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
    const [activePage, setActivePage] = useState("Dashboard");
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

    // Departments
    const departments = [
        ...new Set(
            employees
                .map((employee) => employee.department?.trim())
                .filter(Boolean)
        )
    ].sort();

    // Statistics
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

    // Search and Filter
    const filteredEmployees = employees.filter((employee) => {
        const search = searchTerm.trim().toLowerCase();

        const fullName =
            `${employee.firstName || ""} ${employee.lastName || ""}`.toLowerCase();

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
            setEmployees((previous) => [...previous, savedEmployee]);
            setShowForm(false);
            setError("");
        } catch (err) {
            setError("Unable to save employee. Please check the details.");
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
                    item.id === updatedEmployee.id ? updatedEmployee : item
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

    const closeForm = () => {
        setShowForm(false);
        setEditEmployee(null);
    };

    const openAddForm = () => {
        setEditEmployee(null);
        setShowForm(true);
        setError("");
    };

    const openEditForm = (employee) => {
        setShowForm(false);
        setEditEmployee(employee);
        setError("");
    };

    const closeEmployeeModal = () => {
        setSelectedEmployee(null);
    };

    // Sidebar Menu
    const menuItems = [
        { name: "Dashboard", icon: "bi-grid" },
        { name: "Employees", icon: "bi-people" },
        { name: "Departments", icon: "bi-diagram-3" },
        { name: "Reports", icon: "bi-bar-chart" },
        { name: "Settings", icon: "bi-gear" }
    ];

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

                <small className="text-secondary fw-bold">MAIN MENU</small>

                {menuItems.slice(0, 4).map((item) => (
                    <button
                        key={item.name}
                        type="button"
                        onClick={() => {
                            setActivePage(item.name);
                            closeForm();
                            setSelectedEmployee(null);
                        }}
                        className={`btn w-100 text-start p-3 mt-2 ${
                            activePage === item.name
                                ? "btn-primary"
                                : "text-white-50"
                        }`}
                    >
                        <i className={`bi ${item.icon} me-2`}></i>
                        {item.name}
                    </button>
                ))}

                <hr className="border-secondary my-4" />

                <small className="text-secondary fw-bold">PREFERENCES</small>

                <button
                    type="button"
                    onClick={() => {
                        setActivePage("Settings");
                        closeForm();
                        setSelectedEmployee(null);
                    }}
                    className={`btn w-100 text-start p-3 mt-2 ${
                        activePage === "Settings"
                            ? "btn-primary"
                            : "text-white-50"
                    }`}
                >
                    <i className="bi bi-gear me-2"></i>
                    Settings
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-grow-1">

                {/* Navbar */}
                <nav className="navbar bg-white shadow-sm px-4 py-3">
                    <h5 className="fw-semibold mb-0">{activePage}</h5>

                    <span className="text-secondary">
                        <i className="bi bi-person-circle me-2"></i>
                        Admin
                    </span>
                </nav>

                <div className="dashboard-content p-4">

                    {/* Error */}
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    {/* Dashboard */}
                    {activePage === "Dashboard" && (
                        <>
                            <h3 className="fw-bold mb-1">
                                Welcome Back, Admin!
                            </h3>

                            <p className="text-secondary">
                                Here's what's happening with your organization.
                            </p>

                            <div className="row g-4 mt-2">
                                {[
                                    ["Total Employees", totalEmployees, "bi-people", "primary"],
                                    ["Departments", totalDepartments, "bi-diagram-3", "success"],
                                    ["New Employees", newEmployees, "bi-person-plus", "warning"],
                                    ["Active Employees", activeEmployees, "bi-person-check", "success"]
                                ].map(([label, value, icon, color]) => (
                                    <div className="col-sm-6 col-xl-3" key={label}>
                                        <div className="card border-0 shadow-sm p-3 h-100">
                                            <div className="d-flex justify-content-between">
                                                <span className="text-secondary">{label}</span>
                                                <i className={`bi ${icon} fs-4 text-${color}`}></i>
                                            </div>
                                            <h2 className="fw-bold mt-3">{value}</h2>
                                            <small className="text-secondary">
                                                {label === "New Employees"
                                                    ? "Joined in last 30 days"
                                                    : "Organization overview"}
                                            </small>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="card border-0 shadow-sm mt-4">
                                <div className="card-body p-4">
                                    <h5 className="fw-bold">Quick Overview</h5>
                                    <p className="text-secondary mb-3">
                                        Manage your employees and organization details.
                                    </p>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setActivePage("Employees")}
                                    >
                                        View Employees
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Employees */}
                    {activePage === "Employees" && (
                        <>
                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                                <div>
                                    <h3 className="fw-bold">Employee Management</h3>
                                    <p className="text-secondary">
                                        Manage your organization's employees.
                                    </p>
                                </div>

                                <button className="btn btn-primary" onClick={openAddForm}>
                                    <i className="bi bi-plus-lg me-2"></i>
                                    Add Employee
                                </button>
                            </div>

                            {showForm && (
                                <EmployeeForm
                                    onSave={handleAddEmployee}
                                    onCancel={closeForm}
                                />
                            )}

                            {editEmployee && (
                                <EmployeeForm
                                    key={editEmployee.id}
                                    initialData={editEmployee}
                                    onSave={handleUpdateEmployee}
                                    onCancel={closeForm}
                                />
                            )}

                            <div className="card border-0 shadow-sm">
                                <div className="card-body p-4">
                                    <div className="row g-3 mb-4">
                                        <div className="col-md-6">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Search by name or email..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <select
                                                className="form-select"
                                                value={selectedDepartment}
                                                onChange={(e) => setSelectedDepartment(e.target.value)}
                                            >
                                                <option value="All">All Departments</option>
                                                {departments.map((department) => (
                                                    <option key={department} value={department}>
                                                        {department}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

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
                                                        <td colSpan="6" className="text-center py-5">
                                                            <div className="spinner-border text-primary"></div>
                                                            <p className="mt-2 mb-0">Loading employees...</p>
                                                        </td>
                                                    </tr>
                                                ) : filteredEmployees.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="6" className="text-center text-secondary py-5">
                                                            No employees found.
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    filteredEmployees.map((employee) => (
                                                        <tr key={employee.id}>
                                                            <td className="fw-semibold">
                                                                {employee.firstName} {employee.lastName}
                                                            </td>
                                                            <td>{employee.department || "-"}</td>
                                                            <td>{employee.jobTitle || "-"}</td>
                                                            <td>{employee.email}</td>
                                                            <td>
                                                                <span className={`badge rounded-pill ${
                                                                    employee.status === "Active"
                                                                        ? "bg-success-subtle text-success"
                                                                        : "bg-secondary-subtle text-secondary"
                                                                }`}>
                                                                    {employee.status || "N/A"}
                                                                </span>
                                                            </td>
                                                            <td>
                                                                <div className="d-flex gap-2">
                                                                    <button
                                                                        className="btn btn-sm btn-outline-primary"
                                                                        title="View Employee"
                                                                        onClick={() => setSelectedEmployee(employee)}
                                                                    >
                                                                        <i className="bi bi-eye"></i>
                                                                    </button>

                                                                    <button
                                                                        className="btn btn-sm btn-outline-success"
                                                                        title="Edit Employee"
                                                                        onClick={() => openEditForm(employee)}
                                                                    >
                                                                        <i className="bi bi-pencil"></i>
                                                                    </button>

                                                                    <button
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        title="Delete Employee"
                                                                        onClick={() => handleDeleteEmployee(employee.id)}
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

                                    <small className="text-secondary">
                                        Showing {filteredEmployees.length} of {employees.length} employees
                                    </small>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Departments */}
                    {activePage === "Departments" && (
                        <>
                            <h3 className="fw-bold mb-2">Departments</h3>
                            <p className="text-secondary">
                                Employees grouped by department.
                            </p>

                            <div className="row g-4 mt-2">
                                {departments.length === 0 ? (
                                    <div className="col-12 text-secondary">
                                        No departments available.
                                    </div>
                                ) : departments.map((department) => {
                                    const count = employees.filter(
                                        (employee) => employee.department?.trim() === department
                                    ).length;

                                    return (
                                        <div className="col-md-4" key={department}>
                                            <div className="card border-0 shadow-sm p-4 h-100">
                                                <i className="bi bi-diagram-3 fs-2 text-primary"></i>
                                                <h5 className="fw-bold mt-3">{department}</h5>
                                                <p className="text-secondary mb-0">
                                                    {count} Employees
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {/* Reports */}
                    {activePage === "Reports" && (
                        <>
                            <h3 className="fw-bold mb-2">Employee Reports</h3>
                            <p className="text-secondary">
                                Organization employee summary.
                            </p>

                            <div className="row g-4 mt-3">
                                <div className="col-md-4">
                                    <div className="card border-0 shadow-sm p-4">
                                        <h6 className="text-secondary">Total Employees</h6>
                                        <h2 className="fw-bold">{totalEmployees}</h2>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="card border-0 shadow-sm p-4">
                                        <h6 className="text-secondary">Active Employees</h6>
                                        <h2 className="fw-bold text-success">{activeEmployees}</h2>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="card border-0 shadow-sm p-4">
                                        <h6 className="text-secondary">Departments</h6>
                                        <h2 className="fw-bold">{totalDepartments}</h2>
                                    </div>
                                </div>
                            </div>

                            <div className="card border-0 shadow-sm mt-4">
                                <div className="card-body p-4">
                                    <h5 className="fw-bold mb-3">Department-wise Report</h5>

                                    {departments.length === 0 ? (
                                        <p className="text-secondary">No report data available.</p>
                                    ) : departments.map((department) => (
                                        <div key={department} className="d-flex justify-content-between border-bottom py-3">
                                            <span>{department}</span>
                                            <strong>
                                                {employees.filter(
                                                    (employee) => employee.department?.trim() === department
                                                ).length}
                                            </strong>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {/* Settings */}
                    {activePage === "Settings" && (
                        <>
                            <h3 className="fw-bold mb-2">Settings</h3>
                            <p className="text-secondary">
                                Application information.
                            </p>

                            <div className="card border-0 shadow-sm mt-4">
                                <div className="card-body p-4">
                                    <h5 className="fw-bold mb-3">Profile Information</h5>
                                    <p><strong>Username:</strong> Admin</p>
                                    <p><strong>Application:</strong> Employee Management System</p>
                                    <p><strong>Frontend:</strong> React.js</p>
                                    <p><strong>Backend:</strong> Spring Boot</p>
                                    <p className="mb-0"><strong>Database:</strong> MySQL</p>
                                </div>
                            </div>
                        </>
                    )}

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
                                <p><strong>Employee ID:</strong> {selectedEmployee.id}</p>
                                <p>
                                    <strong>Name:</strong>{" "}
                                    {selectedEmployee.firstName} {selectedEmployee.lastName}
                                </p>
                                <p><strong>Email:</strong> {selectedEmployee.email}</p>
                                <p><strong>Department:</strong> {selectedEmployee.department}</p>
                                <p><strong>Job Title:</strong> {selectedEmployee.jobTitle}</p>
                                <p><strong>Salary:</strong> ₹{selectedEmployee.salary}</p>
                                <p><strong>Status:</strong> {selectedEmployee.status || "N/A"}</p>
                            </div>

                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={closeEmployeeModal}>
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
