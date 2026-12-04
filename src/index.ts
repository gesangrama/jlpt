// mengimpor readline dari modul redline untuk membaca input dan output dari terminal
import * as readline from 'readline';

// di bawah ini adalah kode untuk antarmuka untuk membaca input dan output dari terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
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
async function tampilDetailPeserta()  {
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
async function updatePeserta() {
    if (daftarPeserta.length === 0) {
        console.log("\nData peserta masih kosong.");
        return;
    }

    const inputId = await tanya("Masukkan ID peserta yang ingin diubah: ");
    const idCari = inputId.trim().toUpperCase();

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
async function hapusPeserta() {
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