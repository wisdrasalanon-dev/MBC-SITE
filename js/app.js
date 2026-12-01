/**
 * ==============================================================================
 * RESTAURANT LE TERANGA - LOGIQUE JAVASCRIPT PRINCIPALE
 * Haie Vive, Cotonou (Bénin)
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // Données centralisées
  const DATA = window.SITE_DATA;
  if (!DATA) {
    console.warn("SITE_DATA introuvable, utilisation des valeurs par défaut.");
    return;
  }

  /* ----------------------------------------------------------------------------
   * 1. GESTION DES HEURES D'OUVERTURE EN TEMPS RÉEL (Fuseau Cotonou UTC+1)
   * Horaires : Tous les jours de 9h00 à 1h00 du matin
   * ---------------------------------------------------------------------------- */
  function updateOpeningStatus() {
    // Calcul de l'heure actuelle à Cotonou (UTC+1)
    const now = new Date();
    const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
    const cotonouTime = new Date(utcTime + 3600000 * 1); // UTC + 1 heure

    const currentHour = cotonouTime.getHours();
    const currentMinute = cotonouTime.getMinutes();

    // Ouvert de 9h00 à 23h59 OU de 00h00 à 01h00 (après minuit)
    let isOpen = false;
    let statusText = "";

    if (currentHour >= 9 && currentHour < 24) {
      isOpen = true;
      statusText = "Ouvert maintenant • Jusqu'à 1h du matin";
    } else if (currentHour >= 0 && currentHour < 1) {
      // Entre minuit et 1h00 du matin
      isOpen = true;
      statusText = "Ouvert maintenant • Ferme à 1h00";
    } else {
      // Entre 1h00 et 8h59 du matin
      isOpen = false;
      statusText = "Actuellement fermé • Ouvre à 9h00";
    }

    // Mise à jour de tous les badges du site
    const badges = document.querySelectorAll(".js-live-status");
    badges.forEach((badge) => {
      const dot = badge.querySelector(".status-dot");
      const text = badge.querySelector(".status-text");

      badge.classList.toggle("closed", !isOpen);
      badge.classList.toggle("open", isOpen);

      if (dot) {
        dot.className = "status-dot " + (isOpen ? "open" : "closed");
      }
      if (text) {
        text.textContent = statusText;
      }
    });
  }

  updateOpeningStatus();
  setInterval(updateOpeningStatus, 60000); // Mise à jour toutes les minutes

  /* ----------------------------------------------------------------------------
   * 2. HEADER SCROLL & NAVIGATION MOBILE
   * ---------------------------------------------------------------------------- */
  const header = document.querySelector(".site-header");
  const mobileToggle = document.querySelector(".mobile-menu-toggle");
  const mobilePanel = document.querySelector(".mobile-nav-panel");
  const mobileClose = document.querySelector(".mobile-nav-close");
  const mobileLinks = document.querySelectorAll(".mobile-nav-list a");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  });

  if (mobileToggle && mobilePanel) {
    mobileToggle.addEventListener("click", () => {
      mobilePanel.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  }

  function closeMobileNav() {
    mobilePanel?.classList.remove("open");
    document.body.style.overflow = "";
  }

  mobileClose?.addEventListener("click", closeMobileNav);
  mobileLinks.forEach((link) => link.addEventListener("click", closeMobileNav));

  /* ----------------------------------------------------------------------------
   * 3. INITIALISATION DU SÉLECTEUR DE PLATS DANS LE FORMULAIRE DE COMMANDE
   * ---------------------------------------------------------------------------- */
  const orderDishesContainer = document.getElementById("order-dishes-list");

  if (orderDishesContainer && DATA.specialties) {
    orderDishesContainer.innerHTML = "";

    DATA.specialties.forEach((dish) => {
      const row = document.createElement("div");
      row.className = "order-dish-row";
      row.dataset.dishId = dish.id;
      row.dataset.dishName = dish.name;
      row.dataset.dishPrice = dish.price;

      row.innerHTML = `
        <label class="dish-check-wrap">
          <input type="checkbox" class="dish-checkbox" id="check-${dish.id}" />
          <div class="dish-info-label">
            <span class="dish-info-name">${dish.name}</span>
            <span class="dish-info-price">${dish.priceFormatted}</span>
          </div>
        </label>
        <div class="dish-qty-control">
          <button type="button" class="qty-btn btn-minus" aria-label="Diminuer">-</button>
          <span class="qty-display">1</span>
          <button type="button" class="qty-btn btn-plus" aria-label="Augmenter">+</button>
        </div>
      `;

      const checkbox = row.querySelector(".dish-checkbox");
      const btnMinus = row.querySelector(".btn-minus");
      const btnPlus = row.querySelector(".btn-plus");
      const qtyDisplay = row.querySelector(".qty-display");

      let qty = 1;

      btnPlus.addEventListener("click", () => {
        qty++;
        qtyDisplay.textContent = qty;
        checkbox.checked = true;
      });

      btnMinus.addEventListener("click", () => {
        if (qty > 1) {
          qty--;
          qtyDisplay.textContent = qty;
        } else {
          checkbox.checked = false;
        }
      });

      checkbox.addEventListener("change", () => {
        if (!checkbox.checked) {
          qty = 1;
          qtyDisplay.textContent = qty;
        }
      });

      orderDishesContainer.appendChild(row);
    });
  }

  /* ----------------------------------------------------------------------------
   * 4. BOUTON « COMMANDER CE PLAT » DEPUIS LES CARTES SPÉCIALITÉS
   * Active l'onglet Commande, coche le plat et fait défiler la page
   * ---------------------------------------------------------------------------- */
  const orderSingleButtons = document.querySelectorAll(".js-quick-order-dish");
  orderSingleButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const dishId = btn.dataset.dishId;

      // Basculer sur l'onglet commande
      switchBookingTab("commander");

      // Cocher le plat et scroll
      const checkbox = document.getElementById(`check-${dishId}`);
      if (checkbox) {
        checkbox.checked = true;
        const row = checkbox.closest(".order-dish-row");
        if (row) {
          row.style.borderColor = "var(--color-gold)";
          setTimeout(() => {
            row.style.borderColor = "";
          }, 1500);
        }
      }

      const bookingSection = document.getElementById("reserver-commander");
      bookingSection?.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ----------------------------------------------------------------------------
   * 5. GESTION DES ONGLETS « RÉSERVER » / « COMMANDER »
   * ---------------------------------------------------------------------------- */
  const tabTriggers = document.querySelectorAll(".booking-tab-trigger");
  const tabPanes = document.querySelectorAll(".tab-pane");

  function switchBookingTab(tabName) {
    tabTriggers.forEach((btn) => {
      if (btn.dataset.tab === tabName) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    tabPanes.forEach((pane) => {
      if (pane.id === `tab-${tabName}`) {
        pane.classList.add("active");
      } else {
        pane.classList.remove("active");
      }
    });
  }

  tabTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      switchBookingTab(trigger.dataset.tab);
    });
  });

  // Gestion de l'affichage du champ d'adresse selon le mode de commande
  const deliveryRadios = document.querySelectorAll('input[name="order-mode"]');
  const addressGroup = document.getElementById("group-order-address");
  const addressInput = document.getElementById("order-address");

  deliveryRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.value === "Livraison") {
        if (addressGroup) addressGroup.style.display = "flex";
        if (addressInput) addressInput.required = true;
      } else {
        if (addressGroup) addressGroup.style.display = "none";
        if (addressInput) addressInput.required = false;
      }
    });
  });

  // Initialisation de la date minimale de réservation (aujourd'hui)
  const dateInput = document.getElementById("res-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    if (!dateInput.value) {
      dateInput.value = today;
    }
  }

  /* ----------------------------------------------------------------------------
   * 6. ENVOI DE RÉSERVATION VIA WHATSAPP (Format strict demandé)
   * ---------------------------------------------------------------------------- */
  const reservationForm = document.getElementById("form-reservation");
  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nom = document.getElementById("res-nom")?.value.trim();
      const tel = document.getElementById("res-tel")?.value.trim();
      const date = document.getElementById("res-date")?.value.trim();
      const heure = document.getElementById("res-heure")?.value.trim();
      const nb = document.getElementById("res-personnes")?.value.trim();
      const emplacement = document.getElementById("res-emplacement")?.value.trim();
      const occasion = document.getElementById("res-occasion")?.value.trim();
      const demande = document.getElementById("res-demande")?.value.trim() || "Aucune";

      if (!nom || !tel || !date || !heure || !nb) {
        alert("Veuillez renseigner tous les champs obligatoires (nom, téléphone, date, heure, personnes).");
        return;
      }

      // Format strict requis par le client
      const message = `Bonjour Le Teranga, je souhaite réserver une table :
• Nom : ${nom}
• Téléphone : ${tel}
• Date : ${date}
• Heure : ${heure}
• Personnes : ${nb}
• Emplacement : ${emplacement}
• Occasion : ${occasion}
• Demande : ${demande}`;

      const waUrl = `https://wa.me/${DATA.restaurant.contacts.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* ----------------------------------------------------------------------------
   * 7. ENVOI DE COMMANDE VIA WHATSAPP (Format strict demandé)
   * ---------------------------------------------------------------------------- */
  const orderForm = document.getElementById("form-commande");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nom = document.getElementById("order-nom")?.value.trim();
      const tel = document.getElementById("order-tel")?.value.trim();
      const heure = document.getElementById("order-heure")?.value.trim() || "Dès que possible";
      const remarque = document.getElementById("order-remarque")?.value.trim() || "Aucune";

      const modeRadio = document.querySelector('input[name="order-mode"]:checked');
      const mode = modeRadio ? modeRadio.value : "À emporter";
      const adresse = mode === "Livraison" ? (document.getElementById("order-address")?.value.trim() || "Non précisée") : "Sur place / À emporter";

      // Récupération des plats sélectionnés
      const selectedDishes = [];
      const rows = document.querySelectorAll("#order-dishes-list .order-dish-row");

      rows.forEach((row) => {
        const checkbox = row.querySelector(".dish-checkbox");
        if (checkbox && checkbox.checked) {
          const dishName = row.dataset.dishName;
          const qty = row.querySelector(".qty-display")?.textContent || "1";
          selectedDishes.push(`${dishName} (x${qty})`);
        }
      });

      if (!nom || !tel) {
        alert("Veuillez renseigner votre nom et votre numéro de téléphone.");
        return;
      }

      if (selectedDishes.length === 0) {
        alert("Veuillez sélectionner au moins un plat à commander.");
        return;
      }

      if (mode === "Livraison" && (!document.getElementById("order-address")?.value.trim())) {
        alert("Veuillez préciser votre adresse exacte de livraison à Cotonou.");
        return;
      }

      const platsQuantites = selectedDishes.join(", ");

      // Format strict requis par le client
      const message = `Bonjour Le Teranga, je souhaite passer commande :
