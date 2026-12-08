
// Get HTML elements
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Store currently visible images
let visibleImages = [];
let currentIndex = 0;

// Category Filtering
filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Add active class to selected button
        button.classList.add("active");

        const category = button.dataset.filter;

        // Filter gallery images
        galleryItems.forEach(item => {
            if (category === "all" || item.dataset.category === category) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });

        updateVisibleImages();
    });
});

// Update visible images
function updateVisibleImages() {
    visibleImages = Array.from(galleryItems).filter(item => {
        return !item.classList.contains("hide");
    });
}

// Open Lightbox
function openLightbox(index) {
    currentIndex = index;
    showImage();
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

// Display selected image
function showImage() {
    const selectedItem = visibleImages[currentIndex];

    if (!selectedItem) return;

    const image = selectedItem.querySelector("img");
    const title = selectedItem.querySelector("h3");

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    lightboxTitle.textContent = title.textContent;
}

// Add click event to gallery images
galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        updateVisibleImages();

        const index = visibleImages.indexOf(item);
        openLightbox(index);
    });
});

// Next Image
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
});

// Previous Image
prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
});

// Close Lightbox
function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";
}

closeBtn.addEventListener("click", closeLightbox);

// Close when clicking outside the image
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard Navigation
document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }
});

// Initialize gallery
updateVisibleImages();

console.log("PixelGallery loaded successfully!");
