import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
    const cardStyle = {
        padding: "25px 35px",
        borderRadius: "15px",
        background: "#ffffff",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        textDecoration: "none",
        color: "#2c3e50",
        fontWeight: "bold",
        fontSize: "20px",
        transition: "0.3s",
        width: "220px",
        textAlign: "center"
    };

    const cardHover = {
        transform: "translateY(-5px)",
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #dfe9f3, #ffffff)",
                padding: "50px",
                fontFamily: "Arial, sans-serif",
            }}
        >
            {/* HEADER */}
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
                <h1
                    style={{
                        fontSize: "42px",
                        color: "#2c3e50",
                        marginBottom: "10px",
                        fontWeight: "bold",
                        textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                >
                    Hospital Management System
                </h1>

                <p style={{ fontSize: "18px", color: "#555" }}>
                    Manage doctors, patients, and appointments with ease.
                </p>
            </div>

            {/* MENU CARDS */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "30px",
                    marginTop: "40px",
                }}
            >
                <Link
                    to="/doctors"
                    style={cardStyle}
                    onMouseOver={(e) => Object.assign(e.currentTarget.style, cardHover)}
                    onMouseOut={(e) =>
                        Object.assign(e.currentTarget.style, cardStyle)
                    }
                >
                    👨‍⚕️ Doctors
                </Link>

                <Link
                    to="/patients"
                    style={{ ...cardStyle, backgroundColor: "#f4fff7" }}
                    onMouseOver={(e) => Object.assign(e.currentTarget.style, cardHover)}
                    onMouseOut={(e) =>
                        Object.assign(e.currentTarget.style, {
                            ...cardStyle,
                            backgroundColor: "#f4fff7",
                        })
                    }
                >
                    🧑‍🤝‍🧑 Patients
                </Link>

                <Link
                    to="/appointments"
                    style={{ ...cardStyle, backgroundColor: "#f8f4ff" }}
                    onMouseOver={(e) => Object.assign(e.currentTarget.style, cardHover)}
                    onMouseOut={(e) =>
                        Object.assign(e.currentTarget.style, {
                            ...cardStyle,
                            backgroundColor: "#f8f4ff",
                        })
                    }
                >
                    📅 Appointments
                </Link>
            </div>

            {/* FOOTER */}
            <footer
                style={{
                    marginTop: "80px",
                    textAlign: "center",
                    color: "#2c3e50",
                    fontSize: "16px",
                    opacity: 0.9,
                }}
            >
                <p style={{ margin: "5px 0" }}>
                    <strong>FSS Project</strong> by
                    <span style={{ color: "#2980b9" }}> Omar Belfeki </span>
                    and
                    <span style={{ color: "#8e44ad" }}> Mouhamed Aziz Mazghouni</span>
                </p>
                <p>TP LSI3 1.1 — 2025</p>
            </footer>
        </div>
    );
}
