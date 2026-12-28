import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const KOP_INFO = {
  name: "KJWJA KOPERASI INDONESIA",
  subName: "Koperasi Jasa Warga Jawa Amanah",
  address: "Jl. Dongkelan No. 351, Sewon, Bantul, DI Yogyakarta",
  bank: "BRI: 0245-01-002175-56-2 a.n. KJWJA Koperasi Indonesia",
};

const STATUS_LABEL = {
  pending: "Menunggu Konfirmasi",
  approved: "Diterima",
  rejected: "Ditolak",
};

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function formatDateID(dateStr) {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function sanitizeFileName(text) {
  return String(text || "pendaftar")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function drawKopSurat(doc) {
  // Garis aksen atas
  doc.setFillColor(23, 134, 180);
  doc.rect(0, 0, 210, 6, "F");

  // Judul kop
  doc.setTextColor(4, 32, 46);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(KOP_INFO.name, 14, 20);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(KOP_INFO.subName, 14, 26);
  doc.text(KOP_INFO.address, 14, 31);
  doc.text(KOP_INFO.bank, 14, 36);

  // Garis pemisah ganda
  doc.setDrawColor(4, 32, 46);
  doc.setLineWidth(0.8);
  doc.line(14, 41, 196, 41);
  doc.setLineWidth(0.3);
  doc.line(14, 42.5, 196, 42.5);
}

/**
 * Download PDF 1 lembar formulir resmi per pendaftar
 */
export function exportSingleRegistrationPdf(reg) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  drawKopSurat(doc);

  // Judul Dokumen
  doc.setTextColor(4, 32, 46);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("FORMULIR PENDAFTARAN ANGGOTA", 105, 54, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `ID: ${reg.id ? String(reg.id).slice(0, 8).toUpperCase() : "-"}  |  Tanggal Daftar: ${formatDateID(reg.created_at)} WIB`,
    105,
    60,
    { align: "center" }
  );

  // Tabel Identitas & Simpanan
  const statusText = STATUS_LABEL[reg.status] || "Menunggu Konfirmasi";
  const planText =
    reg.mandatory_plan === "tahunan"
      ? "Tahunan (Rp 300.000 / tahun)"
      : "Bulanan (Rp 25.000 / bulan)";

  autoTable(doc, {
    startY: 68,
    theme: "grid",
    styles: {
      fontSize: 10,
      cellPadding: 4,
      textColor: [15, 23, 42],
      lineColor: [203, 213, 225],
    },
    columnStyles: {
      0: { cellWidth: 58, fontStyle: "bold", fillColor: [248, 250, 252] },
      1: { cellWidth: 124 },
    },
    body: [
      ["Status Pendaftaran", statusText],
      ["Nama Lengkap", reg.full_name || "-"],
      ["NIK / No. KTP", reg.nik || "-"],
      ["No. WhatsApp", reg.whatsapp || "-"],
      ["Alamat Lengkap", reg.address || "-"],
      ["Pilihan Simpanan Wajib", planText],
      ["Nominal Simpanan Wajib", formatRupiah(reg.mandatory_amount)],
      ["Nominal Simpanan Sukarela", formatRupiah(reg.voluntary_amount)],
      ["Total Setoran Awal", formatRupiah(reg.total_amount)],
      ["Lampiran Foto KTP", reg.ktp_path ? "Terunggah di Sistem" : "Belum Diunggah"],
      ["Catatan Tambahan", reg.notes || "-"],
    ],
  });

  const afterTableY = doc.lastAutoTable.finalY + 12;

  // Pernyataan singkat
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const statement =
    "Dengan ini saya menyatakan bahwa data yang diisikan adalah benar dan bersedia mematuhi Anggaran Dasar serta Anggaran Rumah Tangga (AD/ART) KJWJA Koperasi Indonesia.";
  const splitStatement = doc.splitTextToSize(statement, 182);
  doc.text(splitStatement, 14, afterTableY);

  // Kolom Tanda Tangan
  const signY = afterTableY + 22;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);

  doc.text("Calon Anggota,", 48, signY, { align: "center" });
  doc.text("Pengurus KJWJA,", 162, signY, { align: "center" });

  doc.setDrawColor(148, 163, 184);
  doc.line(22, signY + 24, 74, signY + 24);
  doc.line(136, signY + 24, 188, signY + 24);

  doc.setFont("helvetica", "bold");
  doc.text(reg.full_name || "_________________", 48, signY + 30, {
    align: "center",
  });
  doc.text("Ketua / Sekretariat", 162, signY + 30, { align: "center" });

  // Footer halaman
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    "Dokumen ini dicetak secara otomatis dari Dashboard Admin KJWJA Koperasi Indonesia.",
    105,
    287,
    { align: "center" }
  );

  const fileName = `formulir-kjwja-${sanitizeFileName(reg.full_name)}.pdf`;
  doc.save(fileName);
}

/**
 * Download PDF rekap tabel seluruh pendaftar
 */
export function exportRecapRegistrationsPdf(list = [], filterLabel = "Semua") {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

  doc.setFillColor(23, 134, 180);
  doc.rect(0, 0, 297, 5, "F");

  doc.setTextColor(4, 32, 46);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("REKAP PENDAFTAR ANGGOTA KJWJA KOPERASI INDONESIA", 14, 16);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Filter Status: ${filterLabel}  |  Total Data: ${list.length}  |  Dicetak: ${formatDateID(new Date().toISOString())} WIB`,
    14,
    22
  );

  const rows = list.map((item, idx) => [
    idx + 1,
    item.full_name || "-",
    item.whatsapp || "-",
    item.nik || "-",
    item.mandatory_plan === "tahunan" ? "Tahunan" : "Bulanan",
    formatRupiah(item.total_amount),
    STATUS_LABEL[item.status] || "Menunggu",
    item.created_at
      ? new Date(item.created_at).toLocaleDateString("id-ID")
      : "-",
  ]);

  autoTable(doc, {
    startY: 28,
    head: [
      [
        "No",
        "Nama Lengkap",
        "No. WA",
        "NIK",
        "Simpanan Wajib",
        "Total Transfer",
        "Status",
        "Tanggal",
      ],
    ],
    body: rows,
    theme: "striped",
    headStyles: {
      fillColor: [4, 32, 46],
      textColor: [255, 255, 255],
      fontSize: 9,
    },
    styles: {
      fontSize: 8.5,
      cellPadding: 3,
      valign: "middle",
    },
  });

  const dateTag = new Date().toISOString().slice(0, 10);
  doc.save(`rekap-pendaftar-kjwja-${dateTag}.pdf`);
}