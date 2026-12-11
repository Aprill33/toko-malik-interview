import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { getStructuredFollowUpEntries } from '../data/followUps';

const COLORS = {
  oceanDark: 'FF0369A1',
  skyPrimary: 'FF0284C7',
  cyanHeader: 'FF0891B2',
  skySoft: 'FFE0F2FE',
  iceBg: 'FFF0F9FF',
  zebraBg: 'FFF8FCFF',
  borderSky: 'FFBAE6FD',
  inkDark: 'FF0F172A',
  inkMuted: 'FF475569',
  white: 'FFFFFFFF',
  emeraldBg: 'FFDCFCE7',
  emeraldText: 'FF166534',
  slateBg: 'FFF1F5F9',
  slateText: 'FF64748B',
  amberBg: 'FFFEF3C7',
  amberText: 'FF92400E',
};

const THIN_BORDER = {
  top: { style: 'thin', color: { argb: COLORS.borderSky } },
  left: { style: 'thin', color: { argb: COLORS.borderSky } },
  bottom: { style: 'thin', color: { argb: COLORS.borderSky } },
  right: { style: 'thin', color: { argb: COLORS.borderSky } },
};

function styleHeaderCell(cell, fillColor = COLORS.skyPrimary) {
  cell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: COLORS.white } };
  cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillColor } };
  cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  cell.border = THIN_BORDER;
}

function estimateRowHeight(texts = [], colWidths = []) {
  let maxLines = 1;
  texts.forEach((txt, idx) => {
    const str = String(txt || '');
    const width = Math.max(12, (colWidths[idx] || 20) - 3);
    const lines = str.split('\n').reduce((acc, line) => {
      return acc + Math.max(1, Math.ceil(line.length / width));
    }, 0);
    if (lines > maxLines) maxLines = lines;
  });
  return Math.min(260, Math.max(24, maxLines * 15 + 10));
}

