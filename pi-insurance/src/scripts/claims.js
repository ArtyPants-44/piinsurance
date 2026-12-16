/**
 * Claims-made timeline — plays the story in ClaimsCard.astro.
 *
 *   0.0s  2025 marker pops, "You do the work"
 *   0.8s  the marker sets off; the line draws behind it
 *   1.7s  2026: tick on the line, "Cover renews" — a beat
 *   2.2s  on to 2027
 *   3.1s  2027 lands: coral pulse, "Client complains"
 *   3.5s  the 2027 policy sweeps back, arrow first, to 2025;
 *         2026 is absorbed as it passes
 *   4.4s  "Your 2027 policy responds", the shield ticks,
 *         2025 pulses coral: covered
 *
 * Every element gets ONE animation over the whole clock, with keyframes at
 * absolute times. Two animations on the same property would fight (the
 * later one's backwards fill wins during its delay), so beats that move
 * the same element twice are segments of one keyframe list.
 *
 * All moving values are percentages or scales, so the layout stays exact
 * if the window is resized while it plays. When it finishes, the
 * animations are cancelled and the static CSS — which is the final frame —
 * takes over, so nothing is left holding inline animation state.
 */

const TOTAL = 5000;
const IO = "cubic-bezier(0.65, 0, 0.35, 1)"; // symmetric: halfway in time = halfway in distance
const OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const BACK = "cubic-bezier(0.34, 1.56, 0.64, 1)";

/* Build one animation from [time, props, easingToNext] stops. Time before
   the first stop holds that stop's values, so a track that starts by
   switching something ON (the pulses) needs an explicit OFF stop first. */
function track(el, stops) {
  const frames = [];
  const first = stops[0];
  if (first[0] > 0) frames.push({ offset: 0, ...first[1] });
  for (const [t, props, easing] of stops) {
    frames.push({ offset: t / TOTAL, ...props, ...(easing ? { easing } : {}) });
  }
  const last = stops[stops.length - 1];
  if (last[0] < TOTAL) frames.push({ offset: 1, ...last[1] });
  return el.animate(frames, { duration: TOTAL, fill: "both" });
}

const rise = (y) => ({ opacity: 0, transform: `translateY(${y}px)` });
const shown = { opacity: 1, transform: "translateY(0)" };

function choreograph(get) {
  return [
    // ---- 1. 2025 ----
    track(get("m-start"), [
      [0, { transform: "scale(0)" }, BACK],
      [460, { transform: "scale(1)" }],
    ]),
    track(get("l-start"), [
      [140, rise(10), OUT],
      [660, shown],
    ]),
    track(get("guide"), [
      [200, { opacity: 0 }, OUT],
      [900, { opacity: 1 }],
    ]),

    // ---- 2. the marker travels; the line follows it exactly ----
    track(get("head"), [
      [520, { transform: "scale(0)" }, BACK],
      [820, { transform: "scale(1)" }],
      [3060, { transform: "scale(1)" }, OUT],            // 2027 lands
      [3200, { transform: "scale(1.3)" }, BACK],
      [3460, { transform: "scale(1)" }],
    ]),
    track(get("run"), [
      [760, { transform: "translateX(-100%)" }, IO],
      [1660, { transform: "translateX(-50%)" }],
      [2160, { transform: "translateX(-50%)" }, IO],      // a beat at 2026
      [3060, { transform: "translateX(0%)" }],
    ]),
    track(get("fill"), [
      [760, { transform: "scaleX(0)" }, IO],
      [1660, { transform: "scaleX(0.5)" }],
      [2160, { transform: "scaleX(0.5)" }, IO],
      [3060, { transform: "scaleX(1)" }],
    ]),

    // ---- 3. 2026 ----
    track(get("tick"), [
      [1640, { transform: "scale(0)" }, BACK],
      [2000, { transform: "scale(1)" }],
    ]),
    track(get("l-mid"), [
      [1580, rise(10), OUT],
      [2060, shown],
      [3860, shown, IO],                                  // the policy reaches it...
      [4160, { opacity: 0, transform: "translateY(-4px)" }], // ...and covers it
    ]),

    // ---- 4. 2027 ----
    track(get("l-end"), [
      [2980, rise(10), OUT],
      [3420, shown],
    ]),
    track(get("pulse-end"), [
      [3059, { opacity: 0, transform: "scale(1)" }],
      [3060, { opacity: 0.9, transform: "scale(1)" }, OUT],
      [3800, { opacity: 0, transform: "scale(2.8)" }],
    ]),
    track(get("head-ring"), [
      [3460, { opacity: 1 }, OUT],
      [3760, { opacity: 0 }],                             // white dot on coral, as drawn
    ]),

    // ---- 5. the 2027 policy sweeps back to 2025 ----
    track(get("bar"), [
      [3460, { clipPath: "inset(0 0 0 100%)" }, IO],
      [4360, { clipPath: "inset(0 0 0 0%)" }],
    ]),
    track(get("tip-run"), [
      [3460, { transform: "translateX(100%)" }, IO],
      [4360, { transform: "translateX(0%)" }],
    ]),
    track(get("tip"), [
      [3460, { opacity: 0 }],
      [3560, { opacity: 1 }],
    ]),
    track(get("bar-text"), [
      [4100, { opacity: 0, transform: "translateX(10px)" }, OUT],
      [4560, { opacity: 1, transform: "translateX(0)" }],
    ]),
    track(get("check"), [
      [4320, { strokeDashoffset: 1 }, OUT],
      [4760, { strokeDashoffset: 0 }],
    ]),
    track(get("pulse-start"), [
      [4299, { opacity: 0, transform: "scale(1)" }],
      [4300, { opacity: 0.9, transform: "scale(1)" }, OUT],
      [5000, { opacity: 0, transform: "scale(2.8)" }],
    ]),
  ];
}

function setup(card) {
  const tl = card.querySelector("[data-claims-tl]");
  const replay = card.querySelector('[data-cm="replay"]');
  if (!tl || typeof tl.animate !== "function") return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) return; // the static final frame is the whole story

  const get = (key) => card.querySelector(`[data-cm="${key}"]`);
  let anims = [];
  let run = 0;

  const stop = () => {
    anims.forEach((a) => a.cancel());
    anims = [];
  };

  function play() {
    const id = ++run;
    stop();
    tl.classList.add("is-armed");
    replay.hidden = true;
    anims = choreograph(get);
    Promise.all(anims.map((a) => a.finished))
      .then(() => {
        if (id !== run) return;
        // Hand over to the static CSS, which is the final frame
        tl.classList.remove("is-armed");
        stop();
        replay.hidden = false;
      })
      .catch(() => {}); // cancelled by a replay
  }

  // Hidden until it's on screen; plays once, the first time most of it is visible
  tl.classList.add("is-armed");
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      setTimeout(play, 220); // let the card's own reveal settle first
    },
    { threshold: 0.6 }
  );
  io.observe(tl);

  replay.addEventListener("click", play);

  // If someone turns on reduced motion mid-way, land on the final frame
  reduce.addEventListener?.("change", (e) => {
    if (!e.matches) return;
    run++;
    stop();
    io.disconnect();
    tl.classList.remove("is-armed");
    replay.hidden = true;
  });
}

export function initClaimsTimeline() {
  document.querySelectorAll("[data-claims]").forEach(setup);
}
