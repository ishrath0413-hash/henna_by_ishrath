// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");

const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function () {

    const isOpen = nav.classList.toggle("open");

    menuToggle.textContent = isOpen ? "×" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// CLOSE MOBILE MENU AFTER CLICK

nav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// GALLERY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");

const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const filter = button.dataset.filter;

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");


        galleryItems.forEach(function (item) {

            const category = item.dataset.category;

            if (filter === "all" || category === filter) {

                item.classList.remove("hide");

            } else {

                item.classList.add("hide");

            }

        });

    });

});


// IMAGE ZOOM

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");


galleryItems.forEach(function (item) {

    const image = item.querySelector("img");

    image.addEventListener("click", function () {

        lightboxImage.src = image.src;

        lightboxImage.alt = image.alt;

        lightbox.classList.add("show");

        lightbox.setAttribute("aria-hidden", "false");

    });

});


function closeLightbox() {

    lightbox.classList.remove("show");

    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";

}


lightboxClose.addEventListener("click", closeLightbox);


lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


// BOOKING DATE

const eventDate = document.getElementById("eventDate");

const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

eventDate.min = localToday;


// WHATSAPP BOOKING

// Replace with the actual business WhatsApp number.
// Example: 919876543210

const WHATSAPP_NUMBER = "918688294207";


const bookingForm = document.getElementById("bookingForm");

const formStatus = document.getElementById("formStatus");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.reportValidity()) {
        return;
    }

    const data = new FormData(bookingForm);

    const message = `Hello Henna by Ishrath!

I would like to book an appointment.

Name: ${data.get("customerName")}
Phone: ${data.get("phone")}
Service: ${data.get("service")}
Event Date: ${data.get("eventDate")}
Location: ${data.get("city")}
Details: ${data.get("message") || "Not provided"}

Please share your availability and pricing.

Thank you!`;

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});