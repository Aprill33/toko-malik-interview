import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { getStructuredFollowUpEntries } from '../data/followUps';

function formatDateID(dateStr) {
  if (!dateStr) return '-';
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export function exportToPDF({ questions, categories, metadata, stats }) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header Banner (Ocean Sky Blue aesthetic)
  doc.setFillColor(3, 105, 161); // Ocean Sky Blue header
  doc.rect(0, 0, pageWidth, 34, 'F');
  doc.setFillColor(56, 189, 248); // Bright Sky Blue accent bar
  doc.rect(0, 34, pageWidth, 2.5, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text('HASIL WAWANCARA PENELITIAN TUGAS AKHIR', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text('Objek Penelitian: Toko Malik — Pengadaan, Pengelolaan Stok & Penjualan', 14, 23);
  doc.setFontSize(8.5);
  doc.text(`Dicetak pada: ${formatDateID(new Date().toISOString())}`, 14, 29.5);

  // Metadata Box
  doc.setTextColor(48, 36, 61);
  autoTable(doc, {
    startY: 42,
    theme: 'grid',
    head: [['Informasi Kegiatan Wawancara', 'Keterangan']],
    body: [
      ['Judul / Fokus TA', metadata?.thesisTitle || 'Sistem Informasi Toko Malik'],
      ['Peneliti / Pewawancara', metadata?.interviewerName || '-'],
      ['Narasumber', `${metadata?.respondentName || 'Mas Aris/Mba Novi'} (${metadata?.respondentRole || 'Toko Malik'})`],
      ['Lokasi & Tanggal', `${metadata?.location || 'Toko Malik'} • ${formatDateID(metadata?.interviewDate)}`],
      [
        'Progres Kelengkapan',
        `${stats.answered} dari ${stats.total} pertanyaan terjawab (${stats.percentage}%) • ${stats.bookmarked} ditandai`,
      ],
    ],
    headStyles: {
      fillColor: [2, 132, 199],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9.5,
    },
    styles: {
      fontSize: 9,
      cellPadding: 3,
      textColor: [15, 23, 42],
      lineColor: [186, 230, 253],
    },
    columnStyles: {
      0: { cellWidth: 52, fontStyle: 'bold', fillColor: [240, 249, 255] },
    },
  });

  // Category Progress Summary Table
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 7,
    theme: 'striped',
    head: [['Kode', 'Kategori Wawancara', 'Terjawab', 'Total', 'Progres']],
    body: stats.byCategory.map((c) => [c.code, c.name, `${c.answered}`, `${c.total}`, `${c.percentage}%`]),
    headStyles: {
      fillColor: [8, 145, 178],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
    },
    styles: {
      fontSize: 8.5,
      cellPadding: 2.5,
      textColor: [15, 23, 42],
    },
    alternateRowStyles: {
      fillColor: [240, 249, 255],
    },
    columnStyles: {
      0: { cellWidth: 14, halign: 'center', fontStyle: 'bold' },
      2: { cellWidth: 20, halign: 'center' },
      3: { cellWidth: 18, halign: 'center' },
      4: { cellWidth: 20, halign: 'center', fontStyle: 'bold' },
    },
  });

  // Detailed Q&A by Category
  let currentY = doc.lastAutoTable.finalY + 10;

  categories.forEach((cat) => {
    const catQuestions = questions.filter((q) => q.categoryId === cat.id);
    if (catQuestions.length === 0) return;

    if (currentY > 250) {
      doc.addPage();
      currentY = 18;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(3, 105, 161);
    doc.text(`${cat.code}. ${cat.name} (${catQuestions.length} Pertanyaan)`, 14, currentY);
    currentY += 3;

    const rows = catQuestions.map((q, idx) => {
      const answerParts = [];
      if (q.selectedOption) {
        answerParts.push(`[Pilihan: ${q.selectedOption}]`);
      }
      if (q.answer && q.answer.trim()) {
        answerParts.push(q.answer.trim());
      }
      const followUps = getStructuredFollowUpEntries(q);
      if (followUps.length > 0) {
        answerParts.push(
          '--- Pertanyaan Lanjutan ---\n' +
            followUps.map((fu) => `• ${fu.question}\n  Jawab: ${fu.answer}`).join('\n')
        );
      }
      const combinedAnswer = answerParts.length > 0 ? answerParts.join('\n') : '(Belum dijawab)';
      const notesText = q.notes && q.notes.trim() ? q.notes.trim() : '-';

      return [
        `${idx + 1}`,
        q.question,
        combinedAnswer,
        notesText,
        q.isAnswered ? 'Sudah' : 'Belum',
      ];
    });

    autoTable(doc, {
      startY: currentY,
      theme: 'grid',
      head: [['No', 'Pertanyaan Wawancara', 'Jawaban Narasumber', 'Catatan Tambahan', 'Status']],
      body: rows,
      headStyles: {
        fillColor: [2, 132, 199],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 8.5,
      },
      styles: {
        fontSize: 8,
        cellPadding: 2.8,
        textColor: [15, 23, 42],
        lineColor: [186, 230, 253],
        overflow: 'linebreak',
      },
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        1: { cellWidth: 62 },
        2: { cellWidth: 62 },
        3: { cellWidth: 34 },
        4: { cellWidth: 14, halign: 'center' },
      },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 4) {
          if (data.cell.raw === 'Sudah') {
            data.cell.styles.textColor = [5, 150, 105];
            data.cell.styles.fontStyle = 'bold';
          } else {
            data.cell.styles.textColor = [156, 163, 175];
          }
        }
      },
    });

    currentY = doc.lastAutoTable.finalY + 9;
  });

  // Footer with Page Numbers
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(139, 129, 152);
    doc.text(
      `Toko Malik Interview Guide • Tugas Akhir • Halaman ${i} dari ${totalPages}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 8,
      { align: 'center' }
    );
  }

  const filename = `Hasil_Wawancara_Toko_Malik_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(filename);
  return filename;
}
