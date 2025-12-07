import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DoctorsPage from "./pages/DoctorsPage";
import PatientsPage from "./pages/PatientsPage";
import AppointmentsPage from "./pages/AppointmentsPage";

export default function App() {
    const navStyle = {
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        padding: "18px 25px",
        background: "#ffffff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
    };

    const linkStyle = {
        color: "#2c3e50",
        fontSize: "18px",
        textDecoration: "none",
        fontWeight: "bold",
        padding: "8px 12px",
        borderRadius: "8px",
        transition: "0.25s",
    };

    const activeStyle = {
        backgroundColor: "#3498db",
        color: "white",
        boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
    };

    return (
        <BrowserRouter>
            {/* 🌟 Beautiful Navigation Bar */}
            <nav style={navStyle}>
                <NavLink
                    to="/"
                    style={({ isActive }) =>
                        isActive ? { ...linkStyle, ...activeStyle } : linkStyle
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/doctors"
                    style={({ isActive }) =>
                        isActive ? { ...linkStyle, ...activeStyle } : linkStyle
                    }
                >
                    Doctors
                </NavLink>

                <NavLink
                    to="/patients"
                    style={({ isActive }) =>
                        isActive ? { ...linkStyle, ...activeStyle } : linkStyle
                    }
                >
                    Patients
                </NavLink>

                <NavLink
                    to="/appointments"
                    style={({ isActive }) =>
                        isActive ? { ...linkStyle, ...activeStyle } : linkStyle
                    }
                >
                    Appointments
                </NavLink>
            </nav>

            {/* ROUTES */}
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/doctors" element={<DoctorsPage />} />
                <Route path="/patients" element={<PatientsPage />} />
                <Route path="/appointments" element={<AppointmentsPage />} />
                <Route path="*" element={<div style={{ padding: "20px" }}>Page not found.</div>} />
            </Routes>
        </BrowserRouter>
    );
}
