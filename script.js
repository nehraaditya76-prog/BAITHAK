// ==========================================================
// BAITHAK GLASS UI ANIMATIONS
// ==========================================================


// ----------------------------------------------------------
// HERO ENTRANCE
// ----------------------------------------------------------

window.addEventListener("load", () => {

    if (typeof gsap === "undefined") return;

    const timeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    timeline.from(".hero h1", {
        opacity: 0,
        y: 45,
        duration: 0.8
    });

    timeline.from(".hero .lede", {
        opacity: 0,
        y: 25,
        duration: 0.6
    }, "-=0.45");

    timeline.from(".hero-badges .pill", {
        opacity: 0,
        y: 18,
        stagger: 0.08,
        duration: 0.45
    }, "-=0.35");

    timeline.from(".cta-row button", {
        opacity: 0,
        y: 18,
        stagger: 0.10,
        duration: 0.45
    }, "-=0.25");

    timeline.from(".hero-art", {
        opacity: 0,
        x: 60,
        rotateY: -12,
        duration: 0.9
    }, "-=0.75");

});


// ----------------------------------------------------------
// BUTTER-SMOOTH POINTER TILT (single RAF loop)
// ----------------------------------------------------------

const finePointer = window.matchMedia("(pointer: fine)");
let activeTilt = null;
let tiltX = 0;
let tiltY = 0;
let tiltFrame = 0;

function queueTilt(element, clientX, clientY, maxTilt, lift, scale, perspective) {
    if (!finePointer.matches) return;
    activeTilt = { element, clientX, clientY, maxTilt, lift, scale, perspective };
    if (tiltFrame) return;
    tiltFrame = requestAnimationFrame(() => {
        tiltFrame = 0;
        if (!activeTilt) return;
        const { element: el, clientX: x, clientY: y, maxTilt: max, lift: up, scale: sc, perspective: p } = activeTilt;
        const rect = el.getBoundingClientRect();
        tiltY = ((x - rect.left) / rect.width - 0.5) * max;
        tiltX = -((y - rect.top) / rect.height - 0.5) * max;
        el.style.transform = `perspective(${p}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate3d(0,${up}px,0) scale(${sc})`;
    });
}

