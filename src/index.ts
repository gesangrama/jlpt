// Mengimpor readline dari modul readline untuk membaca input dan output dari terminal
import * as readline from 'readline';

// Antarmuka untuk membaca input dan output dari terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Deklarasi konstanta & variabel awal
const pajak = 0.10; // pajak tetap 10%
const diskon = 100000; // diskon tetap 100k
let harga = 0;
let total = 0;

// Data daftar level & metode bayar dalam bentuk Array agar bisa di-forEach
const daftarLevel = [
    { kode: "n5", tarif: 250000 },
    { kode: "n4", tarif: 260000 },
    { kode: "n3", tarif: 300000 },
    { kode: "n2", tarif: 350000 },
    { kode: "n1", tarif: 360000 }
];

const daftarMetode = ["tunai", "transfer", "dana"];

console.log("=== SISTEM JLPT ===");
console.log("KONBANWA MINASAN, KONNICHIWA!\n");

// 1. forEach untuk menampilkan daftar level & harga di awal
console.log("Daftar Level & Biaya:");
daftarLevel.forEach((item) => {
    console.log(`- ${item.kode.toUpperCase()} : Rp ${item.tarif.toLocaleString('id-ID')}`);
});
console.log("");

// Pertanyaan 1: Input nama
rl.question("Masukkan nama: ", (nama) => {
    const namaBersih = nama.trim();

    if (namaBersih === "") {
        console.log("Input tidak boleh kosong");
        rl.close();
        return;
    }

    if (!isNaN(Number(namaBersih))) {
        console.log("Input harus huruf");
        rl.close();
        return;
    }

    // Pertanyaan 2: Pilih level
    rl.question("Pilih level (n1 / n2 / n3 / n4 / n5): ", (pilihLevel) => {
        const levelInput = pilihLevel.trim().toLowerCase();

        // 2. forEach untuk mencocokkan level yang dipilih dan mengambil tarifnya
        daftarLevel.forEach((item) => {
            if (item.kode === levelInput) {
                harga = item.tarif;
            }
        });

        // Jika harga masih 0, berarti level tidak ditemukan di array daftarLevel
        if (harga === 0) {
            console.log("Tuu level gak ada bro sorry yeee cuman ada n1-n5!");
            rl.close();
            return;
        }

        // Pertanyaan 3: Input skor tes
        rl.question("Masukkan hasil skor tes nya ya kakak :3 (0-100): ", (inputSkor) => {
            const skorTes = Number(inputSkor.trim());

            if (inputSkor.trim() === "" || isNaN(skorTes) || skorTes < 0 || skorTes > 100) {
                console.log("Skor tidak valid! Masukkan angka antara 0 - 100.");
                rl.close();
                return;
            }

            // Pertanyaan 4: Input status member
            rl.question("Apakah kamu member? (y/n): ", (inputMember) => {
                const member = inputMember.trim().toLowerCase() === 'y';

                // Pertanyaan 5: Input metode bayar
                rl.question("Bayar (tunai/transfer/dana): ", (metodeBayar) => {
                    const metode = metodeBayar.trim().toLowerCase();
                    let metodeValid = false;

                    // 3. forEach untuk memvalidasi apakah metode bayar tersedia di array daftarMetode
                    daftarMetode.forEach((item) => {
                        if (item === metode) {
                            metodeValid = true;
                        }
                    });

                    if (!metodeValid) {
                        console.log("Metode tidak ada");
                        rl.close();
                        return;
                    }

                    // Cek kelulusan & syarat promo diskon
                    if (skorTes >= 50) {
                        if (skorTes >= 80 && member) {
                            switch (metode) {
                                case "dana":
                                    harga -= diskon; // potongan full 100k
                                    break;
                                case "transfer":
                                    harga -= (diskon / 2); // potongan 50k
                                    break;
                                case "tunai":
                                    break; // tanpa potongan
                            }
                        }
                    } else {
                        console.log("Tidak lulus");
                    }

                    // Perhitungan pajak dan total bayar
                    const nilaiPajak = harga * pajak;
                    total = harga + nilaiPajak;

                    // Output hasil perhitungan
                    console.log(`\nTotal bayar ${namaBersih} : Rp ${total.toLocaleString('id-ID')}`);

                    // Menutup terminal / proses readline
                    rl.close();
                });
            });
        });
    });
});