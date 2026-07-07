import { useState } from "react";
import API from "../service/service";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
    const [formData, setFormData] = useState({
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

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await API.post("/user/login", formData);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            alert("Login Successful");
            navigate("/dashboard");
        } catch (error) {
            alert(error.response?.data?.message || "Login Failed");
        }
    };

    return (
        <div
            className="h-screen w-screen flex justify-center items-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)" }}>

            {/* Ambient blobs */}
            <div
                className="absolute w-96 h-96 rounded-full opacity-30 blur-3xl -top-24 -right-24 pointer-events-none"
                style={{ background: "#6366f1" }} />
            <div
                className="absolute w-72 h-72 rounded-full opacity-30 blur-3xl -bottom-16 -left-16 pointer-events-none"
                style={{ background: "#a855f7" }} />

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
                        style={{ background: "linear-gradient(135deg, #6366f1, #a855f7)" }}>
                        🎵
                    </div>
                    <h1 className="text-xl font-bold text-white tracking-tight">Music Playlist</h1>
                </div>
                <p className="text-center text-sm mb-8" style={{ color: "rgba(255,255,255,0.4)" }}>
                    Welcome back! Sign in to continue
                </p>

                <form onSubmit={handleLogin} className="space-y-4">

                    <div className="relative">
                        <span
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-base"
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
                        <span
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-base"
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

                    {/* Forgot password */}
                    <div className="flex justify-end">
                        <a
                            href="#"
                            className="text-xs font-medium"
                            style={{ color: "#a78bfa" }}>
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3.5 rounded-xl text-white text-sm font-semibold tracking-wide transition-all hover:opacity-90 hover:-translate-y-0.5"
                        style={{ background: "linear-gradient(135deg, #6366f1, #a855f7)" }}>
                        Sign In
                    </button>

                    <p className="text-center text-sm mt-4" style={{ color: "rgba(255,255,255,0.4)" }}>
                        Don't have an account?
                        <Link to="/register" className="ml-1 font-semibold" style={{ color: "#a78bfa" }}>
                            Register
                        </Link>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Login;