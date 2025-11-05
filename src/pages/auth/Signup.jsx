import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [errors, setErrors] = useState({});

    function validate() {
        const e = {};
        if (!form.name) e.name = "Name is required.";
        if (!form.email) e.email = "Email is required.";
        if (!form.password) e.password = "Password is required (min 8).";
        if (form.password && form.password.length < 8) e.password = "Password must be at least 8 characters.";
        return e;
    }

    function handleSubmit(ev) {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        if (Object.keys(e).length) return;

        const usersRaw = localStorage.getItem("ticketapp_users");
        const users = usersRaw ? JSON.parse(usersRaw) : [];


        if (users.find(u => u.email === form.email)) {
            window.__showToast?.("An account with that email already exists.", "error");
            setErrors({ email: "Email already taken." });
            return;
        }

        // add user and save
        users.push(form);
        localStorage.setItem("ticketapp_users", JSON.stringify(users));
        window.__showToast?.("Account created. You can log in now.", "success");
        navigate("/auth/login");


    }

    return (
        <div className="auth-page card">
            <h2>Create an account</h2>
            <form onSubmit={handleSubmit} noValidate>
                <label>
                    Full name
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                </label>
                <label>
                    Email
                    <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    {errors.email && <div className="field-error">{errors.email}</div>}
                </label>
                <label>
                    Password
                    <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                    {errors.password && <div className="field-error">{errors.password}</div>}
                </label>

                <div className="form-actions">
                    <button type="submit" className="btn">Sign up</button>
                </div>
            </form>
        </div>
    );
}
