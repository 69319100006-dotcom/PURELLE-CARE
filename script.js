document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const orderModal = document.getElementById("orderModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const doneModalBtn = document.getElementById("doneModalBtn");
  const openInquiryBtn = document.getElementById("openInquiryBtn");
  const selectProductBtns = document.querySelectorAll(".select-product-btn");
  const selectedItemInput = document.getElementById("selectedItemInput");
  const orderForm = document.getElementById("orderForm");
  const modalSuccess = document.getElementById("modalSuccess");
  const successSummary = document.getElementById("successSummary");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile menu toggle
  if (menuToggle && primaryNav) {
    const closeMobileMenu = () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("open", !isExpanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });

    document.addEventListener("click", (event) => {
      const clickedInsideNav = primaryNav.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);
      if (!clickedInsideNav && !clickedToggle && primaryNav.classList.contains("open")) {
        closeMobileMenu();
      }
    });
  }

  // Header shadow & active nav state on scroll
  const updateScrollState = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }

    const scrollPosition = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= top && scrollPosition < top + height && id) {
        navLinks.forEach((link) => {
          const matches = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", matches);
        });
      }
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // Modal helpers
  const openModal = (itemText) => {
    if (!orderModal) return;
    if (itemText && selectedItemInput) {
      selectedItemInput.value = itemText;
    }
    if (orderForm && modalSuccess) {
      orderForm.hidden = false;
      modalSuccess.hidden = true;
    }
    orderModal.classList.add("open");
    orderModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!orderModal) return;
    orderModal.classList.remove("open");
    orderModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  selectProductBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.getAttribute("data-item") || "ผลิตภัณฑ์ PURELLE CARE";
      const price = btn.getAttribute("data-price") || "";
      const label = price ? `${item} - ${price}` : item;
      openModal(label);
    });
  });

  if (openInquiryBtn) {
    openInquiryBtn.addEventListener("click", () => {
      openModal("สอบถามข้อมูล / สั่งซื้อผลิตภัณฑ์ PURELLE CARE");
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (doneModalBtn) {
    doneModalBtn.addEventListener("click", closeModal);
  }

  if (orderModal) {
    orderModal.addEventListener("click", (event) => {
      if (event.target === orderModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && orderModal && orderModal.classList.contains("open")) {
      closeModal();
    }
  });

  if (orderForm && modalSuccess && successSummary) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameVal = document.getElementById("customerNameInput")?.value.trim() || "";
      const itemVal = selectedItemInput?.value.trim() || "";

      successSummary.textContent = `ขอบคุณคุณ ${nameVal} เราได้รับข้อมูลรายการ "${itemVal}" เรียบร้อยแล้ว`;
      orderForm.hidden = true;
      modalSuccess.hidden = false;
      orderForm.reset();
    });
  }
});