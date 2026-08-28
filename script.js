/* =========================================================
   SKYSENXHUB LOCAL RECREATION
   JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     MOBILE NAVIGATION
     ======================================================= */

  const menuToggle =
    document.getElementById("menuToggle");

  const mainNav =
    document.getElementById("mainNav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

      const isOpen =
        mainNav.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });


    mainNav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }


  /* =======================================================
     HEADER SHADOW ON SCROLL
     ======================================================= */

  const header =
    document.getElementById("header");

  function updateHeader() {

    if (!header) return;

    if (window.scrollY > 30) {

      header.classList.add("scrolled");

    } else {

      header.classList.remove("scrolled");

    }

  }

  window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
  );

  updateHeader();


  /* =======================================================
     SCROLL REVEAL
     ======================================================= */

  const revealElements =
    document.querySelectorAll(".reveal");

  const revealObserver =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(
              entry.target
            );

          }

        });

      },
      {
        threshold: 0.12
      }
    );


  revealElements.forEach(element => {

    revealObserver.observe(element);

  });


  /* =======================================================
     FAQ ACCORDION
     ======================================================= */

  const faqItems =
    document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {

    const question =
      item.querySelector(".faq-question");

    const answer =
      item.querySelector(".faq-answer");


    if (!question || !answer) return;


    question.addEventListener("click", () => {

      const isOpen =
        item.classList.contains("open");


      /* Close other FAQ items */

      faqItems.forEach(otherItem => {

        if (otherItem !== item) {

          otherItem.classList.remove("open");

          const otherAnswer =
            otherItem.querySelector(
              ".faq-answer"
            );

          if (otherAnswer) {

            otherAnswer.style.maxHeight = null;

          }

        }

      });


      if (isOpen) {

        item.classList.remove("open");

        answer.style.maxHeight = null;

      } else {

        item.classList.add("open");

        answer.style.maxHeight =
          answer.scrollHeight + "px";

      }

    });

  });


  /* =======================================================
     TESTIMONIAL SLIDER
     ======================================================= */

  const testimonials =
    Array.from(
      document.querySelectorAll(".testimonial")
    );

  const dots =
    Array.from(
      document.querySelectorAll(".dot")
    );

  const previousButton =
    document.getElementById(
      "prevTestimonial"
    );

  const nextButton =
    document.getElementById(
      "nextTestimonial"
    );


  let currentTestimonial = 0;


  function showTestimonial(index) {

    if (!testimonials.length) return;


    if (index < 0) {

      index =
        testimonials.length - 1;

    }

    if (index >= testimonials.length) {

      index = 0;

    }


    currentTestimonial = index;


    testimonials.forEach(
      (testimonial, testimonialIndex) => {

        testimonial.classList.toggle(
          "active",
          testimonialIndex === index
        );

      }
    );


    dots.forEach(
      (dot, dotIndex) => {

        dot.classList.toggle(
          "active",
          dotIndex === index
        );

      }
    );

  }


  if (previousButton) {

    previousButton.addEventListener(
      "click",
      () => {

        showTestimonial(
          currentTestimonial - 1
        );

      }
    );

  }


  if (nextButton) {

    nextButton.addEventListener(
      "click",
      () => {

        showTestimonial(
          currentTestimonial + 1
        );

      }
    );

  }


  dots.forEach((dot, index) => {

    dot.addEventListener(
      "click",
      () => {

        showTestimonial(index);

      }
    );

  });


  /* Automatic testimonial rotation */

  let testimonialTimer;


  function startTestimonialTimer() {

    if (testimonials.length < 2) return;

    testimonialTimer =
      setInterval(() => {

        showTestimonial(
          currentTestimonial + 1
        );

      }, 6000);

  }


  function stopTestimonialTimer() {

    if (testimonialTimer) {

      clearInterval(testimonialTimer);

    }

  }


  startTestimonialTimer();


  const testimonialSlider =
    document.querySelector(
      ".testimonial-slider"
    );


  if (testimonialSlider) {

    testimonialSlider.addEventListener(
      "mouseenter",
      stopTestimonialTimer
    );

    testimonialSlider.addEventListener(
      "mouseleave",
      startTestimonialTimer
    );

  }


  /* =======================================================
     VIDEO MODAL
     ======================================================= */

  const watchVideo =
    document.getElementById(
      "watchVideo"
    );

  const videoModal =
    document.getElementById(
      "videoModal"
    );

  const closeVideo =
    document.getElementById(
      "closeVideo"
    );

  const youtubeFrame =
    document.getElementById(
      "youtubeFrame"
    );


  /*
    Replace this YouTube URL with the actual
    SkysenxHub video URL if you have it.
  */

  const videoUrl =
    "https://www.youtube.com/embed/";


  function openVideo() {

    if (!videoModal) return;

    videoModal.classList.add("open");

    document.body.style.overflow = "hidden";


    if (youtubeFrame) {

      youtubeFrame.src =
        videoUrl;

    }

  }


  function closeVideoModal() {

    if (!videoModal) return;

    videoModal.classList.remove("open");

    document.body.style.overflow = "";


    if (youtubeFrame) {

      youtubeFrame.src = "";

    }

  }


  if (watchVideo) {

    watchVideo.addEventListener(
      "click",
      openVideo
    );

  }


  if (closeVideo) {

    closeVideo.addEventListener(
      "click",
      closeVideoModal
    );

  }


  if (videoModal) {

    videoModal.addEventListener(
      "click",
      event => {

        if (
          event.target === videoModal
        ) {

          closeVideoModal();

        }

      }
    );

  }


  document.addEventListener(
    "keydown",
    event => {

      if (event.key === "Escape") {

        closeVideoModal();

      }

    }
  );


  /* =======================================================
     SMOOTH ANCHOR LINKS
     ======================================================= */

  document
    .querySelectorAll(
      'a[href^="#"]'
    )
    .forEach(link => {

      link.addEventListener(
        "click",
        event => {

          const targetId =
            link.getAttribute("href");

          if (
            !targetId ||
            targetId === "#"
          ) {

            return;

          }


          const target =
            document.querySelector(
              targetId
            );


          if (!target) return;


          event.preventDefault();


          const headerHeight =
            header
              ? header.offsetHeight
              : 0;


          const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight -
            15;


          window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
          });

        }
      );

    });


  /* =======================================================
     CURRENT YEAR
     ======================================================= */

  const year =
    document.getElementById("year");

  if (year) {

    year.textContent =
      new Date().getFullYear();

  }


  /* =======================================================
     IMAGE FALLBACK HANDLING
     ======================================================= */

  document
    .querySelectorAll("img")
    .forEach(image => {

      image.addEventListener(
        "error",
        () => {

          /*
            The HTML already has fallback
            images through onerror.

            This prevents repeated broken
            image events from causing problems.
          */

          image.classList.add(
            "image-failed"
          );

        },
        { once: true }
      );

    });


  /* =======================================================
     INITIALIZE
     ======================================================= */

  showTestimonial(0);

});