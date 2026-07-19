// data/jadwal.ts

let idCounter = 1;

function generateJadwal(data: { nama: string }[][]) {
  return data.map((hari) =>
    hari.map((item) => ({
      id: idCounter++,
      ...item,
    })),
  );
}

const [senin, selasa, rabu, kamis, jumat] = generateJadwal([
  [
    { nama: "Haqqi Nur Fajri" },
    { nama: "Ihsan Pratama" },
    { nama: "Syahdan Rifa'iq" },
    { nama: "Fajar Febriansyah" },
  ],
  [
    { nama: "Satria Iqra" },
    { nama: "Kiara Lutfiani" },
    { nama: "Romeo Aditya" },
    { nama: "Deyxdoro M.A" },
    { nama: "M.Arai Saputra" },
  ],
  [
    { nama: "Azka" },
    { nama: "Sabrina" },
    { nama: "Ahmad Zaky" },
    { nama: "M.Rizky Aditya" },
  ],
  [
    { nama: "Ristrian Satrio Wibowo" },
    { nama: "M.Kevin Febrian" },
    { nama: "Altamis Azzam" },
    { nama: "M.Fahril" },
  ],
  [
    { nama: "Azhar Dwi Prasetya" },
    { nama: "Kayra Sahadewa" },
    { nama: "Yandhi Novian" },
    { nama: "Abeeyasa Tirta W.B" },
  ],
]);

export const jadwalPiket = {
  senin,
  selasa,
  rabu,
  kamis,
  jumat,
};
