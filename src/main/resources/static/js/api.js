// ========== API Service Layer ==========
// All fetch() calls to the backend REST API

const API_BASE = '/api';

// ========== HEADERS HELPERS ==========
function getHeaders() {
    return { 'Content-Type': 'application/json' };
}

// ========== API RESPONSE HANDLER ==========
async function handleResponse(response) {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (errorData.errors) {
            const msgs = Object.entries(errorData.errors)
                .map(([field, msg]) => `${field}: ${msg}`)
                .join('\n');
            throw new Error(msgs);
        }
        throw new Error(errorData.message || 'Request failed');
    }
    return response;
}

const ApiService = {

    // ========== DEPARTMENT ENDPOINTS ==========

    getAllDepartments: async function () {
        const response = await fetch(`${API_BASE}/departments`, {
            headers: getHeaders()
        });
        await handleResponse(response);
        const data = await response.json();
        return data.content !== undefined ? data.content : data;
    },

    getDepartmentById: async function (id) {
        const response = await fetch(`${API_BASE}/departments/${id}`, {
            headers: getHeaders()
        });
        await handleResponse(response);
        return response.json();
    },

    createDepartment: async function (data) {
        const response = await fetch(`${API_BASE}/departments`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        });
        await handleResponse(response);
        return response.json();
    },

    updateDepartment: async function (id, data) {
        const response = await fetch(`${API_BASE}/departments/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        });
        await handleResponse(response);
        return response.json();
    },

    deleteDepartment: async function (id) {
        const response = await fetch(`${API_BASE}/departments/${id}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        await handleResponse(response);
        return true;
    },

    // ========== EMPLOYEE ENDPOINTS ==========

    getAllEmployees: async function (page = 0, size = 10) {
        const response = await fetch(`${API_BASE}/employees?page=${page}&size=${size}`, {
            headers: getHeaders()
        });
        await handleResponse(response);
        const data = await response.json();
        return data.content !== undefined ? data.content : data;
    },

    getEmployeeById: async function (id) {
        const response = await fetch(`${API_BASE}/employees/${id}`, {
            headers: getHeaders()
        });
        await handleResponse(response);
        return response.json();
    },

    createEmployee: async function (data) {
        const response = await fetch(`${API_BASE}/employees`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        });
        await handleResponse(response);
        return response.json();
    },

    updateEmployee: async function (id, data) {
        const response = await fetch(`${API_BASE}/employees/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(data)
        });
        await handleResponse(response);
        return response.json();
    },

    deleteEmployee: async function (id) {
        const response = await fetch(`${API_BASE}/employees/${id}`, {
            method: 'DELETE',
            headers: getHeaders()
        });
        await handleResponse(response);
        return true;
    },

    searchEmployees: async function (keyword, page = 0, size = 10) {
        const response = await fetch(`${API_BASE}/employees/search?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`, {
            headers: getHeaders()
        });
        await handleResponse(response);
        const data = await response.json();
        return data.content !== undefined ? data.content : data;
    }
};

// ========== TOAST NOTIFICATION ==========
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ========== FORMAT HELPERS ==========
function formatSalary(amount) {
    if (!amount) return '—';
    return '₹' + Number(amount).toLocaleString('en-IN');
}

function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}
