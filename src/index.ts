// mengimpor readline dari modul redline untuk membaca input dan output dari terminal
import * as readline from 'readline';

// di bawah ini adalah kode untuk antarmuka untuk membaca input dan output dari terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Fungsi bertipe return Promise<string> untuk membaca input pengguna dari terminal
function tanya(pertanyaan: string): Promise<string> {
    return new Promise((resolve) => rl.question(pertanyaan, resolve));
}
// di bawah ini deklarasi variable awal contoh let yang dinamis yang bisa di ubah nantinya dan const yang nilainya tetap

const pajak = 0.10; // mengatur pajak tetap 10%
const diskon = 100000; // set diskon tetap 100k
let harga = 0; // set  harga awal nya 0
let total = 0; //  set tottal  awlaanya nya 0
interface PesertaJLPT {
    id: string;
    nama: string;
    level: string;
    totalBiaya: number;
    sudahBayar: boolean;
}
const daftarPeserta: PesertaJLPT[] = [
    {
        id: "JLPT-001",
        nama: "rama",
        level: "n5",
        totalBiaya: 165000,
        sudahBayar: true,
    }
];
console.log(" sistem jlpt  "); 
// Fungsi bertipe return (number) untuk menghitung total biaya akhir setelah pajak 10%
function hitungTotalBiaya(hargaDasar: number): number {
    const nilaiPajak: number = hargaDasar * pajak;
    return hargaDasar + nilaiPajak;
}
function tampilSemusData(): void {
    if (daftarPeserta.length === 0) {
        console.log("\nData peserta masih kosong.");
        return;
    }
    console.log("\n== Daftar peserta Jlpt ==\n");
    console.table(daftarPeserta);

    // Loop while untuk menghitung total pemasukan (sesuai flowchart Read All)
    let i = 0;
    let totalPemasukan = 0;
    while (i < daftarPeserta.length) {
        const data = daftarPeserta[i];
        if (data) {
            totalPemasukan += data.totalBiaya;
        }
        i++;
    }
    console.log("Total Pemasukan: Rp " + totalPemasukan);
}
// DETAIL PESERTA BERDASARKAN ID (Read Detail)
async function tampilDetailPeserta(): Promise<void>   {
    if (daftarPeserta.length === 0) {
        console.log("\nData peserta masih kosong.");
        return;
    }

    const inputId = await tanya("Masukkan ID peserta (contoh: JLPT-001): ");
        const idCari = inputId.trim().toUpperCase();

        if (idCari === "") {
            console.log("ID tidak boleh kosong");
            return;
        }

        let ditemukan: PesertaJLPT | undefined;
        for (let i = 0; i < daftarPeserta.length; i++) {
            const data = daftarPeserta[i];
            if (data && data.id === idCari) {
                ditemukan = data;
                break;
            }
        }

        if (ditemukan) {
            console.log("\n== Detail Peserta ==");
            console.log("ID           : " + ditemukan.id);
            console.log("Nama         : " + ditemukan.nama);
            console.log("Level        : " + ditemukan.level);
            console.log("Total Biaya  : Rp " + ditemukan.totalBiaya);
            console.log("Status Bayar : " + (ditemukan.sudahBayar ? "Sudah bayar" : "Belum bayar"));
        } else {
            console.log("ID " + idCari + " tidak ditemukan");
        }
}


