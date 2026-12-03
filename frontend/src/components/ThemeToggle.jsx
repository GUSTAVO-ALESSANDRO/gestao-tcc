"use client";

import { useEffect, useSyncExternalStore } from "react";
import styles from "./Navbar/Navbar.module.css";

// O atributo do Bootstrap é a fonte do tema exibido pelo botão.
function subscribeTheme(onChange) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-bs-theme"],
    });
    return () => observer.disconnect();
}

function getTheme() {
    return document.documentElement.getAttribute("data-bs-theme") || "light";
}

function getServerTheme() {
    return "light";
}

export default function ThemeToggle() {
    const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme") || "light";
        document.documentElement.setAttribute("data-bs-theme", savedTheme);
    }, []);

    const toggleTheme = () => {
        const nextTheme = theme === "light" ? "dark" : "light";
        localStorage.setItem("theme", nextTheme);
        document.documentElement.setAttribute("data-bs-theme", nextTheme);
    };

    return (
        <button
        type="button"
        onClick={toggleTheme}
        className={`btn btn-outline-secondary btn-sm ${styles.themeButton}`}
        aria-label={theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"}
        title={theme === "light" ? "Ativar tema escuro" : "Ativar tema claro"}
        >
        <i className={`fa-solid ${theme === "light" ? "fa-moon" : "fa-sun"}`} />
        </button>
    );
}
