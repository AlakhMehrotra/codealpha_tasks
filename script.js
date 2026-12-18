const galleryCards = document.querySelectorAll(".gallery_item");
const filterButtons = document.querySelectorAll(".filter_btn");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

// Current image index
let currentIndex = 0;

function getVisibleImages() {
    const visible = [];
    galleryCards.forEach(function(card) {
        if (card.style.display !== "none") {
            visible.push(card.querySelector("img"));
        }
    });
    return visible;
}

// Open lightbox
function openLightBox(index) {
    const visibleImages = getVisibleImages();
    if (visibleImages.length === 0) {
        return;
    }

    currentIndex = index;
    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }
    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    const selectedImage = visibleImages[currentIndex];
    const card = selectedImage.closest(".gallery_item");
    const heading = card ? card.querySelector("h3") : null;

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;
    lightboxCaption.textContent = heading ? heading.textContent : selectedImage.alt;
    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeLightBox() {
    lightbox.style.display = "none";
    lightboxImage.removeAttribute("src");
    document.body.style.overflow = "";
}

function showNextImage() {
    openLightBox(currentIndex + 1);
}

function showPrevImage() {
    openLightBox(currentIndex - 1);
}

galleryCards.forEach(function(card) {
    card.addEventListener("click", function() {
        const visibleImages = getVisibleImages();
        const cardImg = card.querySelector("img");
        const index = visibleImages.indexOf(cardImg);

        if (index !== -1) {
            openLightBox(index);
        }
    });
});

closeBtn.addEventListener("click", closeLightBox);
nextBtn.addEventListener("click", showNextImage);
prevBtn.addEventListener("click", showPrevImage);

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightBox();
    }
});

// Filter gallery cards
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });
        button.classList.add("active");

        galleryCards.forEach(function(card) {
            const imageCategory = card.dataset.category;

            if (selectedCategory === "all" || selectedCategory === imageCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// Keyboard navigation
document.addEventListener("keydown", function(event) {
    if (lightbox.style.display !== "flex") {
        return;
    }

    if (event.key === "ArrowRight") {
        showNextImage();
    } else if (event.key === "ArrowLeft") {
        showPrevImage();
    } else if (event.key === "Escape") {
        closeLightBox();
    }
});
