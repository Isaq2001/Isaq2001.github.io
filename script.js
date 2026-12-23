const photoContainer = document.querySelector(".photos-container");
const photoViewer = document.querySelector(".photo-viewer");
const viewerImage = photoViewer?.querySelector("figure img");
const viewerCaption = photoViewer?.querySelector("figcaption");
const closeButton = photoViewer?.querySelector(".photo-viewer-close");
const previousButton = photoViewer?.querySelector(".photo-viewer-prev");
const nextButton = photoViewer?.querySelector(".photo-viewer-next");
const photos = photoContainer ? Array.from(photoContainer.querySelectorAll("img")) : [];
let activePhotoIndex = 0;

function showPhoto(index) {
    if (!photos.length || !viewerImage || !viewerCaption) return;

    activePhotoIndex = (index + photos.length) % photos.length;
    const photo = photos[activePhotoIndex];
    viewerImage.src = photo.currentSrc || photo.src;
    viewerImage.alt = photo.alt;
    viewerCaption.textContent = photo.alt;
}

function openPhoto(index) {
    if (!photoViewer) return;

    showPhoto(index);

    if (typeof photoViewer.showModal === "function") {
        photoViewer.showModal();
    } else {
        photoViewer.setAttribute("open", "");
    }

    document.body.style.overflow = "hidden";
}

function closePhoto() {
    if (!photoViewer) return;

    if (typeof photoViewer.close === "function") {
        photoViewer.close();
    } else {
        photoViewer.removeAttribute("open");
    }

    document.body.style.overflow = "";
}

photos.forEach((photo, index) => {
    photo.tabIndex = 0;
    photo.setAttribute("role", "button");
    photo.setAttribute("aria-label", `Open ${photo.alt} in full view`);

    photo.addEventListener("click", () => openPhoto(index));
    photo.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPhoto(index);
        }
    });
});

closeButton?.addEventListener("click", closePhoto);
previousButton?.addEventListener("click", () => showPhoto(activePhotoIndex - 1));
nextButton?.addEventListener("click", () => showPhoto(activePhotoIndex + 1));

photoViewer?.addEventListener("click", (event) => {
    if (event.target === photoViewer) closePhoto();
});

photoViewer?.addEventListener("close", () => {
    document.body.style.overflow = "";
});

document.addEventListener("keydown", (event) => {
    if (!photoViewer?.open) return;

    if (event.key === "ArrowLeft") showPhoto(activePhotoIndex - 1);
    if (event.key === "ArrowRight") showPhoto(activePhotoIndex + 1);
});
