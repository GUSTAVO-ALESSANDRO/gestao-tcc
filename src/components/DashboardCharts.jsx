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

// Registra apenas os elementos necessários para manter o bundle do Chart.js enxuto
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// Renderiza os gráficos de TCCs por status e por orientador com adaptação ao tema
export default function DashboardCharts({ porStatus = {}, porOrientador = {} }) {
	const [isDark, setIsDark] = useState(false);

	// Observa mudanças em data-bs-theme para atualizar cores desenhadas no canvas
	useEffect(() => {
		const updateThemeFlag = () => {
			const currentTheme = document.documentElement.getAttribute("data-bs-theme");
			setIsDark(currentTheme === "dark");
		};

		updateThemeFlag();

		const observer = new MutationObserver(updateThemeFlag);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-bs-theme"],
		});

		return () => observer.disconnect();
	}, []);

	const textColor = isDark ? "#e9ecef" : "#212529";
	const gridColor = isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.08)";

	const statusLabels = Object.keys(porStatus);
	const statusValues = Object.values(porStatus).map((v) => Number(v) || 0);

	const advisorLabels = Object.keys(porOrientador);
	const advisorValues = Object.values(porOrientador).map((v) => Number(v) || 0);

	const statusChartData = {
		labels: statusLabels,
		datasets: [
			{
				label: "Quantidade de TCCs",
				data: statusValues,
				backgroundColor: [
					"rgba(25, 135, 84, 0.78)",
					"rgba(255, 193, 7, 0.78)",
					"rgba(13, 202, 240, 0.78)",
					"rgba(220, 53, 69, 0.78)",
					"rgba(13, 110, 253, 0.78)",
				],
				borderWidth: 1,
			},
		],
	};

	const statusChartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				position: "bottom",
				labels: { color: textColor },
			},
		},
	};

	const advisorChartData = {
		labels: advisorLabels,
		datasets: [
			{
				label: "TCCs Orientados",
				data: advisorValues,
				backgroundColor: "rgba(13, 110, 253, 0.75)",
				borderColor: "rgba(13, 110, 253, 1)",
				borderWidth: 1,
				borderRadius: 6,
			},
		],
	};

	const advisorChartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				display: false,
				labels: { color: textColor },
			},
		},
		scales: {
			x: {
				ticks: { color: textColor },
				grid: { color: gridColor },
			},
			y: {
				beginAtZero: true,
				// stepSize: 1 evita frações em eixos de contagem inteira de trabalhos
				ticks: { color: textColor, stepSize: 1 },
				grid: { color: gridColor },
			},
		},
	};

	return (
		<div className="row g-4">
			<div className="col-12 col-lg-6">
				<div className="card h-100 bg-body-tertiary border shadow-sm">
					<div className="card-header bg-transparent border-bottom py-3">
						<h2 className="h6 fw-bold mb-0">
							<i className="fa-solid fa-chart-pie me-2 text-primary" />
							TCCs por Status
						</h2>
					</div>
					<div className="card-body">
						{statusLabels.length === 0 ? (
							<p className="text-body-secondary text-center my-5">Nenhum dado por status disponível.</p>
						) : (
							<div style={{ height: "290px" }}>
								<Doughnut data={statusChartData} options={statusChartOptions} />
							</div>
						)}
					</div>
				</div>
			</div>

			<div className="col-12 col-lg-6">
				<div className="card h-100 bg-body-tertiary border shadow-sm">
					<div className="card-header bg-transparent border-bottom py-3">
						<h2 className="h6 fw-bold mb-0">
							<i className="fa-solid fa-chart-column me-2 text-primary" />
							TCCs por Orientador
						</h2>
					</div>
					<div className="card-body">
						{advisorLabels.length === 0 ? (
							<p className="text-body-secondary text-center my-5">Nenhum dado por orientador disponível.</p>
						) : (
							<div style={{ height: "290px" }}>
								<Bar data={advisorChartData} options={advisorChartOptions} />
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}