// UPDATE DATA PESERTA
async function updatePeserta(): Promise<void>  {
    if (daftarPeserta.length === 0) {
        console.log("\nData peserta masih kosong.");
        return;
    }

    const inputId = await tanya("Masukkan ID peserta yang ingin diubah: ");
    const idCari = inputId.trim().toUpperCase();
    if (idCari === "") {
        console.log("ID tidak boleh kosong!");
        return;
    }

    const index = daftarPeserta.findIndex((data) => data.id === idCari);

    if (index === -1) {
        console.log("ID " + idCari + " tidak ditemukan.");
        return;
    }

    const peserta = daftarPeserta[index]!;

    // Menampilkan nilai lama sebelum diubah
    console.log("\n== DATA LAMA PESERTA ==");
    console.log("ID           : " + peserta.id);
    console.log("Nama         : " + peserta.nama);
    console.log("Level        : " + peserta.level);
    console.log("Total Biaya  : Rp " + peserta.totalBiaya);
    console.log("Status Bayar : " + (peserta.sudahBayar ? "Sudah bayar" : "Belum bayar"));
    console.log("\n(Tekan Enter langsung jika kolom tidak ingin diubah)");

    // 1. Ubah Nama (bisa dilewati)
    const namaBaru = await tanya("Nama baru [" + peserta.nama + "]: ");
    if (namaBaru.trim() !== "") {
        if (!isNaN(Number(namaBaru))) {
            console.log("Input nama harus huruf! Perubahan dibatalkan.");
            return;
        }
        peserta.nama = namaBaru.trim();
    }

    // 2. Ubah Level (bisa dilewati + validasi + hitung ulang biaya)
    const levelBaru = await tanya("Level baru (n1-n5) [" + peserta.level + "]: ");
    if (levelBaru.trim() !== "") {
        const level = levelBaru.trim().toLowerCase();
        let hargaBaru = 0;

        switch (level) {
            case "n5": hargaBaru = 250000; break;
            case "n4": hargaBaru = 260000; break;
            case "n3": hargaBaru = 300000; break;
            case "n2": hargaBaru = 350000; break;
            case "n1": hargaBaru = 360000; break;
            default:
                console.log("Level tidak valid! Cuman ada n1-n5. Perubahan dibatalkan.");
                return;
        }

        peserta.level = level;
        peserta.totalBiaya = hargaBaru + (hargaBaru * pajak);
    }

    // 3. Ubah Status Pembayaran (bisa dilewati + validasi)
    const statusBaru = await tanya("Sudah bayar? (y/n) [" + (peserta.sudahBayar ? "y" : "n") + "]: ");
    if (statusBaru.trim() !== "") {
        const jawaban = statusBaru.trim().toLowerCase();
        if (jawaban === "y") {
            peserta.sudahBayar = true;
        } else if (jawaban === "n") {
            peserta.sudahBayar = false;
        } else {
            console.log("Input status harus y atau n! Perubahan dibatalkan.");
            return;
        }
    }

    console.log("\nData peserta " + peserta.id + " berhasil diperbarui!");
}

// HAPUS DATA PESERTA (Delete)
async function hapusPeserta() : Promise<void> {
    if (daftarPeserta.length === 0) {
        console.log("\nData peserta masih kosong.");
        return;
    }

    const inputId = await tanya("Masukkan ID peserta yang ingin dihapus: ");
    const idCari = inputId.trim().toUpperCase();

    if (idCari === "") {
        console.log("ID tidak boleh kosong!");
        return;
    }

    const index = daftarPeserta.findIndex((data) => data.id === idCari);

    if (index === -1) {
        console.log("ID " + idCari + " tidak ditemukan.");
        return;
    }

    const target = daftarPeserta[index]!;
    console.log("\n== DATA YANG AKAN DIHAPUS ==");
    console.log("ID    : " + target.id);
    console.log("Nama  : " + target.nama);
    console.log("Level : " + target.level);

    const konfirmasi = await tanya("Yakin ingin menghapus data ini? (y/n): ");
    const jawab = konfirmasi.trim().toLowerCase();

    if (jawab === "y") {
        daftarPeserta.splice(index, 1);
        console.log("Data peserta " + idCari + " berhasil dihapus!");
    } else if (jawab === "n") {
        console.log("Penghapusan data dibatalkan.");
    } else {
        console.log("Input harus y atau n! Penghapusan dibatalkan.");
    }
}

