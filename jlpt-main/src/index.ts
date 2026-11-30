function validasiSkor(inputSkor: string): boolean {
    const skor = Number(inputSkor);

    if (inputSkor.trim() === "" || isNaN(skor) || skor < 0 || skor > 100) {
        console.log("Skor harus angka 0 sampai 100!");
        return false;
    }

    return true;
}
function validasiMetodeBayar(metode: string): boolean {
    const metodeClean = metode.trim().toLowerCase();

    if (
        metodeClean !== "tunai" &&
        metodeClean !== "transfer" &&
        metodeClean !== "dana"
    ) {
        console.log("Metode pembayaran tidak valid!");
        return false;
    }

    return true;
}