/**
 * Emerald Garden Nikah — Single-File Invitation Configuration
 * -----------------------------------------------------------
 * Update only this file with your verified couple details,
 * Quran verse text (Ar-Rum 30:21), Nikah & Walima dates,
 * Hijri dates, venue maps, optional ladies' seating note,
 * and optional nasheed audio file.
 */
window.INVITE_CONFIG = {
  pageTitle: "Nikah Invitation | A. Mohamed Rilwan & M. Vashima Parvin",

  couple: {
    openingKicker: "WITH THE BLESSINGS OF ALLAH",
    openingTitle: "Nikah Invitation",
    openingPrompt: "You are invited",
    invitationIntro: "With gratitude to Allah (SWT), the families of",
    groomName: "A. Mohamed Rilwan",
    groomDegree: "B.Tech(IT)., (MBA.)",
    groomHonorific: "Son of",
    groomParents: "A. Abdul Nazar & A. Noorjahan",
    brideName: "M. Vashima Parvin",
    brideDegree: "MA(Tamil).",
    brideHonorific: "Daughter of",
    brideParents: "A. H. A. Mohammed Ali & M. Bajiriya Begum",
    invitationWording:
      "Request the honour of your presence and prayers as we unite in the sacred bond of Nikah, followed by Walima."
  },

  quran: {
    // Paste your verified Arabic text for Surah Ar-Rum 30:21 below.
    // Leave "" to keep the placeholder slot visible until you add it.
    arabicText: "",
    translation:
      "\"And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.\"",
    reference: "Surah Ar-Rum (30:21)"
  },

  events: {
    nikah: {
      title: "Nikah",
      dayOfWeek: "SUNDAY",
      dayNumber: "14",
      monthYear: "February 2027",
      dateDisplay: "[Sunday, 14 Feb 2027]",
      hijriDate: "[7 Ramadan 1448 AH]",
      timeDisplay: "[11:00 AM]",
      venueName: "[Nikah Venue Name]",
      venueAddress: "[Nikah Venue Address]",
      // ISO 8601 timestamp with timezone offset (drives countdown & Add to Calendar)
      isoDateTime: "2027-02-14T11:00:00+05:30",
      durationMinutes: 90,
      postNikahMessage: "Alhamdulillah, married"
    },
    walima: {
      title: "Walima",
      dayOfWeek: "SUNDAY",
      dayNumber: "14",
      monthYear: "February 2027",
      dateDisplay: "[Sunday, 14 Feb 2027]",
      hijriDate: "[7 Ramadan 1448 AH]",
      timeDisplay: "[1:30 PM – 3:30 PM]",
      venueName: "[Walima Venue Name]",
      venueAddress: "[Walima Venue Address]",
      isoDateTime: "2027-02-14T13:30:00+05:30",
      durationMinutes: 120
    }
  },

  // Optional ladies' seating / pardah note. Set to "" to hide this block completely.
  ladiesSeatingNote: "",

  venue: {
    sectionTitle: "Venue & Directions",
    name: "[Venue Name]",
    addressLine1: "[Address Line 1]",
    addressLine2: "[City, State & Postal Code]",
    // Direct link opened by the "Get Directions" button
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Masjid",
    // Google Maps embed URL (leave "" to show a clean map preview card instead of an iframe)
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
  },

  closing: {
    duaArabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    duaTranslation:
      "May Allah bless you, shower His blessings upon you, and unite you both in goodness.",
    calendarFileName: "nikah-walima-invitation.ics",
    whatsappGreeting: "Assalamu Alaikum! You are warmly invited to the Nikah & Walima."
  },

  audio: {
    // Optional: place your nasheed file in assets/audio/ (e.g. "assets/audio/nasheed.mp3").
    // Leave "" for no audio (no sound plays and the mute button stays hidden).
    nasheedSrc: "",
    volume: 0.45
  }
};
