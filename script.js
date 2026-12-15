const nomorWA = "6285857877079";

function buatLinkWA(pesan) {
  const teksTerenkode = encodeURIComponent(pesan);
  return "https://wa.me" + "/" + nomorWA + "?text=" + teksTerenkode;
}


// 1. Toggle Menu Navigasi Mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
}

// 2. Fitur Cek Persyaratan Dokumen Dinamis
const dataSyarat = {
  tahunan: {
    judul: "Perpanjang Pajak Tahunan",
    syarat: [
      "STNK Asli dan Fotokopi",
      "KTP Asli Pemilik sesuai STNK (atau foto/scan jika tanpa KTP)",
      "BPKB Asli / Fotokopi (atau surat keterangan leasing jika masih kredit)"
    ]
  },
  lima_tahunan: {
    judul: "Pajak 5 Tahunan (Ganti Plat)",
    syarat: [
      "STNK Asli",
      "BPKB Asli (atau surat pengantar leasing)",
      "KTP Asli Pemilik sesuai STNK",
      "Hasil gesek nomor rangka & mesin (cek fisik kendaraan)"
    ]
  },
  balik_nama: {
    judul: "Balik Nama Kendaraan (BBNKB)",
    syarat: [
      "STNK Asli",
      "BPKB Asli",
      "KTP Asli Pemilik Baru",
      "Kwitansi pembelian bermaterai Rp10.000",
      "Hasil cek fisik kendaraan"
    ]
  },
  mutasi: {
    judul: "Mutasi Keluar / Masuk Daerah",
    syarat: [
      "STNK Asli & BPKB Asli",
      "KTP Asli sesuai alamat tujuan mutasi",
      "Kwitansi jual beli bermaterai",
      "Hasil cek fisik kendaraan dari Samsat asal"
    ]
  },
  hilang: {
    judul: "Pengurusan STNK Hilang",
    syarat: [
      "Surat Keterangan Kehilangan dari Kepolisian",
      "BPKB Asli",
      "KTP Asli Pemilik sesuai BPKB",
      "Hasil cek fisik kendaraan"
    ]
  }
};

const selectLayanan = document.getElementById("jenisLayanan");
const hasilSyarat = document.getElementById("hasilSyarat");
const btnPesanLayanan = document.getElementById("btnPesanLayanan");

function updateSyarat() {
  if (!selectLayanan || !hasilSyarat || !btnPesanLayanan) return;

  const pilihan = selectLayanan.value;
  const info = dataSyarat[pilihan];

  const listHTML = info.syarat.map(item => `<li>${item}</li>`).join("");
  hasilSyarat.innerHTML = `
    <strong>Dokumen yang perlu disiapkan (${info.judul}):</strong>
    <ul>${listHTML}</ul>
  `;

  btnPesanLayanan.href = buatLinkWA(`Halo Admin, saya ingin menanyakan biaya dan proses untuk layanan *${info.judul}*.`);
}

if (selectLayanan) {
  selectLayanan.addEventListener("change", updateSyarat);
  updateSyarat();
}

// 3. Atur Link Tombol WA Hero & Tombol WA Mengambang
const pesanUmum = "Halo Admin, saya ingin konsultasi mengenai pengurusan surat/pajak kendaraan.";

const heroWa = document.getElementById("heroWa");
if (heroWa) {
  heroWa.href = buatLinkWA(pesanUmum);
}

const floatingWa = document.getElementById("floatingWa");
if (floatingWa) {
  floatingWa.href = buatLinkWA(pesanUmum);
}

// 4. Accordion FAQ
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("active");

    const icon = btn.querySelector("span");
    icon.textContent = item.classList.contains("active") ? "−" : "+";
  });
});
