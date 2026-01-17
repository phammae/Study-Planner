import React, { useState } from 'react';
import { CheckSquare, Square, Download, Calendar, BookOpen, Target, TrendingUp } from 'lucide-react';

const StudyPlanner = () => {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const schedule = [
    {
      date: "Sabtu, 17 Januari",
      sessions: [
        {
          time: "07.00-09.30",
          duration: "2.5 jam",
          activities: [
            { id: "17-1", task: "Setup: Bikin 3 buku catatan (Materi, Error Log, Tracker)", type: "setup" },
            { id: "17-2", task: "Youtube: TPS Penalaran Matematika (30-40 menit)", type: "video" },
            { id: "17-3", task: "Catat konsep (Cornell Method) - 30 menit", type: "notes" },
            { id: "17-4", task: "Active recall: jelasin ke diri sendiri - 20 menit", type: "review" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "17-5", task: "Aimasukptn: 40 soal TPS Penalaran Matematika", type: "drill", target: "40 soal" },
            { id: "17-6", task: "Catat kesalahan di Error Log (setiap 10 soal!)", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "17-7", task: "Baca Wangsit: PUEBI & Literasi Indo - 30 menit", type: "reading" },
            { id: "17-8", task: "Latihan 15 soal Literasi Indonesia", type: "drill", target: "15 soal" },
            { id: "17-9", task: "Update tracker harian", type: "admin" }
          ]
        }
      ],
      totalSoal: "55 soal",
      totalJam: "5.5 jam SNBT"
    },
    {
      date: "Minggu, 18 Januari",
      sessions: [
        {
          time: "07.00-09.30",
          duration: "2.5 jam",
          activities: [
            { id: "18-1", task: "Review catatan kemarin (TPS) - 15 menit", type: "review" },
            { id: "18-2", task: "Youtube: TPS Penalaran Umum (Silogisme, Analogi) - 40 menit", type: "video" },
            { id: "18-3", task: "Catat pola-pola (Cornell Method) - 40 menit", type: "notes" },
            { id: "18-4", task: "Active recall: jelasin konsep - 20 menit", type: "review" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "18-5", task: "Aimasukptn: 40 soal TPS Penalaran Umum", type: "drill", target: "40 soal" },
            { id: "18-6", task: "Review kesalahan + Error Log", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "18-7", task: "Baca artikel Inggris (BBC/CNN) + catat vocab - 20 menit", type: "reading" },
            { id: "18-8", task: "Latihan 30 soal Literasi (Indo 15 + Eng 15)", type: "drill", target: "30 soal" },
            { id: "18-9", task: "Plan besok", type: "admin" }
          ]
        }
      ],
      totalSoal: "70 soal",
      totalJam: "5.5 jam SNBT"
    },
    {
      date: "Senin, 19 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "19-1", task: "Review TPS 2 hari lalu - redo 5 soal yang salah", type: "review" },
            { id: "19-2", task: "Youtube: Matematika - Fungsi (30 menit)", type: "video" },
            { id: "19-3", task: "Catat rumus fungsi (Cornell) - 20 menit", type: "notes" },
            { id: "19-4", task: "Latihan 20 soal Fungsi", type: "drill", target: "20 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "19-5", task: "Youtube: Persamaan Kuadrat (25 menit)", type: "video" },
            { id: "19-6", task: "Catat: rumus abc, jumlah & hasil kali akar - 20 menit", type: "notes" },
            { id: "19-7", task: "Drill 25 soal Persamaan Kuadrat", type: "drill", target: "25 soal" },
            { id: "19-8", task: "Review kesalahan", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "19-9", task: "Mix drill: 30 soal TPS random", type: "drill", target: "30 soal" },
            { id: "19-10", task: "Update Error Log & Tracker", type: "admin" }
          ]
        }
      ],
      totalSoal: "75 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Selasa, 20 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "20-1", task: "Review Matematika kemarin - 15 menit", type: "review" },
            { id: "20-2", task: "Youtube: Fisika Kinematika GLB & GLBB (30 menit)", type: "video" },
            { id: "20-3", task: "Catat rumus GLBB (v, s, t) - 20 menit", type: "notes" },
            { id: "20-4", task: "Latihan 20 soal Kinematika", type: "drill", target: "20 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "20-5", task: "Youtube: Dinamika & Hukum Newton (25 menit)", type: "video" },
            { id: "20-6", task: "Catat konsep gaya, percepatan - 20 menit", type: "notes" },
            { id: "20-7", task: "Drill 25 soal Dinamika", type: "drill", target: "25 soal" },
            { id: "20-8", task: "Review kesalahan", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "20-9", task: "Mix: 30 soal (TPS 15 + Mat review 15)", type: "drill", target: "30 soal" },
            { id: "20-10", task: "Update tracker", type: "admin" }
          ]
        }
      ],
      totalSoal: "75 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Rabu, 21 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "21-1", task: "Review Fisika kemarin - 15 menit", type: "review" },
            { id: "21-2", task: "Youtube: Kimia Stoikiometri (Mol, Mr) - 30 menit", type: "video" },
            { id: "21-3", task: "Catat rumus mol (Cornell) - 20 menit", type: "notes" },
            { id: "21-4", task: "Latihan 20 soal Stoikiometri", type: "drill", target: "20 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "21-5", task: "Youtube: Struktur Atom & Ikatan Kimia (25 menit)", type: "video" },
            { id: "21-6", task: "Catat konsep ikatan - 20 menit", type: "notes" },
            { id: "21-7", task: "Drill 25 soal Kimia", type: "drill", target: "25 soal" },
            { id: "21-8", task: "Review kesalahan", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "21-9", task: "Saintek mix: 30 soal (Mat, Fis, Kim)", type: "drill", target: "30 soal" },
            { id: "21-10", task: "Review Error Log week ini", type: "admin" }
          ]
        }
      ],
      totalSoal: "75 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Kamis, 22 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "22-1", task: "Review all week: baca catatan TPS, Mat, Fis, Kim - 30 menit", type: "review" },
            { id: "22-2", task: "Drill mix heavy: 50 soal campuran semua mapel", type: "drill", target: "50 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "22-3", task: "Analisis Error Log: topik paling lemah?", type: "review" },
            { id: "22-4", task: "Fokus belajar ulang topik lemah (video + notes) - 1 jam", type: "video" },
            { id: "22-5", task: "Drill 30 soal topik lemah", type: "drill", target: "30 soal" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "22-6", task: "Review rumus-rumus penting (prep TO besok)", type: "review" },
            { id: "22-7", task: "Relax, jangan overstress. Tidur cukup!", type: "rest" }
          ]
        }
      ],
      totalSoal: "80 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Jumat, 23 Januari",
      sessions: [
        {
          time: "07.00-09.00",
          duration: "2 jam",
          activities: [
            { id: "23-1", task: "Review ringan catatan rumus (JANGAN belajar materi baru!) - 1 jam", type: "review" },
            { id: "23-2", task: "Drill ringan warming up: 30 soal mix", type: "drill", target: "30 soal" }
          ]
        },
        {
          time: "15.30-17.00",
          duration: "1.5 jam",
          activities: [
            { id: "23-3", task: "Baca artikel Indo & Inggris (relax reading)", type: "reading" },
            { id: "23-4", task: "20 soal Literasi ringan", type: "drill", target: "20 soal" }
          ]
        },
        {
          time: "Malam",
          duration: "-",
          activities: [
            { id: "23-5", task: "SANTAI! Hobi, refreshing. Tidur cukup (besok TO!)", type: "rest" }
          ]
        }
      ],
      totalSoal: "50 soal",
      totalJam: "3.5 jam SNBT (light day)"
    },
    {
      date: "Sabtu, 24 Januari",
      sessions: [
        {
          time: "08.00-12.00",
          duration: "4 jam",
          activities: [
            { id: "24-1", task: "🎯 TRY OUT PERTAMA! (TPS 120 menit + Saintek 75 menit)", type: "to", target: "TO #1" },
            { id: "24-2", task: "Sumber: aimasukptn/grup Telegram/TO online", type: "to" }
          ]
        },
        {
          time: "15.00-18.00",
          duration: "3 jam",
          activities: [
            { id: "24-3", task: "Cek skor & analisis per bagian - 30 menit", type: "review" },
            { id: "24-4", task: "Review SETIAP soal salah: baca pembahasan, coba ulang - 2 jam", type: "review" },
            { id: "24-5", task: "Catat SEMUA kesalahan di Error Log dengan detail!", type: "admin" },
            { id: "24-6", task: "Action plan: minggu depan fokus ke mana? - 30 menit", type: "admin" }
          ]
        },
        {
          time: "Malam",
          duration: "-",
          activities: [
            { id: "24-7", task: "Relax, istirahat otak. Good job hari ini!", type: "rest" }
          ]
        }
      ],
      totalSoal: "125 soal (TO)",
      totalJam: "7 jam (include TO)"
    },
    {
      date: "Minggu, 25 Januari",
      sessions: [
        {
          time: "08.00-10.00",
          duration: "2 jam",
          activities: [
            { id: "25-1", task: "Review Error Log TO: baca ulang semua kesalahan - 1 jam", type: "review" },
            { id: "25-2", task: "Cari soal serupa, kerjain lagi - 30 menit", type: "drill" },
            { id: "25-3", task: "Update Tracker Minggu 1: total soal? skor TO? evaluasi?", type: "admin" }
          ]
        },
        {
          time: "Sore",
          duration: "-",
          activities: [
            { id: "25-4", task: "🎉 FULL SANTAI! Main, nongkrong, hobi. Mental refresh!", type: "rest" }
          ]
        },
        {
          time: "19.00-20.00",
          duration: "1 jam",
          activities: [
            { id: "25-5", task: "Planning Minggu 2: based on TO, fokus ke mana?", type: "admin" },
            { id: "25-6", task: "Tulis target konkret minggu depan", type: "admin" }
          ]
        }
      ],
      totalSoal: "-",
      totalJam: "3 jam"
    },
    {
      date: "Senin, 26 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "26-1", task: "Review materi lemah dari TO (based on analysis)", type: "review" },
            { id: "26-2", task: "Video Youtube topik lemah - 40 menit", type: "video" },
            { id: "26-3", task: "Drill 30 soal topik lemah #1", type: "drill", target: "30 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "26-4", task: "Lanjut materi lemah topik #2 (video + notes) - 45 menit", type: "video" },
            { id: "26-5", task: "Drill 35 soal topik lemah #2", type: "drill", target: "35 soal" },
            { id: "26-6", task: "Review kesalahan", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "26-7", task: "TPS mix: 30 soal (maintain TPS score)", type: "drill", target: "30 soal" },
            { id: "26-8", task: "Update tracker", type: "admin" }
          ]
        }
      ],
      totalSoal: "95 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Selasa, 27 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "27-1", task: "Review kemarin - 15 menit", type: "review" },
            { id: "27-2", task: "Matematika lanjut: Trigonometri (video 30 menit)", type: "video" },
            { id: "27-3", task: "Catat identitas trigonometri - 20 menit", type: "notes" },
            { id: "27-4", task: "Latihan 25 soal Trigonometri", type: "drill", target: "25 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "27-5", task: "Matematika: Eksponen & Logaritma (video 25 menit)", type: "video" },
            { id: "27-6", task: "Catat sifat-sifat eksponen & log - 20 menit", type: "notes" },
            { id: "27-7", task: "Drill 30 soal Eksponen & Log", type: "drill", target: "30 soal" },
            { id: "27-8", task: "Review kesalahan", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "27-9", task: "Mix drill: 35 soal (TPS + Mat review)", type: "drill", target: "35 soal" },
            { id: "27-10", task: "Update Error Log", type: "admin" }
          ]
        }
      ],
      totalSoal: "90 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Rabu, 28 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "28-1", task: "Review Mat kemarin - 15 menit", type: "review" },
            { id: "28-2", task: "Fisika: Usaha & Energi (video 30 menit)", type: "video" },
            { id: "28-3", task: "Catat rumus energi kinetik, potensial - 20 menit", type: "notes" },
            { id: "28-4", task: "Latihan 25 soal Usaha & Energi", type: "drill", target: "25 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "28-5", task: "Fisika: Momentum & Impuls (video 25 menit)", type: "video" },
            { id: "28-6", task: "Catat hukum kekekalan momentum - 20 menit", type: "notes" },
            { id: "28-7", task: "Drill 30 soal Momentum", type: "drill", target: "30 soal" },
            { id: "28-8", task: "Review kesalahan", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "28-9", task: "Saintek mix: 35 soal (Mat + Fis)", type: "drill", target: "35 soal" },
            { id: "28-10", task: "Review Error Log minggu ini", type: "admin" }
          ]
        }
      ],
      totalSoal: "90 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Kamis, 29 Januari",
      sessions: [
        {
          time: "05.00-07.00",
          duration: "2 jam",
          activities: [
            { id: "29-1", task: "Review Fisika kemarin - 15 menit", type: "review" },
            { id: "29-2", task: "Kimia: Termokimia (video 30 menit)", type: "video" },
            { id: "29-3", task: "Catat: ∆H, Hukum Hess - 20 menit", type: "notes" },
            { id: "29-4", task: "Latihan 25 soal Termokimia", type: "drill", target: "25 soal" }
          ]
        },
        {
          time: "15.30-17.30",
          duration: "2 jam",
          activities: [
            { id: "29-5", task: "Kimia: Laju Reaksi (video 25 menit)", type: "video" },
            { id: "29-6", task: "Catat faktor-faktor laju reaksi - 20 menit", type: "notes" },
            { id: "29-7", task: "Drill 30 soal Laju Reaksi", type: "drill", target: "30 soal" },
            { id: "29-8", task: "Review kesalahan", type: "review" }
          ]
        },
        {
          time: "20.00-21.00",
          duration: "1 jam",
          activities: [
            { id: "29-9", task: "Heavy mix: 40 soal campuran semua mapel", type: "drill", target: "40 soal" },
            { id: "29-10", task: "Prep TO besok: review rumus", type: "review" }
          ]
        }
      ],
      totalSoal: "95 soal",
      totalJam: "5 jam SNBT + waktu UKK/projek"
    },
    {
      date: "Jumat, 30 Januari",
      sessions: [
        {
          time: "07.00-09.00",
          duration: "2 jam",
          activities: [
            { id: "30-1", task: "Review ringan all notes - 1 jam", type: "review" },
            { id: "30-2", task: "Warming up: 35 soal mix", type: "drill", target: "35 soal" }
          ]
        },
        {
          time: "15.30-17.00",
          duration: "1.5 jam",
          activities: [
            { id: "30-3", task: "Literasi Indo & Eng (relax reading)", type: "reading" },
            { id: "30-4", task: "25 soal Literasi", type: "drill", target: "25 soal" }
          ]
        },
        {
          time: "Malam",
          duration: "-",
          activities: [
            { id: "30-5", task: "Relax! Tidur cukup (besok TO kedua!)", type: "rest" }
          ]
        }
      ],
      totalSoal: "60 soal",
      totalJam: "3.5 jam SNBT (light day)"
    },
    {
      date: "Sabtu, 31 Januari",
      sessions: [
        {
          time: "08.00-12.00",
          duration: "4 jam",
          activities: [
            { id: "31-1", task: "🎯 TRY OUT KEDUA! (Full simulation)", type: "to", target: "TO #2" },
            { id: "31-2", task: "Target skor: 530-560+ (naik dari TO #1!)", type: "to" }
          ]
        },
        {
          time: "15.00-18.00",
          duration: "3 jam",
          activities: [
            { id: "31-3", task: "Deep review TO #2: analisis skor per bagian", type: "review" },
            { id: "31-4", task: "Bandingkan dengan TO #1: ada progress?", type: "review" },
            { id: "31-5", task: "Update Error Log lengkap", type: "admin" },
            { id: "31-6", task: "Evaluasi 2 minggu: apa yang berhasil? apa yang perlu diperbaiki?", type: "admin" },
            { id: "31-7", task: "Planning Februari: strategi bulan depan", type: "admin" }
          ]
        }
      ],
      totalSoal: "125 soal (TO)",
      totalJam: "7 jam"
    }
  ];

  const getTypeColor = (type) => {
    const colors = {
      video: "bg-purple-100 text-purple-700 border-purple-300",
      notes: "bg-blue-100 text-blue-700 border-blue-300",
      drill: "bg-green-100 text-green-700 border-green-300",
      review: "bg-yellow-100 text-yellow-700 border-yellow-300",
      admin: "bg-gray-100 text-gray-700 border-gray-300",
      rest: "bg-pink-100 text-pink-700 border-pink-300",
      reading: "bg-indigo-100 text-indigo-700 border-indigo-300",
      setup: "bg-orange-100 text-orange-700 border-orange-300",
      to: "bg-red-100 text-red-700 border-red-300"
    };
    return colors[type] || "bg-gray-100 text-gray-700 border-gray-300";
  };

  const getTypeLabel = (type) => {
    const labels = {
      video: "📺 Video",
      notes: "📝 Catat",
      drill: "💪 Latihan",
      review: "🔄 Review",
      admin: "📊 Admin",
      rest: "😌 Rest",
      reading: "📖 Baca",
      setup: "⚙️ Setup",
      to: "🎯 Try Out"
    };
    return labels[type] || type;
  };

  const totalProgress = () => {
    const total = Object.keys(checkedItems).length;
    const checked = Object.values(checkedItems).filter(Boolean).length;
    return total > 0 ? Math.round((checked / total) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border-t-4 border-blue-500">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Study Planner SNBT 2026
              </h1>
              <p className="text-gray-600 text-lg">
                17-31 Januari • Target: ITS/UB/ITB Teknik Informatika
              </p>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold text-blue-600">
                {totalProgress()}%
              </div>
              <div className="text-sm text-gray-600">Progress</div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5" />
                <span className="text-sm opacity-90">Durasi</span>
              </div>
              <div className="text-2xl font-bold">15 Hari</div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5" />
                <span className="text-sm opacity-90">Target Soal</span>
              </div>
              <div className="text-2xl font-bold">1000+ Soal</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm opacity-90">Try Out</span>
              </div>
              <div className="text-2xl font-bold">2x TO</div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5" />
                <span className="text-sm opacity-90">Jam Belajar</span>
              </div>
              <div className="text-2xl font-bold">~70 Jam</div>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-yellow-800 mb-3 text-lg">⚠️ Catatan Penting:</h3>
          <ul className="space-y-2 text-yellow-900">
            <li className="flex items-start gap-2">
              <span className="font-bold mt-1">•</span>
              <span><strong>Malam (21.00-23.00):</strong> Waktu untuk projek & belajar UKK. Jangan begadang terlalu malam!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-1">•</span>
              <span><strong>Fleksibel:</strong> Kalau ada jadwal UKK bentrok, prioritas UKK dulu, tapi tetap maintenance SNBT minimal 1-2 jam.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-1">•</span>
              <span><strong>Istirahat cukup:</strong> Tidur 7-8 jam wajib! Jangan korbankan tidur.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-1">•</span>
              <span><strong>Checklist:</strong> Centang setiap task yang sudah selesai untuk tracking progress.</span>
            </li>
          </ul>
        </div>

        {/* Daily Schedule */}
        <div className="space-y-6">
          {schedule.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
              {/* Day Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{day.date}</h2>
                    <p className="text-blue-100 text-sm">
                      {day.totalJam} • {day.totalSoal}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">
                      {Math.round((Object.values(checkedItems).filter((v, i) => 
                        Object.keys(checkedItems)[i].startsWith(day.date.split(',')[0].split(' ')[1].split('-')[0])
                      ).filter(Boolean).length / 
                      day.sessions.flatMap(s => s.activities).length) * 100) || 0}%
                    </div>
                    <div className="text-xs text-blue-100">Done</div>
                  </div>
                </div>
              </div>

              {/* Sessions */}
              <div className="p-6">
                {day.sessions.map((session, sessionIndex) => (
                  <div key={sessionIndex} className="mb-6 last:mb-0">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold text-sm">
                        ⏰ {session.time}
                      </div>
                      <div className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm">
                        {session.duration}
                      </div>
                    </div>

                    <div className="space-y-3 ml-4">
                      {session.activities.map((activity, actIndex) => (
                        <div
                          key={actIndex}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <button
                            onClick={() => toggleCheck(activity.id)}
                            className="mt-0.5 flex-shrink-0"
                          >
                            {checkedItems[activity.id] ? (
                              <CheckSquare className="w-6 h-6 text-green-500" />
                            ) : (
                              <Square className="w-6 h-6 text-gray-400" />
                            )}
                          </button>
                          
                          <div className="flex-1">
                            <div className="flex items-start gap-2 flex-wrap">
                              <span className={`text-xs px-2 py-1 rounded border font-medium ${getTypeColor(activity.type)}`}>
                                {getTypeLabel(activity.type)}
                              </span>
                              {activity.target && (
                                <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded border border-red-300 font-bold">
                                  🎯 {activity.target}
                                </span>
                              )}
                            </div>
                            <p className={`mt-2 ${checkedItems[activity.id] ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                              {activity.task}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Tips */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
          <h3 className="text-xl font-bold mb-4">💡 Tips Sukses 2 Minggu Pertama:</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="flex items-start gap-2">
                <span className="font-bold">✓</span>
                <span><strong>Konsistensi  Intensitas:</strong> Lebih baik 4 jam tiap hari daripada 12 jam sekali terus burnout.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-bold">✓</span>
                <span><strong>Error Log is KING:</strong> Setiap soal salah WAJIB dicatat. Ini kunci banget!</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-bold">✓</span>
                <span><strong>Active Recall:</strong> Jangan cuma baca ulang. Tutup buku, coba jelasin dari ingatan.</span>
              </p>
            </div>
            <div className="space-y-2">
              <p className="flex items-start gap-2">
                <span className="font-bold">✓</span>
                <span><strong>Pomodoro Method:</strong> 25 menit fokus, 5 menit break. Repeat.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-bold">✓</span>
                <span><strong>Jaga Kesehatan:</strong> Tidur 7-8 jam, makan teratur, olahraga ringan.</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="font-bold">✓</span>
                <span><strong>Review TO Serius:</strong> Jangan cuma liat skor. Pahami SETIAP kesalahan!</span>
              </p>
            </div>
          </div>
        </div>

        {/* Weekly Targets */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-green-500">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🎯 Target Minggu 1 (17-25 Jan):</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-green-500" />
                <span>350-400 soal dikerjakan</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-green-500" />
                <span>1x Try Out (baseline skor 500-550)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-green-500" />
                <span>Semua materi dasar TPS & Saintek touched</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-green-500" />
                <span>System catatan & Error Log siap</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-purple-500">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🎯 Target Minggu 2 (26-31 Jan):</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-purple-500" />
                <span>600-650 soal dikerjakan</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-purple-500" />
                <span>1x Try Out (target skor 530-560)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-purple-500" />
                <span>Fix kelemahan dari TO pertama</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-purple-500" />
                <span>Materi Mat, Fis, Kim lanjutan selesai</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Print Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-colors flex items-center gap-2 mx-auto"
          >
            <Download className="w-5 h-5" />
            Print / Save as PDF
          </button>
          <p className="text-gray-500 text-sm mt-2">
            Tekan Ctrl+P (Windows) atau Cmd+P (Mac) untuk print atau save as PDF
          </p>
        </div>

        {/* Motivational Footer */}
        <div className="mt-8 text-center pb-8">
          <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-3">🚀 You Got This!</h2>
            <p className="text-lg mb-2">
              "3,5 bulan dari sekarang, kamu akan berterima kasih pada diri sendiri yang mulai hari ini."
            </p>
            <p className="text-blue-100 text-sm">
              Konsisten 4-5 jam/hari × 90 hari = 360-450 jam persiapan = CUKUP untuk tembus ITS/UB!
            </p>
            <div className="mt-6 text-sm bg-white bg-opacity-20 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="font-semibold mb-2">📌 Reminder Harian:</p>
              <p>"Progress, not perfection. Every single problem you solve is one step closer to your dream university. 💪"</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable, #printable * {
            visibility: visible;
          }
          #printable {
            position: absolute;
            left: 0;
            top: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default StudyPlanner;