export const team = [
  { first: 'Silvana Eunike', last: 'Hutahaean', role: 'Ketua tim', photo: 'silvana', color: 'yellow' },
  { first: 'Rufi', last: 'Nur Laili', role: 'Anggota', photo: 'rufi', color: 'pink' },
  { first: 'Muhammad', last: 'Riefky Rahmana', role: 'Anggota', photo: 'riefky', color: 'blue' },
  { first: 'Risca Revan', last: 'Suasmara', role: 'Anggota', photo: 'revan', color: 'green' },
];

type Project = {
  name: string;
  category: string;
  description: string;
  color: string;
  url: string;
  proposalUrl: string;
  screens: { image: string; caption: string }[];
};

export const projects: Project[] = [
  {
    name: 'CivicRef',
    category: 'Pendidikan',
    description: 'Dengan CivicRef, mahasiswa PPKn dapat mencari referensi, menyimpan artikel, dan mengutip sumber untuk tugas kuliah.',
    color: 'green',
    url: 'https://civicref.uiuxgroup1.web.id/',
    proposalUrl: 'https://drive.google.com/file/d/1pollBmIKN1MfJER2tJ4hlfQOMiuR-Av4/view?usp=sharing',
    screens: [
      { image: 'civic-search', caption: 'Pencarian referensi PPKn' },
      { image: 'civic-collection', caption: 'Koleksi artikel tersimpan' },
      { image: 'civic-citation', caption: 'Pratinjau kutipan dan pilihan untuk menyalinnya' },
    ],
  },
  {
    name: 'Siaga K3',
    category: 'Keselamatan kerja',
    description: 'Dalam simulator ini, pekerja bisa melaporkan bahaya dari ponsel. Petugas K3 dapat memantau laporan tersebut dan peringatan kelelahan dari jam tangan pekerja.',
    color: 'pink',
    url: 'https://siaga-k3.uiuxgroup1.web.id/',
    proposalUrl: 'https://drive.google.com/file/d/1AC-5JKGh638VGZs3E3gRHaywVpyXJUD4/view?usp=sharing',
    screens: [
      { image: 'siaga-monitor', caption: 'Dasbor pemantauan laporan dan peringatan K3' },
      { image: 'siaga-worker', caption: 'Beranda pekerja saat bertugas' },
      { image: 'siaga-watch', caption: 'Peringatan kelelahan di jam tangan pekerja' },
    ],
  },
];
