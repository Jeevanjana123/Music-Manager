import { useState } from "react";
import API from "../service/service";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await API.post("/user/register", formData);
            alert(response.data.message);
            setFormData({ name: "", email: "", password: "" });
            navigate("/login");
        } catch (error) {
            alert(error.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div
            className="h-screen w-screen flex justify-center items-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)" }}>

            {/* Ambient blobs */}
            <div
                className="absolute w-96 h-96 rounded-full opacity-30 blur-3xl -top-24 -left-24 pointer-events-none"
                style={{ background: "#7c3aed" }} />
            <div
                className="absolute w-72 h-72 rounded-full opacity-30 blur-3xl -bottom-16 -right-16 pointer-events-none"
                style={{ background: "#4f46e5" }} />

            <div
                className="relative z-10 w-full max-w-sm mx-4 p-10 rounded-3xl"
                style={{
                    background: "rgba(255,255,255,0.07)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                }}>

                {/* Brand */}
                <div className="flex items-center justify-center gap-3 mb-1">
                    <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                        style={{ background: "linear-gradient(135deg, #a855f7, #6366f1)" }}>
                        🎵
                    </div>
                    <h1 className="text-xl font-bold text-white tracking-tight">Music Playlist</h1>
                </div>
                <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
                    Create your account &amp; start listening
                </p>

                <form onSubmit={handleRegister} className="space-y-4">

                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base"
                            style={{ color: "rgba(200, 82, 82, 0.4)" }}>👤</span>
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full rounded-xl pl-11 pr-4 py-3.5 text-sm text-white outline-none"
                            style={{
                                background: "rgba(255,255,255,0.07)",
                                border: "1px solid rgba(255,255,255,0.12)",
                            }}
                        />
                    </div>

                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base"
                            style={{ color: "rgba(255,255,255,0.4)" }}>✉️</span>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full rounded-xl pl-11 pr-4 py-3.5 text-sm text-white outline-none"
                            style={{
                                background: "rgba(255,255,255,0.07)",
                                border: "1px solid rgba(255,255,255,0.12)",
                            }}
                        />
                    </div>

                    <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base"
                            style={{ color: "rgba(255,255,255,0.4)" }}>🔒</span>
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full rounded-xl pl-11 pr-4 py-3.5 text-sm text-white outline-none"
                            style={{
                                background: "rgba(255,255,255,0.07)",
                                border: "1px solid rgba(255,255,255,0.12)",
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl text-white text-sm font-semibold tracking-wide transition-all hover:opacity-90 hover:-translate-y-0.5"
                        style={{ background: "linear-gradient(135deg, #a855f7, #6366f1)" }}
                    >
                        Create Account
                    </button>

                    <p className="text-center text-sm mt-4" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Already have an account?
                        <Link to="/login" className="ml-1 font-semibold" style={{ color: "#a78bfa" }}>
                            Login
                        </Link>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Register;