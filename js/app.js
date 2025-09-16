window.onload = function () {
  const loadingTextElement = document.querySelector('.loading-text');
  const headerElement = document.querySelector('header');
  const navItems = document.querySelectorAll('header nav ul li');
  const navLogoContainer = document.querySelector('.nav-logo');

  if (!loadingTextElement) {
    console.error("Element .loading-text tidak ditemukan!");
    return;
  }

  // Clone elemen teks untuk animasi terbang
  const flyingText = loadingTextElement.cloneNode(true);
  document.body.appendChild(flyingText);

  gsap.set(flyingText, {
    position: 'fixed',
    top: '50%',
    left: '50%',
    xPercent: -50,
    yPercent: -50
  });

  

  // Bungkus tiap huruf ke span

  let tl = gsap.timeline();

  tl.fromTo(
     Array.from(loadingTextElement.querySelectorAll('span')),
    {
      opacity: 0,
      y: 20
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "back.out(1.7)"
    }
  )
  .to(".loading-screen", {
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    delay: 1,
    onComplete: () => {
      document.querySelector('.loading-screen').remove();
      document.body.style.overflow = "auto";
    }
  })
  // Animasi teks "terbang" ke navbar
  .to(flyingText, {
    top: 50,
    left: 90,
    scale: 0.5,
    opacity: 1,
    duration: 1,
    ease: "power2.inOut",
    
  }, "-=0.8")
  .to(".main-content", {
    opacity: 1,
    duration: 1,
    y: 0,
    ease: "power2.inOut"
  }, "-=0.5")
  .fromTo(headerElement, {
    y: -100,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.8")
  .fromTo(navItems, {
    opacity: 0,
    y: -20
  }, {
    opacity: 1,
    y: 0,
    duration: 0.5,
    stagger: 0.1,
    ease: "power1.out"
  }, "-=0.5");
};

 gsap.registerPlugin(ScrollTrigger);


  // Animasi untuk judul "Choose your path" dan kartu-kartu
  gsap.from(".choice-title, .card", {
    opacity: 0,
    y: 50,
    stagger: 0.2, // Memberi jeda animasi antar elemen
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".choice-screen",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

