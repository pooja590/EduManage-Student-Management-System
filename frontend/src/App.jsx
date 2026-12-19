
import StudentForm from './components/StudentForm';
import { useEffect, useState } from 'react';

import API from './services/api';
import './App.css';

function App() {

    const [students, setStudents] = useState([]);
    const [totalStudents, setTotalStudents] = useState(0);

    const [search, setSearch] = useState('');
    const [department, setDepartment] = useState('');
    const [status, setStatus] = useState('');

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const fetchStudents = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await API.get('students/', {
                params: {
                    search: search || undefined,
                    department: department || undefined,
                    status: status || undefined,
                    page: page,
                },
            });

            // Django REST Framework pagination response
            setStudents(response.data.results);
            setTotalStudents(response.data.count);

            setTotalPages(
                Math.ceil(response.data.count / 10)
            );

        } catch (error) {
            console.error('API Error:', error);

            setError(
                'Unable to fetch student records. Please check your backend server.'
            );

        } finally {
            setLoading(false);
        }
    };

    const handleAddStudent = async (studentData) => {
    try {
        setSaving(true);
        setFormError('');
        setSuccessMessage('');

        await API.post('students/', studentData);

        setShowForm(false);
        setSuccessMessage('Student added successfully!');

        setSearch('');
        setDepartment('');
        setStatus('');
        setPage(1);

        await fetchStudents();

    } catch (error) {
        const errors = error.response?.data;

        if (errors && typeof errors === 'object') {
            const messages = Object.entries(errors)
                .map(([field, messages]) =>
                    `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`
                );

            setFormError(messages.join(' | '));
        } else {
            setFormError('Unable to add student. Please check your backend.');
        }
    } finally {
        setSaving(false);
    }
};
    const handleEditStudent = async (studentData) => {
    try {
        setSaving(true);
        setFormError('');
        setSuccessMessage('');

        await API.put(
            `students/${editingStudent.id}/`,
            studentData
        );

        setShowForm(false);
        setEditingStudent(null);
        setSuccessMessage('Student updated successfully!');

        await fetchStudents();

    } catch (error) {
        const errors = error.response?.data;

        if (errors && typeof errors === 'object') {
            const messages = Object.entries(errors).map(
                ([field, messages]) =>
                    `${field}: ${Array.isArray(messages)
                        ? messages.join(', ')
                        : messages}`
            );

            setFormError(messages.join(' | '));
        } else {
            setFormError('Unable to update student.');
        }
    } finally {
        setSaving(false);
    }
};
    const handleDeleteStudent = async (studentId) => {
    const confirmDelete = window.confirm(
        'Are you sure you want to delete this student?'
    );

    if (!confirmDelete) {
        return;
    }

    try {
        setError('');
        setSuccessMessage('');

        await API.delete(`students/${studentId}/`);

        setSuccessMessage('Student deleted successfully!');

        await fetchStudents();

    } catch (error) {
        setError('Unable to delete student. Please try again.');
    }
};

    useEffect(() => {
        fetchStudents();
    }, [search, department, status, page]);

    const activeStudents = students.filter(
        student => student.status === 'Active'
    ).length;

    const inactiveStudents = students.filter(
        student => student.status === 'Inactive'
    ).length;

    return (
        <div className="app-container">

            {/* Sidebar */}
            <aside className="sidebar">

                <div className="brand">
                    <i className="bi bi-mortarboard-fill"></i>
                    <span>EduManage</span>
                </div>

                <p className="menu-heading">MAIN MENU</p>

                <nav>
                    <a href="#" className="nav-link active">
                        <i className="bi bi-grid"></i>
                        Dashboard
                    </a>

                    <a href="#students" className="nav-link">
                        <i className="bi bi-people"></i>
                        Students
                    </a>
                </nav>

                <div className="sidebar-footer">
                    <i className="bi bi-gear"></i>
                    Settings
                </div>

            </aside>

            {/* Main Content */}
            <main className="main-content">

                <header className="topbar">

                    <div>
                        <h4>Dashboard</h4>
                        <p>Welcome to EduManage Student Portal</p>
                    </div>

                    <div className="profile">
                        <i className="bi bi-bell"></i>
                        <div className="avatar">AD</div>
                        <span>Admin</span>
                    </div>

                </header>

                <section className="dashboard-content">

                    {/* Welcome Banner */}
                    <div className="welcome-banner">

                        <div>
                            <h2>Welcome to EduManage!</h2>

                            <p>
                                Manage student records and academic
                                information from one place.
                            </p>
                        </div>

                        <i className="bi bi-mortarboard-fill"></i>

                    </div>

                    {/* Statistics */}
                    <div className="section-heading">
                        <div>
                            <h5>Overview</h5>
                            <p>Student statistics at a glance</p>
                        </div>
                    </div>

                    <div className="stats-grid">

                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <i className="bi bi-people-fill"></i>
                            </div>

                            <p>Total Students</p>
                            <h3>{totalStudents}</h3>
                            <small>All registered students</small>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon green">
                                <i className="bi bi-person-check-fill"></i>
                            </div>

                            <p>Active Students</p>
                            <h3>{activeStudents}</h3>
                            <small>On current page</small>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon orange">
                                <i className="bi bi-person-dash-fill"></i>
                            </div>

                            <p>Inactive Students</p>
                            <h3>{inactiveStudents}</h3>
                            <small>On current page</small>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon purple">
                                <i className="bi bi-building"></i>
                            </div>

                            <p>Departments</p>
                            <h3>5</h3>
                            <small>Available departments</small>
                        </div>

                    </div>

                    {/* Student Records */}
                    
                   <section className="students-section" id="students">

                        <div className="students-header d-flex justify-content-between align-items-center">

                           <div>
                              <h5>Student Records</h5>
                              <p>Manage and view registered students</p>
                           </div>

                           <button
                             type="button"
                             className="btn btn-primary"
                            onClick={() => setShowForm(true)}
                            >
                                + Add Student
                            </button>
                        </div>
                        {showForm && (
                           <StudentForm
                              onSubmit={editingStudent ? handleEditStudent : handleAddStudent}
                              onCancel={() => {
                                 setShowForm(false);
                                 setEditingStudent(null);
                              }}
                              loading={saving}
                              initialData={editingStudent}
                              isEditing={Boolean(editingStudent)}
                            />
                        )}
                  

                        {/* Search and Filters */}
                        <div className="row g-3 mb-4">

                            <div className="col-md-4">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search name, email or roll number..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setPage(1);
                                    }}
                                />
                            </div>

                            <div className="col-md-4">
                                <select
                                    className="form-select"
                                    value={department}
                                    onChange={(e) => {
                                        setDepartment(e.target.value);
                                        setPage(1);
                                    }}
                                >
                                    <option value="">All Departments</option>
                                    <option value="Computer Engineering">
                                        Computer Engineering
                                    </option>
                                    <option value="Information Technology">
                                        Information Technology
                                    </option>
                                    <option value="Mechanical Engineering">
                                        Mechanical Engineering
                                    </option>
                                    <option value="Civil Engineering">
                                        Civil Engineering
                                    </option>
                                    <option value="Electronics">
                                        Electronics
                                    </option>
                                </select>
                            </div>

                            <div className="col-md-4">
                                <select
                                    className="form-select"
                                    value={status}
                                    onChange={(e) => {
                                        setStatus(e.target.value);
                                        setPage(1);
                                    }}
                                >
                                    <option value="">All Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>

                        </div>

                        {/* Loading */}
                        {loading && (
                            <div className="text-center p-4">
                                <div className="spinner-border text-primary"></div>
                                <p className="mt-2">Loading students...</p>
                            </div>
                        )}

                        {/* Error */}
                        {error && (
                            <div className="alert alert-danger">
                                {error}

                                <button
                                    className="btn btn-sm btn-outline-danger ms-3"
                                    onClick={fetchStudents}
                                >
                                    Retry
                                </button>
                            </div>
                        )}

                        {/* Student Table */}
                        {!loading && !error && (

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-light">
                                        <tr>
                                            <th>Roll No.</th>
                                            <th>Student Name</th>
                                            <th>Email</th>
                                            <th>Department</th>
                                            <th>Phone</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {students.length > 0 ? (

                                            students.map((student) => (

                                                <tr key={student.id}>

                                                    <td>
                                                        <strong>
                                                            {student.roll_number}
                                                        </strong>
                                                    </td>

                                                    <td>
                                                        {student.first_name}{' '}
                                                        {student.last_name}
                                                    </td>

                                                    <td>{student.email}</td>

                                                    <td>{student.department}</td>

                                                    <td>{student.phone}</td>

                                                    <td>
                                                        <span
                                                            className={`badge ${
                                                                student.status === 'Active'
                                                                    ? 'bg-success'
                                                                    : 'bg-secondary'
                                                            }`}
                                                        >
                                                            {student.status}
                                                        </span>
                                                    </td>
                                                    {/* Actions column */}
                                                    <td>
                                                          <button
                                                             type="button"
                                                             className="btn btn-sm btn-outline-primary"
                                                             onClick={() => {
                                                                setEditingStudent(student);
                                                                setFormError('');
                                                                setSuccessMessage('');
                                                                setShowForm(true);
                                                            }}
                                                          >
                                                             <i className="bi bi-pencil-square"></i> Edit
                                                          </button>

                                                          {/* Delete Button */}
                                                          <button
                                                              type="button"
                                                              className="btn btn-sm btn-outline-danger ms-2"
                                                              onClick={() => handleDeleteStudent(student.id)}
                                                            >
                                                            <i className="bi bi-trash"></i> Delete
                                                          </button>
                                                     </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>
                                                <td colSpan="6">
                                                    <div className="empty-state">
                                                        <i className="bi bi-people"></i>

                                                        <h5>No Students Found</h5>

                                                        <p>
                                                            Try changing your search
                                                            or filter options.
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>

                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                        {/* Pagination */}
                        {!loading && !error && totalPages > 1 && (

                            <div className="d-flex justify-content-between align-items-center mt-3">

                                <span>
                                    Page {page} of {totalPages}
                                </span>

                                <div className="d-flex gap-2">

                                    <button
                                        className="btn btn-outline-primary"
                                        disabled={page === 1}
                                        onClick={() => setPage(page - 1)}
                                    >
                                        Previous
                                    </button>

                                    <button
                                        className="btn btn-primary"
                                        disabled={page === totalPages}
                                        onClick={() => setPage(page + 1)}
                                    >
                                        Next
                                    </button>

                                </div>

                            </div>

                        )}

                    </section>

                </section>

            </main>

        </div>
    );
}

export default App;
