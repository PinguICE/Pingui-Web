const glow = document.querySelector(".cursor-glow");
const overlay = document.getElementById("overlay");
const popups = document.querySelectorAll(".popup");

/* CURSOR */

document.addEventListener("mousemove", (e) => {

    if(!glow) return;

    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;

});

/* OPEN POPUP */

function openPopup(id){

    closePopup();

    const popup = document.getElementById(id);

    if(!popup) return;

    popup.classList.add("active");
    overlay?.classList.add("active");

}

/* CLOSE POPUP */

function closePopup(){

    popups.forEach((popup) => {

        popup.classList.remove("active");

    });

    overlay?.classList.remove("active");

}

/* OVERLAY CLICK */

overlay?.addEventListener("click", closePopup);

/* ESC CLOSE */

document.addEventListener("keydown", (e) => {

    if(e.key === "Escape"){

        closePopup();

    }

});

/* IMAGE PREVIEW */

const imagePreview = document.getElementById("image-preview");
const previewImage = document.getElementById("preview-image");

function openImage(src){

    if(!imagePreview || !previewImage) return;

    previewImage.src = src;

    imagePreview.classList.add("active");

}

function closeImage(){

    imagePreview.classList.remove("active");

}