function resetTilt(el, perspective = 800) {
    el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translate3d(0,0,0) scale(1)`;
}

const heroArt = document.querySelector(".hero-art");
if (heroArt && finePointer.matches) {
    heroArt.addEventListener("pointermove", e => queueTilt(heroArt, e.clientX, e.clientY, 12, -4, 1, 900), { passive: true });
    heroArt.addEventListener("pointerleave", () => resetTilt(heroArt, 900), { passive: true });
}

function activateCardTilt() {
    if (!finePointer.matches || window.innerWidth < 860) return;
    document.querySelectorAll(".card").forEach(card => {
        if (card.dataset.tiltReady) return;
        card.dataset.tiltReady = "true";
        card.addEventListener("pointermove", e => queueTilt(card, e.clientX, e.clientY, 8, -7, 1.015, 800), { passive: true });
        card.addEventListener("pointerleave", () => resetTilt(card, 800), { passive: true });
    });
}

requestAnimationFrame(() => requestAnimationFrame(activateCardTilt));

// ----------------------------------------------------------
// SCROLL REVEAL
// ----------------------------------------------------------

const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target
                        .classList
                        .add(
                            "reveal-visible"
                        );

                    revealObserver
                        .unobserve(
                            entry.target
                        );

                }

            });

        },

        {
            threshold: 0.08,
            rootMargin:
                "0px 0px -40px 0px"
        }

    );


setTimeout(() => {

    document
        .querySelectorAll(
            ".section-block"
        )
        .forEach(section => {

            revealObserver
                .observe(section);

        });

}, 400);


// ----------------------------------------------------------
// CARD STAGGER WITH GSAP
// ----------------------------------------------------------

window.addEventListener(
    "load",
    () => {

        if (
            typeof gsap === "undefined" ||
            typeof ScrollTrigger === "undefined"
        ) return;


        gsap.registerPlugin(
            ScrollTrigger
        );


        document
            .querySelectorAll(
                ".section-block"
            )
            .forEach(section => {

                const cards =
                    section.querySelectorAll(
                        ".card"
                    );


                gsap.from(
                    cards,
                    {

                        opacity: 0,

                        y: 30,

                        scale: 0.97,

                        duration: 0.55,

                        stagger: 0.06,

                        ease:
                            "power2.out",

                        scrollTrigger: {

                            trigger:
                                section,

                            start:
                                "top 82%",

                            once:
                                true

                        }

                    }
                );

            });

    }
);


// ----------------------------------------------------------
// CART BUTTON EXTRA FEEDBACK
// ----------------------------------------------------------

document.addEventListener(
    "click",
    event => {

        if (
            event.target
                .closest(
                    ".add-btn"
                )
        ) {

            const cart =
                document.querySelector(
                    ".cart-btn"
                );


            if (
                cart &&
                typeof gsap !==
                "undefined"
            ) {

                gsap.fromTo(
                    cart,

                    {
                        scale: 1
                    },

                    {

                        scale: 1.13,

                        duration: 0.14,

                        yoyo: true,

                        repeat: 1,

                        ease:
                            "power2.out"

                    }

                );

            }

        }

    }
);

// ----------------------------------------------------------
// FEEDBACK + 200 CLEARLY LABELLED SAMPLE REVIEWS
// ----------------------------------------------------------
(() => {
  const form = document.getElementById('feedbackForm');
  if (!form) return;
  const stars = [...document.querySelectorAll('#starPicker button')];
  const list = document.getElementById('reviewsList');
  const status = document.getElementById('feedbackStatus');
  let rating = 5;
  let visibleSamples = 12;
  const key = 'baithak-reviews-v2';
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const names = ['Aarav','Meera','Kabir','Anaya','Vihaan','Ishita','Arjun','Riya','Dev','Tara','Reyansh','Naina','Vivaan','Aditi','Krish','Myra','Rohan','Sana','Advik','Kiara'];
  const lines = [
    'The chai presentation feels wonderfully premium and the ambience is beautiful.',
    'Loved the glassy interiors, warm service and the masala chai pairing.',
    'A polished cafe experience with nostalgic flavours and a relaxed adda mood.',
    'The coffee was rich, the snacks were crisp and the presentation felt luxurious.',
    'Beautiful atmosphere for a long conversation over chai and bakery favourites.',
    'The Baithak specials feel thoughtfully curated and the service experience is elegant.',
    'A very memorable cafe concept — classic comfort food with a premium presentation.',
    'The kulhad chai and snack selection made the evening feel special.',
    'Smooth ordering experience, attractive design and a genuinely inviting menu.',
    'Loved the balance of old-cafe character and modern premium styling.'
  ];
  const sampleReviews = Array.from({length:200}, (_,i) => ({
    name: names[i % names.length] + ' ' + String.fromCharCode(65 + (i % 26)) + '.',
    text: lines[(i * 7) % lines.length],
    rating: i % 11 === 0 ? 4 : 5,
    sample: true
  }));
  const paintStars = () => stars.forEach(b => b.classList.toggle('active', Number(b.dataset.rating) <= rating));
  const load = () => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };
  const cardHTML = r => `<article class="review-card ${r.sample?'sample-review':''}"><div class="review-top"><span class="review-name">${safe(r.name)}</span><span class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div><p>${safe(r.text)}</p>${r.sample?'<span class="sample-badge">Sample review</span>':''}</article>`;
  const render = () => {
    const real = load().slice().reverse();
    const samples = sampleReviews.slice(0, visibleSamples);
    list.innerHTML = `<div class="reviews-toolbar"><span>${real.length} local review${real.length===1?'':'s'} · 200 sample reviews</span>${visibleSamples<200?'<button type="button" class="reviews-more" id="reviewsMore">Show more samples</button>':''}</div>` + real.map(cardHTML).join('') + samples.map(cardHTML).join('');
    const more = document.getElementById('reviewsMore');
    if(more) more.addEventListener('click', () => { visibleSamples = Math.min(200, visibleSamples + 20); render(); });
  };
  stars.forEach(b => b.addEventListener('click', () => { rating = Number(b.dataset.rating); paintStars(); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('reviewName').value.trim();
    const text = document.getElementById('reviewText').value.trim();
    if (!name || !text) return;
    const reviews = load();
    reviews.push({name, text, rating, at: Date.now(), sample:false});
    localStorage.setItem(key, JSON.stringify(reviews.slice(-50)));
    form.reset(); rating = 5; paintStars(); render();
    status.textContent = 'Thank you — your review was saved on this device.';
    setTimeout(() => status.textContent = '', 3500);
  });
  paintStars(); render();
})();
