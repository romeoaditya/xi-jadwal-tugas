// data/jadwal.ts

let idCounter = 1;

function generateJadwal(data: { nama: string; waktu: string }[][]) {
  return data.map((hari) =>
    hari.map((item) => ({
      id: idCounter++,
      ...item,
    })),
  );
}

const [senin, selasa, rabu, kamis, jumat] = generateJadwal([
  [
    { nama: "UPACARA", waktu: "06.30 - 07.10" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "07.10 - 07.50" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "07.50 - 08.30" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "08.30 - 09.10" },
    { nama: "ISTIRAHAT", waktu: "09.10 - 09.40" },
    {
      nama: "Kreativitas, Inovasi, dan Kewirausahaan (14)",
      waktu: "09.40 - 10.20",
    },
    { nama: "Bahasa Inggris (09)", waktu: "10.20 - 11.00" },
    { nama: "Bahasa Inggris (09)", waktu: "11.00 - 11.40" },
    { nama: "ISTIRAHAT", waktu: "11.40 - 12.25" },
    { nama: "Mata Pelajaran Pilihan RPL (06D)", waktu: "12.25 - 13.05" },
    { nama: "Mata Pelajaran Pilihan RPL (06D)", waktu: "13.05 - 13.45" },
    { nama: "Matematika (07)", waktu: "13.45 - 14.25" },
  ],
  [
    { nama: "Bimbingan Konseling (04)", waktu: "06.30 - 07.10" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "07.10 - 07.50" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "07.50 - 08.30" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "08.30 - 09.10" },
    { nama: "ISTIRAHAT", waktu: "09.10 - 09.40" },
    { nama: "Pendidikan Agama Islam (10)", waktu: "09.40 - 10.20" },
    { nama: "Pendidikan Agama Islam (10)", waktu: "10.20 - 11.00" },
    { nama: "Pendidikan Agama Islam (10)", waktu: "11.00 - 11.40" },
    { nama: "ISTIRAHAT", waktu: "11.40 - 12.25" },
    { nama: "Bimbingan Konseling (04)", waktu: "12.25 - 13.05" },
    { nama: "Pendidikan Pancasila (08A)", waktu: "13.05 - 13.45" },
    { nama: "Pendidikan Pancasila (08A)", waktu: "13.45 - 14.25" },
  ],
  [
    {
      nama: "Kreativitas, Inovasi, dan Kewirausahaan (14)",
      waktu: "06.30 - 07.10",
    },
    {
      nama: "Kreativitas, Inovasi, dan Kewirausahaan (14)",
      waktu: "07.10 - 07.50",
    },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "07.50 - 08.30" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "08.30 - 09.10" },
    { nama: "ISTIRAHAT", waktu: "09.10 - 09.40" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "09.40 - 10.20" },
    { nama: "Rekayasa Perangkat Lunak (06C)", waktu: "10.20 - 11.00" },
    { nama: "Bimbingan Konseling (04)", waktu: "11.00 - 11.40" },
    { nama: "ISTIRAHAT", waktu: "11.40 - 12.25" },
    { nama: "Bahasa Indonesia (15)", waktu: "12.25 - 13.05" },
    { nama: "Bahasa Indonesia (15)", waktu: "13.05 - 13.45" },
    { nama: "Bahasa Indonesia (15)", waktu: "13.45 - 14.25" },
  ],
  [
    { nama: "Mata Pelajaran Pilihan RPL (06D)", waktu: "06.30 - 07.10" },
    { nama: "Mata Pelajaran Pilihan RPL (06D)", waktu: "07.10 - 07.50" },
    { nama: "Pendidikan Pancasila (08A)", waktu: "07.50 - 08.30" },
    { nama: "Pendidikan Pancasila (08A)", waktu: "08.30 - 09.10" },
    { nama: "ISTIRAHAT", waktu: "09.10 - 09.40" },
    { nama: "Bimbingan Tugas Akhir (06E)", waktu: "09.40 - 10.20" },
    { nama: "Bimbingan Tugas Akhir (06E)", waktu: "10.20 - 11.00" },
    { nama: "Bahasa Inggris (09)", waktu: "11.00 - 11.40" },
    { nama: "ISTIRAHAT", waktu: "11.40 - 12.25" },
    { nama: "Bahasa Inggris (09)", waktu: "12.25 - 13.05" },
    { nama: "Mata Pelajaran Pilihan RPL (06D)", waktu: "13.05 - 13.45" },
    { nama: "Mata Pelajaran Pilihan RPL (06D)", waktu: "13.45 - 14.25" },
  ],
  [
    { nama: "KEGIATAN ROHANI", waktu: "06.30 - 07.10" },
    { nama: "KEGIATAN ROHANI", waktu: "07.10 - 07.50" },
    {
      nama: "Kreativitas, Inovasi, dan Kewirausahaan (14)",
      waktu: "07.50 - 08.30",
    },
    {
      nama: "Kreativitas, Inovasi, dan Kewirausahaan (14)",
      waktu: "08.30 - 09.10",
    },
    {
      nama: "Kreativitas, Inovasi, dan Kewirausahaan (14)",
      waktu: "09.10 - 09.50",
    },
    { nama: "ISTIRAHAT", waktu: "09.50 - 10.35" },
    { nama: "Desain Antar Muka (01C)", waktu: "10.35 - 11.15" },
  ],
]);

export const jadwalMapel = {
  senin,
  selasa,
  rabu,
  kamis,
  jumat,
};