async function cariPeserta() : Promise<void> {
  console.log("\n=== CARI DATA PESERTA JLPT ===");

  // 1. Cek apakah data peserta masih kosong
  if (daftarPeserta.length === 0) {
    console.log("Belum ada data peserta yang terdaftar.");
    return;
  }

  // 2. Minta kata kunci pencarian dari user
  const keywordInput = await tanya("Masukkan ID, Nama, atau Level (N5-N1) yang dicari: ");
  const keyword = keywordInput.trim().toLowerCase();

  if (!keyword) {
    console.log("Kata kunci pencarian tidak boleh kosong.");
    return;
  }

  // 3. Filter array daftarPeserta berdasarkan ID, Nama, atau Level
  const hasilPencarian = daftarPeserta.filter((peserta) => {
    const cocokId = peserta.id.toLowerCase() === keyword;
    const cocokNama = peserta.nama.toLowerCase().includes(keyword);
    const cocokLevel = peserta.level.toLowerCase() === keyword;

    return cocokId || cocokNama || cocokLevel;
  });

  // 4. Tampilkan hasil pencarian
  if (hasilPencarian.length === 0) {
    console.log(`Data peserta dengan kata kunci "${keywordInput.trim()}" tidak ditemukan.`);
    return;
  }

  console.log(`\nDitemukan ${hasilPencarian.length} peserta:`);
  hasilPencarian.forEach((p, index) => {
    console.log(`${index + 1}. [${p.id}] ${p.nama} - Level ${p.level}`);
    // Jika di object peserta ada field lain (seperti nilai, status, atau metodeBayar), bisa ditambahkan di sini:
    // console.log(`   Nilai: ${p.nilai} | Status: ${p.status}`);
  });
}
// Fungsi menu utama dengan perulangan while
async function tampilMenuUtama() : Promise<void> {
    let jalan = true;
    while (jalan) {
        console.log("\n== Menu Utama ==");
        console.log("1 Tambah Peserta (Create)");
        console.log("2 lihat semua daftar peserta (read all)");
        console.log("3 lihat detail Peserta ny id (read Detail)");
        console.log("4 ubah data peserta (update)");
        console.log("5 hapus data peserta (delete)");
        console.log("6 cari dan filter peserta (search)");
        console.log("7 keluar");

        const pilihanMenu = await tanya("pilih menu (1-7): ");
        switch (pilihanMenu.trim()) {
            case "1":
                await inputPendaftaran();
                break;
            case "2":
                tampilSemusData();
                break;
            case "3":
                await tampilDetailPeserta();
                break;
            case "4":
                await updatePeserta();
                break;
            case "5":
                await hapusPeserta();
                break;
            case "6":
                await cariPeserta();
                break;
            case "7":
                jalan = false;
                break;
            default:
                console.log("\n[ERROR] Pilihan tidak valid! Masukkan angka 1-7.\n");
                break;
        }
    }

    console.log("Program selesai.");
    rl.close();
}
// Fungsi pendaftaran peserta baru (Create)
async function inputPendaftaran() : Promise<void> {
    const nama = await tanya("Masukkan nama: ");

    if (nama.trim() === "") {
        console.log("input tidak boleh kosong");
        return;
    }

    if (!isNaN(Number(nama))) {
        console.log("input harus huruf");
        return;
    }

    const pilihLevel = await tanya("pilih level n1 n2 n3 n4 n5: ");
    switch (pilihLevel.trim().toLowerCase()) {
        case "n5": harga = 250000; break;
        case "n4": harga = 260000; break;
        case "n3": harga = 300000; break;
        case "n2": harga = 350000; break;
        case "n1": harga = 360000; break;
        default:
            console.log("Tuu level gak ada bro sorry yeee cuman ada n1-n5!");
            return;
    }

    const inputSkor = await tanya("Masukkan hasil skor tes nya ya kakak :3 (0-100): ");
    let skorTes = Number(inputSkor);

    const inputMember = await tanya("apakah kamu member ? (y/n): ");
    let member = (inputMember.trim().toLowerCase() == 'y');

    const metodeBayar = await tanya("bayar (tunai/transfer/dana): ");
// Seleksi kondisi nested 3 tingkat: cek lulus -> cek skor & member -> switch metode bayar
    if (skorTes >= 50) {
        if (skorTes >= 80 && member == true) {
            switch (metodeBayar.trim().toLowerCase()) {
                case "dana":
                    harga -= diskon;
                    break;
                case "transfer":
                    harga -= (diskon / 2);
                    break;
                case "tunai":
                    break;
                default:
                    console.log("metode tidak ada ");
                    break;
            }
        }
    } else {
        console.log("Tidak lulus");
    }
   // Menghitung total biaya akhir melalui fungsi bertipe return
    total = hitungTotalBiaya(harga);
    console.log("totalbayar " + nama + " : Rp " + total);

    const idBaru = "JLPT-00" + (daftarPeserta.length + 1);
    daftarPeserta.push({
        id: idBaru,
        nama: nama.trim(),
        level: pilihLevel.trim().toLowerCase(),
        totalBiaya: total,
        sudahBayar: true,
    });
    console.log("id berhasil di simpan: " + idBaru);
}

tampilMenuUtama();