• Nom : ${nom}
• Téléphone : ${tel}
• Commande : ${platsQuantites}
• Mode : ${mode}
• Adresse : ${adresse}
• Heure : ${heure}
• Remarque : ${remarque}`;

      const waUrl = `https://wa.me/${DATA.restaurant.contacts.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* ----------------------------------------------------------------------------
   * 8. FILTRAGE RAPIDE DU MENU TEXTUEL PAR CATÉGORIES
   * ---------------------------------------------------------------------------- */
  const menuTabs = document.querySelectorAll(".menu-tab-btn");
  const menuCategories = document.querySelectorAll(".menu-category-card");

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      menuTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const catId = tab.dataset.cat;
      menuCategories.forEach((card) => {
        if (catId === "all" || card.dataset.categoryId === catId) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  /* ----------------------------------------------------------------------------
   * 9. CARROUSEL DES AVIS CLIENTS (Navigation, Dots, Swipe Mobile)
   * ---------------------------------------------------------------------------- */
  const track = document.querySelector(".reviews-track");
  const slides = document.querySelectorAll(".review-slide");
  const prevBtn = document.querySelector(".carousel-btn-prev");
  const nextBtn = document.querySelector(".carousel-btn-next");
  const dotsContainer = document.querySelector(".carousel-dots");

  if (track && slides.length > 0) {
    let currentIndex = 0;
    const totalSlides = slides.length;

    // Calcul des slides visibles selon l'écran
    function getVisibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }

    function getMaxIndex() {
      return Math.max(0, totalSlides - getVisibleCount());
    }

    // Création des points de pagination
    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      const count = getMaxIndex() + 1;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("button");
        dot.className = "carousel-dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", `Aller à l'avis ${i + 1}`);
        dot.addEventListener("click", () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    function updateCarousel() {
      const slideWidthPercent = 100 / getVisibleCount();
      track.style.transform = `translateX(-${currentIndex * slideWidthPercent}%)`;

      const dots = dotsContainer?.querySelectorAll(".carousel-dot");
      dots?.forEach((d, idx) => {
        d.classList.toggle("active", idx === currentIndex);
      });
    }

    function goToSlide(index) {
      currentIndex = Math.min(Math.max(0, index), getMaxIndex());
      updateCarousel();
    }

    prevBtn?.addEventListener("click", () => {
      currentIndex = currentIndex > 0 ? currentIndex - 1 : getMaxIndex();
      updateCarousel();
    });

    nextBtn?.addEventListener("click", () => {
      currentIndex = currentIndex < getMaxIndex() ? currentIndex + 1 : 0;
      updateCarousel();
    });

    window.addEventListener("resize", () => {
      if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
      updateCarousel();
    });

    // Support Swipe Mobile
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 45) {
        // Swipe gauche -> Suivant
        nextBtn?.click();
      } else if (touchEndX - touchStartX > 45) {
        // Swipe droite -> Précédent
        prevBtn?.click();
      }
    }, { passive: true });
  }

  /* ----------------------------------------------------------------------------
   * 10. GALERIE & LIGHTBOX INTERACTIVE (Swipe, Clavier, Zoom)
   * ---------------------------------------------------------------------------- */
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCategory = document.getElementById("lightbox-cat");
  const lightboxClose = document.querySelector(".lightbox-close");
  const lightboxPrev = document.querySelector(".lightbox-nav-prev");
  const lightboxNext = document.querySelector(".lightbox-nav-next");

  let currentGalleryIndex = 0;
  const galleryList = Array.from(galleryItems);

  function openLightbox(index) {
    if (!lightboxModal) return;
    currentGalleryIndex = index;
    const item = galleryList[index];

    const imgSrc = item.dataset.imgSrc;
    const title = item.dataset.title;
    const cat = item.dataset.category;

    if (lightboxImg) {
      if (imgSrc && imgSrc !== "" && imgSrc !== "[LIEN]") {
        lightboxImg.src = imgSrc;
        lightboxImg.alt = title;
        lightboxImg.style.display = "block";
      } else {
        lightboxImg.style.display = "none";
      }
    }

    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCategory) lightboxCategory.textContent = cat;

    lightboxModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightboxModal?.classList.remove("active");
    document.body.style.overflow = "";
  }

  function nextGalleryItem() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryList.length;
    openLightbox(currentGalleryIndex);
  }

  function prevGalleryItem() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryList.length) % galleryList.length;
    openLightbox(currentGalleryIndex);
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener("click", () => openLightbox(idx));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxNext?.addEventListener("click", nextGalleryItem);
  lightboxPrev?.addEventListener("click", prevGalleryItem);

  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) {
      closeLightbox();
    }
  });

  // Clavier : Flèches et Échap
  document.addEventListener("keydown", (e) => {
    if (!lightboxModal?.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextGalleryItem();
    if (e.key === "ArrowLeft") prevGalleryItem();
  });

  // Swipe mobile dans la Lightbox
  let lbTouchStartX = 0;
  lightboxModal?.addEventListener("touchstart", (e) => {
    lbTouchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightboxModal?.addEventListener("touchend", (e) => {
    const lbTouchEndX = e.changedTouches[0].screenX;
    if (lbTouchStartX - lbTouchEndX > 50) {
      nextGalleryItem();
    } else if (lbTouchEndX - lbTouchStartX > 50) {
      prevGalleryItem();
    }
  }, { passive: true });

  /* ----------------------------------------------------------------------------
   * 11. ANIMATIONS D'APPARITION AU SCROLL (IntersectionObserver)
   * ---------------------------------------------------------------------------- */
  const animatedElements = document.querySelectorAll("[data-animate]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animated");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    animatedElements.forEach((el) => observer.observe(el));
  } else {
    animatedElements.forEach((el) => el.classList.add("animated"));
  }

  /* ----------------------------------------------------------------------------
   * 12. GESTION DES BOUTONS DE REDIRECTION VERS RÉSERVATION
   * ---------------------------------------------------------------------------- */
  const bookTriggers = document.querySelectorAll(".js-trigger-book");
  bookTriggers.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      switchBookingTab("reserver");
      const target = document.getElementById("reserver-commander");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => {
          document.getElementById("res-nom")?.focus();
        }, 500);
      }
    });
  });
});
