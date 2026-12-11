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
    proposalUrl: 'https://docs.google.com/document/d/1k4WDHeRbh_HOJe9JlDbFz4lG9sn8M5U9naoM8JwFOZM/edit?usp=sharing',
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
    proposalUrl: 'https://docs.google.com/document/d/1sj0PNUn7oLs_gL5OrtqFSQ43_Pguwj_tYDv0sedr0M8/edit?usp=sharing',
    screens: [
      { image: 'siaga-monitor', caption: 'Dasbor pemantauan laporan dan peringatan K3' },
      { image: 'siaga-worker', caption: 'Beranda pekerja saat bertugas' },
      { image: 'siaga-watch', caption: 'Peringatan kelelahan di jam tangan pekerja' },
    ],
  },
];
