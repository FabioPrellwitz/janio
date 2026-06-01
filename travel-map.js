const map = document.querySelector(".world-map");
const mapMessage = document.querySelector(".map-message");
const tooltip = document.querySelector(".map-tooltip");
const travelModal = document.querySelector(".travel-modal");
const modalClose = document.querySelector(".travel-modal__close");
const modalDate = document.querySelector(".travel-modal__date");
const modalTitle = document.querySelector("#travel-modal-title");
const modalDescription = document.querySelector(".travel-modal__description");
const modalGallery = document.querySelector(".travel-modal__gallery");
const visitedCountries = window.visitedCountries ?? {};
const visitedCountryList = Object.values(visitedCountries);

function project([longitude, latitude]) {
  return [(longitude + 180) * (1000 / 360), (90 - latitude) * (500 / 180)];
}

function ringToPath(ring) {
  return ring
    .map((point, index) => {
      const [x, y] = project(point);
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ") + " Z";
}

function isRingInsideBounds(ring, bounds) {
  if (!bounds) return true;

  return ring.some(([longitude, latitude]) => {
    return (
      longitude >= bounds.minLongitude &&
      longitude <= bounds.maxLongitude &&
      latitude >= bounds.minLatitude &&
      latitude <= bounds.maxLatitude
    );
  });
}

function geometryToPath(geometry, bounds) {
  if (geometry.type === "Polygon") {
    return geometry.coordinates
      .filter((ring) => isRingInsideBounds(ring, bounds))
      .map(ringToPath)
      .join(" ");
  }

  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates
      .flatMap((polygon) => polygon.filter((ring) => isRingInsideBounds(ring, bounds)))
      .map(ringToPath)
      .join(" ");
  }

  return "";
}

function openTravelModal(country) {
  modalDate.textContent = country.date;
  modalTitle.textContent = country.name;
  modalDescription.textContent = country.description;
  modalGallery.replaceChildren();

  country.photos.forEach((photo, index) => {
    const image = document.createElement("img");
    image.src = photo;
    image.alt = `${country.name}: Reiseerinnerung ${index + 1}`;
    modalGallery.append(image);
  });

  travelModal.classList.add("is-open");
  travelModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeTravelModal() {
  travelModal.classList.remove("is-open");
  travelModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showTooltip(event, name) {
  const wrapper = map.closest(".world-map-wrapper").getBoundingClientRect();
  tooltip.textContent = name;
  tooltip.style.left = `${event.clientX - wrapper.left}px`;
  tooltip.style.top = `${event.clientY - wrapper.top}px`;
  tooltip.classList.add("is-visible");
}

function renderCountries(geoJson) {
  geoJson.features.forEach((feature) => {
    const iso3 = feature.properties["ISO3166-1-Alpha-3"];
    const name = feature.properties.name;
    const country =
      visitedCountries[iso3] ??
      visitedCountryList.find((visitedCountry) => {
        return visitedCountry.mapName === name || visitedCountry.name === name;
      });
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

    path.setAttribute("d", geometryToPath(feature.geometry));
    path.setAttribute("class", "world-map__country");
    path.setAttribute("aria-label", name);

    path.addEventListener("mousemove", (event) => showTooltip(event, name));
    path.addEventListener("mouseleave", () => tooltip.classList.remove("is-visible"));
    map.append(path);

    if (country) {
      const visitedPath = document.createElementNS("http://www.w3.org/2000/svg", "path");

      visitedPath.setAttribute("d", geometryToPath(feature.geometry, country.mapBounds));
      visitedPath.setAttribute("class", "world-map__country is-visited");
      visitedPath.setAttribute("aria-label", `${country.name}, bereist`);
      visitedPath.setAttribute("role", "button");
      visitedPath.setAttribute("tabindex", "0");
      visitedPath.addEventListener("mousemove", (event) => showTooltip(event, country.name));
      visitedPath.addEventListener("mouseleave", () => tooltip.classList.remove("is-visible"));
      visitedPath.addEventListener("click", () => openTravelModal(country));
      visitedPath.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") openTravelModal(country);
      });
      map.append(visitedPath);
    }
  });

  mapMessage.hidden = true;
}

fetch("images/world-countries.geojson")
  .then((response) => {
    if (!response.ok) throw new Error("Die Kartendaten konnten nicht geladen werden.");
    return response.json();
  })
  .then(renderCountries)
  .catch(() => {
    mapMessage.textContent = "Die Weltkarte konnte nicht geladen werden. Bitte öffne die Seite über einen lokalen Webserver.";
  });

modalClose.addEventListener("click", closeTravelModal);

travelModal.addEventListener("click", (event) => {
  if (event.target === travelModal) closeTravelModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && travelModal.classList.contains("is-open")) {
    closeTravelModal();
  }
});
