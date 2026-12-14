/**
 * Central configuration for the wedding website.
 * Edit this file to update all content — no component files need to be touched.
 */
export const wedding = {
  partner1: "Kerstin",
  partner2: "Mathias",

  date: "12. Juni 2027",
  dateISO: "2027-06-12",
  time: "14:00", // Eintreffen der Gäste
  ceremonyTime: "14:30", // Ziel des Countdowns
  // Ab der Trauung (ceremonyTime) läuft der Hochzeitstag-Modus, ab hier wird die Startseite zur Fotoseite
  afterWeddingFrom: "2027-06-13T00:00:00+02:00",

  venue: {
    name: "Seeblick Höhenhotel",
    address: "Hugenstrasse 24, 6376 Emmetten",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d39405.3062586121!2d8.508931020486427!3d46.952317897238544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47855a1935eb3193%3A0x822ba8202ab9572c!2sSeeblick%20H%C3%B6henhotel!5e1!3m2!1sde!2sch!4v1779014135639!5m2!1sde!2sch",
  },

  parking: "Parkplätze stehen direkt vor dem Hotel zur Verfügung.",

  publicTransport: {
    // Ziel-Haltestelle für den SBB-Deeplink
    stopName: "Emmetten, Post",
  },

  hotel: {
    email: "info@hotelseeblick.ch",
    phone: "+41 41 624 41 41",
    bookingCode: "Hochzeit Kerstin & Mathias_270612",
  },

  // Tagesablauf. badWeather = Abweichung bei schlechtem Wetter (optional).
  // dinnerStart = ab diesem Punkt nur Gäste mit Dinner-Einladung (Hinweis wird davor eingeblendet).
  schedule: [
    { time: "14:00", title: "Eintreffen & Begrüssung", badWeather: "Eintreffen & Shuttle" },
    { time: "14:30", title: "Trauung" },
    { time: "15:00", title: "Apéro", text: "bis 17:00 · 16:00 Gruppenfotos", badWeather: "Apéro ab 15:15" },
    { time: "17:00", title: "Hotel Check-in", text: "für alle, die über Nacht bleiben" },
    { time: "17:30", title: "Welcome Drink", dinnerStart: true },
    { time: "18:30", title: "Einzug in den Saal" },
    { time: "19:00", title: "Dinner" },
    { time: "00:00", title: "Weiter an der Bar" },
  ] as { time: string; title: string; text?: string; badWeather?: string; dinnerStart?: boolean }[],

  witnesses: ["Laura", "Michael"],

  rsvpDeadline: "31. Dezember 2026",

  // Upload proxy in front of the Nextcloud file drop (gitops/hochzeit-upload in my-infra).
  photoUploadUrl: "https://photodrop.blockbite.ch/upload",
  photoGalleryUrl: "https://photodrop.blockbite.ch/photos",
  // Must match GUEST_CODE in the proxy's secret
  photoUploadCode: "cZLIrdBM9d6aePBs7A6T5c8Xi7HBfHbEtMzkDunvRsw=",
} as const;

// Countdown target and start of the wedding-day mode (+02:00 = Swiss summer time in June)
export const ceremonyAt = `${wedding.dateISO}T${wedding.ceremonyTime}:00+02:00`;
