/*
 * Hier werden die bereits bereisten Länder gepflegt.
 * Der Schlüssel entspricht dem ISO-3-Ländercode, zum Beispiel FRA für Frankreich.
 * Eigene Fotos einfach im Ordner "images" ablegen und unten ergänzen.
 */
window.visitedCountries = {
  FRA: {
    name: "Frankreich",
    mapName: "France",
    mapBounds: { minLongitude: -6, maxLongitude: 8.3, minLatitude: 43.4, maxLatitude: 52 },
    date: "Mai 2024",
    description:
      "Ein paar wunderschöne Tage zwischen kleinen Gassen, gutem Essen und langen Abenden. Eine Reise, an die wir immer wieder gerne zurückdenken.",
    photos: [
      "images/moment-01.svg",
      "images/moment-02.svg",
      "images/moment-04.svg"
    ]
  },
  NLD: {
    name: "Niederlande",
    date: "Datum ergänzen",
    description:
      "Hier ist Platz für eure gemeinsame Erinnerung an die Niederlande: besondere Orte, kleine Erlebnisse und eure schönsten gemeinsamen Momente.",
    photos: [
      "images/moment-02.svg",
      "images/moment-05.svg",
      "images/moment-06.svg"
    ]
  },
  DEU: {
    name: "Deutschland",
    date: "Unsere gemeinsamen Auszeiten",
    description:
      "Manchmal liegt das Schöne ganz nah: kleine Wochenendtrips, neue Lieblingsorte und gemeinsame Zeit ohne großen Plan.",
    photos: [
      "images/moment-03.svg",
      "images/moment-04.svg",
      "images/moment-05.svg"
    ]
  }
};
