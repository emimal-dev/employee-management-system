
const API_URL = "https://employee-management-system-backend-dml6.onrender.com/api/employees";

// GET - Fetch all employees
export const getAllEmployees = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch employees");
    }

    return await response.json();
};

// POST - Create new employee
export const createEmployee = async (employee) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    if (!response.ok) {
        throw new Error("Failed to create employee");
    }

    return await response.json();
};

// PUT - Update existing employee
export const updateEmployee = async (id, employee) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    if (!response.ok) {
        throw new Error("Failed to update employee");
    }

    return await response.json();
};

// DELETE - Delete employee
export const deleteEmployee = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete employee");
    }

    return await response.text();
};
