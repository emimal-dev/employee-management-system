
import React, { useState } from "react";

function EmployeeForm({ onSave, onCancel, initialData }) {
    const [formData, setFormData] = useState({
        firstName: initialData?.firstName || "",
        lastName: initialData?.lastName || "",
        email: initialData?.email || "",
        department: initialData?.department || "",
        jobTitle: initialData?.jobTitle || "",
        salary: initialData?.salary ?? ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const isEditing = Boolean(initialData);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (Number(formData.salary) < 0) {
            alert("Salary cannot be negative.");
            return;
        }

        setIsSubmitting(true);

        try {
            await onSave({
                ...formData,
                salary: Number(formData.salary)
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card shadow-sm border-0 mt-4">
            <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h5 className="fw-bold mb-1">
                            {isEditing ? "Edit Employee" : "Add New Employee"}
                        </h5>
                        <small className="text-muted">
                            Enter employee information below
                        </small>
                    </div>

                    <button
                        type="button"
                        className="btn btn-light"
                        onClick={onCancel}
                    >
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="row g-3">

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                First Name *
                            </label>
                            <input
                                type="text"
                                name="firstName"
                                className="form-control"
                                placeholder="Enter first name"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Last Name *
                            </label>
                            <input
                                type="text"
                                name="lastName"
                                className="form-control"
                                placeholder="Enter last name"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Email Address *
                            </label>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="example@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Department *
                            </label>
                            <select
                                name="department"
                                className="form-select"
                                value={formData.department}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Department</option>
                                <option value="IT">IT</option>
                                <option value="HR">HR</option>
                                <option value="Finance">Finance</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Sales">Sales</option>
                                <option value="Operations">Operations</option>
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Job Title *
                            </label>
                            <input
                                type="text"
                                name="jobTitle"
                                className="form-control"
                                placeholder="Enter job title"
                                value={formData.jobTitle}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">
                                Salary *
                            </label>
                            <input
                                type="number"
                                name="salary"
                                className="form-control"
                                placeholder="Enter salary"
                                min="0"
                                step="0.01"
                                value={formData.salary}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <button
                            type="button"
                            className="btn btn-outline-secondary px-4"
                            onClick={onCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn btn-primary px-4"
                            disabled={isSubmitting}
                        >
                            <i className={`bi ${isSubmitting ? "bi-hourglass-split" : "bi-check-circle"} me-2`}></i>
                            {isSubmitting
                                ? "Saving..."
                                : isEditing
                                    ? "Update Employee"
                                    : "Save Employee"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default EmployeeForm;
