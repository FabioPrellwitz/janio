const bucketModal = document.querySelector(".bucket-modal");
const bucketModalClose = document.querySelector(".bucket-modal__close");
const bucketModalStatus = document.querySelector(".bucket-modal__status");
const bucketModalTitle = document.querySelector("#bucket-modal-title");
const bucketModalDescription = document.querySelector(".bucket-modal__description");
const bucketModalGallery = document.querySelector(".bucket-modal__gallery");
const bucketModalEmpty = document.querySelector(".bucket-modal__empty");
const bucketlistMemories = window.bucketlistMemories ?? {};
const placeholderCount = 3;

function createPlaceholder(index) {
  const placeholder = document.createElement("div");
  placeholder.className = "bucket-modal__placeholder";
  placeholder.textContent = `Euer Foto ${String(index + 1).padStart(2, "0")}`;
  return placeholder;
}

function openBucketModal(card) {
  const bucketId = card.dataset.bucketId;
  const memory = bucketlistMemories[bucketId] ?? { photos: [] };
  const photos = memory.photos ?? [];
  const isComplete = card.classList.contains("is-complete");

  bucketModalStatus.textContent = isComplete ? "Erledigt" : "Noch offen";
  bucketModalTitle.textContent = card.querySelector("h3").textContent;
  bucketModalDescription.textContent =
    memory.description ?? card.querySelector(".bucket-card__content > p:not(.bucket-card__number)").textContent;
  bucketModalGallery.replaceChildren();

  photos.forEach((photo, index) => {
    const image = document.createElement("img");
    image.src = photo;
    image.alt = `${bucketModalTitle.textContent}: Erinnerung ${index + 1}`;
    bucketModalGallery.append(image);
  });

  if (!photos.length) {
    for (let index = 0; index < placeholderCount; index += 1) {
      bucketModalGallery.append(createPlaceholder(index));
    }
  }

  bucketModalEmpty.textContent = photos.length ? "" : "Hier ist Platz für eure eigenen Erinnerungsfotos.";

  bucketModal.classList.add("is-open");
  bucketModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  bucketModalClose.focus();
}

function closeBucketModal() {
  bucketModal.classList.remove("is-open");
  bucketModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-bucket-id]").forEach((card) => {
  const imageArea = card.querySelector(".bucket-card__image");

  if (!imageArea) return;

  imageArea.addEventListener("click", () => openBucketModal(card));
  imageArea.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBucketModal(card);
    }
  });
});

bucketModalClose.addEventListener("click", closeBucketModal);

bucketModal.addEventListener("click", (event) => {
  if (event.target === bucketModal) closeBucketModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && bucketModal.classList.contains("is-open")) {
    closeBucketModal();
  }
});
