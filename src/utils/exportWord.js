import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  ShadingType,
} from 'docx';
import { saveAs } from 'file-saver';
import { getStructuredFollowUpEntries } from '../data/followUps';

const BORDER_COLOR = 'BAE6FD';
const HEADER_FILL = 'E0F2FE';
const PINK_FILL = 'CFFAFE';

const tableBorders = {
  top: { style: BorderStyle.SINGLE, size: 1, color: BORDER_COLOR },
  bottom: { style: BorderStyle.SINGLE, size: 1, color: BORDER_COLOR },
  left: { style: BorderStyle.SINGLE, size: 1, color: BORDER_COLOR },
  right: { style: BorderStyle.SINGLE, size: 1, color: BORDER_COLOR },
  insideHorizontal: { style: BorderStyle.SINGLE, size: 1, color: BORDER_COLOR },
  insideVertical: { style: BorderStyle.SINGLE, size: 1, color: BORDER_COLOR },
};

function makeCell(text, { bold = false, fill = null, widthPct = null, color = '30243D', italic = false } = {}) {
  const cellOptions = {
    children: [
      new Paragraph({
        spacing: { before: 60, after: 60 },
        children: [
          new TextRun({
            text: text || '-',
            bold,
            italics: italic,
            size: 20, // 10pt
            font: 'Calibri',
            color,
          }),
        ],
      }),
    ],
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
  };

  if (fill) {
    cellOptions.shading = { type: ShadingType.CLEAR, fill };
  }
  if (widthPct) {
    cellOptions.width = { size: widthPct, type: WidthType.PERCENTAGE };
  }

  return new TableCell(cellOptions);
}

