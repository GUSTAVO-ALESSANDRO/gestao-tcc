"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        setTheme(savedTheme);
        document.documentElement.setAttribute("data-bs-theme", savedTheme);
    }, []);

    const toggleTheme = () => {
        const nextTheme = theme === "light" ? "dark" : "light";
        setTheme(nextTheme);
        localStorage.setItem("theme", nextTheme);
        document.documentElement.setAttribute("data-bs-theme", nextTheme);
    };

    return (
        <button
        type="button"
        onClick={toggleTheme}
        className="btn btn-outline-secondary btn-sm"
        aria-label="Alternar tema"
        title={theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"}
        >
        <i className={`fa-solid ${theme === "light" ? "fa-moon" : "fa-sun"}`} />
        </button>
    );
}