/* Nekomino static site script
 * 1. Accessible EN / ID localization with query-param and localStorage persistence.
 * 2. Interactive HiDPI sleeping calico cat stage ported from HomeSleepingCatStage.
 */

(() => {
  "use strict";

  const STORAGE_KEY = "nekomino_lang";
  const SUPPORTED_LANGS = new Set(["en", "id"]);

  const ASSETS = {
    rug: "assets/cozy_rug.png",
    sleeping: "assets/sleeping_cat.png",
    awake: "assets/awake_cat.png",
    purring: "assets/purring_cat.png",
  };

  const CAT_AUDIO_ASSETS = {
    meow: "assets/audio/cat_happy_meow.mp3",
    purr: "assets/audio/cat_pet_purr.mp3",
  };

  const I18N = {
    en: {
      common: {
        skip: "Skip to main content",
        navAria: "Primary",
        footerAria: "Footer",
        langGroup: "Language",
        navHome: "Home",
        navPrivacy: "Privacy",
        navTerms: "Terms",
        navSupport: "Support",
        footerCopy: "\u00a9 2027 Nekomino by Deri Indrawan",
        footerPrivacy: "Privacy Policy",
        footerTerms: "Terms of Service",
        footerSupport: "Support",
      },
      cat: {
        aria: "Interactive calico cat resting on a cozy woven rug. Press Enter or Space to wake, or drag across the cat to pet.",
        hintSleeping: "Tap to Wake \u00b7 Rub to Pet",
        hintAwake: "Wide awake! Rub to Pet",
        hintPetting: "Purring softly...",
      },
      home: {
        title: "Nekomino | Cozy Cat Puzzle Game",
        description: "Take a breather from a busy day. Nekomino keeps your downtime warm with playful puzzles and adorable cats to recharge your energy for the day ahead.",
        wordmarkAlt: "Nekomino",
        heroTitle: "Find Cozy Moments with Adorable Cats.",
        heroLead: "Take a breather from a busy day. Nekomino keeps your downtime warm with playful puzzles and adorable cats to recharge your energy for the day ahead.",
        ctaPlay: "Google Play",
        ctaPlayAria: "Get Nekomino on Google Play",
        ctaSoon: "App Store \u00b7 Coming Soon",
        highlightsEyebrow: "Made to Unwind",
        highlightsHeading: "Made to Brighten Your Downtime",
        card1Title: "No Pressure, Pure Joy",
        card1Body: "No timers and no pressure to rush through a board. Enjoy every puzzle calmly and play at your own pace.",
        card2Title: "Simple and Playful",
        card2Body: "Just tap, slide, and place each cat where it belongs. Simple controls let anyone jump right in and enjoy the fun.",
        card3Title: "Play Anytime, Offline",
        card3Body: "No internet connection required to play. Nekomino is always ready to keep you company, anywhere and anytime.",
        showcaseEyebrow: "How to Play",
        showcaseHeading: "Simple, Playful, and Full of Charm",
        showcaseLead: "Every puzzle brings its own cozy spark! Rotate, slide, and tuck adorable cats until each one fits just right. Enjoy clever moments with zero rush.",
        showcaseVideoAria: "Short looping Nekomino gameplay video showing a cat rotating 90 degrees, dragging across the board with a squishy jiggle over mint snap slots, and dropping snugly into place.",
        showcaseImgAlt: "Nekomino gameplay preview",
        cue1Title: "Fit Every Cat in Its Spot",
        cue1Body: "Arrange each cat into the open space. Rotate and slide until every cat finds its snug spot.",
        cue2Title: "Take On Clever Puzzles",
        cue2Body: "Find the neatest way to solve each board. Work around unique cat shapes, yarn ball obstacles, and fresh challenges.",
        cue3Title: "Explore Plenty of Levels",
        cue3Body: "Discover varied levels with fresh layouts and puzzle twists. Something new and charming waits in every stage.",
      },
      privacy: {
        title: "Privacy Policy | Nekomino",
        description: "Privacy Policy for Nekomino by Deri Indrawan.",
        heading: "Privacy Policy",
        meta: "Nekomino \u00b7 Last Updated: January 1, 2027",
        s1Title: "1. Introduction",
        s1P1: "This Privacy Policy explains how Nekomino (\"the App\", \"we\", \"our\", or \"us\"), published by Deri Indrawan, collects, uses, and protects information when you play the App.",
        s1P2: "Nekomino is a cozy spatial puzzle game provided for entertainment. It does not require user account registration or sign-in.",
        s2Title: "2. Information We Collect",
        s2P1: "We do not operate servers that store your personal profile. When you play the App, third-party platform and advertising SDKs may automatically collect certain technical information, including:",
        s2Li1: "Device information (such as device model and operating system version)",
        s2Li2: "Anonymous usage data and gameplay diagnostics",
        s2Li3: "Crash reports and performance diagnostics",
        s2Li4: "Advertising identifiers (such as Google Advertising ID or Apple Identifier for Advertising)",
        s2P2: "We do not collect your name, email address, phone number, or precise location.",
        s3Title: "3. Advertising and Third-Party Services",
        s3P1: "The App uses Google AdMob to display advertisements (such as optional rewarded ads and interstitial ads). For players in the European Economic Area (EEA) and the United Kingdom (UK), the App uses Google UMP (User Messaging Platform) to collect and manage advertising consent choices before loading personalized ads.",
        s3P2: "These services may collect advertising identifiers, device information, and usage data to deliver personalized or non-personalized ads depending on your consent settings and platform permissions.",
        s3P3: "To learn more about how Google processes data, visit Google's Privacy Policy:",
        s4Title: "4. In-App Purchases",
        s4P1: "The App offers optional one-time in-app purchases, including a non-consumable Remove Ads upgrade and consumable Paw coin or helper skill bundles. There are no recurring subscriptions.",
        s4P2: "All payments are processed securely by Google Play or the Apple App Store. We do not collect, process, or store your payment card details or billing address.",
        s5Title: "5. Local Game Data",
        s5P1: "Your level progress, Paw coins, helper skills, daily bonus calendar date, Remove Ads status, and audio settings are stored locally on your device. This data is never uploaded to our servers.",
        s6Title: "6. Legal Basis for Processing (EEA/UK Users)",
        s6P1: "If you are located in the European Economic Area (EEA) or the United Kingdom, processing of technical and advertising data relies on:",
        s6Li1: "Legitimate interests (maintaining app stability, performance, and basic functionality)",
        s6Li2: "User consent (for personalized advertising, requested through Google UMP where required)",
        s6Li3: "Compliance with legal obligations",
        s7Title: "7. Data Sharing",
        s7P1: "We do not sell your personal data. Limited anonymous or technical data may be processed by third-party service providers (such as Google AdMob and platform app stores) solely to deliver advertising, crash diagnostics, and purchase processing.",
        s8Title: "8. Data Retention",
        s8P1: "We do not maintain user accounts or cloud player profiles. You can delete your local game progress at any time by clearing the App's storage data or uninstalling the App from your device.",
        s8P2: "Technical data collected by third-party services (such as Google AdMob) is retained according to their respective privacy policies.",
        s9Title: "9. International Data Transfers",
        s9P1: "Third-party services used by the App may process technical data on servers located outside your country of residence, subject to their applicable data protection safeguards.",
        s10Title: "10. Children's Privacy",
        s10P1: "The App is not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe a child has provided personal information to us, please contact us so we can address it promptly.",
        s11Title: "11. Data Security",
        s11P1: "We take reasonable technical and organizational measures to keep the App safe. Because we do not transmit or store personal accounts on our own servers, your game progress stays within your device's app sandbox.",
        s12Title: "12. Your Rights",
        s12P1: "Depending on your jurisdiction, you may have rights to access, correct, delete, or restrict the processing of your personal data, or to withdraw advertising consent. You can reset your advertising ID or adjust ad privacy preferences in your device settings. Because we do not maintain personal accounts, requests regarding data held by third-party providers should be directed to those providers directly.",
        s13Title: "13. Changes to This Privacy Policy",
        s13P1: "We may update this Privacy Policy from time to time to reflect changes in the App or legal requirements. When we do, we will update the \"Last Updated\" date at the top of this page. Continued use of the App after changes means you accept the updated policy.",
        s14Title: "14. Contact",
        s14P1: "If you have questions about this Privacy Policy, you can contact us at:",
        s14EmailLabel: "Email:",
        s14Note: "\u00a9 2027 Nekomino by Deri Indrawan. All rights reserved.",
      },
      terms: {
        title: "Terms of Service | Nekomino",
        description: "Terms of Service for Nekomino by Deri Indrawan.",
        heading: "Terms of Service",
        meta: "Nekomino \u00b7 Last Updated: January 1, 2027",
        s1Title: "1. Acceptance of Terms",
        s1P1: "By downloading, installing, or playing Nekomino (\"the App\"), you agree to be bound by these Terms of Service (\"Terms\"). If you do not agree to these Terms, please do not use the App.",
        s2Title: "2. Age Requirement",
        s2P1: "The App is intended for players aged 13 and older. If you are under 18, you must use the App with parental or guardian supervision and permission before making any in-app purchase.",
        s3Title: "3. Entertainment Purpose & License",
        s3P1: "Nekomino is provided strictly for personal, non-commercial entertainment. Subject to your compliance with these Terms, Deri Indrawan grants you a limited, non-exclusive, non-transferable, revocable license to download and play the App on devices you own or control.",
        s4Title: "4. Virtual Currency, Skills & Daily Bonus",
        s4P1: "Paw coins, helper skills (such as Hand, Shuffle, and Bean Bag), and other in-game items are virtual items with no real-world monetary value. They cannot be exchanged, sold, or redeemed for cash or goods outside the App.",
        s4P2: "The optional daily bonus relies on your device's local calendar date. We may rebalance virtual item quantities or puzzle rewards in future updates to maintain fair gameplay.",
        s5Title: "5. In-App Purchases & Payments",
        s5P1: "The App offers optional one-time in-app purchases processed through Google Play or the Apple App Store. There are no recurring subscriptions.",
        s5Li1: "The non-consumable Remove Ads purchase can be restored on the same platform account where it was bought.",
        s5Li2: "Consumable Paw coin and helper skill bundles are stored locally on your device and cannot be transferred between platforms.",
        s5Li3: "We do not process or store your payment card information.",
        s5Li4: "Refunds are handled strictly under the policies of Google Play or the Apple App Store, depending on where the purchase was made.",
        s5P2: "Prices may change over time, subject to app store rules.",
        s6Title: "6. Advertising",
        s6P1: "The App displays third-party advertisements through Google AdMob, including optional rewarded ads and interstitial ads. Optional rewarded ads grant in-game items only after you complete watching them. We are not responsible for the content, accuracy, or privacy practices of third-party advertisements.",
        s7Title: "7. Intellectual Property",
        s7P1: "All original cat characters, 3D models, puzzle layouts, artwork, wordmarks, icons, audio, animations, and software code in Nekomino are the intellectual property of Deri Indrawan. You may not copy, extract, redistribute, sell, or create derivative works from any part of the App without prior written permission.",
        s8Title: "8. Acceptable Use",
        s8P1: "You agree not to misuse the App. Specifically, you must not:",
        s8Li1: "Cheat, exploit bugs, or tamper with local save files to bypass purchases or advertising",
        s8Li2: "Reverse engineer, decompile, or disassemble the App except where permitted by law",
        s8Li3: "Redistribute, repackage, or host modified copies of the App",
        s8Li4: "Use the App for any unlawful purpose",
        s9Title: "9. Disclaimer of Warranties",
        s9P1: "The App is provided \"as is\" and \"as available\" without warranties of any kind, whether express or implied. We do not guarantee that the App will always be uninterrupted, error-free, or compatible with every device configuration.",
        s10Title: "10. Limitation of Liability",
        s10P1: "To the maximum extent permitted by applicable law, Deri Indrawan shall not be liable for any indirect, incidental, special, or consequential damages, including loss of local game progress, virtual items, or device issues arising from your use of the App.",
        s11Title: "11. Termination",
        s11P1: "We reserve the right to discontinue the App or suspend your license to use it if you violate these Terms. You may stop using the App at any time by uninstalling it from your device.",
        s12Title: "12. Privacy",
        s12P1: "Your use of the App is also governed by our Privacy Policy, which explains how advertising, purchases, and local device data are handled.",
        s12Link: "Read Privacy Policy",
        s13Title: "13. Governing Law & Changes to Terms",
        s13P1: "These Terms are governed by and interpreted in accordance with the applicable laws of your jurisdiction, without regard to conflict-of-law principles.",
        s13P2: "We may update these Terms periodically. Changes take effect when posted on this page with an updated \"Last Updated\" date. Continued use of the App after changes constitutes acceptance of the revised Terms.",
        s14Title: "14. Contact",
        s14P1: "If you have questions about these Terms of Service, please contact us at:",
        s14EmailLabel: "Email:",
        s14Note: "\u00a9 2027 Nekomino by Deri Indrawan. All rights reserved.",
      },
    },
    id: {
      common: {
        skip: "Langsung ke konten utama",
        navAria: "Navigasi utama",
        footerAria: "Navigasi bawah",
        langGroup: "Bahasa",
        navHome: "Beranda",
        navPrivacy: "Privasi",
        navTerms: "Ketentuan",
        navSupport: "Bantuan",
        footerCopy: "\u00a9 2027 Nekomino by Deri Indrawan",
        footerPrivacy: "Kebijakan Privasi",
        footerTerms: "Ketentuan Layanan",
        footerSupport: "Bantuan",
      },
      cat: {
        aria: "Kucing belang tiga interaktif yang beristirahat di atas karpet rajut nyaman. Tekan Enter atau Spasi untuk membangunkan, atau usap kucing untuk membelainya.",
        hintSleeping: "Ketuk untuk Membangunkan \u00b7 Usap untuk Membelai",
        hintAwake: "Sudah bangun! Usap untuk Membelai",
        hintPetting: "Mendengkur nyaman...",
      },
      home: {
        title: "Nekomino | Game Puzzle Kucing Santai",
        description: "Rehat sejenak dari padatnya hari. Nekomino akan menemani waktu santaimu dengan puzzle seru dan kucing-kucing menggemaskan untuk recharge semangatmu agar siap menjalani hari.",
        wordmarkAlt: "Nekomino",
        heroTitle: "Temukan Momen Santai Bersama Kucing Menggemaskan.",
        heroLead: "Rehat sejenak dari padatnya hari. Nekomino akan menemani waktu santaimu dengan puzzle seru dan kucing-kucing menggemaskan untuk recharge semangatmu agar siap menjalani hari.",
        ctaPlay: "Google Play",
        ctaPlayAria: "Dapatkan Nekomino di Google Play",
        ctaSoon: "App Store \u00b7 Segera Hadir",
        highlightsEyebrow: "Dibuat untuk Bersantai",
        highlightsHeading: "Dibuat untuk Menemani Waktu Santaimu",
        card1Title: "Tanpa Tekanan, Penuh Kesenangan",
        card1Body: "Tidak ada batas waktu atau tekanan untuk menyelesaikan permainan. Nikmati setiap puzzle dengan santai dan bermain sesuai ritmemu sendiri.",
        card2Title: "Mudah dan Menyenangkan",
        card2Body: "Cukup ketuk, geser, dan tempatkan kucing di posisi yang tepat. Cara bermain yang sederhana membuat siapa saja bisa langsung menikmati keseruannya.",
        card3Title: "Main Kapan Saja, Tanpa Internet",
        card3Body: "Tidak perlu koneksi internet untuk bermain. Nekomino selalu siap menemani waktu santaimu, di mana pun dan kapan pun.",
        showcaseEyebrow: "Cara Bermain",
        showcaseHeading: "Sederhana, Seru, dan Penuh Kelucuan",
        showcaseLead: "Setiap puzzle punya keseruannya sendiri! Putar, geser, dan susun kucing-kucing menggemaskan hingga menemukan posisi yang tepat. Nikmati tantangan yang menghibur tanpa perlu terburu-buru.",
        showcaseVideoAria: "Video gameplay Nekomino berulang singkat yang memperlihatkan kucing diputar 90 derajat, digeser di atas papan dengan goyangan kenyal di atas petak hijau valid, lalu dilepas hingga pas.",
        showcaseImgAlt: "Pratinjau gameplay Nekomino",
        cue1Title: "Tempatkan Setiap Kucing pada Posisinya",
        cue1Body: "Susun setiap kucing ke dalam ruang yang tersedia. Putar dan geser hingga semua kucing menemukan tempatnya masing-masing.",
        cue2Title: "Hadapi Puzzle yang Menantang",
        cue2Body: "Temukan cara terbaik untuk menyelesaikan setiap puzzle. Hadapi berbagai bentuk unik, rintangan benang wol, dan tantangan yang semakin menarik.",
        cue3Title: "Jelajahi Berbagai Level",
        cue3Body: "Temukan beragam level dengan susunan puzzle dan tantangan yang berbeda. Selalu ada keseruan baru yang menantimu di setiap permainan.",
      },
      privacy: {
        title: "Kebijakan Privasi | Nekomino",
        description: "Kebijakan Privasi untuk Nekomino oleh Deri Indrawan.",
        heading: "Kebijakan Privasi",
        meta: "Nekomino \u00b7 Diperbarui Terakhir: 1 Januari 2027",
        s1Title: "1. Pendahuluan",
        s1P1: "Kebijakan Privasi ini menjelaskan bagaimana Nekomino (\"Aplikasi\", \"kami\", atau \"milik kami\"), yang diterbitkan oleh Deri Indrawan, mengumpulkan, menggunakan, dan melindungi informasi saat kamu memainkan Aplikasi.",
        s1P2: "Nekomino adalah game puzzle ruang yang hangat untuk hiburan. Aplikasi ini tidak memerlukan pendaftaran akun pengguna atau login.",
        s2Title: "2. Informasi yang Kami Kumpulkan",
        s2P1: "Kami tidak mengoperasikan server yang menyimpan profil pribadi kamu. Saat kamu memainkan Aplikasi, platform pihak ketiga dan SDK periklanan dapat secara otomatis mengumpulkan informasi teknis tertentu, termasuk:",
        s2Li1: "Informasi perangkat (seperti model perangkat dan versi sistem operasi)",
        s2Li2: "Data penggunaan anonim dan diagnostik permainan",
        s2Li3: "Laporan kerusakan (crash) dan diagnostik performa",
        s2Li4: "Pengidentifikasi iklan (seperti Google Advertising ID atau Apple Identifier for Advertising)",
        s2P2: "Kami tidak mengumpulkan nama, alamat email, nomor telepon, atau lokasi presisi kamu.",
        s3Title: "3. Periklanan dan Layanan Pihak Ketiga",
        s3P1: "Aplikasi menggunakan Google AdMob untuk menampilkan iklan (seperti iklan berhadiah opsional dan iklan interstisial). Bagi pemain di Wilayah Ekonomi Eropa (EEA) dan Inggris Raya (UK), Aplikasi menggunakan Google UMP untuk mengumpulkan dan mengelola pilihan persetujuan iklan sebelum memuat iklan yang dipersonalisasi.",
        s3P2: "Layanan ini dapat mengumpulkan pengidentifikasi iklan, informasi perangkat, dan data penggunaan untuk menayangkan iklan yang dipersonalisasi maupun non-personalisasi sesuai pengaturan persetujuan dan izin platform kamu.",
        s3P3: "Untuk mempelajari lebih lanjut cara Google memproses data, kunjungi Kebijakan Privasi Google:",
        s4Title: "4. Pembelian Dalam Aplikasi",
        s4P1: "Aplikasi menawarkan pembelian dalam aplikasi sekali bayar yang bersifat opsional, termasuk peningkatan Remove Ads (non-habis pakai) dan paket koin Paw atau skill bantuan (habis pakai). Tidak ada langganan berulang.",
        s4P2: "Semua pembayaran diproses secara aman oleh Google Play atau Apple App Store. Kami tidak mengumpulkan, memproses, atau menyimpan detail kartu pembayaran maupun alamat penagihan kamu.",
        s5Title: "5. Data Permainan Lokal",
        s5P1: "Progres level, koin Paw, skill bantuan, tanggal kalender bonus harian, status Remove Ads, dan pengaturan audio kamu disimpan secara lokal di perangkat kamu. Data ini tidak pernah diunggah ke server kami.",
        s6Title: "6. Dasar Hukum Pemrosesan (Pengguna EEA/UK)",
        s6P1: "Jika kamu berada di Wilayah Ekonomi Eropa (EEA) atau Inggris Raya, pemrosesan data teknis dan periklanan didasarkan pada:",
        s6Li1: "Kepentingan sah (menjaga stabilitas aplikasi, performa, dan fungsi dasar)",
        s6Li2: "Persetujuan pengguna (untuk iklan yang dipersonalisasi, diminta melalui Google UMP bila diwajibkan)",
        s6Li3: "Kepatuhan terhadap kewajiban hukum",
        s7Title: "7. Pembagian Data",
        s7P1: "Kami tidak menjual data pribadi kamu. Data anonim atau teknis terbatas dapat diproses oleh penyedia layanan pihak ketiga (seperti Google AdMob dan toko aplikasi platform) semata-mata untuk menayangkan iklan, diagnostik kerusakan, dan memproses pembelian.",
        s8Title: "8. Penyimpanan Data",
        s8P1: "Kami tidak menyimpan akun pengguna atau profil pemain di cloud. Kamu dapat menghapus progres permainan lokal kapan saja dengan membersihkan data penyimpanan Aplikasi atau mencopot pemasangan Aplikasi dari perangkat kamu.",
        s8P2: "Data teknis yang dikumpulkan oleh layanan pihak ketiga (seperti Google AdMob) disimpan sesuai dengan kebijakan privasi masing-masing penyedia.",
        s9Title: "9. Transfer Data Internasional",
        s9P1: "Layanan pihak ketiga yang digunakan oleh Aplikasi dapat memproses data teknis di server yang berlokasi di luar negara tempat tinggal kamu, dengan tunduk pada perlindungan data yang berlaku.",
        s10Title: "10. Privasi Anak",
        s10P1: "Aplikasi ini tidak ditujukan untuk anak-anak di bawah usia 13 tahun. Kami tidak secara sengaja mengumpulkan informasi pribadi dari anak di bawah 13 tahun. Jika kamu yakin seorang anak telah memberikan informasi pribadi kepada kami, silakan hubungi kami agar kami dapat segera menanganinya.",
        s11Title: "11. Keamanan Data",
        s11P1: "Kami mengambil langkah teknis dan organisasi yang wajar untuk menjaga keamanan Aplikasi. Karena kami tidak mengirimkan atau menyimpan akun pribadi di server kami sendiri, progres permainan kamu tetap berada di dalam ruang penyimpanan aplikasi (sandbox) perangkat kamu.",
        s12Title: "12. Hak Kamu",
        s12P1: "Tergantung pada yurisdiksi kamu, kamu mungkin memiliki hak untuk mengakses, memperbaiki, menghapus, atau membatasi pemrosesan data pribadi kamu, atau menarik persetujuan iklan. Kamu dapat mengatur ulang ID iklan atau menyesuaikan preferensi privasi iklan melalui pengaturan perangkat kamu. Karena kami tidak mengelola akun pribadi, permintaan terkait data yang disimpan oleh penyedia pihak ketiga harus diarahkan langsung kepada penyedia tersebut.",
        s13Title: "13. Perubahan Kebijakan Privasi Ini",
        s13P1: "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk menyesuaikan perubahan pada Aplikasi atau persyaratan hukum. Saat perubahan dilakukan, kami akan memperbarui tanggal \"Diperbarui Terakhir\" di bagian atas halaman ini. Penggunaan Aplikasi yang berkelanjutan setelah perubahan berarti kamu menyetujui kebijakan yang diperbarui.",
        s14Title: "14. Kontak",
        s14P1: "Jika kamu memiliki pertanyaan mengenai Kebijakan Privasi ini, kamu dapat menghubungi kami melalui:",
        s14EmailLabel: "Email:",
        s14Note: "\u00a9 2027 Nekomino by Deri Indrawan. Seluruh hak cipta dilindungi.",
      },
      terms: {
        title: "Ketentuan Layanan | Nekomino",
        description: "Ketentuan Layanan untuk Nekomino oleh Deri Indrawan.",
        heading: "Ketentuan Layanan",
        meta: "Nekomino \u00b7 Diperbarui Terakhir: 1 Januari 2027",
        s1Title: "1. Penerimaan Ketentuan",
        s1P1: "Dengan mengunduh, memasang, atau memainkan Nekomino (\"Aplikasi\"), kamu setuju untuk terikat oleh Ketentuan Layanan ini (\"Ketentuan\"). Jika kamu tidak menyetujui Ketentuan ini, mohon jangan gunakan Aplikasi.",
        s2Title: "2. Persyaratan Usia",
        s2P1: "Aplikasi ini ditujukan untuk pemain berusia 13 tahun ke atas. Jika kamu berusia di bawah 18 tahun, kamu harus menggunakan Aplikasi di bawah pengawasan dan izin orang tua atau wali sebelum melakukan pembelian dalam aplikasi.",
        s3Title: "3. Tujuan Hiburan & Lisensi",
        s3P1: "Nekomino disediakan khusus untuk hiburan pribadi non-komersial. Selama kamu mematuhi Ketentuan ini, Deri Indrawan memberikan lisensi terbatas, non-eksklusif, tidak dapat dipindahtangankan, dan dapat dicabut untuk mengunduh dan memainkan Aplikasi pada perangkat yang kamu miliki atau kendalikan.",
        s4Title: "4. Mata Uang Virtual, Skill & Bonus Harian",
        s4P1: "Koin Paw, skill bantuan (seperti Tangan, Acak, dan Bean Bag), serta item dalam game lainnya adalah item virtual tanpa nilai moneter di dunia nyata. Item tersebut tidak dapat ditukar, dijual, atau diuangkan di luar Aplikasi.",
        s4P2: "Bonus harian opsional bergantung pada tanggal kalender lokal perangkat kamu. Kami dapat menyeimbangkan ulang jumlah item virtual atau hadiah puzzle pada pembaruan mendatang demi menjaga permainan tetap adil.",
        s5Title: "5. Pembelian Dalam Aplikasi & Pembayaran",
        s5P1: "Aplikasi menawarkan pembelian dalam aplikasi sekali bayar opsional yang diproses melalui Google Play atau Apple App Store. Tidak ada langganan berulang.",
        s5Li1: "Pembelian Remove Ads (non-habis pakai) dapat dipulihkan pada akun platform yang sama tempat pembelian dilakukan.",
        s5Li2: "Paket koin Paw dan skill bantuan (habis pakai) disimpan secara lokal di perangkat kamu dan tidak dapat dipindahkan antar platform.",
        s5Li3: "Kami tidak memproses atau menyimpan informasi kartu pembayaran kamu.",
        s5Li4: "Pengembalian dana ditangani sepenuhnya sesuai kebijakan Google Play atau Apple App Store, tergantung tempat pembelian dilakukan.",
        s5P2: "Harga dapat berubah sewaktu-waktu sesuai aturan toko aplikasi.",
        s6Title: "6. Periklanan",
        s6P1: "Aplikasi menampilkan iklan pihak ketiga melalui Google AdMob, termasuk iklan berhadiah opsional dan iklan interstisial. Iklan berhadiah opsional hanya memberikan item dalam game setelah kamu selesai menontonnya. Kami tidak bertanggung jawab atas konten, akurasi, atau praktik privasi dari iklan pihak ketiga.",
        s7Title: "7. Kekayaan Intelektual",
        s7P1: "Seluruh karakter kucing orisinal, model 3D, rancangan puzzle, karya seni, wordmark, ikon, audio, animasi, dan kode perangkat lunak dalam Nekomino adalah kekayaan intelektual milik Deri Indrawan. Kamu tidak diperbolehkan menyalin, mengekstrak, mendistribusikan ulang, menjual, atau membuat karya turunan dari bagian mana pun Aplikasi tanpa izin tertulis sebelumnya.",
        s8Title: "8. Penggunaan yang Diperbolehkan",
        s8P1: "Kamu setuju untuk tidak menyalahgunakan Aplikasi. Secara khusus, kamu dilarang untuk:",
        s8Li1: "Berbuat curang, memanfaatkan bug, atau memodifikasi berkas simpanan lokal untuk melewati pembelian atau iklan",
        s8Li2: "Melakukan rekayasa balik, dekompilasi, atau pembongkaran Aplikasi kecuali diizinkan oleh hukum",
        s8Li3: "Mendistribusikan ulang, mengemas ulang, atau mengunggah salinan Aplikasi yang telah dimodifikasi",
        s8Li4: "Menggunakan Aplikasi untuk tujuan yang melanggar hukum",
        s9Title: "9. Penafian Jaminan",
        s9P1: "Aplikasi disediakan \"apa adanya\" dan \"sebagaimana tersedia\" tanpa jaminan apa pun, baik tersurat maupun tersirat. Kami tidak menjamin bahwa Aplikasi akan selalu berjalan tanpa gangguan, bebas dari kesalahan, atau kompatibel dengan setiap konfigurasi perangkat.",
        s10Title: "10. Batasan Tanggung Jawab",
        s10P1: "Sejauh diizinkan oleh hukum yang berlaku, Deri Indrawan tidak bertanggung jawab atas kerugian tidak langsung, insidental, khusus, atau konsekuensial, termasuk hilangnya progres permainan lokal, item virtual, atau kendala perangkat yang timbul akibat penggunaan Aplikasi.",
        s11Title: "11. Pengakhiran",
        s11P1: "Kami berhak menghentikan Aplikasi atau menangguhkan lisensi penggunaan kamu jika kamu melanggar Ketentuan ini. Kamu dapat berhenti menggunakan Aplikasi kapan saja dengan mencopot pemasangannya dari perangkat kamu.",
        s12Title: "12. Privasi",
        s12P1: "Penggunaan Aplikasi juga diatur oleh Kebijakan Privasi kami, yang menjelaskan bagaimana iklan, pembelian, dan data perangkat lokal dikelola.",
        s12Link: "Baca Kebijakan Privasi",
        s13Title: "13. Hukum yang Berlaku & Perubahan Ketentuan",
        s13P1: "Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum yang berlaku di yurisdiksi kamu, tanpa mempertimbangkan prinsip pertentangan hukum.",
        s13P2: "Kami dapat memperbarui Ketentuan ini secara berkala. Perubahan berlaku saat dipublikasikan di halaman ini dengan tanggal \"Diperbarui Terakhir\" yang baru. Penggunaan Aplikasi yang berkelanjutan setelah perubahan dianggap sebagai penerimaan atas Ketentuan yang diperbarui.",
        s14Title: "14. Kontak",
        s14P1: "Jika kamu memiliki pertanyaan mengenai Ketentuan Layanan ini, silakan hubungi kami melalui:",
        s14EmailLabel: "Email:",
        s14Note: "\u00a9 2027 Nekomino by Deri Indrawan. Seluruh hak cipta dilindungi.",
      },
    },
  };

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  }

  function lookup(lang, key) {
    const parts = key.split(".");
    let cur = I18N[lang];
    for (let i = 0; i < parts.length; i += 1) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        cur = cur[parts[i]];
      } else {
        return null;
      }
    }
    return typeof cur === "string" ? cur : null;
  }

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = (params.get("lang") || "").trim().toLowerCase();
      if (SUPPORTED_LANGS.has(fromQuery)) {
        writeStorage(STORAGE_KEY, fromQuery);
        return fromQuery;
      }
    } catch {
      // Ignore URL parsing issues.
    }

    const fromStorage = (readStorage(STORAGE_KEY) || "").trim().toLowerCase();
    if (SUPPORTED_LANGS.has(fromStorage)) {
      return fromStorage;
    }

    return "en";
  }

  let activeLang = resolveInitialLang();
  let catStageController = null;

  function setMetaContent(selector, value) {
    if (!value) {
      return;
    }
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute("content", value);
    }
  }

  function applyLanguage(lang, persist = true) {
    const nextLang = SUPPORTED_LANGS.has(lang) ? lang : "en";
    activeLang = nextLang;

    if (persist) {
      writeStorage(STORAGE_KEY, nextLang);
    }

    document.documentElement.lang = nextLang;

    const pageId = document.body.dataset.page || "home";
    const pageDict = I18N[nextLang][pageId];
    if (pageDict) {
      if (pageDict.title) {
        document.title = pageDict.title;
        setMetaContent('meta[property="og:title"]', pageDict.title);
        setMetaContent('meta[name="twitter:title"]', pageDict.title);
      }
      if (pageDict.description) {
        setMetaContent('meta[name="description"]', pageDict.description);
        setMetaContent('meta[property="og:description"]', pageDict.description);
        setMetaContent('meta[name="twitter:description"]', pageDict.description);
      }
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = lookup(nextLang, el.dataset.i18n);
      if (val !== null) {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const val = lookup(nextLang, el.dataset.i18nAria);
      if (val !== null) {
        el.setAttribute("aria-label", val);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const val = lookup(nextLang, el.dataset.i18nAlt);
      if (val !== null) {
        el.setAttribute("alt", val);
      }
    });

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      const isCurrent = btn.dataset.lang === nextLang;
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    if (catStageController) {
      catStageController.syncLocale();
    }
  }

  function initLangToggle() {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.lang;
        if (SUPPORTED_LANGS.has(chosen)) {
          applyLanguage(chosen, true);
        }
      });
    });
  }

  // Interactive cat stage ported from HomeSleepingCatStage (Godot 4.7).
  function initCatStage() {
    const stageEl = document.querySelector(".hero-stage");
    const canvas = document.getElementById("cat-stage-canvas");
    const hintEl = document.getElementById("cat-stage-hint");
    if (!stageEl || !canvas) {
      return null;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return null;
    }

    const TAU = Math.PI * 2;
    const RUG_ART = { w: 1024, h: 440 };
    const CAT_ART = { w: 1024, h: 640 };
    const BELLY_PIVOT_ART = { x: 512, y: 540 };
    const TAIL_ROOT_ART = { x: 768, y: 438 };
    const SLEEP_Z_ORIGIN_ART = { x: 216, y: 178 };
    const SPARKLE_ORIGIN_ART = { x: 292, y: 198 };
    const DEFAULT_PET_ORIGIN_ART = { x: 436, y: 294 };
    const CAT_HIT_ART_RECT = { x: 110, y: 125, w: 820, h: 445 };

    const PET_DRAG_THRESHOLD_PX = 18;
    const PET_HIT_GROW_PX = 42;
    const TAP_HIT_GROW_PX = 24;

    const AWAKE_DURATION_AFTER_TAP = 4.5;
    const AWAKE_DURATION_AFTER_PET = 3.8;
    const PET_IDLE_TIMEOUT = 0.65;
    const PURR_SFX_THROTTLE_MS = 1350;

    const TAIL_SEGMENTS = 24;
    const TAIL_OMEGA = 2.15;
    const TAIL_SPEED = {
      sleeping: 1.0,
      awake: 1.85,
      petting: 1.35,
    };
    const BREATH_FREQ_HZ = 0.45;
    const BREATH_AMPLITUDE = 0.022;
    const SLEEP_Z_COUNT = 3;
    const WAKE_BOUNCE_DURATION = 0.45;
    const SPARKLE_LIFETIME = 0.75;
    const HEART_LIFETIME = 1.1;
    const MAX_ACTIVE_HEARTS = 14;
    const HEART_SPAWN_MIN_DIST = 16;

    const COLORS = {
      ink: "#22242A",
      cream: "#FFF8EE",
      espresso: "#543D2E",
      marmalade: "#F4A261",
      innerEar: "#F6B5BD",
      blush: "rgba(251, 186, 192, 0.78)",
      rugShadow: "rgba(78, 48, 26, 0.14)",
      rugOuter: "#F3DBB9",
      rugStripe: "rgba(236, 192, 144, 0.65)",
      rugInner: "#FCF1DE",
      rugInk: "rgba(84, 61, 46, 0.35)",
      contactShadow: "rgba(58, 36, 22, 0.18)",
      contactInner: "rgba(58, 36, 22, 0.12)",
      tailShadow: "rgba(58, 36, 22, 0.13)",
      sleepZ: "rgb(94, 69, 52)",
      sparkleGold: "#FFE282",
      sparkleCream: "#FFFDF7",
      heartPink: "#FF8FA3",
      heartCoral: "#FF6B8B",
      heartRim: "#FFF8EE",
    };

    const images = {
      rug: null,
      sleeping: null,
      awake: null,
      purring: null,
    };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mood = "sleeping";
    let animTime = 0;
    let tailPhase = 0;
    let wakeBounceT = -1;
    let purrEnergy = 0;
    let petLeanX = 0;
    let petTargetLeanX = 0;
    let awakeRemaining = 0;
    let petIdleTimer = 0;
    let lastPurrSfxMs = -Infinity;
    let heartDistAccum = 0;
    let hearts = [];
    let sparkles = [];

    function createCatAudio() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      let audioCtx = null;
      let webAudioBroken = !AudioCtx;
      const buffers = Object.create(null);
      const pending = Object.create(null);
      const htmlPool = Object.create(null);
      const activeSources = Object.create(null);

      function ensureContext() {
        if (webAudioBroken || !AudioCtx) {
          return null;
        }
        if (!audioCtx) {
          try {
            audioCtx = new AudioCtx();
          } catch {
            webAudioBroken = true;
            return null;
          }
        }
        if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      }

      function playHtmlFallback(key) {
        const src = CAT_AUDIO_ASSETS[key];
        if (!src || typeof window.Audio !== "function") {
          return;
        }
        let el = htmlPool[key];
        if (!el) {
          el = new window.Audio(src);
          el.preload = "auto";
          htmlPool[key] = el;
        }
        try {
          el.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata loads.
        }
        const promise = el.play();
        if (promise && typeof promise.catch === "function") {
          promise.catch(() => {});
        }
      }

      function startBufferSource(ctxRef, buffer, key) {
        if (key === "purr" && activeSources.purr) {
          try {
            activeSources.purr.stop();
          } catch {
            // Ignore stop errors if the source already ended.
          }
          delete activeSources.purr;
        }
        try {
          const source = ctxRef.createBufferSource();
          source.buffer = buffer;
          source.connect(ctxRef.destination);
          source.onended = () => {
            if (activeSources[key] === source) {
              delete activeSources[key];
            }
          };
          activeSources[key] = source;
          source.start(0);
          return true;
        } catch {
          delete activeSources[key];
          return false;
        }
      }

      function loadBuffer(key, ctxRef) {
        if (buffers[key]) {
          return Promise.resolve(buffers[key]);
        }
        if (pending[key]) {
          return pending[key];
        }
        const src = CAT_AUDIO_ASSETS[key];
        if (!src || typeof window.fetch !== "function") {
          return Promise.resolve(null);
        }
        pending[key] = window
          .fetch(src)
          .then((res) => (res.ok ? res.arrayBuffer() : null))
          .then((data) => (data ? ctxRef.decodeAudioData(data) : null))
          .then((decoded) => {
            if (decoded) {
              buffers[key] = decoded;
            }
            return decoded;
          })
          .catch(() => null)
          .finally(() => {
            delete pending[key];
          });
        return pending[key];
      }

      function unlock() {
        ensureContext();
      }

      function play(key) {
        if (!CAT_AUDIO_ASSETS[key]) {
          return;
        }
        const ctxRef = ensureContext();
        if (!ctxRef) {
          playHtmlFallback(key);
          return;
        }
        if (buffers[key]) {
          if (!startBufferSource(ctxRef, buffers[key], key)) {
            playHtmlFallback(key);
          }
          return;
        }
        loadBuffer(key, ctxRef).then((decoded) => {
          if (decoded && startBufferSource(ctxRef, decoded, key)) {
            return;
          }
          playHtmlFallback(key);
        });
      }

      document.addEventListener("pointerdown", unlock, { passive: true, capture: true });
      document.addEventListener("keydown", unlock, { passive: true, capture: true });

      return { play };
    }

    const catAudio = createCatAudio();

    let pointerActive = false;
    let pointerId = null;
    let pointerLast = { x: 0, y: 0 };
    let petAccumDist = 0;
    let didPet = false;

    let rafId = null;
    let lastTimestamp = 0;
    let reducedTimerId = null;

    const motionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    let prefersReduced = motionQuery ? motionQuery.matches : false;

    function clamp(v, min, max) {
      return v < min ? min : v > max ? max : v;
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function syncLocale() {
      const catDict = I18N[activeLang].cat;
      canvas.setAttribute("aria-label", catDict.aria);
      if (hintEl) {
        if (mood === "awake") {
          hintEl.textContent = catDict.hintAwake;
        } else if (mood === "petting") {
          hintEl.textContent = catDict.hintPetting;
        } else {
          hintEl.textContent = catDict.hintSleeping;
        }
      }
    }

    function setMood(nextMood) {
      const changed = mood !== nextMood;
      mood = nextMood;
      stageEl.dataset.mood = mood;
      if (mood !== "petting") {
        petTargetLeanX = 0;
      }
      if (changed) {
        syncLocale();
      }
    }

    function clearReducedTimer() {
      if (reducedTimerId !== null) {
        window.clearTimeout(reducedTimerId);
        reducedTimerId = null;
      }
    }

    function scheduleReducedReturn() {
      if (!prefersReduced) {
        return;
      }
      clearReducedTimer();
      if (mood === "petting") {
        reducedTimerId = window.setTimeout(() => {
          reducedTimerId = null;
          setMood("awake");
          purrEnergy = 0;
          petLeanX = 0;
          render();
          scheduleReducedReturn();
        }, PET_IDLE_TIMEOUT * 1000);
      } else if (mood === "awake") {
        const waitMs = Math.max(200, (awakeRemaining || AWAKE_DURATION_AFTER_TAP) * 1000);
        reducedTimerId = window.setTimeout(() => {
          reducedTimerId = null;
          awakeRemaining = 0;
          setMood("sleeping");
          render();
        }, waitMs);
      }
    }

    function getStageLayout() {
      const rugW = width * 0.90;
      const rugH = rugW * (RUG_ART.h / RUG_ART.w);
      const rugCenter = { x: width * 0.5, y: height * 0.69 };
      const rugRect = {
        x: rugCenter.x - rugW * 0.5,
        y: rugCenter.y - rugH * 0.5,
        w: rugW,
        h: rugH,
      };
      const catW = rugW * 0.88;
      const catH = catW * (CAT_ART.h / CAT_ART.w);
      const bellyTarget = {
        x: rugCenter.x - rugW * 0.02,
        y: rugCenter.y + rugH * 0.14,
      };
      const catRect = {
        x: bellyTarget.x - catW * (BELLY_PIVOT_ART.x / CAT_ART.w),
        y: bellyTarget.y - catH * (BELLY_PIVOT_ART.y / CAT_ART.h),
        w: catW,
        h: catH,
      };
      const scale = catW / CAT_ART.w;
      return { rugCenter, rugRect, catRect, scale };
    }

    function getCatHitRect(grow = 0) {
      const { catRect, scale } = getStageLayout();
      const x = catRect.x + CAT_HIT_ART_RECT.x * scale - grow;
      const y = catRect.y + CAT_HIT_ART_RECT.y * scale - grow;
      const w = CAT_HIT_ART_RECT.w * scale + grow * 2;
      const h = CAT_HIT_ART_RECT.h * scale + grow * 2;
      return { x, y, w, h };
    }

    function pointInRect(pt, rect) {
      return pt.x >= rect.x && pt.x <= rect.x + rect.w && pt.y >= rect.y && pt.y <= rect.y + rect.h;
    }

    function artToLocal(pt, origin, s) {
      return { x: origin.x + pt.x * s, y: origin.y + pt.y * s };
    }

    function rotateVec(vx, vy, rad) {
      const ca = Math.cos(rad);
      const sa = Math.sin(rad);
      return { x: vx * ca - vy * sa, y: vx * sa + vy * ca };
    }

    function cubicBezier(p0, p1, p2, p3, t) {
      const inv = 1 - t;
      const i2 = inv * inv;
      const t2 = t * t;
      return {
        x: i2 * inv * p0.x + 3 * i2 * t * p1.x + 3 * inv * t2 * p2.x + t2 * t * p3.x,
        y: i2 * inv * p0.y + 3 * i2 * t * p1.y + 3 * inv * t2 * p2.y + t2 * t * p3.y,
      };
    }

    function sampleTailCurve(origin, s) {
      const baseAngle =
        Math.sin(tailPhase * TAIL_OMEGA) * 0.24 +
        Math.sin(tailPhase * TAIL_OMEGA * 2.0 + 0.55) * 0.08;
      const midBend =
        Math.sin(tailPhase * TAIL_OMEGA - 0.58) * 0.36 +
        Math.sin(tailPhase * TAIL_OMEGA * 2.0 - 0.28) * 0.11;
      const tipWhip =
        Math.sin(tailPhase * TAIL_OMEGA - 1.15) * 0.48 +
        Math.sin(tailPhase * TAIL_OMEGA * 2.0 - 0.90) * 0.14;

      const root = TAIL_ROOT_ART;
      const v1 = rotateVec(62, -16, baseAngle * 0.72);
      const v2 = rotateVec(120, -56, baseAngle * 0.45 + midBend * 0.58);
      const v3 = rotateVec(168, -28, baseAngle * 0.30 + midBend * 0.50 + tipWhip * 0.55);

      const c1 = { x: root.x + v1.x, y: root.y + v1.y };
      const c2 = { x: root.x + v2.x, y: root.y + v2.y };
      const p3 = { x: root.x + v3.x, y: root.y + v3.y };

      const pts = [];
      for (let i = 0; i <= TAIL_SEGMENTS; i += 1) {
        pts.push(artToLocal(cubicBezier(root, c1, c2, p3, i / TAIL_SEGMENTS), origin, s));
      }
      return pts;
    }

    function spawnWakeSparkles() {
      const { catRect, scale } = getStageLayout();
      const base = artToLocal(SPARKLE_ORIGIN_ART, catRect, scale);
      sparkles = [];
      const angles = [-2.35, -1.70, -1.05];
      const lengths = [38, 48, 36];
      const colors = [COLORS.sparkleGold, COLORS.sparkleCream, COLORS.sparkleGold];
      for (let i = 0; i < angles.length; i += 1) {
        const dx = Math.cos(angles[i]);
        const dy = Math.sin(angles[i]);
        sparkles.push({
          ox: base.x + dx * (36 * scale),
          oy: base.y + dy * (36 * scale),
          dx,
          dy,
          age: 0,
          life: SPARKLE_LIFETIME,
          length: lengths[i] * scale,
          color: colors[i],
        });
      }
    }

    function spawnHeart(pos, s) {
      while (hearts.length >= MAX_ACTIVE_HEARTS) {
        hearts.shift();
      }
      const jitterX = (Math.random() * 36 - 18) * s;
      const jitterY = (Math.random() * 18 - 14) * s;
      hearts.push({
        ox: pos.x + jitterX,
        oy: pos.y + jitterY,
        vy: (125 + Math.random() * 50) * s,
        driftX: (Math.random() * 48 - 24) * s,
        age: 0,
        life: HEART_LIFETIME,
        size: (34 + Math.random() * 14) * s,
        swayPhase: Math.random() * TAU,
        swayAmp: (16 + Math.random() * 12) * s,
        swayFreq: 3.2 + Math.random() * 1.6,
        color: Math.random() < 0.55 ? COLORS.heartPink : COLORS.heartCoral,
      });
    }

    function triggerWake() {
      awakeRemaining = AWAKE_DURATION_AFTER_TAP;
      petIdleTimer = 0;
      setMood("awake");
      catAudio.play("meow");
      if (!prefersReduced) {
        wakeBounceT = 0;
        spawnWakeSparkles();
      } else {
        wakeBounceT = -1;
        sparkles = [];
        scheduleReducedReturn();
      }
      render();
    }

    function triggerPet(localPos, moveDist) {
      const enteredPetting = mood !== "petting";
      petIdleTimer = PET_IDLE_TIMEOUT;
      awakeRemaining = AWAKE_DURATION_AFTER_PET;
      setMood("petting");

      const nowMs = window.performance ? window.performance.now() : Date.now();
      if (enteredPetting || nowMs - lastPurrSfxMs >= PURR_SFX_THROTTLE_MS) {
        lastPurrSfxMs = nowMs;
        catAudio.play("purr");
      }

      const { catRect, scale } = getStageLayout();
      const pos = localPos || artToLocal(DEFAULT_PET_ORIGIN_ART, catRect, scale);
      const halfW = Math.max(24, catRect.w * 0.36);
      const centerX = catRect.x + catRect.w * 0.5;
      petTargetLeanX = clamp((pos.x - centerX) / halfW, -1, 1);

      if (!prefersReduced) {
        purrEnergy = clamp(purrEnergy + 0.55, 0.72, 1.0);
        heartDistAccum += Math.max(0, moveDist);
        if (enteredPetting || heartDistAccum >= HEART_SPAWN_MIN_DIST) {
          heartDistAccum = 0;
          spawnHeart(pos, scale);
        }
      } else {
        hearts = [];
        scheduleReducedReturn();
      }
      render();
    }

    function drawPolyline(pts, color, lineWidth) {
      if (pts.length < 2) {
        return;
      }
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i += 1) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
    }

    function drawRugFallback(rugRect) {
      const cx = rugRect.x + rugRect.w * 0.5;
      const cy = rugRect.y + rugRect.h * 0.5;
      const rx = rugRect.w * 0.49;
      const ry = rugRect.h * 0.46;

      ctx.beginPath();
      ctx.ellipse(cx, cy + rugRect.h * 0.06, rx, ry, 0, 0, TAU);
      ctx.fillStyle = COLORS.rugShadow;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
      ctx.fillStyle = COLORS.rugOuter;
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, rugRect.w * 0.008);
      ctx.strokeStyle = COLORS.rugInk;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.88, ry * 0.84, 0, 0, TAU);
      ctx.fillStyle = COLORS.rugStripe;
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.78, ry * 0.73, 0, 0, TAU);
      ctx.fillStyle = COLORS.rugInner;
      ctx.fill();
    }

    function drawTailCastShadow(pts, shadowW, s) {
      const dropX = 6 * s;
      const dropY = 58 * s;
      const shadowPts = pts.map((p, idx) => {
        const t = idx / (pts.length - 1);
        return {
          x: p.x + dropX * t,
          y: p.y + dropY * (0.45 + 0.55 * t),
        };
      });
      drawPolyline(shadowPts, COLORS.tailShadow, shadowW);
    }

    function drawWaggingTail(pts, fillW, outerW) {
      drawPolyline(pts, COLORS.ink, outerW);
      drawPolyline(pts, COLORS.cream, fillW);

      const midStart = Math.floor(pts.length * 0.34);
      const midEnd = Math.floor(pts.length * 0.68);
      const midPts = pts.slice(midStart, midEnd + 1);
      if (midPts.length >= 2) {
        drawPolyline(midPts, COLORS.espresso, fillW);
      }

      const tipStart = Math.floor(pts.length * 0.64);
      const tipPts = pts.slice(tipStart);
      if (tipPts.length >= 2) {
        drawPolyline(tipPts, COLORS.marmalade, fillW);
      }
    }

    function drawCatFallback(pivot, s, sx, sy, outlineW) {
      const bodyX = pivot.x + 30 * sx * s;
      const bodyY = pivot.y - 142 * sy * s;
      const bodyRx = 272 * sx * s;
      const bodyRy = 148 * sy * s;

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(bodyX, bodyY, bodyRx, bodyRy, 0, 0, TAU);
      ctx.fillStyle = COLORS.cream;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.beginPath();
      ctx.ellipse(bodyX - 42 * sx * s, bodyY - 44 * sy * s, 128 * sx * s, 86 * sy * s, -0.18, 0, TAU);
      ctx.fillStyle = COLORS.marmalade;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(bodyX + 138 * sx * s, bodyY - 28 * sy * s, 106 * sx * s, 84 * sy * s, 0.22, 0, TAU);
      ctx.fillStyle = COLORS.espresso;
      ctx.fill();
      ctx.restore();
      ctx.lineWidth = outlineW;
      ctx.strokeStyle = COLORS.ink;
      ctx.stroke();

      const headX = pivot.x - 190 * sx * s;
      const headY = pivot.y - 138 * sy * s;
      const hrx = 128 * s;
      const hry = 104 * s;
      ctx.translate(headX, headY);
      ctx.rotate(-0.1);

      const drawEar = (side, fill) => {
        ctx.beginPath();
        ctx.moveTo(side * hrx * 0.8, -hry * 0.25);
        ctx.lineTo(side * hrx * 0.72, -hry * 1.42);
        ctx.lineTo(side * hrx * 0.14, -hry * 0.76);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = COLORS.ink;
        ctx.lineWidth = outlineW;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(side * hrx * 0.64, -hry * 0.44);
        ctx.lineTo(side * hrx * 0.58, -hry * 1.12);
        ctx.lineTo(side * hrx * 0.28, -hry * 0.7);
        ctx.closePath();
        ctx.fillStyle = COLORS.innerEar;
        ctx.fill();
      };
      drawEar(-1, COLORS.marmalade);
      drawEar(1, COLORS.espresso);

      ctx.beginPath();
      ctx.ellipse(0, 0, hrx, hry, 0, 0, TAU);
      ctx.fillStyle = COLORS.cream;
      ctx.fill();
      ctx.lineWidth = outlineW;
      ctx.strokeStyle = COLORS.ink;
      ctx.stroke();

      ctx.fillStyle = COLORS.blush;
      ctx.beginPath();
      ctx.arc(-hrx * 0.5, hry * 0.22, hrx * 0.16, 0, TAU);
      ctx.arc(hrx * 0.5, hry * 0.22, hrx * 0.16, 0, TAU);
      ctx.fill();

      const eyeW = Math.max(1.8, outlineW * 0.72);
      ctx.strokeStyle = COLORS.ink;
      ctx.fillStyle = COLORS.ink;
      ctx.lineWidth = eyeW;
      ctx.lineCap = "round";
      if (mood === "awake") {
        const er = Math.max(3, hrx * 0.13);
        ctx.beginPath();
        ctx.arc(-hrx * 0.34, 0, er, 0, TAU);
        ctx.arc(hrx * 0.34, 0, er, 0, TAU);
        ctx.fill();
        ctx.fillStyle = COLORS.sparkleCream;
        ctx.beginPath();
        ctx.arc(-hrx * 0.34 - er * 0.28, -er * 0.3, er * 0.36, 0, TAU);
        ctx.arc(hrx * 0.34 - er * 0.28, -er * 0.3, er * 0.36, 0, TAU);
        ctx.fill();
      } else if (mood === "petting") {
        ctx.beginPath();
        ctx.arc(-hrx * 0.34, hry * 0.06, hrx * 0.15, Math.PI + 0.25, TAU - 0.25);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(hrx * 0.34, hry * 0.06, hrx * 0.15, Math.PI + 0.25, TAU - 0.25);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(-hrx * 0.34, 0, hrx * 0.15, 0.22, Math.PI - 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(hrx * 0.34, 0, hrx * 0.15, 0.22, Math.PI - 0.22);
        ctx.stroke();
      }

      ctx.fillStyle = COLORS.ink;
      ctx.beginPath();
      ctx.arc(0, hry * 0.15, Math.max(2, 12 * s), 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    function drawSleepPuffs(origin, s) {
      const period = 3.0;
      for (let i = 0; i < SLEEP_Z_COUNT; i += 1) {
        const progress = ((animTime + i * (period / SLEEP_Z_COUNT)) % period) / period;
        const alpha = Math.sin(progress * Math.PI) * 0.82;
        if (alpha <= 0.03) {
          continue;
        }
        const dx = -progress * 44 * s + Math.sin(animTime * 1.65 + i * 2.1) * 14 * s;
        const dy = -progress * 116 * s;
        const zSize = (26 + i * 7) * s * (0.78 + 0.34 * progress);
        const px = origin.x + dx;
        const py = origin.y + dy;
        ctx.save();
        ctx.globalAlpha = alpha;
        drawPolyline(
          [
            { x: px - zSize * 0.5, y: py - zSize * 0.5 },
            { x: px + zSize * 0.5, y: py - zSize * 0.5 },
            { x: px - zSize * 0.5, y: py + zSize * 0.5 },
            { x: px + zSize * 0.5, y: py + zSize * 0.5 },
          ],
          COLORS.sleepZ,
          Math.max(1.4, 9 * s)
        );
        ctx.restore();
      }
    }

    function drawSparkles(s) {
      const outlineBase = Math.max(2, 6 * s);
      const fillBase = Math.max(1.6, 10 * s);
      for (let i = 0; i < sparkles.length; i += 1) {
        const sp = sparkles[i];
        const t = clamp(sp.age / sp.life, 0, 1);
        const alpha = t > 0.45 ? clamp((1 - t) / 0.55, 0, 1) : 1;
        if (alpha <= 0.02) {
          continue;
        }
        const pop = 1 - Math.pow(1 - clamp(t / 0.24, 0, 1), 3);
        const drift = pop * 28 * s + t * 18 * s;
        const len = sp.length * (0.45 + 0.55 * pop) * (1 - 0.35 * Math.max(0, t - 0.5));
        const x1 = sp.ox + sp.dx * drift;
        const y1 = sp.oy + sp.dy * drift;
        const x2 = x1 + sp.dx * len;
        const y2 = y1 + sp.dy * len;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = COLORS.ink;
        ctx.lineWidth = fillBase + outlineBase * 2;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = fillBase;
        ctx.stroke();
        ctx.restore();
      }
    }

    function drawHearts() {
      const segs = 20;
      for (let i = 0; i < hearts.length; i += 1) {
        const h = hearts[i];
        const t = clamp(h.age / h.life, 0, 1);
        let alpha = 1;
        if (t < 0.14) {
          alpha = t / 0.14;
        } else if (t > 0.55) {
          alpha = clamp((1 - t) / 0.45, 0, 1);
        }
        if (alpha <= 0.02) {
          continue;
        }
        const sway = Math.sin(h.age * h.swayFreq + h.swayPhase) * h.swayAmp;
        const cx = h.ox + h.driftX * t + sway;
        const cy = h.oy - h.vy * t;
        let popScale = 0.55 + 0.55 * Math.sin(clamp(t / 0.28, 0, 1) * Math.PI * 0.5);
        if (t > 0.72) {
          popScale *= lerp(1, 0.72, (t - 0.72) / 0.28);
        }
        const sz = h.size * popScale;
        const unit = (sz * 0.5) / 16;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        for (let k = 0; k < segs; k += 1) {
          const theta = (TAU * k) / segs;
          const sx = Math.sin(theta);
          const hx = 16 * sx * sx * sx;
          const hy = -(
            13 * Math.cos(theta) -
            5 * Math.cos(2 * theta) -
            2 * Math.cos(3 * theta) -
            Math.cos(4 * theta)
          );
          const px = cx + hx * unit;
          const py = cy + hy * unit;
          if (k === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.closePath();
        ctx.fillStyle = h.color;
        ctx.fill();
        ctx.lineWidth = Math.max(1.2, sz * 0.11);
        ctx.strokeStyle = COLORS.heartRim;
        ctx.lineJoin = "round";
        ctx.stroke();
        ctx.restore();
      }
    }

    function render() {
      if (width <= 1 || height <= 1) {
        return;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const { rugRect, catRect, scale } = getStageLayout();

      // 1. Rug + soft drop shadow.
      if (images.rug) {
        const cx = rugRect.x + rugRect.w * 0.5;
        const cy = rugRect.y + rugRect.h * 0.5 + rugRect.h * 0.06;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rugRect.w * 0.49, rugRect.h * 0.46, 0, 0, TAU);
        ctx.fillStyle = COLORS.rugShadow;
        ctx.fill();
        ctx.drawImage(images.rug, rugRect.x, rugRect.y, rugRect.w, rugRect.h);
      } else {
        drawRugFallback(rugRect);
      }

      // Compute breathing, wake hop, and purr squish transforms.
      const breath = prefersReduced ? 0 : Math.sin(animTime * TAU * BREATH_FREQ_HZ);
      let sx = 1 - breath * BREATH_AMPLITUDE;
      let sy = 1 + breath * BREATH_AMPLITUDE;
      let hopY = 0;
      let leanX = 0;

      if (!prefersReduced && wakeBounceT >= 0) {
        const u = clamp(wakeBounceT / WAKE_BOUNCE_DURATION, 0, 1);
        const spring = clamp(Math.exp(-5 * u) * Math.sin(u * TAU * 1.35) * 2.05, -0.35, 1.05);
        sx *= 1 - 0.06 * spring;
        sy *= 1 + 0.09 * spring;
        hopY = -Math.max(0, spring) * 14 * scale;
      }

      if (!prefersReduced && purrEnergy > 0.001) {
        const purrWave = 0.5 + 0.5 * Math.sin(animTime * TAU * 3.8);
        const squish = purrEnergy * (0.68 + 0.32 * purrWave);
        sx *= 1 + 0.04 * squish;
        sy *= 1 - 0.045 * squish;
        leanX = petLeanX * 16 * scale * purrEnergy;
      }

      const tailPts = sampleTailCurve(catRect, scale);
      const tailFillW = Math.max(6, 56 * scale);
      const outlineW = Math.max(2, 14 * scale);
      const tailOutlineW = tailFillW + outlineW * 2;

      // 2. Body contact shadow on the rug.
      const sc = artToLocal({ x: 506, y: 548 }, catRect, scale);
      ctx.beginPath();
      ctx.ellipse(sc.x, sc.y, 356 * sx * scale, 46 * scale, 0, 0, TAU);
      ctx.fillStyle = COLORS.contactShadow;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(sc.x, sc.y - 4 * scale, 290 * sx * scale, 28 * scale, 0, 0, TAU);
      ctx.fillStyle = COLORS.contactInner;
      ctx.fill();

      // 3. Moving cast shadow directly beneath the wagging tail.
      drawTailCastShadow(tailPts, tailFillW * 0.96, scale);

      // 4. Multi-segment calico tail.
      drawWaggingTail(tailPts, tailFillW, tailOutlineW);

      // 5. Cat sprite pivoted at belly bottom.
      const pivotLocal = artToLocal(BELLY_PIVOT_ART, catRect, scale);
      pivotLocal.x += leanX;
      pivotLocal.y += hopY;

      const activeSprite =
        mood === "awake"
          ? images.awake || images.sleeping
          : mood === "petting"
          ? images.purring || images.sleeping
          : images.sleeping;

      if (activeSprite) {
        const drawW = catRect.w * sx;
        const drawH = catRect.h * sy;
        const normX = BELLY_PIVOT_ART.x / CAT_ART.w;
        const normY = BELLY_PIVOT_ART.y / CAT_ART.h;
        ctx.drawImage(
          activeSprite,
          pivotLocal.x - drawW * normX,
          pivotLocal.y - drawH * normY,
          drawW,
          drawH
        );
      } else {
        drawCatFallback(pivotLocal, scale, sx, sy, outlineW);
      }

      // 6. Floating "z" sleep puffs while sleeping.
      if (mood === "sleeping" && !prefersReduced) {
        drawSleepPuffs(artToLocal(SLEEP_Z_ORIGIN_ART, catRect, scale), scale);
      }

      // 7. Wake excitement sparkles.
      if (sparkles.length > 0 && !prefersReduced) {
        drawSparkles(scale);
      }

      // 8. Floating pastel hearts while petting.
      if (hearts.length > 0 && !prefersReduced) {
        drawHearts();
      }

      ctx.restore();
    }

    function advance(dt) {
      if (dt <= 0) {
        return;
      }
      const clampedDt = Math.min(dt, 0.05);

      if (mood === "petting") {
        petIdleTimer -= clampedDt;
        if (petIdleTimer <= 0) {
          petIdleTimer = 0;
          awakeRemaining = AWAKE_DURATION_AFTER_PET;
          setMood("awake");
        }
      } else if (mood === "awake") {
        awakeRemaining -= clampedDt;
        if (awakeRemaining <= 0) {
          awakeRemaining = 0;
          setMood("sleeping");
        }
      }

      animTime += clampedDt;
      tailPhase += clampedDt * TAIL_SPEED[mood];

      if (wakeBounceT >= 0) {
        wakeBounceT += clampedDt;
        if (wakeBounceT >= WAKE_BOUNCE_DURATION) {
          wakeBounceT = -1;
        }
      }

      if (mood === "petting") {
        purrEnergy = Math.max(0.62, purrEnergy - clampedDt * 0.55);
        petLeanX = lerp(petLeanX, petTargetLeanX, clamp(clampedDt * 9, 0, 1));
      } else {
        purrEnergy = Math.max(0, purrEnergy - clampedDt * 2.8);
        petLeanX = lerp(petLeanX, 0, clamp(clampedDt * 7, 0, 1));
      }

      for (let i = hearts.length - 1; i >= 0; i -= 1) {
        hearts[i].age += clampedDt;
        if (hearts[i].age >= hearts[i].life) {
          hearts.splice(i, 1);
        }
      }

      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        sparkles[i].age += clampedDt;
        if (sparkles[i].age >= sparkles[i].life) {
          sparkles.splice(i, 1);
        }
      }
    }

    function tick(timestamp) {
      if (prefersReduced) {
        rafId = null;
        return;
      }
      if (!lastTimestamp) {
        lastTimestamp = timestamp;
      }
      const dt = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;
      advance(dt);
      render();
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (prefersReduced || rafId !== null) {
        return;
      }
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function resize() {
      const rect = stageEl.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextW === width && nextH === height && nextDpr === dpr) {
        return;
      }
      width = nextW;
      height = nextH;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      render();
    }

    function getCanvasPoint(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    }

    canvas.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 && event.pointerType === "mouse") {
        return;
      }
      const pt = getCanvasPoint(event);
      if (!pointInRect(pt, getCatHitRect(TAP_HIT_GROW_PX))) {
        return;
      }
      pointerActive = true;
      pointerId = event.pointerId;
      pointerLast = pt;
      petAccumDist = 0;
      didPet = false;
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture errors for synthetic pointer events.
      }
    });

    canvas.addEventListener("pointermove", (event) => {
      if (!pointerActive || event.pointerId !== pointerId) {
        return;
      }
      const pt = getCanvasPoint(event);
      const dx = pt.x - pointerLast.x;
      const dy = pt.y - pointerLast.y;
      pointerLast = pt;
      if (!pointInRect(pt, getCatHitRect(PET_HIT_GROW_PX))) {
        return;
      }
      const dist = Math.hypot(dx, dy);
      petAccumDist += dist;
      if (petAccumDist >= PET_DRAG_THRESHOLD_PX) {
        didPet = true;
        triggerPet(pt, dist);
      }
    });

    function finishPointer(event) {
      if (!pointerActive || event.pointerId !== pointerId) {
        return;
      }
      const pt = getCanvasPoint(event);
      const wasPetting = didPet;
      pointerActive = false;
      pointerId = null;
      petAccumDist = 0;
      didPet = false;
      if (!wasPetting && pointInRect(pt, getCatHitRect(TAP_HIT_GROW_PX))) {
        triggerWake();
      }
    }

    canvas.addEventListener("pointerup", finishPointer);
    canvas.addEventListener("pointercancel", () => {
      pointerActive = false;
      pointerId = null;
      petAccumDist = 0;
      didPet = false;
    });

    canvas.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        triggerWake();
      }
    });

    if (motionQuery) {
      const onMotionChange = (e) => {
        prefersReduced = e.matches;
        if (prefersReduced) {
          stopLoop();
          hearts = [];
          sparkles = [];
          wakeBounceT = -1;
          purrEnergy = 0;
          petLeanX = 0;
          render();
          scheduleReducedReturn();
        } else {
          clearReducedTimer();
          startLoop();
        }
      };
      if (typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", onMotionChange);
      } else if (typeof motionQuery.addListener === "function") {
        motionQuery.addListener(onMotionChange);
      }
    }

    function preloadImage(key, src) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        images[key] = img;
        render();
      };
      img.src = src;
    }

    stageEl.dataset.mood = mood;
    syncLocale();
    resize();

    Object.keys(ASSETS).forEach((key) => {
      preloadImage(key, ASSETS[key]);
    });

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(resize);
      ro.observe(stageEl);
    } else {
      window.addEventListener("resize", resize);
    }

    if (!prefersReduced) {
      startLoop();
    }

    return { syncLocale };
  }

  function initGameplayVideo() {
    const video = document.getElementById("gameplay-video");
    if (!video) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    function attemptPlay() {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }

    video.addEventListener("ended", () => {
      video.currentTime = 0;
      attemptPlay();
    });

    video.addEventListener("pause", () => {
      if (
        !document.hidden &&
        (video.ended ||
          (Number.isFinite(video.duration) &&
            video.duration > 0 &&
            video.currentTime >= video.duration - 0.2))
      ) {
        video.currentTime = 0;
        attemptPlay();
      }
    });

    video.addEventListener("timeupdate", () => {
      if (
        Number.isFinite(video.duration) &&
        video.duration > 0.5 &&
        video.currentTime >= video.duration - 0.08 &&
        !video.seeking
      ) {
        video.currentTime = 0;
        attemptPlay();
      }
    });

    attemptPlay();

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        attemptPlay();
      }
    });

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              attemptPlay();
            }
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(video);
    }

    const onFirstGesture = () => {
      document.removeEventListener("pointerdown", onFirstGesture, true);
      document.removeEventListener("touchstart", onFirstGesture, true);
      attemptPlay();
    };
    document.addEventListener("pointerdown", onFirstGesture, { passive: true, capture: true });
    document.addEventListener("touchstart", onFirstGesture, { passive: true, capture: true });
  }

  function boot() {
    initLangToggle();
    catStageController = initCatStage();
    initGameplayVideo();
    applyLanguage(activeLang, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