export async function exportToWord({ questions, categories, metadata, stats }) {
  const children = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: 'TRANSKRIP & HASIL WAWANCARA PENELITIAN TUGAS AKHIR',
          bold: true,
          size: 32,
          color: '0369A1',
          font: 'Calibri',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 300 },
      children: [
        new TextRun({
          text: 'Objek Penelitian: Toko Malik — Proses Pengadaan, Pengelolaan Stok, dan Penjualan',
          size: 22,
          color: '8B8198',
          font: 'Calibri',
        }),
      ],
    }),

    // Metadata table
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: tableBorders,
      rows: [
        new TableRow({
          children: [
            makeCell('Judul / Fokus Penelitian', { bold: true, fill: HEADER_FILL, widthPct: 32 }),
            makeCell(metadata?.thesisTitle || 'Sistem Informasi Toko Malik', { widthPct: 68 }),
          ],
        }),
        new TableRow({
          children: [
            makeCell('Peneliti / Pewawancara', { bold: true, fill: HEADER_FILL, widthPct: 32 }),
            makeCell(metadata?.interviewerName || '-', { widthPct: 68 }),
          ],
        }),
        new TableRow({
          children: [
            makeCell('Narasumber', { bold: true, fill: HEADER_FILL, widthPct: 32 }),
            makeCell(
              `${metadata?.respondentName || 'Mas Aris/Mba Novi'} (${metadata?.respondentRole || 'Toko Malik'})`,
              { widthPct: 68 }
            ),
          ],
        }),
        new TableRow({
          children: [
            makeCell('Lokasi & Tanggal', { bold: true, fill: HEADER_FILL, widthPct: 32 }),
            makeCell(`${metadata?.location || 'Toko Malik'} • ${metadata?.interviewDate || '-'}`, {
              widthPct: 68,
            }),
          ],
        }),
        new TableRow({
          children: [
            makeCell('Ringkasan Progres', { bold: true, fill: PINK_FILL, widthPct: 32 }),
            makeCell(
              `${stats.answered} dari ${stats.total} pertanyaan terjawab (${stats.percentage}%) • ${stats.bookmarked} ditandai penting`,
              { bold: true, widthPct: 68 }
            ),
          ],
        }),
      ],
    }),

    new Paragraph({
      text: '',
      spacing: { after: 200 },
    }),

    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 120, after: 120 },
      children: [
        new TextRun({
          text: 'Ringkasan Kelengkapan per Kategori',
          bold: true,
          size: 26,
          color: '0369A1',
          font: 'Calibri',
        }),
      ],
    }),

    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: tableBorders,
      rows: [
        new TableRow({
          children: [
            makeCell('Kode', { bold: true, fill: HEADER_FILL, widthPct: 10 }),
            makeCell('Kategori Wawancara', { bold: true, fill: HEADER_FILL, widthPct: 54 }),
            makeCell('Terjawab', { bold: true, fill: HEADER_FILL, widthPct: 12 }),
            makeCell('Total', { bold: true, fill: HEADER_FILL, widthPct: 12 }),
            makeCell('Progres', { bold: true, fill: HEADER_FILL, widthPct: 12 }),
          ],
        }),
        ...stats.byCategory.map(
          (cat) =>
            new TableRow({
              children: [
                makeCell(cat.code, { bold: true }),
                makeCell(cat.name),
                makeCell(String(cat.answered)),
                makeCell(String(cat.total)),
                makeCell(`${cat.percentage}%`, { bold: true }),
              ],
            })
        ),
      ],
    }),
  ];

  // Category Q&A Sections
  categories.forEach((cat) => {
    const catQuestions = questions.filter((q) => q.categoryId === cat.id);
    if (catQuestions.length === 0) return;

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 320, after: 120 },
        children: [
          new TextRun({
            text: `${cat.code}. ${cat.name} (${catQuestions.length} Pertanyaan)`,
            bold: true,
            size: 25,
            color: '0284C7',
            font: 'Calibri',
          }),
        ],
      })
    );

    const rows = [
      new TableRow({
        children: [
          makeCell('No', { bold: true, fill: PINK_FILL, widthPct: 7 }),
          makeCell('Pertanyaan Wawancara', { bold: true, fill: PINK_FILL, widthPct: 35 }),
          makeCell('Jawaban Narasumber', { bold: true, fill: PINK_FILL, widthPct: 38 }),
          makeCell('Catatan Tambahan', { bold: true, fill: PINK_FILL, widthPct: 20 }),
        ],
      }),
      ...catQuestions.map((q, idx) => {
        const answerParts = [];
        if (q.selectedOption) answerParts.push(`[Pilihan: ${q.selectedOption}]`);
        if (q.answer && q.answer.trim()) answerParts.push(q.answer.trim());
        const followUps = getStructuredFollowUpEntries(q);
        if (followUps.length > 0) {
          answerParts.push(
            'Lanjutan: ' + followUps.map((fu) => `${fu.question} => ${fu.answer}`).join(' | ')
          );
        }
        const combinedAnswer = answerParts.length > 0 ? answerParts.join(' — ') : '(Belum dijawab)';

        return new TableRow({
          children: [
            makeCell(String(idx + 1), { bold: true }),
            makeCell(q.question),
            makeCell(combinedAnswer, {
              italic: answerParts.length === 0,
              color: answerParts.length === 0 ? '8B8198' : '30243D',
            }),
            makeCell(q.notes && q.notes.trim() ? q.notes.trim() : '-'),
          ],
        });
      }),
    ];

    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: tableBorders,
        rows,
      })
    );
  });

  const doc = new Document({
    creator: 'Toko Malik Interview Guide',
    title: 'Hasil Wawancara Penelitian Tugas Akhir - Toko Malik',
    description: 'Dokumen transkrip dan hasil wawancara Toko Malik',
    sections: [{ children }],
  });

  const blob = await Packer.toBlob(doc);
  const filename = `Hasil_Wawancara_Toko_Malik_${new Date().toISOString().slice(0, 10)}.docx`;
  saveAs(blob, filename);
  return filename;
}