export async function exportToExcel({ questions, categories, metadata, stats }) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Toko Malik Interview Guide';
  wb.created = new Date();

  const dateNowStr = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  // =========================================================================
  // SHEET 1: RINGKASAN & STATISTIK
  // =========================================================================
  const wsSummary = wb.addWorksheet('Ringkasan', {
    views: [{ showGridLines: true }],
  });

  wsSummary.columns = [
    { width: 10 },
    { width: 38 },
    { width: 18 },
    { width: 16 },
    { width: 16 },
    { width: 16 },
  ];

  // Title Banner
  wsSummary.mergeCells('A1:F1');
  const titleCell = wsSummary.getCell('A1');
  titleCell.value = 'LAPORAN HASIL WAWANCARA TUGAS AKHIR — TOKO MALIK';
  titleCell.font = { name: 'Calibri', size: 14, bold: true, color: { argb: COLORS.white } };
  titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.oceanDark } };
  titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
  wsSummary.getRow(1).height = 34;

  wsSummary.mergeCells('A2:F2');
  const subCell = wsSummary.getCell('A2');
  subCell.value = `Objek Penelitian: Toko Malik • Diekspor pada ${dateNowStr}`;
  subCell.font = { name: 'Calibri', size: 10, italic: true, color: { argb: COLORS.oceanDark } };
  subCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.skySoft } };
  subCell.alignment = { vertical: 'middle', horizontal: 'center' };
  wsSummary.getRow(2).height = 22;

  // Section 1: Identitas Wawancara
  wsSummary.mergeCells('A4:F4');
  const sec1 = wsSummary.getCell('A4');
  sec1.value = 'INFORMASI KEGIATAN WAWANCARA';
  styleHeaderCell(sec1, COLORS.skyPrimary);
  sec1.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  wsSummary.getRow(4).height = 24;

  const metaRows = [
    ['Judul / Fokus Penelitian', metadata?.thesisTitle || 'Sistem Informasi Toko Malik'],
    ['Peneliti / Pewawancara', metadata?.interviewerName || '-'],
    ['Narasumber', metadata?.respondentName || 'Mas Aris/Mba Novi'],
    ['Jabatan / Peran Narasumber', metadata?.respondentRole || 'Pemilik & Pengelola Toko Malik'],
    ['Lokasi Wawancara', metadata?.location || 'Toko Malik'],
    ['Tanggal Wawancara', metadata?.interviewDate || new Date().toISOString().slice(0, 10)],
  ];

  metaRows.forEach(([label, val], idx) => {
    const rowNum = 5 + idx;
    wsSummary.mergeCells(`A${rowNum}:B${rowNum}`);
    wsSummary.mergeCells(`C${rowNum}:F${rowNum}`);
    const cLabel = wsSummary.getCell(`A${rowNum}`);
    const cVal = wsSummary.getCell(`C${rowNum}`);
    cLabel.value = label;
    cVal.value = val;

    cLabel.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.oceanDark } };
    cLabel.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.iceBg } };
    cLabel.alignment = { vertical: 'middle', horizontal: 'left', indent: 1, wrapText: true };

    cVal.font = { name: 'Calibri', size: 10, color: { argb: COLORS.inkDark } };
    cVal.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.white } };
    cVal.alignment = { vertical: 'middle', horizontal: 'left', indent: 1, wrapText: true };

    for (let col = 1; col <= 6; col++) {
      wsSummary.getRow(rowNum).getCell(col).border = THIN_BORDER;
    }
    wsSummary.getRow(rowNum).height = 22;
  });

  // Section 2: Statistik Progres
  const statStart = 12;
  wsSummary.mergeCells(`A${statStart}:F${statStart}`);
  const sec2 = wsSummary.getCell(`A${statStart}`);
  sec2.value = 'STATISTIK KELENGKAPAN WAWANCARA';
  styleHeaderCell(sec2, COLORS.cyanHeader);
  sec2.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  wsSummary.getRow(statStart).height = 24;

  const statItems = [
    ['Total Pertanyaan', stats.total, COLORS.white, COLORS.inkDark],
    ['Sudah Dijawab', stats.answered, COLORS.emeraldBg, COLORS.emeraldText],
    ['Belum Dijawab', stats.unanswered, COLORS.slateBg, COLORS.slateText],
    ['Persentase Penyelesaian', `${stats.percentage}%`, COLORS.skySoft, COLORS.oceanDark],
    ['Bookmark Penting', stats.bookmarked, COLORS.white, COLORS.inkDark],
    ['Ditandai untuk Ditanyakan', stats.followUp, COLORS.amberBg, COLORS.amberText],
  ];

  statItems.forEach(([label, val, bg, fg], idx) => {
    const r = statStart + 1 + idx;
    wsSummary.mergeCells(`A${r}:B${r}`);
    wsSummary.mergeCells(`C${r}:F${r}`);
    const cLabel = wsSummary.getCell(`A${r}`);
    const cVal = wsSummary.getCell(`C${r}`);

    cLabel.value = label;
    cLabel.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.inkDark } };
    cLabel.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.iceBg } };
    cLabel.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };

    cVal.value = val;
    cVal.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: fg } };
    cVal.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
    cVal.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };

    for (let col = 1; col <= 6; col++) {
      wsSummary.getRow(r).getCell(col).border = THIN_BORDER;
    }
    wsSummary.getRow(r).height = 22;
  });

  // Section 3: Progres per Kategori
  const catStart = statStart + statItems.length + 2;
  wsSummary.mergeCells(`A${catStart}:F${catStart}`);
  const sec3 = wsSummary.getCell(`A${catStart}`);
  sec3.value = 'PROGRES PER KATEGORI WAWANCARA';
  styleHeaderCell(sec3, COLORS.oceanDark);
  sec3.alignment = { vertical: 'middle', horizontal: 'left', indent: 1 };
  wsSummary.getRow(catStart).height = 24;

  const catHeaders = ['Kode', 'Nama Kategori', 'Total Soal', 'Terjawab', 'Belum', 'Progres'];
  const catHeaderRow = wsSummary.getRow(catStart + 1);
  catHeaders.forEach((h, i) => {
    const cell = catHeaderRow.getCell(i + 1);
    cell.value = h;
    styleHeaderCell(cell, COLORS.skyPrimary);
  });
  catHeaderRow.height = 25;

  stats.byCategory.forEach((c, idx) => {
    const rNum = catStart + 2 + idx;
    const row = wsSummary.getRow(rNum);
    const fillBg = idx % 2 === 0 ? COLORS.white : COLORS.zebraBg;
    const vals = [c.code, c.name, c.total, c.answered, c.unanswered, `${c.percentage}%`];

    vals.forEach((v, colIdx) => {
      const cell = row.getCell(colIdx + 1);
      cell.value = v;
      cell.border = THIN_BORDER;
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fillBg } };
      cell.font = {
        name: 'Calibri',
        size: 10,
        bold: colIdx === 0 || colIdx === 5,
        color: { argb: colIdx === 5 && c.percentage === 100 ? COLORS.emeraldText : COLORS.inkDark },
      };
      cell.alignment = {
        vertical: 'middle',
        horizontal: colIdx === 1 ? 'left' : 'center',
        wrapText: true,
      };
    });
    if (c.percentage === 100) {
      row.getCell(6).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.emeraldBg } };
    }
    row.height = 24;
  });

  // Total Footer Row
  const totalRowNum = catStart + 2 + stats.byCategory.length;
  const totalRow = wsSummary.getRow(totalRowNum);
  const totalVals = ['TOTAL', 'Seluruh Kategori Wawancara', stats.total, stats.answered, stats.unanswered, `${stats.percentage}%`];
  totalVals.forEach((v, idx) => {
    const cell = totalRow.getCell(idx + 1);
    cell.value = v;
    cell.border = THIN_BORDER;
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.skySoft } };
    cell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: COLORS.oceanDark } };
    cell.alignment = { vertical: 'middle', horizontal: idx === 1 ? 'left' : 'center' };
  });
  totalRow.height = 25;

  // =========================================================================
  // SHEET 2: HASIL WAWANCARA LENGKAP
  // =========================================================================
  const wsQA = wb.addWorksheet('Hasil Wawancara', {
    views: [{ state: 'frozen', ySplit: 4, showGridLines: true }],
  });

  const qaColWidths = [6, 7, 30, 18, 46, 24, 42, 46, 30, 15, 11, 15, 20];
  wsQA.columns = qaColWidths.map((w) => ({ width: w }));

  // Banner
  wsQA.mergeCells('A1:M1');
  const qaTitle = wsQA.getCell('A1');
  qaTitle.value = 'HASIL WAWANCARA LENGKAP — TOKO MALIK';
  qaTitle.font = { name: 'Calibri', size: 14, bold: true, color: { argb: COLORS.white } };
  qaTitle.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.oceanDark } };
  qaTitle.alignment = { vertical: 'middle', horizontal: 'center' };
  wsQA.getRow(1).height = 32;

  wsQA.mergeCells('A2:M2');
  const qaSub = wsQA.getCell('A2');
  qaSub.value = `Narasumber: ${metadata?.respondentName || 'Mas Aris/Mba Novi'} • Peneliti: ${
    metadata?.interviewerName || '-'
  } • Progres: ${stats.answered}/${stats.total} (${stats.percentage}%)`;
  qaSub.font = { name: 'Calibri', size: 10, italic: true, color: { argb: COLORS.oceanDark } };
  qaSub.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.skySoft } };
  qaSub.alignment = { vertical: 'middle', horizontal: 'center' };
  wsQA.getRow(2).height = 22;

  const qaHeaders = [
    'No',
    'Kode',
    'Kategori',
    'Target Narasumber',
    'Pertanyaan Utama',
    'Pilihan Jawaban',
    'Jawaban Detail Narasumber',
    'Jawaban Pertanyaan Lanjutan',
    'Catatan Peneliti',
    'Status',
    'Bookmark',
    'Perlu Ditanyakan',
    'Terakhir Diperbarui',
  ];

  const qaHeaderRow = wsQA.getRow(4);
  qaHeaders.forEach((h, i) => {
    const cell = qaHeaderRow.getCell(i + 1);
    cell.value = h;
    styleHeaderCell(cell, COLORS.skyPrimary);
  });
  qaHeaderRow.height = 28;
  wsQA.autoFilter = 'A4:M4';

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));

  questions.forEach((q, idx) => {
    const cat = categoryMap[q.categoryId];
    const followUps = getStructuredFollowUpEntries(q);
    const followUpText =
      followUps.length > 0
        ? followUps
            .map((fu) => `• ${fu.level >= 2 ? '[Pendalaman] ' : ''}${fu.question}\n  → ${fu.answer}`)
            .join('\n')
        : '-';

    const rowValues = [
      idx + 1,
      cat?.code || '-',
      q.category,
      q.targetRespondent || 'Mas Aris/Mba Novi',
      q.question,
      q.selectedOption || '-',
      q.answer || '-',
      followUpText,
      q.notes || '-',
      q.isAnswered ? 'Sudah Dijawab' : 'Belum Dijawab',
      q.isBookmarked ? 'Ya' : '-',
      q.needsFollowUp ? 'Ya' : '-',
      q.updatedAt ? new Date(q.updatedAt).toLocaleString('id-ID') : '-',
    ];

    const rowNum = 5 + idx;
    const row = wsQA.getRow(rowNum);
    const baseBg = idx % 2 === 0 ? COLORS.white : COLORS.zebraBg;

    rowValues.forEach((val, colIdx) => {
      const cell = row.getCell(colIdx + 1);
      cell.value = val;
      cell.border = THIN_BORDER;
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: baseBg } };
      cell.font = {
        name: 'Calibri',
        size: 10,
        bold: colIdx === 0 || colIdx === 1,
        color: { argb: val === '-' ? COLORS.inkMuted : COLORS.inkDark },
      };
      cell.alignment = {
        vertical: 'top',
        horizontal:
          colIdx === 0 || colIdx === 1 || colIdx === 9 || colIdx === 10 || colIdx === 11
            ? 'center'
            : 'left',
        wrapText: true,
      };
    });

    // Highlight Pilihan Jawaban if answered
    if (q.selectedOption) {
      const optCell = row.getCell(6);
      optCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.iceBg } };
      optCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.oceanDark } };
    }

    // Highlight Status Cell (Green if answered, Soft Slate if not)
    const statusCell = row.getCell(10);
    if (q.isAnswered) {
      statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.emeraldBg } };
      statusCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.emeraldText } };
    } else {
      statusCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.slateBg } };
      statusCell.font = { name: 'Calibri', size: 10, color: { argb: COLORS.slateText } };
    }

    // Highlight Bookmark / Follow-up flags
    if (q.isBookmarked) {
      const bmCell = row.getCell(11);
      bmCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.skySoft } };
      bmCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.oceanDark } };
    }
    if (q.needsFollowUp) {
      const fuCell = row.getCell(12);
      fuCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.amberBg } };
      fuCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: COLORS.amberText } };
    }

    row.height = estimateRowHeight(rowValues, qaColWidths);
  });

  // =========================================================================
  // SHEET 3: PERTANYAAN DITANDAI (BOOKMARK & TINDAK LANJUT)
  // =========================================================================
  const wsFlagged = wb.addWorksheet('Ditandai', {
    views: [{ state: 'frozen', ySplit: 3, showGridLines: true }],
  });

  const flagColWidths = [6, 10, 30, 48, 24, 44, 30, 22];
  wsFlagged.columns = flagColWidths.map((w) => ({ width: w }));

  wsFlagged.mergeCells('A1:H1');
  const flagTitle = wsFlagged.getCell('A1');
  flagTitle.value = 'DAFTAR PERTANYAAN DI-BOOKMARK & PERLU DITANYAKAN';
  flagTitle.font = { name: 'Calibri', size: 13, bold: true, color: { argb: COLORS.white } };
  flagTitle.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.cyanHeader } };
  flagTitle.alignment = { vertical: 'middle', horizontal: 'center' };
  wsFlagged.getRow(1).height = 30;

  const flagHeaders = [
    'No',
    'No. Soal',
    'Kategori',
    'Pertanyaan',
    'Pilihan',
    'Jawaban Narasumber',
    'Catatan',
    'Tanda',
  ];
  const flagHeaderRow = wsFlagged.getRow(3);
  flagHeaders.forEach((h, i) => {
    const cell = flagHeaderRow.getCell(i + 1);
    cell.value = h;
    styleHeaderCell(cell, COLORS.skyPrimary);
  });
  flagHeaderRow.height = 26;

  const flaggedItems = questions.filter((q) => q.isBookmarked || q.needsFollowUp);
  if (flaggedItems.length === 0) {
    wsFlagged.mergeCells('A4:H4');
    const emptyCell = wsFlagged.getCell('A4');
    emptyCell.value = 'Belum ada pertanyaan yang di-bookmark atau ditandai untuk ditanyakan.';
    emptyCell.font = { name: 'Calibri', size: 10, italic: true, color: { argb: COLORS.inkMuted } };
    emptyCell.alignment = { vertical: 'middle', horizontal: 'center' };
    emptyCell.border = THIN_BORDER;
    wsFlagged.getRow(4).height = 28;
  } else {
    flaggedItems.forEach((q, idx) => {
      const rowNum = 4 + idx;
      const row = wsFlagged.getRow(rowNum);
      const tanda = [q.isBookmarked ? 'Bookmark' : null, q.needsFollowUp ? 'Perlu Ditanyakan' : null]
        .filter(Boolean)
        .join(', ');
      const vals = [
        idx + 1,
        q.id,
        q.category,
        q.question,
        q.selectedOption || '-',
        q.answer || '(Belum dijawab)',
        q.notes || '-',
        tanda,
      ];
      const bg = idx % 2 === 0 ? COLORS.white : COLORS.zebraBg;
      vals.forEach((v, colIdx) => {
        const cell = row.getCell(colIdx + 1);
        cell.value = v;
        cell.border = THIN_BORDER;
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bg } };
        cell.font = {
          name: 'Calibri',
          size: 10,
          bold: colIdx === 0 || colIdx === 7,
          color: { argb: colIdx === 7 ? COLORS.amberText : COLORS.inkDark },
        };
        cell.alignment = {
          vertical: 'top',
          horizontal: colIdx === 0 || colIdx === 1 || colIdx === 7 ? 'center' : 'left',
          wrapText: true,
        };
      });
      row.getCell(8).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: COLORS.amberBg } };
      row.height = estimateRowHeight(vals, flagColWidths);
    });
  }

  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  const filename = `Hasil_Wawancara_Toko_Malik_${new Date().toISOString().slice(0, 10)}.xlsx`;
  saveAs(blob, filename);
  return filename;
}
