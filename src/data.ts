import type { Exercise } from './types'

export const levels = [
  ['Pengenalan I’rab', 'Mengenali jenis kata dan tanda i’rab', 'Pemula'],
  ['Mubtada’ dan Khabar', 'Menganalisis jumlah ismiyah sederhana', 'Pemula'],
  ['Fi’il dan Fa’il', 'Memahami struktur jumlah fi’liyah', 'Dasar'],
  ['Maf’ulat', 'Mengenali objek dan keterangan', 'Menengah'],
  ['Jar dan Majrur', 'Menganalisis huruf jar dan idhafah', 'Menengah'],
  ['Tawabi’', 'Na’at, athaf, taukid, dan badal', 'Menengah'],
  ['Nawasikh', 'Kana, inna, dan kelompoknya', 'Lanjutan'],
  ['Jumlah Bertingkat', 'Shilah, syarat, dan jumlah sisipan', 'Lanjutan'],
  ['Analisis Kompleks', 'Relasi antarklausa dan unsur kalimat', 'Mahir'],
  ['Master I’rab', 'Analisis kalimat panjang terpadu', 'Sangat mahir'],
] as const

export const lessons = [
  { title: 'Pengantar Nahwu dan I’rab', category: 'Dasar', body: 'Nahwu adalah ilmu yang membahas keadaan akhir kata dalam susunan kalimat bahasa Arab. I’rab merupakan perubahan keadaan akhir kata karena perbedaan amil yang masuk atau kedudukannya dalam kalimat.', points: ['الكَلِمَةُ: isim, fi’il, dan huruf.', 'الإِعْرَابُ: perubahan akhir kata secara lafaz atau takdir.', 'البِنَاءُ: tetapnya akhir kata pada satu keadaan.'], example: 'جَاءَ الطَّالِبُ — الطَّالِبُ adalah fa’il marfū‘.' },
  { title: 'Tanda-Tanda I’rab', category: 'Dasar', body: 'I’rab memiliki tanda asli dan tanda cabang. Tanda asli meliputi dhammah, fathah, kasrah, dan sukun. Tanda cabang digunakan pada bentuk kata tertentu seperti mutsanna, jamak mudzakkar salim, dan al-asma’ al-khamsah.', points: ['Rafa’: dhammah atau penggantinya.', 'Nashab: fathah atau penggantinya.', 'Jar: kasrah atau penggantinya.', 'Jazm: sukun atau penggantinya.'], example: 'جَاءَ الطَّالِبَانِ — alif menjadi tanda rafa’ mutsanna.' },
  { title: 'Mubtada’ dan Khabar', category: 'Dasar', body: 'Mubtada’ adalah isim marfu’ yang umumnya berada di awal jumlah ismiyah. Khabar adalah unsur yang menyempurnakan makna mubtada’ dan hukum asalnya marfu’.', points: ['Mubtada’ biasanya ma’rifah.', 'Khabar dapat berupa mufrad, jumlah, atau شبه جملة.', 'Keduanya membentuk jumlah ismiyah.'], example: 'العِلْمُ نَافِعٌ — العِلْمُ mubtada’ marfu’, نَافِعٌ khabar marfu’.' },
  { title: 'Fi’il dan Fa’il', category: 'Dasar', body: 'Fi’il menunjukkan perbuatan atau kejadian yang terkait waktu. Fa’il adalah isim marfu’ yang menunjukkan pelaku perbuatan atau pihak yang dinisbatkan kepadanya fi’il.', points: ['Fa’il dapat berupa isim zhahir atau dhamir.', 'Fa’il datang setelah fi’il dalam susunan umum.', 'Fa’il berstatus marfu’.'], example: 'كَتَبَ الطَّالِبُ الدَّرْسَ — الطَّالِبُ adalah fa’il.' },
  { title: 'Maf’ul Bih', category: 'Menengah', body: 'Maf’ul bih adalah isim manshub yang dikenai pekerjaan fa’il. Ia melengkapi makna fi’il muta’addi.', points: ['Hukum asalnya manshub.', 'Tanda asal nashab adalah fathah.', 'Dapat berupa isim zhahir atau dhamir.'], example: 'قَرَأَ الطَّالِبُ الكِتَابَ — الكِتَابَ adalah maf’ul bih manshub.' },
  { title: 'Jar dan Majrur', category: 'Menengah', body: 'Huruf jar menyebabkan isim sesudahnya menjadi majrur. Jar-majrur biasanya berkaitan dengan fi’il, khabar, atau unsur lain yang dijelaskannya.', points: ['مِنْ، إِلَى، عَنْ، عَلَى، فِي، بِ، لِ، كَ', 'Isim setelah huruf jar berstatus majrur.', 'Kasrah adalah tanda asli jar.'], example: 'فِي المَدْرَسَةِ — المَدْرَسَةِ isim majrur karena فِي.' },
  { title: 'Na’at dan Man’ut', category: 'Menengah', body: 'Na’at adalah kata sifat yang mengikuti man’ut dalam i’rab, jenis, jumlah, dan definiteness pada kaidah umumnya.', points: ['Na’at mengikuti i’rab man’ut.', 'Na’at menjelaskan sifat man’ut.', 'Perhatikan kesesuaian ma’rifah-nakirah.'], example: 'جَاءَ الطَّالِبُ المُجْتَهِدُ — المُجْتَهِدُ na’at marfu’.' },
  { title: 'Inna dan Kelompoknya', category: 'Lanjutan', body: 'إِنَّ dan saudara-saudaranya masuk pada jumlah ismiyah, menashabkan isim dan merafa’kan khabar.', points: ['Isim inna: manshub.', 'Khabar inna: marfu’.', 'Contoh saudara: أَنَّ، كَأَنَّ، لَكِنَّ، لَيْتَ، لَعَلَّ.'], example: 'إِنَّ العِلْمَ نَافِعٌ — العِلْمَ isim inna manshub.' },
]

