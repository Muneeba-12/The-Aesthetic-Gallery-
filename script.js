
// GET HTML ELEMENTS

const galleryItems = document.querySelectorAll(".gallery-item");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const closeBtn = document.getElementById("closeBtn");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");

const noResults = document.getElementById("noResults");

let currentIndex = 0;


// GET VISIBLE IMAGES

function getVisibleItems() {

    return Array.from(galleryItems).filter(item => {

        return item.style.display !== "none";

    });

}


// OPEN IMAGE POPUP

function openLightbox(index) {

    const visibleItems = getVisibleItems();

    if (visibleItems.length === 0) return;

    currentIndex = index;

    const selectedItem = visibleItems[currentIndex];

    const image = selectedItem.querySelector("img");

    const caption = selectedItem.querySelector(".image-caption");

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    lightboxCaption.textContent = caption.textContent;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

}


// CLICK ON GALLERY IMAGES

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const visibleItems = getVisibleItems();

        const index = visibleItems.indexOf(item);

        openLightbox(index);

    });

});


// NEXT IMAGE

function showNextImage() {

    const visibleItems = getVisibleItems();

    if (visibleItems.length === 0) return;

    currentIndex =
        (currentIndex + 1) % visibleItems.length;

    openLightbox(currentIndex);

}


// PREVIOUS IMAGE

function showPreviousImage() {

    const visibleItems = getVisibleItems();

    if (visibleItems.length === 0) return;

    currentIndex =
        (currentIndex - 1 + visibleItems.length)
        % visibleItems.length;

    openLightbox(currentIndex);

}


// NEXT BUTTON

nextBtn.addEventListener("click", showNextImage);


// PREVIOUS BUTTON

prevBtn.addEventListener("click", showPreviousImage);


// CLOSE POPUP

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}

closeBtn.addEventListener("click", closeLightbox);


// CLICK OUTSIDE TO CLOSE

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// CATEGORY FILTERS

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.filter;

        // Update active button

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        // Show selected category images

        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });


        // Check if images are available

        const visibleItems = getVisibleItems();

        noResults.style.display =
            visibleItems.length === 0 ? "block" : "none";

    });

});


// KEYBOARD NAVIGATION

document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        showNextImage();

    }

    if (event.key === "ArrowLeft") {

        showPreviousImage();

    }

});
