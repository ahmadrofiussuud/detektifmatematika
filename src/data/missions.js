import { Database, Target, Cpu, Beaker, Microscope, FileText, Map, Settings, Shield } from 'lucide-react';

export const MISSIONS = [
  {
    id: 1,
    name: "GUDANG ANGKA",
    difficulty: "ARITMATIKA DASAR",
    timeLimit: 300,
    finalCode: "7AX",
    badge: "NUMERICAL AGENT",
    xpReward: 150,
    bgImage: "/assets/mission_1_bg.png",
    nodes: [
      { id: 'n1', name: 'BRANKAS KOMBINASI', icon: Database, desc: 'Sistem logistik. Terkunci sandi.', question: '(15 × 4) - (20 ÷ 5) = ?', answer: '56', clueIndex: 0, clueValue: '7', image: '/assets/missions/vault.png' },
      { id: 'n2', name: 'LUKISAN TERSEMBUNYI', icon: Target, desc: 'Pemindai termal anomali.', question: 'Jika x = 12, hasil 3x + 14?', answer: '50', clueIndex: 1, clueValue: 'A', image: '/assets/missions/scanner.png' },
      { id: 'n3', name: 'LACI TERKUNCI', icon: Cpu, desc: 'Dokumen rahasia terenkripsi.', question: 'Berapa 25% dari 200?', answer: '50', clueIndex: 2, clueValue: 'X', image: '/assets/missions/briefcase.png' }
    ]
  },
  {
    id: 2,
    name: "LABORATORIUM RAHASIA",
    difficulty: "PECAHAN & DESIMAL",
    timeLimit: 400,
    finalCode: "3B9",
    badge: "LAB TECH",
    xpReward: 300,
    bgImage: "/assets/mission_2_bg.png",
    nodes: [
      { id: 'l1', name: 'RESEP KIMIA', icon: Beaker, desc: 'Campuran reagen tidak stabil.', question: '0.5 + 0.25 = ?', answer: '0.75', clueIndex: 0, clueValue: '3', image: '/assets/missions/lab.png' },
      { id: 'l2', name: 'MIKROSKOP KODE', icon: Microscope, desc: 'Analisis struktur molekul.', question: '1/4 dari 100 = ?', answer: '25', clueIndex: 1, clueValue: 'B', image: '/assets/missions/lab.png' },
      { id: 'l3', name: 'DOKUMEN TERENKRIPSI', icon: FileText, desc: 'Formula serum super.', question: '0.8 × 5 = ?', answer: '4', clueIndex: 2, clueValue: '9', image: '/assets/missions/briefcase.png' }
    ]
  },
  {
    id: 3,
    name: "MENARA AKHIR",
    difficulty: "ALJABAR SEDERHANA",
    timeLimit: 500,
    finalCode: "207",
    badge: "MASTER TACTICIAN",
    xpReward: 500,
    bgImage: "/assets/mission_3_bg.png",
    nodes: [
      { id: 'm1', name: 'PETA TERSANDIKAN', icon: Map, desc: 'Koordinat lokasi exfiltrasi.', question: 'x + 15 = 40, x = ?', answer: '25', clueIndex: 0, clueValue: '2', image: '/assets/missions/map.png' },
      { id: 'm2', name: 'MESIN KODE', icon: Settings, desc: 'Frekuensi radio jammer.', question: '2x - 10 = 30, x = ?', answer: '20', clueIndex: 1, clueValue: '0', image: '/assets/missions/server.png' },
      { id: 'm3', name: 'PINTU FINAL BOSS', icon: Shield, desc: 'Pertahanan terakhir.', question: '3x + 4 = 25, x = ?', answer: '7', clueIndex: 2, clueValue: '7', image: '/assets/missions/door.png' }
    ]
  }
];
