/* ALL WEDDING CONTENT LIVES HERE. Edit this file only.
   Leave a value as "" to hide it. */
window.INVITE = {
  /* Whose name comes first everywhere: ["groom", "bride"] or ["bride", "groom"] */
  nameOrder: ["bride", "groom"],

  /* Letters on the gold seal */
  monogram: ["A", "S"],

  groom: {
    short: "Shubham",
    full: "Shubham",
    relation: "सुपुत्र · Son of",
    parents: "Shri Govind Narayan Jangid & Smt. Sushila Devi",
    grandRelation: "सुपौत्र · Grandson of",
    grandparents: "Late Shri Ram Sahay Jangid & Late Smt. Ganga Devi",
    city: "",
    photo: "assets/img/groom.webp"
  },

  bride: {
    short: "Anjali",
    full: "Anjali",
    relation: "सुपुत्री · Daughter of",
    parents: "Shri Rajesh Mathur & Smt. Anju Mathur",
    grandRelation: "सुपौत्री · Granddaughter of",
    grandparents: "Late Shri Damodar Prasad Mathur Ji & Smt. Rampyari Mathur",
    city: "",
    photo: "assets/img/bride.webp"
  },

  /* Opening screen and first screen */
  openingLine: "॥ श्री गणेशाय नमः ॥",
  shloka: [
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
    "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥"
  ],
  hostLine: "With the blessings of our elders",
  namesHindi: "अंजलि संग शुभम",
  date: "Thursday, 11 February 2027",
  dateHindi: "गुरुवार, 11 फरवरी 2027",
  venueShort: "Jaipur",

  /* Short line on the first invitation card */
  cardLine: "The Mathur and Jangid family invites you to the wedding of",
  /* Small line above the names on the palace screen. */
  heroLine: "Together with their families",

  /* The countdown runs to this moment (India time) */
  countdownTarget: "2027-02-11T16:00:00+05:30",

  inviteHindi: "माथुर एवं जांगिड़ परिवार आपको सपरिवार सादर आमंत्रित करते हैं",
  inviteLine: "The Mathur and Jangid family joyfully invites you and your family to celebrate the wedding of",

  /* Blessing verse shown after the families */
  blessing: [
    "मङ्गलम् भगवान विष्णुः मङ्गलम् गरुडध्वजः।",
    "मङ्गलम् पुण्डरीकाक्षः मङ्गलाय तनो हरिः॥"
  ],
  message: "Two families, one new beginning. Your blessings will make it complete.",

  /* One block per day, with that day's functions in order.
     Set main: true on the one function to highlight. */
  days: [
    {
      date: "Thursday, 11 February 2027",
      short: "Thu, 11 Feb",
      hindi: "गुरुवार, 11 फरवरी",
      venue: "Navkar Farms, Agra Road, Jaipur",
      map: "https://maps.app.goo.gl/rcrgQqZtcEYzwieh7",
      functions: [
        { name: "Barat Welcome", hindi: "बारात स्वागत", time: "4:00 PM", photo: "" },
        { name: "Saptapadi", hindi: "पाणिग्रहण संस्कार", time: "5:00 PM", photo: "", main: true },
        { name: "Dinner", hindi: "प्रीतिभोज", time: "7:00 PM", photo: "" }
      ]
    }
  ],

  /* The wedding ceremony section */
  vowsLine: "Thursday, 11 February · Phere at 5:00 PM",
  vows: [
    { hindi: "पहला वचन", english: "First vow", text: "To nourish and provide for each other." },
    { hindi: "दूसरा वचन", english: "Second vow", text: "To be each other's strength in every season." },
    { hindi: "तीसरा वचन", english: "Third vow", text: "To earn with honesty and share with generosity." },
    { hindi: "चौथा वचन", english: "Fourth vow", text: "To honour our elders and cherish our families." },
    { hindi: "पाँचवाँ वचन", english: "Fifth vow", text: "To raise our children with love and good values." },
    { hindi: "छठा वचन", english: "Sixth vow", text: "To care for each other's health and happiness." },
    { hindi: "सातवाँ वचन", english: "Seventh vow", text: "To stay true friends and companions for life." }
  ],

  venue: {
    noteHindi: "समारोह स्थल",
    note: "The venue · 11 February",
    name: "Navkar Farms",
    address: ["10/OB/06, Ring Road, Near Reliance Petrol Pump", "Lakeshra, Agra Road, Jaipur", "Rajasthan 303012"],
    map: "https://maps.app.goo.gl/rcrgQqZtcEYzwieh7"
  },

  closing: {
    hindi: "आपकी उपस्थिति प्रार्थनीय है",
    english: "Your presence is our greatest blessing.",
    from: "With love, the Mathur and Jangid family"
  },

  /* Optional helpline for guests. Leave both empty to hide. */
  contact: { name: "", phone: "" },

  images: {
    ganesha: "assets/img/ganesha.webp"
  },

  /* Optional: "assets/audio/music.mp3". Plays on loop from the guest's first tap. */
  music: "assets/audio/music.mp3",
  /* Seconds of silence at the start and end of the song file, skipped so the loop has no gap. */
  musicStart: 0.17,
  musicEndTrim: 0.92
};
