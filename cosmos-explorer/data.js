// ============================================================
// DATA: ENSIKLOPEDIA LUAR ANGKASA
// ============================================================

const SPACE_DATA = [
  // ===== BULAN PURNAMA =====
  {
    id: "wolf_moon",
    name: "Wolf Moon",
    subtitle: "Bulan Purnama Januari",
    category: "bulan",
    emoji: "🐺",
    color: "#a8d8f0",
    rarity: "common",
    description: "Bulan Purnama pertama tahun ini disebut Wolf Moon karena pada musim dingin, kawanan serigala kerap melolong di malam hari — dipercaya karena kelaparan saat musim dingin. Suku-suku asli Amerika menggunakan nama ini jauh sebelum kalender modern ada.",
    facts: [
      "Nama berasal dari tradisi suku Algonquin, Cherokee, dan suku asli Amerika lainnya.",
      "Bulan terbit di tengah musim dingin, sering terlihat lebih terang karena langit lebih cerah.",
      "Di beberapa budaya Eropa disebut juga 'Moon After Yule' atau 'Old Moon'.",
      "Fenomena 'Supermoon' sering terjadi pada Wolf Moon karena orbit Bulan lebih dekat ke Bumi."
    ],
    visual: "❄️🌕🐺"
  },
  {
    id: "snow_moon",
    name: "Snow Moon",
    subtitle: "Bulan Purnama Februari",
    category: "bulan",
    emoji: "❄️",
    color: "#d4eeff",
    rarity: "common",
    description: "Snow Moon merupakan nama bulan purnama di bulan Februari. Namanya diberikan karena Februari adalah bulan dengan curah salju terberat di Amerika Utara. Suku asli Amerika menyebutnya demikian karena sulitnya berburu di tengah tumpukan salju.",
    facts: [
      "Disebut juga 'Hunger Moon' karena sulitnya mencari makanan di musim salju.",
      "Beberapa suku menyebutnya 'Storm Moon' karena badai salju yang sering terjadi.",
      "Cahaya bulan purnama memantul indah di hamparan salju putih.",
      "Di Indonesia, kita bisa melihat fenomena ini lewat teleskop meski tidak mengalami salju."
    ],
    visual: "❄️🌕⛄"
  },
  {
    id: "worm_moon",
    name: "Worm Moon",
    subtitle: "Bulan Purnama Maret",
    category: "bulan",
    emoji: "🪱",
    color: "#c8e6c9",
    rarity: "common",
    description: "Worm Moon menandai kedatangan musim semi. Namanya berasal dari munculnya cacing tanah yang mulai keluar dari tanah seiring suhu yang memanas. Ini adalah tanda alam bahwa musim dingin telah berakhir dan kehidupan kembali mekar.",
    facts: [
      "Sering disebut juga 'Crow Moon', 'Crust Moon', atau 'Sap Moon'.",
      "Sering menjadi bulan purnama terakhir sebelum ekuinoks musim semi.",
      "Cacing tanah muncul karena perubahan suhu dan kelembaban tanah.",
      "Momen ini penting bagi petani sebagai tanda untuk memulai bercocok tanam."
    ],
    visual: "🌱🌕🪱"
  },
  {
    id: "pink_moon",
    name: "Pink Moon",
    subtitle: "Bulan Purnama April",
    category: "bulan",
    emoji: "🌸",
    color: "#f8bbd9",
    rarity: "rare",
    description: "Pink Moon adalah nama bulan purnama di bulan April, dan banyak yang mengira bulan benar-benar berwarna merah muda — tapi sebenarnya tidak! Namanya berasal dari bunga liar pink bernama 'Wild Ground Phlox' (Phlox subulata) yang mekar di awal musim semi di Amerika Utara. Bunga-bunga pink ini menjadi pertanda kedatangan musim semi.",
    facts: [
      "Bulan tidak benar-benar berwarna pink — namanya dari bunga Phlox merah muda yang mekar di musim semi.",
      "Dalam agama Kristen, digunakan untuk menentukan tanggal Paskah setiap tahunnya.",
      "Disebut juga 'Sprouting Grass Moon', 'Fish Moon', atau 'Hare Moon'.",
      "Orang Hindu menyebutnya 'Hanuman Jayanti' — hari kelahiran dewa Hanuman.",
      "Pink Moon 2024 terjadi pada 23 April dan sangat terang terlihat dari Indonesia."
    ],
    visual: "🌸🌕🌷"
  },
  {
    id: "flower_moon",
    name: "Flower Moon",
    subtitle: "Bulan Purnama Mei",
    category: "bulan",
    emoji: "🌺",
    color: "#ce93d8",
    rarity: "rare",
    description: "Flower Moon muncul saat musim semi sedang mekar-mekarnya. Pada bulan Mei, bunga-bunga bermekaran di mana-mana, sehingga nama ini sangat tepat menggambarkan kondisi alam. Di belahan bumi utara, ini adalah periode paling indah dalam setahun.",
    facts: [
      "Disebut juga 'Corn Planting Moon' atau 'Milk Moon' oleh suku Algonquin.",
      "Sering dikaitkan dengan festival Beltane dalam tradisi Celtic.",
      "Bulan Mei sering menghasilkan bulan purnama yang tampak lebih besar dari biasa.",
      "Di Indonesia bersamaan dengan puncak musim kemarau di beberapa daerah."
    ],
    visual: "🌺🌕🌼"
  },
  {
    id: "strawberry_moon",
    name: "Strawberry Moon",
    subtitle: "Bulan Purnama Juni",
    category: "bulan",
    emoji: "🍓",
    color: "#ef9a9a",
    rarity: "rare",
    description: "Strawberry Moon dinamai dari musim panen stroberi di Amerika Utara. Suku Algonquin menandai masa ini sebagai waktu untuk memanen stroberi liar yang matang. Ironisnya, di Eropa bulan ini disebut 'Rose Moon' karena mawar sedang mekar, bukan stroberi.",
    facts: [
      "Suku Ojibwe menyebutnya 'Ode'imini-Giizis' yang berarti 'Bulan Stroberi'.",
      "Di Eropa dikenal sebagai 'Rose Moon' atau 'Honey Moon'.",
      "Kata 'Honeymoon' atau bulan madu dipercaya berasal dari Strawberry Moon.",
      "Pada Juni, bulan purnama tampak lebih rendah di langit, memberikan semburat keemasan."
    ],
    visual: "🍓🌕🌹"
  },
  {
    id: "buck_moon",
    name: "Buck Moon",
    subtitle: "Bulan Purnama Juli",
    category: "bulan",
    emoji: "🦌",
    color: "#ffcc80",
    rarity: "common",
    description: "Buck Moon dinamai dari rusa jantan (buck) yang menumbuhkan tanduk barunya pada bulan Juli. Proses pertumbuhan tanduk ini, yang disebut velvet, adalah salah satu fenomena alam yang menakjubkan — tanduk rusa bisa tumbuh beberapa sentimeter per hari!",
    facts: [
      "Rusa jantan menumbuhkan tanduk baru setiap tahun — salah satu pertumbuhan tulang tercepat di alam.",
      "Disebut juga 'Thunder Moon' karena Juli sering dilanda badai petir.",
      "Beberapa suku menyebutnya 'Hay Moon' karena musim panen jerami.",
      "Pada tahun tertentu, Buck Moon bisa bertepatan dengan gerhana bulan parsial yang spektakuler."
    ],
    visual: "🦌🌕⚡"
  },
  {
    id: "sturgeon_moon",
    name: "Sturgeon Moon",
    subtitle: "Bulan Purnama Agustus",
    category: "bulan",
    emoji: "🐟",
    color: "#80cbc4",
    rarity: "common",
    description: "Sturgeon Moon mendapat namanya dari ikan sturgeon besar yang paling mudah ditangkap di Danau Great di Amerika Utara pada bulan Agustus. Ikan sturgeon adalah salah satu ikan purba tertua yang masih hidup hingga kini, ada sejak zaman dinosaurus!",
    facts: [
      "Ikan sturgeon bisa hidup lebih dari 100 tahun dan tumbuh sangat besar.",
      "Ikan ini ada sejak 200 juta tahun yang lalu — lebih tua dari dinosaurus.",
      "Disebut juga 'Green Corn Moon' atau 'Grain Moon'.",
      "Sturgeon Moon sering bersamaan dengan hujan meteor Perseid yang spektakuler."
    ],
    visual: "🐟🌕🌊"
  },
  {
    id: "harvest_moon",
    name: "Harvest Moon",
    subtitle: "Bulan Purnama September/Oktober",
    category: "bulan",
    emoji: "🌾",
    color: "#ffe082",
    rarity: "epic",
    description: "Harvest Moon adalah bulan purnama yang paling dekat dengan ekuinoks musim gugur (sekitar 22-23 September). Yang membuatnya istimewa: Bulan terbit hampir pada waktu yang sama selama beberapa malam berturut-turut, memberikan cahaya ekstra bagi para petani untuk terus bekerja memanen hasil bumi hingga larut malam!",
    facts: [
      "Satu-satunya bulan purnama yang bisa muncul di bulan September atau Oktober tergantung tahunnya.",
      "Para petani menggunakan cahayanya untuk bekerja lebih lama tanpa lampu tambahan.",
      "Bulan tampak lebih besar dan oranye saat berada di dekat cakrawala — efek optik yang disebut 'Moon Illusion'.",
      "Lagu 'Harvest Moon' oleh Neil Young terinspirasi dari fenomena ini.",
      "Dalam budaya Tionghoa, ini bersamaan dengan Festival Bulan (Mid-Autumn Festival)."
    ],
    visual: "🌾🌕🍂"
  },
  {
    id: "hunters_moon",
    name: "Hunter's Moon",
    subtitle: "Bulan Purnama Oktober",
    category: "bulan",
    emoji: "🏹",
    color: "#ffb74d",
    rarity: "rare",
    description: "Hunter's Moon muncul setelah Harvest Moon dan merupakan waktu bagi suku asli Amerika untuk berburu hewan yang telah menggemukkan diri sepanjang musim panas. Cahaya terang bulan membantu para pemburu melacak mangsa di malam hari.",
    facts: [
      "Hewan seperti rusa dan rubah tampak lebih mudah dilihat karena vegetasi yang mulai berkurang.",
      "Disebut juga 'Travel Moon' atau 'Dying Grass Moon'.",
      "Ini adalah waktu terbaik untuk mempersiapkan diri menghadapi musim dingin.",
      "Di banyak budaya, ini adalah bulan yang dihormati karena memberi kehidupan lewat hasil buruan."
    ],
    visual: "🏹🌕🦊"
  },
  {
    id: "beaver_moon",
    name: "Beaver Moon",
    subtitle: "Bulan Purnama November",
    category: "bulan",
    emoji: "🦫",
    color: "#a1887f",
    rarity: "common",
    description: "Beaver Moon memperingati waktu saat para pemburu memasang perangkap berang-berang (beaver) sebelum danau membeku. Bulu berang-berang sangat berharga di musim dingin. Di beberapa daerah, disebut juga 'Frosty Moon' karena embun beku mulai muncul.",
    facts: [
      "Berang-berang aktif membangun bendungan sebelum musim dingin tiba.",
      "Bulu berang-berang sangat berharga di era perdagangan bulu Amerika.",
      "Disebut juga 'Frost Moon' karena suhu mulai membeku.",
      "Berang-berang adalah insinyur alam — bendungannya bisa mengubah ekosistem sungai."
    ],
    visual: "🦫🌕❄️"
  },
  {
    id: "cold_moon",
    name: "Cold Moon",
    subtitle: "Bulan Purnama Desember",
    category: "bulan",
    emoji: "🥶",
    color: "#b3e5fc",
    rarity: "rare",
    description: "Cold Moon mengakhiri tahun dengan kemunculan di malam-malam terpanjang dan terdingin. Karena solstis musim dingin terjadi pada Desember, bulan purnama ini berada di titik tertinggi di langit malam, bersinar lebih lama dari bulan purnama mana pun di tahun ini.",
    facts: [
      "Disebut juga 'Long Night Moon' karena malam terpanjang dalam setahun.",
      "Suku Cherokee menyebutnya 'Snow Moon'.",
      "Bulan berada di posisi tertinggi di langit, memberikan cahaya paling lama.",
      "Sering bertepatan dengan malam Natal, menciptakan pemandangan yang sangat indah."
    ],
    visual: "🥶🌕🎄"
  },
  {
    id: "blue_moon",
    name: "Blue Moon",
    subtitle: "Bulan Purnama ke-2 dalam Sebulan",
    category: "bulan",
    emoji: "💙",
    color: "#90caf9",
    rarity: "epic",
    description: "Blue Moon adalah bulan purnama kedua yang terjadi dalam satu bulan kalender — ini jarang terjadi! Dari sinilah ungkapan 'Once in a Blue Moon' (sesuatu yang sangat jarang) berasal. Secara harfiah, bulan tidak berwarna biru — tapi bisa tampak biru setelah kebakaran hutan atau letusan gunung berapi besar.",
    facts: [
      "Terjadi rata-rata sekali setiap 2-3 tahun.",
      "Secara tradisional, 'Blue Moon' adalah bulan purnama ketiga dari empat bulan purnama dalam satu musim.",
      "Definisi 'dua bulan purnama dalam sebulan' baru populer sejak 1946 setelah artikel di majalah Sky & Telescope.",
      "Bulan bisa benar-benar tampak biru setelah letusan gunung berapi besar seperti Krakatau 1883.",
      "Blue Moon berikutnya: bisa dicek di kalender astronomi tahunan!"
    ],
    visual: "💙🌕🌀"
  },
  {
    id: "blood_moon",
    name: "Blood Moon",
    subtitle: "Gerhana Bulan Total",
    category: "bulan",
    emoji: "🔴",
    color: "#ef5350",
    rarity: "legendary",
    description: "Blood Moon terjadi saat gerhana bulan total — Bumi berada tepat di antara Matahari dan Bulan, dan bayangan Bumi menutupi seluruh Bulan. Cahaya merah oranye yang melewati atmosfer Bumi terpantul ke Bulan, memberikan warna merah darah yang dramatis dan menakutkan!",
    facts: [
      "Warna merah disebabkan fenomena Rayleigh Scattering — cahaya biru diserap atmosfer, hanya merah yang tersisa.",
      "Bisa berlangsung hingga 1 jam 47 menit untuk fase total.",
      "Disebut juga 'Selenelion' atau gerhana bulan horizontal.",
      "Seluruh Indonesia bisa menyaksikan Blood Moon saat terjadi — momen langka yang menakjubkan!",
      "Blood Moon Tetrad (4 gerhana berturut-turut) sangat langka dan dianggap penting di banyak budaya."
    ],
    visual: "🔴🌕💫"
  },
  {
    id: "super_moon",
    name: "Super Moon",
    subtitle: "Bulan Purnama Raksasa",
    category: "bulan",
    emoji: "🌕",
    color: "#fff9c4",
    rarity: "epic",
    description: "Supermoon terjadi ketika Bulan purnama berada pada titik paling dekat dengan Bumi dalam orbitnya (disebut perigee). Hasilnya? Bulan tampak hingga 14% lebih besar dan 30% lebih terang dari biasanya! Fenomena ini bisa diamati dengan mata telanjang dari seluruh dunia termasuk Indonesia.",
    facts: [
      "Jarak Bulan ke Bumi bervariasi antara 356.500 km (perigee) hingga 406.700 km (apogee).",
      "Istilah 'Supermoon' dipopulerkan oleh astrologer Richard Nolle pada 1979.",
      "Supermoon bisa mempengaruhi pasang surut air laut lebih dari biasa.",
      "Setahun bisa terjadi 3-4 kali Supermoon.",
      "Supermoon terbesar dalam 68 tahun terjadi pada November 2016."
    ],
    visual: "🌕✨🌟"
  },

  // ===== BINTANG =====
  {
    id: "sirius",
    name: "Sirius",
    subtitle: "Bintang Paling Terang di Langit",
    category: "bintang",
    emoji: "⭐",
    color: "#e3f2fd",
    rarity: "legendary",
    description: "Sirius adalah bintang paling terang yang bisa dilihat dari Bumi, terletak di konstelasi Canis Major (Anjing Besar). Namanya berasal dari bahasa Yunani 'Seirios' yang berarti 'membara' atau 'terik'. Orang Mesir Kuno menggunakan terbitnya Sirius sebagai penanda datangnya banjir Sungai Nil dan awal tahun baru mereka!",
    facts: [
      "Berjarak 8,6 tahun cahaya dari Bumi — relatif sangat dekat dalam skala galaktik.",
      "Sirius sebenarnya adalah sistem bintang ganda: Sirius A (bintang utama) dan Sirius B (katai putih kecil).",
      "Kecerlangan Sirius sekitar 25 kali lipat lebih terang dari Matahari kita.",
      "Orang Mesir Kuno membangun piramida dengan orientasi terhadap bintang Sirius.",
      "Suku Dogon di Afrika telah mengetahui keberadaan Sirius B jauh sebelum teleskop modern ditemukan.",
      "Di Indonesia, Sirius mudah ditemukan di langit selatan pada malam hari di bulan Desember-April."
    ],
    visual: "⭐✨🌟"
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse",
    subtitle: "Bintang Maharaksasa Merah",
    category: "bintang",
    emoji: "🔴",
    color: "#ffcdd2",
    rarity: "legendary",
    description: "Betelgeuse adalah salah satu bintang terbesar yang diketahui manusia — jika diletakkan di pusat Tata Surya kita, ia akan menelan orbit Jupiter! Bintang merah raksasa ini ada di konstelasi Orion dan diperkirakan akan meledak sebagai supernova — mungkin ribuan tahun lagi, atau bahkan mungkin sudah terjadi namun cahayanya belum sampai ke Bumi.",
    facts: [
      "Diameter Betelgeuse sekitar 700-1.000 kali diameter Matahari.",
      "Jika Betelgeuse meledak, cahayanya akan terlihat siang hari dari Bumi selama beberapa minggu.",
      "Pada 2019-2020, Betelgeuse tiba-tiba meredup drastis, memicu spekulasi akan segera meledak.",
      "Berjarak sekitar 700 tahun cahaya dari Bumi.",
      "Nama 'Betelgeuse' berasal dari bahasa Arab 'Ibt al-Jauzā'' yang berarti 'ketiak Orion'."
    ],
    visual: "🔴🌟💥"
  },
  {
    id: "polaris",
    name: "Polaris (Bintang Utara)",
    subtitle: "Pemandu Para Penjelajah",
    category: "bintang",
    emoji: "🧭",
    color: "#e8eaf6",
    rarity: "epic",
    description: "Polaris, atau Bintang Utara, adalah bintang yang hampir tidak bergerak di langit utara karena terletak hampir tepat di atas Kutub Utara Bumi. Selama ribuan tahun, pelaut, penjelajah, dan pengembara menggunakannya sebagai kompas alami untuk menentukan arah utara. Namun Polaris tidak selalu menjadi bintang kutub — akibat presesi Bumi, posisi ini bergilir setiap ~26.000 tahun.",
    facts: [
      "Berjarak sekitar 433 tahun cahaya dari Bumi.",
      "Polaris sebenarnya adalah sistem tiga bintang (triple star system).",
      "Sekitar 5.000 tahun lalu, bintang Thuban yang menjadi bintang kutub, bukan Polaris.",
      "Pada tahun 14.000 Masehi, Vega akan menjadi bintang kutub baru.",
      "Di Indonesia (belahan selatan), Polaris tidak terlihat — kita menggunakan Crux (Bintang Salib Selatan)."
    ],
    visual: "🧭⭐🌙"
  },
  {
    id: "vega",
    name: "Vega",
    subtitle: "Bintang Paling Terang di Lyra",
    category: "bintang",
    emoji: "💎",
    color: "#f3e5f5",
    rarity: "epic",
    description: "Vega adalah bintang paling terang di konstelasi Lyra dan salah satu bintang paling terkenal di belahan bumi utara. Ia adalah bagian dari 'Segitiga Musim Panas' bersama Deneb dan Altair. Vega juga menjadi 'bintang nol' — standar kecerlangan yang digunakan para astronom untuk mengukur kecerlangan benda langit lain!",
    facts: [
      "Berjarak hanya 25 tahun cahaya dari Bumi — sangat dekat.",
      "Sekitar 14.000 tahun lagi, Vega akan menjadi bintang kutub baru menggantikan Polaris.",
      "Vega berputar sangat cepat — 1 rotasi dalam 12,5 jam, sehingga bentuknya pipih di kutub.",
      "Para ilmuwan menemukan cakram debu besar di sekitar Vega — kemungkinan sistem planet dalam pembentukan.",
      "Film 'Contact' (1997) mengisahkan sinyal alien yang datang dari arah bintang Vega."
    ],
    visual: "💎⭐🌟"
  },
  {
    id: "antares",
    name: "Antares",
    subtitle: "Saingan Mars di Langit",
    category: "bintang",
    emoji: "♏",
    color: "#ffccbc",
    rarity: "rare",
    description: "Antares adalah bintang supergiant merah di konstelasi Scorpius (Kalajengking). Namanya berarti 'Saingan Ares (Mars)' dalam bahasa Yunani, karena warna merahnya mirip dengan planet Mars. Di Indonesia, bintang ini mudah ditemukan karena konstelasi Scorpius terlihat sangat jelas di langit selatan!",
    facts: [
      "Diameternya sekitar 700 kali diameter Matahari.",
      "Berjarak sekitar 550 tahun cahaya dari Bumi.",
      "Antares diperkirakan akan meledak sebagai supernova dalam waktu 10.000-100.000 tahun.",
      "Konstelasi Scorpius (rumah Antares) adalah salah satu rasi paling mudah dikenali dari Indonesia.",
      "Dalam astrologi, Antares adalah salah satu dari empat 'Bintang Kerajaan' kuno."
    ],
    visual: "♏🔴⭐"
  },
  {
    id: "proxima_centauri",
    name: "Proxima Centauri",
    subtitle: "Tetangga Terdekat Matahari",
    category: "bintang",
    emoji: "🌍",
    color: "#ffecb3",
    rarity: "epic",
    description: "Proxima Centauri adalah bintang terdekat dengan Matahari kita! Terletak hanya 4,24 tahun cahaya dari Bumi, menjadikannya kandidat utama eksplorasi bintang di masa depan. Yang mengejutkan, para ilmuwan menemukan exoplanet 'Proxima b' yang mungkin berada di zona habitasi — area yang memungkinkan keberadaan air cair!",
    facts: [
      "Meski 'terdekat', perjalanan dengan teknologi saat ini tetap membutuhkan ribuan tahun.",
      "Proxima Centauri adalah bintang katai merah (red dwarf) yang jauh lebih kecil dari Matahari.",
      "Proyek Breakthrough Starshot berencana mengirim nanocraft ke sistem ini dalam 20 tahun perjalanan.",
      "Proxima b berada di zona habitasi, tapi terpapar radiasi dahsyat dari flare bintang induknya.",
      "Ada kemungkinan Proxima Centauri terikat gravitasi dengan sistem Alpha Centauri A dan B."
    ],
    visual: "🌍⭐🚀"
  },
  {
    id: "sun",
    name: "Matahari",
    subtitle: "Bintang Kehidupan Kita",
    category: "bintang",
    emoji: "☀️",
    color: "#fff9c4",
    rarity: "legendary",
    description: "Matahari adalah bintang kita sendiri — sebuah bola plasma raksasa yang menghasilkan energi melalui reaksi fusi nuklir di intinya. Setiap detik, Matahari mengubah 620 juta ton hidrogen menjadi helium, melepaskan energi yang menjadi dasar semua kehidupan di Bumi. Matahari sudah berusia 4,6 miliar tahun dan masih akan bersinar sekitar 5 miliar tahun lagi!",
    facts: [
      "Massa Matahari mencapai 99,86% dari total massa Tata Surya.",
      "Cahaya Matahari membutuhkan 8 menit 20 detik untuk mencapai Bumi.",
      "Suhu permukaan Matahari sekitar 5.500°C, tapi korona (atmosfer luar) bisa mencapai jutaan derajat.",
      "Matahari akan berubah menjadi raksasa merah dalam ~5 miliar tahun, kemudian menjadi katai putih.",
      "Setiap 11 tahun, Matahari mengalami siklus aktivitas yang mempengaruhi cuaca antariksa di Bumi."
    ],
    visual: "☀️🌞💫"
  },
  {
    id: "rigel",
    name: "Rigel",
    subtitle: "Bintang Biru Raksasa Orion",
    category: "bintang",
    emoji: "💙",
    color: "#bbdefb",
    rarity: "rare",
    description: "Rigel adalah bintang paling terang di konstelasi Orion dan salah satu bintang paling luminous di galaksi Bima Sakti. Bintang biru keputihan ini adalah supergiant yang memancarkan cahaya 120.000 kali lebih terang dari Matahari! Namanya berasal dari bahasa Arab 'Rijl Jauzah al-Yusrā' yang berarti 'kaki kiri Orion'.",
    facts: [
      "Luminositas Rigel 120.000 kali lebih besar dari Matahari.",
      "Berjarak sekitar 860 tahun cahaya dari Bumi.",
      "Rigel adalah bintang biru yang sangat panas — suhu permukaannya mencapai 12.100°C.",
      "Dalam konstelasi Orion, Rigel ada di kaki kanan pemburu (dari sudut pandang kita).",
      "Kapal USS Rigel dalam Star Trek dinamai dari bintang ini."
    ],
    visual: "💙⭐🌟"
  },

  // ===== KOMET & ASTEROID =====
  {
    id: "halley_comet",
    name: "Komet Halley",
    subtitle: "Komet Paling Terkenal di Dunia",
    category: "komet",
    emoji: "☄️",
    color: "#e0f7fa",
    rarity: "legendary",
    description: "Komet Halley adalah komet periodik paling terkenal yang melewati Bumi setiap 75-76 tahun sekali. Terakhir terlihat pada 1986 dan akan kembali pada 2061. Selama ribuan tahun, kemunculannya dianggap sebagai pertanda bagi berbagai peradaban, dari Romawi hingga Tionghoa. Bahkan, Komet Halley digambarkan dalam Tapestri Bayeux — lukisan sejarah penaklukan Norman di Inggris tahun 1066!",
    facts: [
      "Dinamai dari Edmund Halley yang menyadari komet yang sama muncul berulang pada 1531, 1607, dan 1682.",
      "Inti komet hanya sekitar 15 x 8 km — seukuran kota kecil.",
      "Hujan meteor Orionid dan Eta Aquarid berasal dari sisa debu Komet Halley.",
      "Pada 240 SM, komet ini sudah dicatat oleh astronom Tiongkok.",
      "Kemunculan berikutnya diprediksi pada 28 Juli 2061."
    ],
    visual: "☄️🌌💫"
  },
  {
    id: "comet_neowise",
    name: "Komet NEOWISE",
    subtitle: "Komet Terindah Abad Ini",
    category: "komet",
    emoji: "🌠",
    color: "#fff3e0",
    rarity: "epic",
    description: "Komet NEOWISE (C/2020 F3) adalah komet yang muncul pada Juli 2020 dan menjadi tontonan spektakuler — terlihat dengan mata telanjang bahkan dari wilayah perkotaan! Komet ini terakhir melintas Bumi 6.800 tahun yang lalu dan tidak akan kembali selama ~6.800 tahun lagi.",
    facts: [
      "Ditemukan oleh teleskop NEOWISE milik NASA pada 27 Maret 2020.",
      "Inti komet berdiameter sekitar 5 km.",
      "Terlihat jelas dengan mata telanjang pada Juli 2020 — pertama kali sejak Komet Hale-Bopp 1997.",
      "Ekor komet bisa memanjang hingga ratusan juta kilometer.",
      "Generasi saat ini adalah yang terakhir melihat komet ini dalam rentang hidup manusia."
    ],
    visual: "🌠☄️✨"
  },
  {
    id: "apophis",
    name: "Apophis",
    subtitle: "Asteroid 'Dewa Kekacauan'",
    category: "komet",
    emoji: "🌑",
    color: "#cfd8dc",
    rarity: "epic",
    description: "Apophis (99942 Apophis) adalah asteroid berdiameter sekitar 370 meter yang sempat membuat khawatir para ilmuwan. Ketika ditemukan pada 2004, perhitungan awal menunjukkan kemungkinan 2,7% menabrak Bumi pada 2029! Namun perhitungan lebih akurat menunjukkan tidak ada bahaya. Pada 13 April 2029, Apophis akan melintas sangat dekat — hanya ~31.600 km dari Bumi, lebih dekat dari satelit geostasioner!",
    facts: [
      "Namanya dari dewa kekacauan Mesir Kuno — Apep atau Apophis.",
      "Pada 13 April 2029, akan terlihat dengan mata telanjang dari Eropa, Afrika, dan Asia.",
      "Jika menabrak Bumi, energinya setara 1.000 kali bom atom Hiroshima.",
      "NASA dan ESA berencana mengirim misi ke Apophis saat ia melintas pada 2029.",
      "Kemungkinan tumbukan pada 2036 dan 2068 sudah dikesampingkan oleh ilmuwan."
    ],
    visual: "🌑💥⚠️"
  },

  // ===== GALAKSI =====
  {
    id: "milky_way",
    name: "Bima Sakti",
    subtitle: "Galaksi Kita",
    category: "galaksi",
    emoji: "🌌",
    color: "#ede7f6",
    rarity: "legendary",
    description: "Bima Sakti adalah galaksi spiral yang menjadi rumah bagi Tata Surya kita. Mengandung 100-400 miliar bintang dan berdiameter sekitar 100.000 tahun cahaya. Nama 'Bima Sakti' dalam bahasa Melayu/Indonesia merujuk pada tokoh Bima dalam Mahabharata, sementara dalam bahasa Inggris 'Milky Way' mengacu pada penampilan seperti cairan susu di langit.",
    facts: [
      "Tata Surya kita berada di 'Lengan Orion' — lengan spiral kecil dari Bima Sakti.",
      "Di pusat Bima Sakti terdapat lubang hitam supermasif bernama Sagittarius A* (dibaca 'A-star').",
      "Bima Sakti bergerak dengan kecepatan 552 km/detik relatif terhadap radiasi latar kosmik.",
      "Dari Indonesia, Bima Sakti terlihat sangat indah di langit pada malam yang cerah dan gelap.",
      "Bima Sakti dan Andromeda akan bertabrakan dalam sekitar 4,5 miliar tahun."
    ],
    visual: "🌌🌀⭐"
  },
  {
    id: "andromeda",
    name: "Galaksi Andromeda",
    subtitle: "Tetangga Terdekat Kita",
    category: "galaksi",
    emoji: "🌀",
    color: "#e8eaf6",
    rarity: "epic",
    description: "Galaksi Andromeda (M31) adalah galaksi spiral terdekat dengan Bima Sakti, berjarak sekitar 2,5 juta tahun cahaya. Ini adalah objek paling jauh yang bisa dilihat dengan mata telanjang! Andromeda bergerak mendekati kita dengan kecepatan sekitar 110 km/detik dan akan bertabrakan dengan Bima Sakti dalam miliaran tahun.",
    facts: [
      "Mengandung sekitar 1 triliun bintang — lebih banyak dari Bima Sakti.",
      "Saat bertabrakan dengan Bima Sakti, bintang-bintang tidak akan saling bertumbukan karena jarak antar bintang sangat jauh.",
      "Andromeda terlihat sebagai titik kabur di langit malam yang sangat gelap.",
      "Memiliki setidaknya 14 galaksi satelit, termasuk M32 dan M110.",
      "Tabrakan Bima Sakti-Andromeda akan membentuk galaksi elips baru — Milkomeda!"
    ],
    visual: "🌀🌌💫"
  },
  {
    id: "black_hole_m87",
    name: "Lubang Hitam M87*",
    subtitle: "Lubang Hitam Pertama yang Difoto",
    category: "galaksi",
    emoji: "🕳️",
    color: "#212121",
    rarity: "legendary",
    description: "Pada 10 April 2019, manusia pertama kali berhasil memotret sebuah lubang hitam! Gambar ikonik berbentuk cincin oranye berpendar itu adalah lubang hitam di pusat galaksi M87, berjarak 55 juta tahun cahaya dari Bumi. Lubang hitam ini memiliki massa 6,5 miliar kali massa Matahari — sebuah angka yang nyaris mustahil dibayangkan.",
    facts: [
      "Foto ini diambil oleh Event Horizon Telescope — jaringan teleskop radio di seluruh Bumi.",
      "Data yang diperlukan untuk membuat foto ini sebesar 5 petabyte — lebih dari 5 juta GB!",
      "Dr. Katie Bouman, ilmuwan muda, mengembangkan algoritma kunci untuk menghasilkan gambar ini.",
      "Ukuran cakrawala peristiwanya (event horizon) lebih besar dari seluruh Tata Surya.",
      "Pada 2022, foto lubang hitam Sagittarius A* di pusat Bima Sakti juga berhasil diambil."
    ],
    visual: "🕳️🔴💫"
  }
];

// ============================================================
// DATA RARITIES
// ============================================================
const RARITY_CONFIG = {
  common:    { label: "Common",    color: "#78909c", glow: "#546e7a", stars: 1, chance: 0.60 },
  rare:      { label: "Rare",      color: "#42a5f5", glow: "#1565c0", stars: 2, chance: 0.25 },
  epic:      { label: "Epic",      color: "#ab47bc", glow: "#6a1b9a", stars: 3, chance: 0.125 },
  legendary: { label: "Legendaris", color: "#ffa726", glow: "#e65100", stars: 4, chance: 0.025 }
};

// ============================================================
// CATEGORY CONFIG
// ============================================================
const CATEGORY_CONFIG = {
  bulan:   { label: "Bulan Purnama", icon: "🌕", color: "#fff9c4" },
  bintang: { label: "Bintang",       icon: "⭐", color: "#e3f2fd" },
  komet:   { label: "Komet & Asteroid", icon: "☄️", color: "#e0f7fa" },
  galaksi: { label: "Galaksi",       icon: "🌌", color: "#ede7f6" }
};