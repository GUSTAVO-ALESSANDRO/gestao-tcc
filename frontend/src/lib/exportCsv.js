// Protege valores que o Excel poderia interpretar como fórmulas.
function csvCell(value) {
    const text = String(value ?? "");
    const safe = /^[\s\uFEFF]*[=+\-@]/u.test(text) ? `'${text}` : text;
    return `"${safe.replaceAll('"', '""')}"`;
}

export function exportCsv({ filename, columns, rows }) {
    const lines = [
        "sep=;",
        columns.map((column) => csvCell(column.header)).join(";"),
        ...rows.map((row) => columns.map((column) => csvCell(column.value(row))).join(";")),
    ];
    const blob = new Blob(["\uFEFF", lines.join("\r\n"), "\r\n"], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
}
