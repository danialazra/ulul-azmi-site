import type { Kajian, OrganizationMember, Activity, PrayerTime } from './types';
import { subDays, addDays, formatISO } from 'date-fns';

const now = new Date();

export const kajians: Kajian[] = [
  {
    id: '1',
    slug: 'tafsir-al-fatihah',
    title: 'Tafsir Surat Al-Fatihah: Pintu Gerbang Al-Qur\'an',
    speaker: 'Ustadz Dr. H. Ahmad Fauzi, M.A.',
    date: formatISO(addDays(now, 3)),
    time: '18:30 - 20:00 WIB',
    location: 'Ruang Utama Masjid Ulul Azmi',
    imageUrl: 'https://picsum.photos/seed/101/400/250',
    isUpcoming: true,
  },
  {
    id: '2',
    slug: 'fiqih-muamalah-kontemporer',
    title: 'Fiqih Muamalah Kontemporer: Jual Beli Online',
    speaker: 'Ustadzah Dr. Hj. Laila Mahmudah, Lc., S.H.',
    date: formatISO(addDays(now, 7)),
    time: '09:00 - 11:00 WIB',
    location: 'Aula Masjid Ulul Azmi',
    imageUrl: 'https://picsum.photos/seed/102/400/250',
    isUpcoming: true,
  },
   {
    id: '3',
    slug: 'sirah-nabawiyah-hijrah-ke-madinah',
    title: 'Sirah Nabawiyah: Pelajaran dari Hijrah ke Madinah',
    speaker: 'Ustadz Muhammad Al-Fatih',
    date: formatISO(addDays(now, 12)),
    time: 'Ba\'da Isya - Selesai',
    location: 'Ruang Utama Masjid Ulul Azmi',
    imageUrl: 'https://picsum.photos/seed/103/400/250',
    isUpcoming: true,
  },
  {
    id: '4',
    slug: 'membangun-keluarga-sakinah',
    title: 'Seni Membangun Keluarga Sakinah',
    speaker: 'Pasangan Inspiratif: Bapak & Ibu Abdullah',
    date: formatISO(subDays(now, 5)),
    time: '10:00 - 12:00 WIB',
    location: 'Aula Masjid Ulul Azmi',
    imageUrl: 'https://picsum.photos/seed/104/400/250',
    isUpcoming: false,
    youtubeVideoId: 'dQw4w9WgXcQ',
    summary: [
      'Pentingnya komunikasi terbuka dan jujur dalam pernikahan.',
      'Manajemen konflik yang sehat dan konstruktif.',
      'Peran spiritualitas dalam memperkuat ikatan keluarga.',
      'Tips praktis menjaga romantisme setelah bertahun-tahun menikah.',
    ],
  },
  {
    id: '5',
    slug: 'keajaiban-sedekah',
    title: 'Keajaiban Sedekah: Melipatgandakan Rezeki',
    speaker: 'Ustadz Yusuf Mansur',
    date: formatISO(subDays(now, 14)),
    time: '18:30 - 20:00 WIB',
    location: 'Ruang Utama Masjid Ulul Azmi',
    imageUrl: 'https://picsum.photos/seed/105/400/250',
    isUpcoming: false,
    youtubeVideoId: 'u6NOTogsw8Q',
    summary: [
        'Sedekah tidak mengurangi harta, melainkan menambahkannya.',
        'Kisah-kisah nyata tentang balasan sedekah yang luar biasa.',
        'Bentuk-bentuk sedekah selain materi.',
        'Waktu-waktu terbaik untuk bersedekah.',
    ],
  },
  {
    id: '6',
    slug: 'islam-dan-sains-modern',
    title: 'Harmoni Islam dan Sains Modern',
    speaker: 'Prof. Dr. Ir. H. Agus Purwanto, D.Sc.',
    date: formatISO(subDays(now, 30)),
    time: '13:00 - 15:00 WIB',
    location: 'Aula Masjid Ulul Azmi',
    imageUrl: 'https://picsum.photos/seed/106/400/250',
    isUpcoming: false,
    youtubeVideoId: 'vB64a_rQ2A0',
    summary: [
        'Ayat-ayat Al-Qur\'an yang sejalan dengan penemuan ilmiah modern.',
        'Kontribusi ilmuwan Muslim pada perkembangan sains dunia.',
        'Bagaimana Islam mendorong umatnya untuk menuntut ilmu.',
        'Menjawab tuduhan bahwa agama bertentangan dengan sains.',
    ],
  },
];

export const organizationMembers: OrganizationMember[] = [
    {
        id: '1',
        name: 'Dr. H. Muhammad Idris, M.Sc.',
        role: 'Ketua Dewan Kemakmuran Masjid (DKM)',
        imageUrl: 'https://picsum.photos/seed/201/200/200',
    },
    {
        id: '2',
        name: 'Ir. H. Budi Santoso',
        role: 'Sekretaris Umum',
        imageUrl: 'https://picsum.photos/seed/204/200/200',
    },
    {
        id: '3',
        name: 'Hj. Siti Aisyah, S.E., Ak.',
        role: 'Bendahara Umum',
        imageUrl: 'https://picsum.photos/seed/202/200/200',
    },
    {
        id: '4',
        name: 'Prof. Dr. H. Abdullah Syukri',
        role: 'Ketua Bidang Pendidikan & Dakwah',
        imageUrl: 'https://picsum.photos/seed/203/200/200',
    },
    {
        id: '5',
        name: 'Hj. Fatimah Az-Zahra, S.Sos.',
        role: 'Ketua Bidang Sosial & Pemberdayaan Umat',
        imageUrl: 'https://picsum.photos/seed/205/200/200',
    },
    {
        id: '6',
        name: 'H. Rahmat Hidayat',
        role: 'Ketua Bidang Pemeliharaan & Sarana',
        imageUrl: 'https://picsum.photos/seed/206/200/200',
    }
]

export const prayerTimes: PrayerTime[] = [
    { name: 'Subuh', time: '04:35 WIB' },
    { name: 'Dzuhur', time: '11:55 WIB' },
    { name: 'Ashar', time: '15:15 WIB' },
    { name: 'Maghrib', time: '17:50 WIB' },
    { name: 'Isya', time: '19:00 WIB' },
];

export const communityEvents: Activity[] = [
    {
        id: '1',
        title: 'Bakti Sosial: Santunan Anak Yatim',
        description: 'Distribusi santunan dan paket sembako untuk anak yatim di lingkungan sekitar masjid. Terbuka untuk donatur dan relawan.',
        date: 'Setiap tanggal 10 bulan Hijriah',
        time: '09:00 WIB - Selesai'
    },
    {
        id: '2',
        title: 'Kerja Bakti Membersihkan Masjid',
        description: 'Gotong royong membersihkan seluruh area masjid, dari ruang utama hingga taman. Disediakan sarapan bersama.',
        date: 'Setiap Ahad pertama',
        time: '07:00 - 09:00 WIB'
    },
    {
        id: '3',
        title: 'Layanan Kesehatan Gratis',
        description: 'Bekerja sama dengan klinik lokal, menyediakan pemeriksaan kesehatan dasar gratis untuk jamaah dan masyarakat umum.',
        date: 'Setiap bulan, pekan ke-3',
        time: '08:00 - 11:00 WIB'
    }
]
