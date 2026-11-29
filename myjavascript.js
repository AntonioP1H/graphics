// Page transitions and the image viewer.
document.addEventListener("DOMContentLoaded", () => {
    const transitionEl = document.querySelector(".transition");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transitionTime = reduceMotion ? 0 : 500;

    // Hide the transition overlay after the page has loaded.
    if (transitionEl) {
        window.setTimeout(() => {
            transitionEl.classList.remove("is-active");
        }, transitionTime);
    }

    // Only animate normal links that lead to another page on this website.
    document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;

        const anchor = event.target.closest("a");
        if (!anchor || event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (anchor.hasAttribute("download")) return;
        if (anchor.target && anchor.target !== "_self") return;
        if (anchor.relList.contains("external")) return;

        const href = anchor.getAttribute("href");
        if (!href || href.startsWith("#")) return;

        let targetUrl;
        try {
            targetUrl = new URL(href, window.location.href);
        } catch {
            return;
        }

        if (targetUrl.origin !== window.location.origin) return;
        if (targetUrl.href === window.location.href) return;

        // Let the browser navigate normally if this page has no transition overlay.
        if (!transitionEl) return;

        event.preventDefault();
        transitionEl.classList.add("is-active");
        window.setTimeout(() => {
            window.location.assign(targetUrl.href);
        }, transitionTime);
    });

    // Create the gallery image viewer only on pages that have gallery images.
    const galleryImages = document.querySelectorAll(".galleryimg img");
    if (!galleryImages.length) return;

    const modal = document.createElement("div");
    modal.className = "image-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Image viewer");
    modal.setAttribute("aria-hidden", "true");

    const closeButton = document.createElement("button");
    closeButton.className = "image-modal-close";
    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close image viewer");

    const modalImage = document.createElement("img");
    modalImage.className = "image-modal-content";
    modalImage.alt = "";

    const caption = document.createElement("p");
    caption.className = "image-modal-caption";

    modal.append(closeButton, modalImage, caption);
    document.body.appendChild(modal);

    let lastFocusedImage = null;

    const closeModal = () => {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        modalImage.removeAttribute("src");

        if (lastFocusedImage) lastFocusedImage.focus();
    };

    const openModal = (image) => {
        lastFocusedImage = image;
        modalImage.src = image.currentSrc || image.src;
        modalImage.alt = image.alt || "Gallery image";
        caption.textContent = image.alt || "";
        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeButton.focus();
    };

    galleryImages.forEach((image) => {
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", image.alt ? `Open image: ${image.alt}` : "Open gallery image");
        image.addEventListener("click", () => openModal(image));
        image.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openModal(image);
            }
        });
    });

    closeButton.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("is-open")) {
            closeModal();
        }
    });
});
