const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox__image");
const lightboxCaption = document.querySelector(".lightbox__caption");
const lightboxClose = document.querySelector(".lightbox__close");
const galleryItems = document.querySelectorAll(".gallery__item");

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector("img").alt;
    lightboxCaption.textContent = item.dataset.caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox?.classList.contains("is-open")) {
    closeLightbox();
  }
});

const bucketCards = document.querySelectorAll("[data-bucket-id]");
const bucketlistGrid = document.querySelector(".bucketlist-grid");

function sortBucketCards() {
  if (!bucketlistGrid) return;

  [...bucketCards]
    .sort((firstCard, secondCard) => {
      return Number(secondCard.classList.contains("is-complete")) -
        Number(firstCard.classList.contains("is-complete"));
    })
    .forEach((card) => bucketlistGrid.append(card));
}

bucketCards.forEach((card) => {
  const bucketId = card.dataset.bucketId;
  const toggle = card.querySelector(".bucket-card__toggle");
  const status = card.querySelector(".bucket-card__status");

  function renderBucketState(isComplete) {
    card.classList.toggle("is-complete", isComplete);
    status.textContent = isComplete ? "Erledigt" : "Noch offen";
    toggle.textContent = isComplete ? "Als offen markieren" : "Als erledigt markieren";
    toggle.setAttribute("aria-pressed", String(isComplete));
  }

  renderBucketState(localStorage.getItem(`bucketlist-${bucketId}`) === "complete");

  toggle.addEventListener("click", () => {
    const isComplete = !card.classList.contains("is-complete");
    localStorage.setItem(`bucketlist-${bucketId}`, isComplete ? "complete" : "open");
    renderBucketState(isComplete);
    sortBucketCards();
  });
});

sortBucketCards();
