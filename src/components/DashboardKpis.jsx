"use client";

const STATUS_META = [
	{ key: "Aprovado", icon: "fa-circle-check", badgeClass: "text-bg-success" },
	{ key: "Em Elaboração", icon: "fa-pen-to-square", badgeClass: "text-bg-warning" },
	{ key: "Enviado", icon: "fa-paper-plane", badgeClass: "text-bg-info" },
	{ key: "Reprovado", icon: "fa-circle-xmark", badgeClass: "text-bg-danger" },
];

// Renderiza o cartão de total geral e os indicadores numéricos por status
export default function DashboardKpis({ totalGeral = 0, porStatus = {} }) {
	const extraEntries = Object.entries(porStatus).filter(
		([label]) => !STATUS_META.some((item) => item.key.toLowerCase() === label.toLowerCase())
	);

	return (
		<div className="row g-3 mb-4">
			<div className="col-12 col-md-4">
				<div className="card h-100 bg-primary text-white border-0 shadow-sm">
					<div className="card-body d-flex flex-column justify-content-between">
						<div className="d-flex align-items-center justify-content-between">
							<span className="text-uppercase small fw-semibold opacity-75">Total Geral de TCCs</span>
							<i className="fa-solid fa-book-open fa-lg opacity-75" />
						</div>
						<div className="display-5 fw-bold my-2">{totalGeral}</div>
						<span className="small opacity-75">Registros consolidados no sistema</span>
					</div>
				</div>
			</div>

			<div className="col-12 col-md-8">
				<div className="row g-3 h-100">
					{STATUS_META.map((item) => {
						// Compara sem diferenciar maiúsculas/minúsculas para tolerar variações do backend
						const matchedKey = Object.keys(porStatus).find(
							(k) => k.toLowerCase() === item.key.toLowerCase()
						);
						const value = matchedKey ? porStatus[matchedKey] : 0;

						return (
							<div className="col-6 col-sm-6" key={item.key}>
								<div className="card h-100 bg-body-tertiary border shadow-sm">
									<div className="card-body py-3">
										<div className="d-flex align-items-center justify-content-between mb-1">
											<span className={`badge ${item.badgeClass}`}>{item.key}</span>
											<i className={`fa-solid ${item.icon} text-body-secondary`} />
										</div>
										<div className="h3 fw-bold mb-0 mt-2">{value}</div>
									</div>
								</div>
							</div>
						);
					})}

					{extraEntries.map(([label, value]) => (
						<div className="col-6 col-sm-6" key={label}>
							<div className="card h-100 bg-body-tertiary border shadow-sm">
								<div className="card-body py-3">
									<div className="d-flex align-items-center justify-content-between mb-1">
										<span className="badge text-bg-secondary">{label}</span>
										<i className="fa-solid fa-tag text-body-secondary" />
									</div>
									<div className="h3 fw-bold mb-0 mt-2">{value}</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}