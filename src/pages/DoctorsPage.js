import React, { useState } from "react";
import { DoctorsApi } from "../api/doctorsApi";
import { AppointmentsApi } from "../api/appointmentsApi";
import { PatientsApi } from "../api/patientsApi";

export default function DoctorsPage() {
    // ---------------- STATES ----------------
    const [registerForm, setRegisterForm] = useState({ id: "", name: "", specialization: "", passwordHash: "" });
    const [loginForm, setLoginForm] = useState({ id: "", passwordHash: "" });
    const [searchId, setSearchId] = useState("");
    const [searchResult, setSearchResult] = useState(null);

    const [loggedInDoctor, setLoggedInDoctor] = useState(null);
    const [appointments, setAppointments] = useState([]);
    const [patientsMap, setPatientsMap] = useState({});

    const [message, setMessage] = useState({ text: "", type: "" });
    const [activeTab, setActiveTab] = useState("register");

    // ---------------- VALIDATION ----------------
    const isEmpty = (v) => !v || v.trim() === "";

    const validateRegister = () => {
        if (isEmpty(registerForm.id)) return "ID is required.";
        if (isEmpty(registerForm.name)) return "Name is required.";
        if (isEmpty(registerForm.specialization)) return "Specialization is required.";
        if (isEmpty(registerForm.passwordHash)) return "Password Hash is required.";
        return null;
    };

    const validateLogin = () => {
        if (isEmpty(loginForm.id)) return "ID required.";
        if (isEmpty(loginForm.passwordHash)) return "Password required.";
        return null;
    };

    const validateSearch = () => {
        if (isEmpty(searchId)) return "Search ID is required.";
        return null;
    };

    // ---------------- API CALLS ----------------
    const register = async () => {
        const error = validateRegister();
        if (error) return setMessage({ text: error, type: "error" });

        try {
            await DoctorsApi.create(registerForm);
            setMessage({ text: "Doctor registered successfully!", type: "success" });
            setRegisterForm({ id: "", name: "", specialization: "", passwordHash: "" });
        } catch (err) {
            setMessage({ text: err.response?.data || "Failed to register doctor.", type: "error" });
        }
    };

    const login = async () => {
        const error = validateLogin();
        if (error) return setMessage({ text: error, type: "error" });

        try {
            const res = await DoctorsApi.getById(loginForm.id);
            if (!res.data) return setMessage({ text: "Doctor not found.", type: "error" });
            if (res.data.passwordHash !== loginForm.passwordHash)
                return setMessage({ text: "Wrong password.", type: "error" });

            setLoggedInDoctor(res.data);
            setMessage({ text: `Welcome Dr. ${res.data.name}!`, type: "success" });

            await loadAppointments(res.data.id);
            await loadPatientsMap(); // load all patients to map patientId -> name
        } catch {
            setMessage({ text: "Login failed.", type: "error" });
        }
    };

    const searchDoctor = async () => {
        const error = validateSearch();
        if (error) return setMessage({ text: error, type: "error" });

        try {
            const res = await DoctorsApi.getById(searchId);
            if (res.data) {
                setSearchResult(res.data);
                setMessage({ text: "Doctor found!", type: "success" });
            } else {
                setSearchResult(null);
                setMessage({ text: "Doctor not found.", type: "error" });
            }
        } catch {
            setSearchResult(null);
            setMessage({ text: "Error fetching doctor.", type: "error" });
        }
    };

    const searchPatient = async () => {
        const error = validateSearch();
        if (error) return setMessage({ text: error, type: "error" });

        try {
            const res = await PatientsApi.getById(searchId);
            if (res.data) {
                setSearchResult(res.data);
                setMessage({ text: "Patient found!", type: "success" });
            } else {
                setSearchResult(null);
                setMessage({ text: "Patient not found.", type: "error" });
            }
        } catch {
            setSearchResult(null);
            setMessage({ text: "Error fetching patient.", type: "error" });
        }
    };

    const loadAppointments = async (doctorId) => {
        try {
            const res = await AppointmentsApi.getForDoctor(doctorId); // returns array of {id, patientId, date}
            setAppointments(res.data);
        } catch {
            setMessage({ text: "Failed to load appointments.", type: "error" });
        }
    };

    const loadPatientsMap = async () => {
        try {
            const res = await PatientsApi.getAll();
            const map = {};
            res.data.forEach(p => (map[p.id] = p.name));

            setPatientsMap(map);
        } catch {
            setMessage({ text: "Failed to load patients.", type: "error" });
        }
    };

    const logout = () => {
        setLoggedInDoctor(null);
        setAppointments([]);
        setMessage({ text: "Logged out.", type: "success" });
    };

    const deleteAppointment = async (id) => {
        try {
            await AppointmentsApi.delete(id);
            setAppointments(prev => prev.filter(a => a.id !== id));
            setMessage({ text: "Appointment deleted successfully!", type: "success" });
        } catch {
            setMessage({ text: "Failed to delete appointment.", type: "error" });
        }
    };

    // ---------------- UI STYLES ----------------
    const tabsContainer = { display: "flex", justifyContent: "center", marginBottom: "20px", gap: "10px" };
    const tabBtn = (active) => ({
        padding: "12px 24px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        background: active ? "#3498db" : "#ecf0f1",
        color: active ? "white" : "#2c3e50",
        boxShadow: active ? "0 3px 10px rgba(0,0,0,0.2)" : "none",
        fontSize: "16px"
    });
    const card = { background: "white", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", marginBottom: "25px" };
    const input = { padding: "12px", width: "100%", marginBottom: "10px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "15px" };
    const button = { padding: "12px 20px", background: "#3498db", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px", width: "100%", marginTop: "10px" };
    const deleteBtn = { background: "#e74c3c", color: "white", padding: "6px 10px", border: "none", borderRadius: "6px", cursor: "pointer", marginLeft: "10px" };

    // ---------------- RENDER ----------------
    return (
        <div style={{ padding: "30px", maxWidth: "900px", margin: "0 auto" }}>
            <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#2c3e50" }}>🧑‍⚕️ Doctors Panel</h1>

            {/* Alert */}
            {message.text && (
                <div style={{
                    background: message.type === "error" ? "#fdecea" : "#e8f8f1",
                    color: message.type === "error" ? "#c0392b" : "#27ae60",
                    padding: "12px",
                    borderRadius: "10px",
                    marginBottom: "20px",
                    textAlign: "center",
                    fontWeight: "bold"
                }}>{message.text}</div>
            )}

            {/* Tabs */}
            <div style={tabsContainer}>
                <button style={tabBtn(activeTab === "register")} onClick={() => setActiveTab("register")}>Register</button>
                <button style={tabBtn(activeTab === "login")} onClick={() => setActiveTab("login")}>Login</button>
                <button style={tabBtn(activeTab === "search")} onClick={() => setActiveTab("search")}>Search</button>
            </div>

            {/* REGISTER */}
            {activeTab === "register" && (
                <div style={card}>
                    <h2>Register Doctor</h2>
                    <input style={input} placeholder="ID" value={registerForm.id} onChange={e => setRegisterForm({ ...registerForm, id: e.target.value })} />
                    <input style={input} placeholder="Name" value={registerForm.name} onChange={e => setRegisterForm({ ...registerForm, name: e.target.value })} />
                    <input style={input} placeholder="Specialization" value={registerForm.specialization} onChange={e => setRegisterForm({ ...registerForm, specialization: e.target.value })} />
                    <input style={input} placeholder="Password Hash" value={registerForm.passwordHash} onChange={e => setRegisterForm({ ...registerForm, passwordHash: e.target.value })} />
                    <button style={button} onClick={register}>Register</button>
                </div>
            )}

            {/* LOGIN */}
            {activeTab === "login" && (
                <div style={card}>
                    <h2>Doctor Login</h2>
                    {!loggedInDoctor ? (
                        <>
                            <input style={input} placeholder="Doctor ID" value={loginForm.id} onChange={e => setLoginForm({ ...loginForm, id: e.target.value })} />
                            <input style={input} placeholder="Password Hash" value={loginForm.passwordHash} onChange={e => setLoginForm({ ...loginForm, passwordHash: e.target.value })} />
                            <button style={button} onClick={login}>Login</button>
                        </>
                    ) : (
                        <>
                            <p><strong>Welcome:</strong> Dr. {loggedInDoctor.name}</p>
                            <button style={{ ...button, background: "#c0392b" }} onClick={logout}>Logout</button>

                            {/* Appointments */}
                            <div style={{ marginTop: "30px" }}>
                                <h3 style={{ marginBottom: "15px", color: "#2c3e50" }}>Your Appointments</h3>
                                {appointments.length === 0 ? (
                                    <p style={{ fontStyle: "italic", color: "#7f8c8d" }}>No appointments found.</p>
                                ) : (
                                    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                                        {appointments.map((apt) => (
                                            <div key={apt.id} style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                padding: "15px 20px",
                                                borderRadius: "10px",
                                                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                                                backgroundColor: "#f8f9fa",
                                                borderLeft: "5px solid #3498db"
                                            }}>
                                                <div style={{ display: "flex", gap: "20px" }}>
                                                    <span><strong>Appointment:</strong> {apt.id}</span>
                                                    <span><strong>Patient:</strong> {patientsMap[apt.doctorId] || apt.doctorId}</span>
                                                    <span><strong>Date:</strong> {new Date(apt.date).toLocaleString()}</span>
                                                </div>
                                                <button style={{ ...deleteBtn, padding: "8px 14px", fontWeight: "bold", transition: "all 0.2s" }}
                                                        onClick={() => deleteAppointment(apt.id)}
                                                        onMouseOver={e => e.currentTarget.style.background = "#c0392b"}
                                                        onMouseOut={e => e.currentTarget.style.background = "#e74c3c"}>
                                                    Delete
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* SEARCH */}
            {activeTab === "search" && (
                <div style={card}>
                    <h2>Search Doctor or Patient</h2>
                    <input style={input} placeholder="ID" value={searchId} onChange={e => setSearchId(e.target.value)} />
                    <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                        <button style={{ ...button, width: "50%" }} onClick={searchDoctor}>Search Doctor</button>
                        <button style={{ ...button, width: "50%" }} onClick={searchPatient}>Search Patient</button>
                    </div>
                    {searchResult && (
                        <div style={{ marginTop: "20px", padding: "15px", background: "#f7f9fa", border: "1px solid #dcdde1", borderRadius: "8px" }}>
                            <p><strong>ID:</strong> {searchResult.id}</p>
                            <p><strong>Name:</strong> {searchResult.name}</p>
                            {"specialization" in searchResult && <p><strong>Specialization:</strong> {searchResult.specialization}</p>}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
