
// ========================================
// FOR MAALUU ❤️
// CHRISTMAS 2026 + NEW YEAR 2027
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. DAY AND NIGHT MODE

    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("warm");

            const isWarm = document.body.classList.contains("warm");

            themeToggle.textContent = isWarm ? "☾" : "☀";

        });

    }


    // 2. CHRISTMAS SNOW

    const canvas = document.getElementById("snow");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        let width;
        let height;
        let flakes = [];

        function resizeCanvas() {

            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            flakes = Array.from({ length: 120 }, () => ({

                x: Math.random() * width,
                y: Math.random() * height,

                radius: Math.random() * 3 + 1,

                speed: Math.random() * 1.5 + .5,

                drift: Math.random() * .8 - .4

            }));

        }

        function animateSnow() {

            ctx.clearRect(0, 0, width, height);

            flakes.forEach(flake => {

                ctx.beginPath();

                ctx.fillStyle = "rgba(255,245,245,.85)";

                ctx.arc(
                    flake.x,
                    flake.y,
                    flake.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

                flake.y += flake.speed;
                flake.x += flake.drift;

                if (flake.y > height + 5) {
                    flake.y = -5;
                    flake.x = Math.random() * width;
                }

                if (flake.x < -5) flake.x = width + 5;
                if (flake.x > width + 5) flake.x = -5;

            });

            requestAnimationFrame(animateSnow);

        }

        resizeCanvas();
        animateSnow();

        window.addEventListener("resize", resizeCanvas);

    }


    // 3. PHOTO LIGHTBOX

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeLightbox = document.getElementById("closeLightbox");

    const photos = document.querySelectorAll(".float-card img");

    photos.forEach(img => {

        img.addEventListener("click", () => {

            if (!lightbox || !lightboxImage) return;

            lightboxImage.src = img.src;

            lightbox.classList.add("active");

        });

        img.addEventListener("error", () => {

            console.error("Image not found:", img.src);

        });

    });

    function closePhoto() {

        if (lightbox) {
            lightbox.classList.remove("active");
        }

    }

    if (closeLightbox) {
        closeLightbox.addEventListener("click", closePhoto);
    }

    if (lightbox) {

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closePhoto();
            }

        });

    }


    // 4. GIFT POPUP

    const giftBoxes = document.querySelectorAll(".gift-box");

    const giftPopup = document.getElementById("giftPopup");

    const popupTitle = document.getElementById("popupTitle");

    const popupText = document.getElementById("popupText");

    const popupEmoji = document.getElementById("popupEmoji");

    const popupClose = document.getElementById("popupClose");

    const popupOkay = document.getElementById("popupOkay");

    const giftEmojis = ["🎁", "🎀", "💝", "🎄"];

    function closeGiftPopup() {

        if (giftPopup) {
            giftPopup.classList.remove("active");
        }

    }

    giftBoxes.forEach((gift, index) => {

        gift.addEventListener("click", () => {

            if (!giftPopup || !popupText) return;

            popupTitle.textContent =
                gift.dataset.title || "A gift for you";

            popupText.textContent =
                gift.dataset.message || "You deserve happiness and peace. ❤️";

            popupEmoji.textContent =
                giftEmojis[index % giftEmojis.length];

            giftPopup.classList.add("active");

        });

    });

    if (popupClose) {
        popupClose.addEventListener("click", closeGiftPopup);
    }

    if (popupOkay) {
        popupOkay.addEventListener("click", closeGiftPopup);
    }

    if (giftPopup) {

        giftPopup.addEventListener("click", event => {

            if (event.target === giftPopup) {
                closeGiftPopup();
            }

        });

    }


    // 5. ESCAPE KEY

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closePhoto();
            closeGiftPopup();

        }

    });


    // 6. DEBUG MESSAGE

    console.log("❤️ Maaluu's Christmas website is ready!");

});
