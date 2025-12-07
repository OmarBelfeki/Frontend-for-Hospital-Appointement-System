import React, { useEffect, useState } from "react";
import { AppointmentsApi } from "../api/appointmentsApi";
import { PatientsApi } from "../api/patientsApi";
import { DoctorsApi } from "../api/doctorsApi";

export default function AppointmentsPage() {
    const [form, setForm] = useState({ id: "", patientId: "", doctorId: "", date: "" });
    const [list, setList] = useState([]);
    const [message, setMessage] = useState({ text: "", type: "" });
    const [patientsMap, setPatientsMap] = useState({});
    const [doctorsMap, setDoctorsMap] = useState({});

    useEffect(() => {
        loadPatientsMap();
        loadDoctorsMap();
    }, []);

    const create = async () => {
        try {
            await AppointmentsApi.create(form);
            setMessage({ text: "Appointment booked successfully!", type: "success" });
            setForm({ id: "", patientId: "", doctorId: "", date: "" });
        } catch (err) {
            setMessage({ text: err.response?.data || "Failed to book appointment.", type: "error" });
        }
    };

    const loadForPatient = async (pid) => {
        try {
            const res = await AppointmentsApi.getForPatient(pid);
            setList(res.data);
            setMessage({ text: `Loaded appointments for patient ${pid}`, type: "success" });
        } catch {
            setMessage({ text: "Failed to load appointments for patient.", type: "error" });
        }
    };

    const loadForDoctor = async (did) => {
        try {
            const res = await AppointmentsApi.getForDoctor(did);
            setList(res.data);
            setMessage({ text: `Loaded appointments for doctor ${did}`, type: "success" });
        } catch {
            setMessage({ text: "Failed to load appointments for doctor.", type: "error" });
        }
    };

    const loadDoctorsMap = async () => {
        try {
            const res = await DoctorsApi.getAll();
            const map = {};
            res.data.forEach(doc => (map[doc.id] = doc.name));
            setDoctorsMap(map);
        } catch {
            setMessage({ text: "Failed to load doctors.", type: "error" });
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

    const deleteAppointment = async (id) => {
        try {
            await AppointmentsApi.delete(id);
            setList(prev => prev.filter(a => a.id !== id));
            setMessage({ text: "Appointment deleted!", type: "success" });
        } catch {
            setMessage({ text: "Failed to delete appointment.", type: "error" });
        }
    };

    // ---------------- STYLES ----------------
    const pageContainer = {
        padding: "30px",
        maxWidth: "900px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
    };

    const header = {
        textAlign: "center",
        marginBottom: "30px",
        color: "#2c3e50",
        fontSize: "32px",
        fontWeight: "bold"
    };

    const card = {
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        marginBottom: "25px",
    };

    const input = {
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "15px",
        width: "176px",
    };

    const button = {
        padding: "12px 20px",
        background: "#3498db",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "15px",
        fontWeight: "bold",
    };

    const deleteBtn = {
        background: "#e74c3c",
        color: "white",
        padding: "8px 14px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.2s",
    };

    return (
        <div style={pageContainer}>
            <h1 style={header}>📅 Appointments Panel</h1>

            {/* ALERT */}
            {message.text && (
                <div
                    style={{
                        padding: "12px",
                        marginBottom: "20px",
                        borderRadius: "10px",
                        textAlign: "center",
                        color: message.type === "error" ? "#c0392b" : "#27ae60",
                        backgroundColor: message.type === "error" ? "#fdecea" : "#e8f8f0",
                        border: `1px solid ${message.type === "error" ? "#c0392b" : "#27ae60"}`
                    }}
                >
                    {message.text}
                </div>
            )}

            {/* BOOK APPOINTMENT */}
            <div style={card}>
                <h2 style={{ marginBottom: "20px", color: "#34495e" }}>Book Appointment</h2>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <input style={input} placeholder="ID" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} />
                    <input style={input} placeholder="Patient ID" value={form.patientId} onChange={(e) => setForm({ ...form, patientId: e.target.value })} />
                    <input style={input} placeholder="Doctor ID" value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} />

                    {/* Calendar Date Picker */}
                    <input
                        type="datetime-local"
                        style={input}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />

                    <button style={{ ...button, background: "#3498db" }} onClick={create}>Book</button>
                </div>
            </div>

            {/* VIEW APPOINTMENTS */}
            <div style={card}>
                <h2 style={{ marginBottom: "20px", color: "#34495e" }}>View Appointments</h2>

                <button
                    style={{ ...button, background: "#2980b9", marginRight: "10px" }}
                    onClick={() => {
                        const pid = prompt("Patient ID:");
                        if (pid) loadForPatient(pid);
                    }}
                >
                    For Patient
                </button>

                <button
                    style={{ ...button, background: "#8e44ad" }}
                    onClick={() => {
                        const did = prompt("Doctor ID:");
                        if (did) loadForDoctor(did);
                    }}
                >
                    For Doctor
                </button>
            </div>

            {/* APPOINTMENTS LIST */}
            <div style={card}>
                <h2 style={{ marginBottom: "20px", color: "#34495e" }}>Appointments List</h2>

                {list.length === 0 ? (
                    <p style={{ fontStyle: "italic", color: "#7f8c8d" }}>No appointments found.</p>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                        {list.map((apt) => (
                            <div
                                key={apt.id}
                                style={{
                                    padding: "15px 20px",
                                    borderRadius: "10px",
                                    background: "#f8f9fa",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                                    borderLeft: "5px solid #3498db",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                }}
                            >
                                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                    <span><strong>ID:</strong> {apt.id}</span>
                                    <span><strong>Patient:</strong> {patientsMap[apt.patientId]}</span>
                                    <span><strong>Doctor:</strong> {doctorsMap[apt.doctorId]}</span>
                                    <span><strong>Date:</strong> {new Date(apt.date).toLocaleString()}</span>
                                </div>

                                <button
                                    style={deleteBtn}
                                    onClick={() => deleteAppointment(apt.id)}
                                    onMouseOver={(e) => (e.currentTarget.style.background = "#c0392b")}
                                    onMouseOut={(e) => (e.currentTarget.style.background = "#e74c3c")}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
