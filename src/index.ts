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
    const inputId = await tanya("Masukkan ID peserta yang ingin diubah: ");
        const idCari = inputId.trim().toUpperCase();

        let ditemukan: PesertaJLPT | undefined;

        for (let i = 0; i < daftarPeserta.length; i++) {
            const data = daftarPeserta[i];

            if (data && data.id === idCari) {
                ditemukan = data;
                break;
            }
        }

        if (!ditemukan) {
            console.log("ID peserta tidak ditemukan.");
           
            return;
        }

        const peserta = ditemukan;

        console.log("\n== UPDATE DATA PESERTA ==");
        console.log("1. Ubah level tes");
        console.log("2. Ubah status pembayaran");

     const pilihan = await tanya("Pilih data yang ingin diubah (1-2): ");   
            if (pilihan.trim() === "1") {
               const levelBaru = await tanya("Masukkan level baru (N1-N5): "); 
                    const level = levelBaru.trim().toLowerCase();

                    if (!["n1", "n2", "n3", "n4", "n5"].includes(level)) {
                        console.log("Level tidak valid!");
                    } else {
                        peserta.level = level;
                        console.log("Level berhasil diperbarui!");
                    }

                    
                

            } else if (pilihan.trim() === "2") {
              const status = await tanya("Sudah bayar? (y/n): ");
                    const jawaban = status.trim().toLowerCase();

                    if (jawaban === "y") {
                        peserta.sudahBayar = true;
                        console.log("Status pembayaran: Sudah bayar");
                    } else if (jawaban === "n") {
                        peserta.sudahBayar = false;
                        console.log("Status pembayaran: Belum bayar");
                    } else {
                        console.log("Input harus y atau n!");
                    }
            } else {
                console.log("Pilihan tidak valid!");
              
            }
}

// MENU UTAMA
async function tampilMenuUtama() {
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

   const pilihanMenu = await tanya("pilih menu (1-7):");
        switch (pilihanMenu.trim()) {
            case "1":
                await inputPendaftaran();
                break;
            case "2":
                await tampilSemusData();  
                break;
            case "3":
                await tampilDetailPeserta();
                break;
            case "4":
                await updatePeserta();
                break;

            case "5":
            case "6":
    console.log("masih proses.");
   
    break;
    case "7":
    jalan = false;
    break;
    default:
                console.log("\n[ERROR] Pilihan tidak valid! Masukkan angka 1-7.\n");
                break;
        } // <--- ini penutup switch (di atas Program selesai)
    } // <--- ini penutup while (di atas Program selesai)

    console.log("Program selesai.");
    rl.close();
} 
async function inputPendaftaran() {
// pertanyaan meminta input nama kalian
const nama = await tanya("Masukkan nama: ");

    // kondisi jika input kosong

    if (nama.trim() === "") {
        console.log("input tidak boleh kosong");
        
        return;
    }

    // kondisi jika input angka
    if (!isNaN(Number(nama))){
        console.log("input harus huruf");
        
        return;
    }
    // pertnyaan meminta kalaian menginput atau memeilih kevel
    const pilihLevel = await tanya("pilih level n1 n2 n3 n4 n5: ");
        // LEVEL 1: SWITCH PERTAMA cek level yang akan di pilih supaya sistem bisa nentuin harganya
        switch (pilihLevel.trim().toLowerCase()) {
            case "n5":
         harga = 250000; break;
            case "n4":
         harga = 260000; break;
            case "n3":
             harga = 300000;   break;
            case"n2":
            harga = 350000; break;
            case"n1":
            harga = 360000;  break;
            //kalok ngeti selain n1-n5 program akan berhenti dan memunculkan console lpg di bawah ini
            default: console.log("Tuu level gak ada bro sorry yeee cuman ada n1-n5!"); 
               
                return;
                }
        // Pertanyaan 3: meminta input skor tes kalian
        const inputSkor = await tanya("Masukkan hasil skor tes nya ya kakak :3 (0-100): ");
            let skorTes = Number(inputSkor); // ubah tipe string dari terminal jadi tipe angka
            // Pertanyaan 4: Input boolean atau input number yang di ubah menjadi boolen
            const inputMember = await tanya("apakah kamu member ? (y/n): ");
                let member = (inputMember.trim().toLowerCase() == 'y'); // Jika ketik 'y' maka nilainya true
                // Pertanyaan 5: Input String atau input metode bayar yang akan di pilih
                const metodeBayar = await tanya(" bayar (tunai/transfer/dana): ");
                    // LEVEL 2: IF 
                    if (skorTes >= 50) {
                        //  LEVEL 3: IF KEDUA (Operator Logika &&) (cek dapet promo atau nggak, wajib skor >=80 DAN statusnya member)
                        if (skorTes >= 80 && member == true) {  
                            // --- LEVEL 4:SWITCH (buat nentuin potongan harga dari cara bayarnya) Paket A) ---
                     switch (metodeBayar.trim().toLowerCase()) {
                                case "dana":
                                    // Operator perhitungan diskon (-=)
                                    harga -= diskon; break;// jika memakai dana dapet diskon full 100k
                                case "transfer":
                                    // Operator perhitungan(-=) dan Aritmatika (/)
                                    harga -= (diskon / 2); break; // jikatranfer di potong 50k
                                case "tunai": break; // jika tunai gak di potong samsek
                                default:
                                    console.log("metode tidak ada "); break; //jika memasukan metode selain di atas akan muncul metode tidk ada
                            }
                            }
                    } else {
                        console.log("Tidak lulus"); // tampil kalo skor di bawah 50
                    }
                    // perhitungan pajak dan total bayar 
                    let nilaiPajak = harga * pajak; //hitung nmnimal pajak dengan  cara mengkalikan harga dengan pajak 10%
                    total = harga + nilaiPajak;// tanbahkan harga dan pajak yang sudah di hitung harga kali pajak
                    // output hasil perhitugan 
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