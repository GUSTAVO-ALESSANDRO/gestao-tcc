"use client";

import { useEffect, useState } from "react";
import {
    Chart as ChartJS,
    ArcElement,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import styles from "./Dashboard.module.css";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const STATUS_COLORS = {
    "em elaboração": "--warning",
    enviado: "--info",
    aprovado: "--success",
    reprovado: "--danger",
};

function ChartPanel({ title, emptyMessage, hasData, children }) {
    return <div className="col-12 col-lg-6">
        <section className={styles.chart} aria-label={title}>
            <div className={styles.chartHeader}><h2>{title}</h2></div>
            <div className={styles.chartBody}>
                {hasData ? <div className={styles.chartCanvas}>{children}</div> :
                    <p className={styles.chartEmpty}>{emptyMessage}</p>}
            </div>
        </section>
    </div>;
}

function entries(data) {
    return Object.entries(data).map(([label, value]) => [label, Number(value) || 0]);
}

export default function DashboardCharts({ porStatus = {}, porOrientador = {}, porCurso = {}, porTipo = {} }) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const updateTheme = () => setIsDark(document.documentElement.getAttribute("data-bs-theme") === "dark");
        updateTheme();
        const observer = new MutationObserver(updateTheme);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-bs-theme"] });
        return () => observer.disconnect();
    }, []);

    const textColor = isDark ? "#e8ebef" : "#20252b";
    const gridColor = isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.08)";
    const categoryColors = isDark
        ? ["#8ab4dc", "#e4a478", "#a8c397", "#c4a5d4", "#d5ba81", "#83beb9", "#dfa3a5", "#aab4ce"]
        : ["#487da6", "#bb794e", "#6f9160", "#9270a6", "#a78942", "#4e908a", "#b7676b", "#7484a5"];

    const status = entries(porStatus);
    const orientadores = entries(porOrientador)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
    const cursos = entries(porCurso);
    const tipos = entries(porTipo);

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom", labels: { color: textColor } } },
    };
    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: {
                ticks: { color: textColor, autoSkip: false, minRotation: 90, maxRotation: 90, font: { size: 10 } },
                grid: { display: false },
            },
            y: {
                beginAtZero: true,
                ticks: { color: textColor, stepSize: 1 },
                grid: { color: gridColor },
            },
        },
    };

    const statusData = {
        labels: status.map(([label]) => label),
        datasets: [{
            label: "Quantidade de TCCs",
            data: status.map(([, value]) => value),
            backgroundColor: (context) => {
                const label = status[context.dataIndex]?.[0].toLocaleLowerCase("pt-BR");
                const variable = STATUS_COLORS[label] || "--neutral";
                return getComputedStyle(context.chart.canvas).getPropertyValue(variable).trim();
            },
        }],
    };
    const orientadorData = {
        labels: orientadores.map(([label]) => label),
        datasets: [{
            label: "TCCs orientados",
            data: orientadores.map(([, value]) => value),
            backgroundColor: orientadores.map((_, index) => categoryColors[index % categoryColors.length]),
            borderRadius: 4,
        }],
    };
    const cursoData = {
        labels: cursos.map(([label]) => label),
        datasets: [{
            label: "Quantidade de TCCs",
            data: cursos.map(([, value]) => value),
            backgroundColor: cursos.map((_, index) => categoryColors[index % categoryColors.length]),
            borderRadius: 4,
        }],
    };
    const tipoData = {
        labels: tipos.map(([label]) => label),
        datasets: [{
            label: "Quantidade de TCCs",
            data: tipos.map(([, value]) => value),
            backgroundColor: tipos.map((_, index) => categoryColors[index % categoryColors.length]),
        }],
    };

    return <div className="row g-4">
        <ChartPanel title="TCCs por Status" emptyMessage="Nenhum dado por status disponível." hasData={status.length > 0}>
            <Doughnut data={statusData} options={doughnutOptions} />
        </ChartPanel>
        <ChartPanel title="TCCs por Orientador" emptyMessage="Nenhum dado por orientador disponível." hasData={orientadores.length > 0}>
            <Bar data={orientadorData} options={barOptions} />
        </ChartPanel>
        <ChartPanel title="TCCs por Curso" emptyMessage="Nenhum dado por curso disponível." hasData={cursos.length > 0}>
            <Bar data={cursoData} options={barOptions} />
        </ChartPanel>
        <ChartPanel title="TCCs por Tipo" emptyMessage="Nenhum dado por tipo disponível." hasData={tipos.length > 0}>
            <Doughnut data={tipoData} options={doughnutOptions} />
        </ChartPanel>
    </div>;
}
