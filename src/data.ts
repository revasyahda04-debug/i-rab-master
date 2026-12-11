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
  {
    title: 'Pengantar Nahwu dan I’rab',
    category: 'Dasar',
    body: 'Nahwu adalah ilmu yang mempelajari fungsi kata dan hubungan antarkata dalam susunan bahasa Arab. I’rab menjelaskan perubahan bunyi atau keadaan akhir kata karena perbedaan amil dan kedudukannya dalam kalimat.',
    explanation: 'Sebuah kata bahasa Arab tidak cukup dipahami dari arti kamusnya saja. Kita juga perlu melihat tugasnya di dalam kalimat. Kata yang menjadi pelaku biasanya berstatus marfu’, objek biasanya manshub, dan isim yang didahului huruf jar biasanya majrur. Ilmu Nahwu membantu pembaca mengetahui hubungan tersebut sehingga makna kalimat tidak tertukar. Dalam analisis, perhatikan tiga kelompok kata: isim (kata benda atau sifat), fi’il (kata kerja), dan huruf (kata tugas yang maknanya berkaitan dengan kata lain). I’rab berlaku pada kata mu’rab, sedangkan kata mabni memiliki bentuk akhir yang tetap.',
    points: ['الكَلِمَةُ terbagi menjadi isim, fi’il, dan huruf.', 'الإِعْرَابُ adalah perubahan akhir kata karena amil atau kedudukan gramatikal.', 'البِنَاءُ adalah ketetapan akhir kata pada satu keadaan.', 'Amil adalah unsur yang memengaruhi hukum i’rab kata lain.'],
    rules: ['Isim dapat menerima tanda rafa’, nashab, dan jar; contohnya كِتَابٌ dan مُعَلِّمٌ.', 'Fi’il meliputi bentuk madhi, mudhari’, dan amr; contohnya كَتَبَ، يَكْتُبُ، اُكْتُبْ.', 'Huruf seperti فِي، مِنْ، إِلَى merupakan kata tugas yang maknanya berkaitan dengan unsur lain.', 'Jangan menentukan i’rab hanya dari posisi kata; periksa fungsi dan amilnya.'],
    steps: ['Baca kalimat dan pahami makna umumnya.', 'Kelompokkan kata menjadi isim, fi’il, atau huruf.', 'Cari amil yang memengaruhi kata.', 'Tentukan fungsi kata dalam kalimat.', 'Sebutkan hukum, tanda, dan alasan i’rabnya.'],
    mistakes: ['Menganggap semua kata yang berada di awal kalimat pasti mubtada’.', 'Menyamakan i’rab dengan arti kata.', 'Mengira setiap kata yang akhir tulisannya sama memiliki fungsi nahwu yang sama.'],
    example: 'جَاءَ الطَّالِبُ — الطَّالِبُ adalah fa’il marfu’ karena menjadi pelaku dari جَاءَ.'
  },
  {
    title: 'Tanda-Tanda I’rab',
    category: 'Dasar',
    body: 'I’rab memiliki tanda asli dan tanda cabang. Tanda asli adalah dhammah, fathah, kasrah, dan sukun. Tanda cabang digunakan pada bentuk kata tertentu, misalnya mutsanna, jamak mudzakkar salim, jamak muannats salim, al-asma’ al-khamsah, dan al-af’al al-khamsah.',
    explanation: 'Empat hukum i’rab utama ialah rafa’, nashab, jar, dan jazm. Tanda asli masing-masing adalah dhammah untuk rafa’, fathah untuk nashab, kasrah untuk jar, serta sukun untuk jazm. Tidak semua kata memakai tanda asli. Isim mutsanna, misalnya, dirafa’kan dengan alif dan dinashabkan atau dijarkan dengan ya’. Jamak mudzakkar salim menggunakan waw saat rafa’ dan ya’ saat nashab atau jar. Karena itu, bentuk kata dan jenisnya harus dikenali sebelum menyebutkan tanda i’rab.',
    points: ['Rafa’: tanda asli dhammah.', 'Nashab: tanda asli fathah.', 'Jar: tanda asli kasrah dan hanya berlaku pada isim.', 'Jazm: tanda asli sukun dan berlaku pada fi’il mudhari’.'],
    rules: ['Isim mutsanna: alif untuk rafa’, ya’ untuk nashab dan jar.', 'Jamak mudzakkar salim: waw untuk rafa’, ya’ untuk nashab dan jar.', 'Jamak muannats salim: dhammah untuk rafa’ dan kasrah sebagai tanda nashab.', 'Al-asma’ al-khamsah: waw untuk rafa’, alif untuk nashab, dan ya’ untuk jar jika syaratnya terpenuhi.', 'Al-af’al al-khamsah: tetapnya nun pada rafa’ dan terhapusnya nun pada nashab atau jazm.'],
    steps: ['Tentukan apakah kata termasuk isim atau fi’il.', 'Kenali bentuk katanya: mufrad, mutsanna, jamak, atau kelompok khusus.', 'Tentukan hukum i’rab berdasarkan fungsi dan amil.', 'Pilih tanda asli atau tanda cabang yang sesuai.'],
    mistakes: ['Menyebut kasrah sebagai tanda jazm.', 'Menggunakan istilah majrur untuk fi’il.', 'Menganggap semua isim mutsanna memakai dhammah dan fathah.'],
    example: 'جَاءَ الطَّالِبَانِ — الطَّالِبَانِ marfu’ dengan alif karena merupakan isim mutsanna.'
  },
  {
    title: 'Mubtada’ dan Khabar',
    category: 'Dasar',
    body: 'Mubtada’ adalah isim yang menjadi pokok pembicaraan dalam jumlah ismiyah. Khabar adalah unsur yang memberikan informasi tentang mubtada’. Hukum asal keduanya adalah marfu’.',
    explanation: 'Jumlah ismiyah adalah kalimat yang susunan dasarnya dimulai dengan isim. Mubtada’ biasanya berupa isim ma’rifah, sedangkan khabar menyampaikan informasi yang membuat makna kalimat menjadi lengkap. Khabar tidak selalu satu kata. Ia dapat berupa khabar mufrad, jumlah fi’liyah, jumlah ismiyah, atau شبه جملة (frasa jar-majrur maupun keterangan tempat/waktu). Jika khabar berupa jumlah atau شبه جملة, hubungan maknanya dengan mubtada’ tetap harus diperhatikan.',
    points: ['Mubtada’ menjadi pokok pembicaraan.', 'Khabar menyempurnakan informasi tentang mubtada’.', 'Hukum asal mubtada’ dan khabar adalah marfu’.', 'Khabar dapat berupa mufrad, jumlah, atau شبه جملة.'],
    rules: ['العِلْمُ نَافِعٌ: العِلْمُ mubtada’ dan نَافِعٌ khabar.', 'الطَّالِبُ فِي الفَصْلِ: فِي الفَصْلِ menjadi khabar berupa شبه جملة.', 'Jika ada amil nāsikh seperti إِنَّ atau كَانَ, hukum unsur kalimat dapat berubah.'],
    steps: ['Cari isim yang menjadi pokok pembicaraan.', 'Tanyakan informasi apa yang diberikan tentang isim tersebut.', 'Tentukan bentuk khabar.', 'Periksa tanda rafa’ pada mubtada’ dan khabar jika keduanya berupa isim mu’rab.'],
    mistakes: ['Mengira khabar selalu terletak tepat setelah mubtada’.', 'Mengira khabar harus berupa satu kata.', 'Tidak membedakan jumlah ismiyah biasa dengan jumlah yang dimasuki nāsikh.'],
    example: 'العِلْمُ نَافِعٌ — العِلْمُ mubtada’ marfu’ dan نَافِعٌ khabar marfu’ dengan dhammah.'
  },
  {
    title: 'Fi’il dan Fa’il',
    category: 'Dasar',
    body: 'Fi’il menunjukkan pekerjaan atau kejadian yang berkaitan dengan waktu. Fa’il adalah isim atau dhamir yang menjadi pelaku fi’il. Fa’il pada susunan aktif berstatus marfu’.',
    explanation: 'Jumlah fi’liyah umumnya diawali fi’il, kemudian diikuti fa’il. Fi’il madhi menunjukkan perbuatan yang telah terjadi, fi’il mudhari’ menunjukkan perbuatan yang sedang atau akan terjadi, dan fi’il amr menunjukkan perintah. Fa’il menjawab pertanyaan “siapa yang melakukan pekerjaan?”. Fa’il dapat berupa isim zhahir seperti الطَّالِبُ atau dhamir yang melekat/tersembunyi. Bila fi’il berbentuk pasif (majhul), unsur yang menggantikan fa’il disebut nā’ib al-fā’il dan juga berstatus marfu’.',
    points: ['Fi’il madhi: menunjukkan perbuatan lampau.', 'Fi’il mudhari’: menunjukkan perbuatan sekarang atau akan datang.', 'Fi’il amr: menunjukkan perintah.', 'Fa’il adalah pelaku dan hukum asalnya marfu’.'],
    rules: ['Fa’il dapat berupa isim zhahir atau dhamir.', 'Fa’il marfu’ dengan dhammah atau tanda cabang sesuai bentuk katanya.', 'Pada fi’il majhul, perhatikan nā’ib al-fā’il, bukan fa’il yang disebutkan secara langsung.'],
    steps: ['Temukan fi’il dalam kalimat.', 'Tanyakan siapa atau apa yang melakukan pekerjaan.', 'Tentukan kata/dhamir yang menjadi fa’il.', 'Periksa status marfu’ dan tanda i’rabnya.'],
    mistakes: ['Menganggap setiap isim setelah fi’il pasti maf’ul bih.', 'Menentukan fa’il berdasarkan urutan saja tanpa melihat makna.', 'Menyebut fi’il sebagai isim yang marfu’ atau manshub.'],
    example: 'كَتَبَ المُعَلِّمُ الدَّرْسَ — المُعَلِّمُ adalah fa’il marfu’ karena menjadi pelaku penulisan.'
  },
  {
    title: 'Maf’ul Bih',
    category: 'Menengah',
    body: 'Maf’ul bih adalah isim yang dikenai pekerjaan oleh fi’il muta’addi. Hukum asalnya manshub dan tanda aslinya fathah.',
    explanation: 'Fi’il muta’addi adalah kata kerja yang membutuhkan objek untuk menyempurnakan maknanya. Objek itulah yang disebut maf’ul bih. Untuk menemukannya, pahami dahulu fi’il dan fa’il, kemudian tanyakan “apa atau siapa yang dikenai pekerjaan?”. Maf’ul bih dapat berupa isim zhahir atau dhamir. Dalam beberapa konstruksi, satu fi’il dapat memiliki lebih dari satu objek; tetapi pada tahap dasar, fokuslah membedakan pelaku dan objek.',
    points: ['Maf’ul bih merupakan objek dari fi’il muta’addi.', 'Hukum asal maf’ul bih adalah manshub.', 'Tanda asli nashab adalah fathah.', 'Maf’ul bih dapat berupa isim zhahir atau dhamir.'],
    rules: ['كَتَبَ الطَّالِبُ الدَّرْسَ: الدَّرْسَ adalah maf’ul bih.', 'رَأَيْتُهُ: dhamir هُ berada pada محل نصب sebagai maf’ul bih.', 'Tanda nashab dapat berupa tanda cabang sesuai bentuk isim.'],
    steps: ['Tentukan fi’il dan fa’il.', 'Pahami objek yang dikenai pekerjaan.', 'Tentukan kata yang menjadi maf’ul bih.', 'Sebutkan hukum manshub dan tanda nashabnya.'],
    mistakes: ['Menukar posisi fa’il dan maf’ul bih.', 'Menganggap semua isim setelah fi’il adalah objek.', 'Melupakan bahwa dhamir juga dapat menjadi maf’ul bih.'],
    example: 'قَرَأَ الطَّالِبُ الكِتَابَ — الكِتَابَ adalah maf’ul bih manshub dengan fathah.'
  },
  {
    title: 'Jar dan Majrur',
    category: 'Menengah',
    body: 'Huruf jar menyebabkan isim sesudahnya menjadi majrur. Gabungan huruf jar dan isim majrur disebut jar-majrur dan biasanya berkaitan dengan unsur lain dalam kalimat.',
    explanation: 'Huruf jar adalah kata tugas seperti مِنْ، إِلَى، عَنْ، عَلَى، فِي، بِ، لِ، dan كَ. Isim yang datang setelah huruf tersebut menjadi majrur. Tanda asli jar adalah kasrah, sedangkan bentuk tertentu menggunakan tanda cabang seperti ya’. Jar-majrur sering menerangkan tempat, arah, asal, alat, atau hubungan makna lainnya. Jangan samakan jar karena huruf jar dengan jar karena idhafah: pada idhafah, isim kedua menjadi mudhaf ilaih.',
    points: ['مِنْ، إِلَى، عَنْ، عَلَى، فِي، بِ، لِ، كَ termasuk huruf jar.', 'Isim setelah huruf jar berstatus majrur.', 'Kasrah adalah tanda asli jar.', 'Mudhaf ilaih juga berstatus majrur meskipun tidak didahului huruf jar.'],
    rules: ['فِي المَدْرَسَةِ: المَدْرَسَةِ majrur karena فِي.', 'إِلَى المَسْجِدِ: المَسْجِدِ majrur karena إِلَى.', 'كِتَابُ الطَّالِبِ: الطَّالِبِ majrur karena menjadi mudhaf ilaih.'],
    steps: ['Cari huruf jar atau susunan idhafah.', 'Identifikasi isim yang dipengaruhinya.', 'Tentukan tanda jar sesuai bentuk isim.', 'Jelaskan fungsi jar-majrur dalam kalimat.'],
    mistakes: ['Mengira huruf jar membuat fi’il setelahnya menjadi majrur.', 'Menganggap semua kata berakhiran kasrah pasti majrur karena huruf jar.', 'Tidak membedakan isim majrur dan mudhaf ilaih.'],
    example: 'ذَهَبْتُ إِلَى المَدْرَسَةِ — المَدْرَسَةِ isim majrur karena didahului إِلَى.'
  },
  {
    title: 'Na’at dan Man’ut',
    category: 'Menengah',
    body: 'Na’at adalah kata sifat yang menjelaskan man’ut (kata yang disifati). Dalam pola dasar, na’at mengikuti man’ut dalam i’rab, jenis, jumlah, dan ma’rifah-nakirah.',
    explanation: 'Na’at memberi keterangan tambahan tentang orang, benda, atau hal yang disebutkan oleh man’ut. Karena mengikuti man’ut, perubahan hukum pada man’ut biasanya diikuti oleh na’at. Jika man’ut marfu’, na’at juga marfu’; jika man’ut manshub, na’at juga manshub; dan jika man’ut majrur, na’at ikut majrur. Selain itu, perhatikan kesesuaian mudzakkar-muannats, mufrad-mutsanna-jamak, serta ma’rifah-nakirah dalam pola na’at haqiqi yang dipelajari pada tingkat dasar.',
    points: ['Man’ut adalah kata yang diterangkan.', 'Na’at adalah sifat yang menerangkan man’ut.', 'Na’at mengikuti man’ut dalam i’rab.', 'Perhatikan kesesuaian jenis, jumlah, dan ma’rifah-nakirah.'],
    rules: ['جَاءَ الطَّالِبُ المُجْتَهِدُ: keduanya marfu’.', 'رَأَيْتُ الطَّالِبَ المُجْتَهِدَ: keduanya manshub.', 'مَرَرْتُ بِالطَّالِبِ المُجْتَهِدِ: keduanya majrur.'],
    steps: ['Temukan isim yang diterangkan.', 'Cari kata sifat yang menjelaskannya.', 'Bandingkan i’rab dan kesesuaian bentuk keduanya.', 'Tentukan na’at dan man’ut beserta tanda i’rabnya.'],
    mistakes: ['Menganggap na’at selalu marfu’.', 'Tidak menyesuaikan na’at dengan man’ut.', 'Keliru menganggap setiap kata kedua dalam frasa sebagai na’at.'],
    example: 'جَاءَ الطَّالِبُ المُجْتَهِدُ — المُجْتَهِدُ adalah na’at marfu’ yang mengikuti الطَّالِبُ.'
  },
  {
    title: 'Inna dan Kelompoknya',
    category: 'Lanjutan',
    body: 'إِنَّ dan saudara-saudaranya masuk pada jumlah ismiyah. Kelompok ini menashabkan isimnya dan merafa’kan khabarnya.',
    explanation: 'إِنَّ digunakan untuk memberi penegasan. Saudara-saudaranya antara lain أَنَّ، كَأَنَّ، لَكِنَّ، لَيْتَ، dan لَعَلَّ. Ketika salah satu huruf ini masuk ke jumlah ismiyah, mubtada’ berubah nama menjadi isim inna dan hukumnya manshub. Khabar tetap disebut khabar inna dan berstatus marfu’. Khabar dapat berupa satu kata, jumlah, atau شبه جملة.',
    points: ['Isim إِنَّ dan saudara-saudaranya berstatus manshub.', 'Khabarnya berstatus marfu’.', 'أَنَّ، كَأَنَّ، لَكِنَّ، لَيْتَ، لَعَلَّ termasuk kelompoknya.', 'Perubahan hukum terjadi karena amil nāsikh masuk ke jumlah ismiyah.'],
    rules: ['إِنَّ العِلْمَ نَافِعٌ: العِلْمَ isim inna manshub.', 'نَافِعٌ adalah khabar inna marfu’.', 'Tanda nashab dan rafa’ mengikuti bentuk kata masing-masing.'],
    steps: ['Cari إِنَّ atau salah satu saudaranya.', 'Tentukan isim yang datang setelahnya atau yang menjadi isimnya.', 'Tentukan khabar yang menyempurnakan makna.', 'Periksa isim manshub dan khabar marfu’.'],
    mistakes: ['Membiarkan isim inna tetap marfu’ seperti mubtada’ biasa.', 'Mengubah khabar inna menjadi manshub.', 'Tidak membedakan fungsi huruf nasikh dan huruf jar.'],
    example: 'إِنَّ الطَّالِبَ مُجْتَهِدٌ — الطَّالِبَ isim inna manshub dan مُجْتَهِدٌ khabarnya marfu’.'
  },
  {
    title: 'Kana dan Kelompoknya',
    category: 'Lanjutan',
    body: 'كَانَ dan saudara-saudaranya masuk pada jumlah ismiyah. Isimnya tetap marfu’, sedangkan khabarnya menjadi manshub.',
    explanation: 'كَانَ termasuk fi’il nāsikh yang mengubah hukum jumlah ismiyah. Mubtada’ setelah masuknya كَانَ disebut isim kāna dan tetap marfu’. Khabar disebut khabar kāna dan menjadi manshub. Saudara-saudara kāna antara lain أَصْبَحَ، أَمْسَى، ظَلَّ، بَاتَ، صَارَ، لَيْسَ، dan مَا زَالَ dengan makna serta penggunaan yang berbeda. Pada tingkat dasar, fokuskan pada pola isim kāna marfu’ dan khabar kāna manshub.',
    points: ['Isim kāna berstatus marfu’.', 'Khabar kāna berstatus manshub.', 'كَانَ dan saudaranya merupakan amil nāsikh.', 'Makna beberapa saudaranya berkaitan dengan waktu, keadaan, perubahan, atau penafian.'],
    rules: ['كَانَ الجَوُّ مُعْتَدِلًا: الجَوُّ isim kāna marfu’.', 'مُعْتَدِلًا adalah khabar kāna manshub.', 'Tanda i’rab mengikuti bentuk isim atau khabar.'],
    steps: ['Temukan كَانَ atau salah satu saudaranya.', 'Tentukan isim kāna yang dibicarakan.', 'Cari khabar yang memberi informasi tentang isim.', 'Tandai isim marfu’ dan khabar manshub.'],
    mistakes: ['Menyebut isim kāna sebagai mubtada’ setelah masuknya kāna.', 'Mengira khabar kāna tetap marfu’.', 'Menyamakan pola kāna dengan pola إِنَّ.'],
    example: 'كَانَ الجَوُّ جَمِيلًا — الجَوُّ isim kāna marfu’ dan جَمِيلًا khabar kāna manshub.'
  },
  {
    title: 'Fi’il Mudhari’ Manshub dan Majzum',
    category: 'Lanjutan',
    body: 'Fi’il mudhari’ pada asalnya marfu’ apabila tidak didahului amil nashab atau jazm. Amil tertentu mengubahnya menjadi manshub atau majzum.',
    explanation: 'Fi’il mudhari’ dapat mengalami tiga keadaan: marfu’, manshub, dan majzum. Di antara amil nashab ialah أَنْ، لَنْ، كَيْ، dan إِذَنْ pada syarat penggunaannya. Di antara amil jazm untuk satu fi’il ialah لَمْ، لَمَّا، لَا النَّاهِيَةُ, dan لَامُ الأَمْرِ. Tanda asli nashab adalah fathah dan tanda asli jazm adalah sukun. Pada al-af’al al-khamsah, tanda nashab dan jazm berupa penghapusan nun.',
    points: ['يَكْتُبُ: marfu’ jika tidak didahului amil nashab atau jazm.', 'لَنْ يَكْتُبَ: manshub karena لَنْ.', 'لَمْ يَكْتُبْ: majzum karena لَمْ.', 'لَا تُهْمِلْ: majzum karena لَا النَّاهِيَةُ.'],
    rules: ['Amil nashab mengubah fi’il mudhari’ menjadi manshub.', 'Amil jazm mengubah fi’il mudhari’ menjadi majzum.', 'Fi’il mudhari’ pada al-af’al al-khamsah dapat ditandai dengan hadzf an-nun.'],
    steps: ['Temukan fi’il mudhari’.', 'Periksa kata atau huruf yang mendahuluinya.', 'Tentukan apakah amil tersebut menashabkan, menjazmkan, atau tidak mengubahnya.', 'Sebutkan tanda i’rab yang tampak atau diperkirakan.'],
    mistakes: ['Mengira semua fi’il mudhari’ selalu marfu’.', 'Menyamakan لَنْ (nashab) dengan لَمْ (jazm).', 'Menggunakan istilah majrur untuk fi’il mudhari’.'],
    example: 'لَنْ يُهْمِلَ الطَّالِبُ وَاجِبَهُ — يُهْمِلَ fi’il mudhari’ manshub karena didahului لَنْ.'
  },
  {
    title: 'Tawabi’: Na’at, Athaf, Taukid, dan Badal',
    category: 'Lanjutan',
    body: 'Tawabi’ adalah unsur yang mengikuti kata sebelumnya dalam hukum i’rab. Kelompok utamanya meliputi na’at, athaf, taukid, dan badal.',
    explanation: 'Tawabi’ tidak berdiri sendiri dalam penentuan i’rab, karena hukumnya mengikuti kata yang diikutinya (matbu’). Na’at menjelaskan sifat; athaf menghubungkan kata dengan huruf athaf seperti وَ، فَ، ثُمَّ; taukid menguatkan makna; dan badal menggantikan atau menjelaskan matbu’ secara lebih khusus. Untuk menganalisisnya, identifikasi dahulu kata yang diikuti, lalu tentukan jenis tabi’ dan cocokkan hukum i’rabnya.',
    points: ['Na’at menjelaskan sifat matbu’.', 'Athaf menghubungkan unsur dengan huruf athaf.', 'Taukid menguatkan makna kata sebelumnya.', 'Badal menjadi pengganti atau penjelas matbu’.'],
    rules: ['التَّابِعُ يَتْبَعُ المَتْبُوعَ فِي الإِعْرَابِ: tabi’ mengikuti matbu’ dalam i’rab.', 'وَ، فَ، ثُمَّ termasuk huruf athaf yang umum.', 'Jenis tabi’ ditentukan dari hubungan makna dan susunan kalimat.'],
    steps: ['Tentukan kata utama (matbu’).', 'Perhatikan kata sesudahnya dan hubungan maknanya.', 'Tentukan apakah na’at, athaf, taukid, atau badal.', 'Ikuti hukum i’rab matbu’ saat menganalisis tabi’.'],
    mistakes: ['Menganggap semua kata yang mengikuti kata lain adalah na’at.', 'Lupa bahwa athaf menggunakan huruf penghubung.', 'Menentukan hukum i’rab tabi’ tanpa memeriksa matbu’.'],
    example: 'جَاءَ زَيْدٌ وَعَمْرٌو — عَمْرٌو ma’thuf dan mengikuti زَيْدٌ yang marfu’.'
  },
  {
    title: 'Idhafah: Mudhaf dan Mudhaf Ilaih',
    category: 'Menengah',
    body: 'Idhafah adalah susunan dua isim yang membentuk hubungan penyandaran atau kepemilikan. Isim kedua disebut mudhaf ilaih dan berstatus majrur.',
    explanation: 'Dalam susunan idhafah, isim pertama disebut mudhaf dan isim kedua disebut mudhaf ilaih. Mudhaf ilaih selalu majrur, sedangkan i’rab mudhaf bergantung pada kedudukannya dalam kalimat: bisa marfu’, manshub, atau majrur. Pada pola dasar, mudhaf tidak memakai tanwin dan umumnya tidak didahului ال. Idhafah dapat menunjukkan kepemilikan, bagian, jenis, atau hubungan makna lain.',
    points: ['Mudhaf adalah isim pertama dalam susunan idhafah.', 'Mudhaf ilaih adalah isim kedua dan selalu majrur.', 'I’rab mudhaf mengikuti fungsi dalam kalimat.', 'Mudhaf pada pola dasar tidak menerima tanwin.'],
    rules: ['كِتَابُ الطَّالِبِ: الطَّالِبِ mudhaf ilaih majrur.', 'بَابُ المَسْجِدِ: المَسْجِدِ mudhaf ilaih majrur.', 'رَأَيْتُ كِتَابَ الطَّالِبِ: كِتَابَ manshub karena maf’ul bih, الطَّالِبِ tetap majrur.'],
    steps: ['Cari dua isim yang tersusun berdekatan dan membentuk satu hubungan makna.', 'Tentukan isim pertama sebagai mudhaf.', 'Tentukan isim kedua sebagai mudhaf ilaih.', 'Tentukan i’rab mudhaf berdasarkan fungsi dan mudhaf ilaih sebagai majrur.'],
    mistakes: ['Menganggap mudhaf selalu marfu’.', 'Mengira mudhaf ilaih hanya menunjukkan kepemilikan.', 'Memberi tanwin pada mudhaf dalam susunan idhafah dasar.'],
    example: 'قَلَمُ المُعَلِّمِ جَدِيدٌ — المُعَلِّمِ adalah mudhaf ilaih majrur; قَلَمُ menjadi mubtada’ marfu’.'
  },
] as const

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