export const exercises: Exercise[] = [
  {
    id: 1, level: 1, title: 'Kalimat dasar: siswa rajin', sentence: 'إِنَّ الطَّالِبَ الْمُجْتَهِدَ يَقْرَأُ الْكِتَابَ فِي الْمَكْتَبَةِ',
    translation: 'Sesungguhnya siswa yang rajin membaca buku di perpustakaan.',
    words: [
      { word: 'إِنَّ', role: 'Huruf taukid wa nashab', status: 'Huruf mabni', sign: 'Tidak memiliki محل i’rab', reason: 'إِنَّ termasuk huruf nasikh yang memberi makna penegasan dan menashabkan isimnya.', relation: 'Amil yang bekerja pada isim dan khabar.' },
      { word: 'الطَّالِبَ', role: 'Isim إِنَّ', status: 'Manshub', sign: 'Fathah zhahirah', reason: 'Didahului إِنَّ yang menashabkan isimnya.', relation: 'Menjadi isim bagi إِنَّ.' },
      { word: 'الْمُجْتَهِدَ', role: 'Na’at bagi الطَّالِبَ', status: 'Manshub', sign: 'Fathah zhahirah', reason: 'Na’at mengikuti man’ut dalam hukum i’rab. Karena الطَّالِبَ manshub, na’at-nya juga manshub.', relation: 'Menjelaskan sifat الطَّالِبَ.' },
      { word: 'يَقْرَأُ', role: 'Fi’il mudhari’', status: 'Marfu’', sign: 'Dhammah zhahirah', reason: 'Tidak didahului amil nashab atau jazm.', relation: 'Fi’il dalam jumlah fi’liyah yang menjadi khabar إِنَّ.' },
      { word: 'الْكِتَابَ', role: 'Maf’ul bih', status: 'Manshub', sign: 'Fathah zhahirah', reason: 'Menjadi objek dari fi’il muta’addi يَقْرَأُ.', relation: 'Objek yang dibaca.' },
      { word: 'فِي', role: 'Huruf jar', status: 'Huruf mabni', sign: 'Tidak memiliki محل i’rab', reason: 'فِي termasuk huruf jar yang meng-jar-kan isim sesudahnya.', relation: 'Menghubungkan keterangan tempat.' },
      { word: 'الْمَكْتَبَةِ', role: 'Isim majrur', status: 'Majrur', sign: 'Kasrah zhahirah', reason: 'Didahului huruf jar فِي.', relation: 'Membentuk شبه جملة yang berkaitan dengan يَقْرَأُ.' },
    ]
  },
  {
    id: 2, level: 2, title: 'Jumlah ismiyah', sentence: 'العِلْمُ النَّافِعُ يَرْفَعُ مَكَانَةَ الإِنْسَانِ فِي المُجْتَمَعِ',
    translation: 'Ilmu yang bermanfaat mengangkat kedudukan manusia di masyarakat.',
    words: [
      { word: 'العِلْمُ', role: 'Mubtada’', status: 'Marfu’', sign: 'Dhammah zhahirah', reason: 'Menjadi pokok pembicaraan dalam jumlah ismiyah.', relation: 'Diterangkan oleh khabar berupa jumlah fi’liyah.' },
      { word: 'النَّافِعُ', role: 'Na’at', status: 'Marfu’', sign: 'Dhammah zhahirah', reason: 'Mengikuti man’ut العِلْمُ yang marfu’.', relation: 'Menjelaskan sifat mubtada’.' },
      { word: 'يَرْفَعُ', role: 'Fi’il mudhari’', status: 'Marfu’', sign: 'Dhammah zhahirah', reason: 'Tidak didahului amil nashab atau jazm.', relation: 'Fi’il pembentuk khabar jumlah fi’liyah.' },
      { word: 'مَكَانَةَ', role: 'Maf’ul bih', status: 'Manshub', sign: 'Fathah zhahirah', reason: 'Menjadi objek dari يَرْفَعُ.', relation: 'Hal yang diangkat.' },
      { word: 'الإِنْسَانِ', role: 'Mudhaf ilaih', status: 'Majrur', sign: 'Kasrah zhahirah', reason: 'Datang sebagai mudhaf ilaih setelah مَكَانَةَ.', relation: 'Menjelaskan kepemilikan/penyandaran makna.' },
      { word: 'فِي', role: 'Huruf jar', status: 'Huruf mabni', sign: 'Tidak memiliki محل i’rab', reason: 'Huruf jar yang meng-jar-kan isim sesudahnya.', relation: 'Mengawali keterangan tempat.' },
      { word: 'المُجْتَمَعِ', role: 'Isim majrur', status: 'Majrur', sign: 'Kasrah zhahirah', reason: 'Didahului huruf jar فِي.', relation: 'Keterangan tempat.' },
    ]
  },
  {
    id: 3, level: 3, title: 'Jumlah fi’liyah', sentence: 'كَتَبَ المُعَلِّمُ الدَّرْسَ الوَاضِحَ ثُمَّ شَرَحَهُ لِلطُّلَّابِ',
    translation: 'Guru menulis pelajaran yang jelas kemudian menjelaskannya kepada para siswa.',
    words: [
      { word: 'كَتَبَ', role: 'Fi’il madhi', status: 'Mabni fath', sign: 'Fathah', reason: 'Fi’il madhi pada asalnya mabni.', relation: 'Menunjukkan pekerjaan yang telah terjadi.' },
      { word: 'المُعَلِّمُ', role: 'Fa’il', status: 'Marfu’', sign: 'Dhammah zhahirah', reason: 'Pelaku dari fi’il كَتَبَ.', relation: 'Subjek pelaku penulisan.' },
      { word: 'الدَّرْسَ', role: 'Maf’ul bih', status: 'Manshub', sign: 'Fathah zhahirah', reason: 'Objek yang dikenai pekerjaan menulis.', relation: 'Menjadi objek كَتَبَ.' },
      { word: 'الوَاضِحَ', role: 'Na’at', status: 'Manshub', sign: 'Fathah zhahirah', reason: 'Mengikuti man’ut الدَّرْسَ yang manshub.', relation: 'Menjelaskan sifat objek.' },
      { word: 'ثُمَّ', role: 'Huruf athaf', status: 'Huruf mabni', sign: 'Tidak memiliki محل i’rab', reason: 'Menunjukkan urutan dengan jeda waktu.', relation: 'Menghubungkan dua peristiwa.' },
      { word: 'شَرَحَهُ', role: 'Fi’il + dhamir maf’ul bih', status: 'Fi’il mabni; هُ dhamir pada محل nashab', sign: 'Fathah pada fi’il', reason: 'هُ kembali kepada الدَّرْسَ dan berkedudukan sebagai objek.', relation: 'Menjelaskan objek yang sama.' },
      { word: 'لِلطُّلَّابِ', role: 'Jar-majrur', status: 'Majrur', sign: 'Kasrah zhahirah', reason: 'Huruf لِ menjarkan isim الطُّلَّابِ.', relation: 'Menunjukkan pihak yang menerima penjelasan.' },
    ]
  }
]
