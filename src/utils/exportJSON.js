export function exportToJSON({ questions, metadata, stats }) {
  const payload = {
    app: 'Toko Malik Interview Guide',
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    metadata,
    summary: {
      total: stats.total,
      answered: stats.answered,
      unanswered: stats.unanswered,
      percentage: stats.percentage,
    },
    questions,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const filename = `Data_Wawancara_Toko_Malik_${new Date().toISOString().slice(0, 10)}.json`;
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return filename;
}
