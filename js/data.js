/* ------------------------------------------------------------------
   SITE CONTENT — yahi file edit karni hai.
   Khaali "" chhodi hui cheez website par dikhegi hi nahi.
------------------------------------------------------------------- */
window.SITE = {
  contact: {
    email: "",      // e.g. "name@gmail.com"
    phone: "",      // e.g. "+91 98765 43210"
    whatsapp: "",   // sirf digits, country code ke saath: "919876543210"
    instagram: "https://www.instagram.com/dwijgandharva/",
    youtube: "https://www.youtube.com/@dwijgandharvaa3195",
    apple: "https://music.apple.com/in/artist/dwij-gandharva/1824827708",
    spotify: ""
  },

  // Background music. file khaali ho to neeche ke releases ke preview baari-baari bajte hain.
  // Sir ki poori recording mile to mp3 ko assets/audio/ me daalo aur yahan likho: "assets/audio/raag.mp3"
  music: { file: "", title: "", volume: 0.55 },

  statement:
    "Dwij Gandharva began the tabla as a child prodigy under Pt. Pushkar Shreedhar. Today he carries that training from solo recitals to sitar baithaks to his own recordings, with Vadodara as home.",

  training: [
    { who: "Pt. Pushkar Shreedhar", what: "First guru. Early training in tabla." },
    { who: "M.S. University, Vadodara", what: "Master’s in Music (Tabla), Faculty of Performing Arts." },
    { who: "Dr. Pt. Aneesh Pradhan", what: "Advanced training, Mumbai." }
  ],

  sharedStage: [
    "Pt. Ronu Majumdar", "Anupama Bhagwat", "Anubrata Chatterjee", "Pt. Jagdish Gangani",
    "Abhishek Borkar", "Vivek Karmahe", "Shayli Acharya", "Debapriya Thakur", "Debojyoti Gupta"
  ],

  // Naya gaana: ek block copy karke sabse upar daal do
  releases: [
    { title: "Anhad", with: "with Megh Soni & Mouzill", year: "2026", length: "6:51", cover: "assets/img/anhad.jpg",
      link: "https://music.apple.com/in/album/anhad-single/6801412754",
      preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9e/18/b9/9e18b982-efe1-f791-e0a0-a3f72eea8e08/mzaf_14404688647961377334.plus.aac.p.m4a" },
    { title: "KaydaEmotion", with: "Solo", year: "2025", length: "2:13", cover: "assets/img/kaydaemotion.jpg",
      link: "https://music.apple.com/in/album/kaydaemotion-single/1849604917",
      preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c5/8b/46/c58b462c-c891-c811-0699-dd6b4cc01845/mzaf_14424769444830999337.plus.aac.p.m4a" },
    { title: "Scenery", with: "Solo", year: "2025", length: "1:02", cover: "assets/img/scenery-full.jpg",
      link: "https://music.apple.com/in/album/scenery-single/1825773361",
      preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/31/f5/a0/31f5a08b-89e9-438d-2953-9e9bae72b0ad/mzaf_16409208897921940833.plus.aac.p.m4a" }
  ],

  // id = YouTube link ka v=... wala hissa. focus = photo ka kaunsa hissa dikhe (0% left, 100% right)
  videos: [
    { id: "8RpyHaWY0CM", title: "Tabla groove", note: "Music video", focus: "64%", h: 92 },
    { id: "egH9YTVIsSA", title: "Raag Rageshwari", note: "With Debapriya Thakur, sitar", focus: "8%", h: 74 },
    { id: "sm8VrluNp3c", title: "Lucknow Gharana compositions", note: "Tabla solo", focus: "50%", h: 100 },
    { id: "HTmrevPdhm4", title: "Peshkar", note: "Prof. Sudhirkumar Saxena Music Festival, 2022", focus: "18%", h: 80 },
    { id: "wYV9u-0HBrE", title: "Tabla solo", note: "AAMAD Music Festival, 2019", focus: "18%", h: 94 },
    { id: "12_QrjtxIW0", title: "Tabla solo", note: "Naadbrahma Foundation", focus: "42%", h: 72 },
    { id: "Te5bk-S8aME", title: "Gunijan Sabha", note: "IIC Delhi, 2018", focus: "50%", h: 88 },
    { id: "BHjagfEqM2s", title: "With Anupama Bhagwat", note: "Sitar and tabla, Vadodara", focus: "46%", h: 100 },
    { id: "1MWdKYINjUg", title: "Raga Nat Bhairav", note: "With Debojyoti Gupta, sitar", focus: "12%", h: 78 },
    { id: "IYlZePmPSxw", title: "Samapan concert", note: "Vadodara", focus: "62%", h: 90 }
  ],

  journey: [
    { year: "2009", title: "Bal Shree", text: "Receives the Bal Shree award, presented by the President of India, for his work in music as a child." },
    { year: "2018", title: "Gunijan Sabha, Delhi", text: "A tabla solo at the India International Centre." },
    { year: "2019", title: "AAMAD Music Festival", text: "Solo recital at the festival." },
    { year: "2022", title: "Saxena centenary concerts", text: "Peshkar at the Prof. Sudhirkumar Saxena Music Festival in Vadodara." },
    { year: "2025", title: "First releases", text: "Scenery arrives in July and KaydaEmotion in November: the tabla at the centre of his own records." },
    { year: "2026", title: "Anhad", text: "A near seven-minute collaboration with Megh Soni and Mouzill." }
  ]
};
