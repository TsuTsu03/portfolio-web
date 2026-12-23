import { forge, type Bitmap } from "./sprites";

/**
 * The night landscape behind every page: four tones on a coarse canvas, shaded
 * with a 4x4 Bayer matrix. Scrolling tilts the camera up into the sky and back
 * down at the end of the page.
 */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dither = (x: number, y: number, level: number) => level * 16 > BAYER[(y & 3) * 4 + (x & 3)] + 0.5;

/** Seeded, so the same sky returns on every page. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FRAME = 90; // ms, so motion lands in visible steps
const LAND = 84; // landscape height in art pixels
const PEAK = 66; // the tallest summit in it
const LOW = LAND - 13; // dropped this far, only a strip of ground is left
const SPARE = 24; // extra width that lets layers slide without showing an edge

/**
 * How far the landscape has dropped below the bottom edge. It falls away as the
 * page scrolls, returns at the end, and starts lower on a short screen, where
 * only `room` art pixels are free under the opening copy.
 */
export function drop(scroll: number, end: number, room: number, pace: number) {
  return Math.round(Math.max(0, Math.min(LOW, Math.max(scroll * pace, PEAK - room), (end - scroll) * pace)));
}

type Spark = { x: number; y: number; vx: number; vy: number; life: number };

export function startWorld(canvas: HTMLCanvasElement) {
  const root = document.documentElement;
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  const stage = canvas.parentElement!;
  const home = canvas.hasAttribute("data-home");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  let scale = 4, W = 0, H = 0, column = 0, width = 0, height = 0;
  let tones = ["", "", "", ""];
  let layers: { image: HTMLCanvasElement; depth: number }[] = [];
  let moon: HTMLCanvasElement | undefined;
  let clouds: { image: HTMLCanvasElement; x: number; y: number; speed: number }[] = [];
  let stars: { x: number; y: number; big: boolean; phase: number }[] = [];
  let flies: { x: number; y: number; phase: number }[] = [];
  let sparks: Spark[] = [];
  let tick = 0, last = 0, queued = false, dirty = true, pointer = 0;

  const moving = () => root.dataset.sky === "running" && !calm.matches && !document.hidden;

  function surface(width: number, height: number) {
    const image = document.createElement("canvas");
    image.width = width;
    image.height = height;
    const g = image.getContext("2d")!;
    const dot = (x: number, y: number, tone: number, w = 1, h = 1) => {
      g.fillStyle = tones[tone];
      g.fillRect(x, y, w, h);
    };
    return { image, dot };
  }

  /** A stepped skyline built from a few waves. */
  function skyline(seed: number, base: number, waves: [number, number][]) {
    const random = seeded(seed);
    const phases = waves.map(() => random() * 6.28);
    return (x: number) => {
      const wide = Math.floor(x / 2) * 2;
      const height = waves.reduce((sum, [size, length], i) => sum + size * Math.abs(Math.sin(wide / length + phases[i])), base);
      return Math.round(height / 2) * 2;
    };
  }

  function mountains() {
    const { image, dot } = surface(W + SPARE, LAND);
    const height = skyline(11, 20, [[26, 47], [14, 19], [5, 7]]);
    for (let x = 0; x < image.width; x++) {
      const top = LAND - height(x);
      const lit = height(x + 3) < height(x - 1); // slopes that face the moon
      for (let y = Math.max(0, top); y < LAND; y++) {
        const depth = y - top;
        const snow = height(x) > 50 && depth < 7 + (x % 5);
        if (snow) dot(x, y, dither(x, y, 0.9 - depth * 0.09) ? (lit ? 3 : 2) : lit ? 2 : 1);
        else if (depth < 2) dot(x, y, lit ? 2 : 1);
        else dot(x, y, dither(x, y, (lit ? 0.85 : 0.45) - depth / 90) ? 1 : 0);
      }
    }
    return image;
  }

  function hills() {
    const { image, dot } = surface(W + SPARE, LAND);
    const random = seeded(5);
    const height = skyline(29, 12, [[12, 61], [5, 23]]);
    const pine = (x: number, base: number, size: number) => {
      for (let row = 0; row < size; row++) {
        const half = Math.floor(((row % 5) + row * 0.75) / 2.4);
        dot(x - half, base - size + row, 1, half * 2 + 1);
      }
      dot(x, base, 1, 1, 3);
    };
    for (let x = 2; x < image.width; x += 5 + Math.floor(random() * 9)) pine(x, LAND - height(x) + 2, 9 + Math.floor(random() * 7));
    for (let x = 0; x < image.width; x++) {
      const top = LAND - height(x);
      dot(x, top, 1);
      for (let y = top + 1; y < LAND; y++) dot(x, y, dither(x, y, 0.4 - (y - top) / 40) ? 1 : 0);
    }
    return image;
  }

  /** The nearest ground, with the workshop on it. */
  function foreground() {
    const { image, dot } = surface(W + SPARE, LAND);
    const random = seeded(17);
    const clear = shopX() - 6;
    const base = LAND - 9;
    for (let x = 1; x < image.width; x += 6 + Math.floor(random() * 15)) {
      if (x > clear && x < clear + 44) continue;
      const size = 12 + Math.floor(random() * 15);
      for (let row = 0; row < size; row++) {
        const half = Math.floor(((row % 5) + row * 0.75) / 2.4);
        dot(x - half, base - size + row, 0, half * 2 + 1);
        // Moonlight catches the tip of each tier of branches.
        const tip = row % 5 === 4 || row === size - 1;
        dot(x + half - (tip ? 1 : 0), base - size + row, tip ? 2 : 1, tip ? 2 : 1);
        if (tip) dot(x - half, base - size + row, 1, 2);
      }
      dot(x, base, 1, 1, 2);
    }
    for (let x = 0; x < image.width; x++) {
      const top = base + (Math.floor(x / 7) % 3 === 0 ? 0 : 1);
      dot(x, top, 2);
      for (let y = top + 1; y < LAND; y++) dot(x, y, dither(x, y, 0.55 - (y - top) / 16) ? 1 : 0);
    }
    stamp(dot, forge, shopX(), base - forge.length + 1);
    return image;
  }

  const shopX = () => Math.round(Math.max(6, W / 2 - column) + (W > 200 ? 96 : 6)) + SPARE / 2;

  function stamp(dot: (x: number, y: number, tone: number) => void, bitmap: Bitmap, left: number, top: number) {
    const key: Record<string, number> = { "#": 0, "=": 1, "-": 2, o: 3 };
    bitmap.forEach((row, y) => [...row].forEach((pixel, x) => pixel in key && dot(left + x, top + y, key[pixel])));
  }

  function fullMoon(radius: number) {
    const { image, dot } = surface(radius * 2 + 1, radius * 2 + 1);
    const craters = [[-0.35, -0.2, 0.24], [0.2, 0.32, 0.3], [0.38, -0.42, 0.15], [-0.42, 0.45, 0.13], [0.02, -0.62, 0.1]];
    for (let py = -radius; py <= radius; py++) {
      for (let px = -radius; px <= radius; px++) {
        const x = px / radius, y = py / radius, distance = x * x + y * y;
        if (distance > 1) continue;
        let light = 0.62 * Math.sqrt(1 - distance) + 0.5 * x - 0.32 * y + 0.3;
        for (const [cx, cy, size] of craters) {
          const inside = Math.hypot(x - cx, y - cy) / size;
          if (inside < 1) light -= 0.3 * (1 - inside * 0.5);
        }
        const step = Math.min(2.99, Math.max(0, light * 2.7));
        const tone = Math.floor(step);
        dot(px + radius, py + radius, tone + (dither(px + 64, py + 64, step - tone) ? 1 : 0));
      }
    }
    return image;
  }

  function cloud(width: number, seed: number) {
    const height = Math.round(width / 4);
    const { image, dot } = surface(width, height);
    const random = seeded(seed);
    const puffs = Array.from({ length: 5 }, (_, i) => ({ x: width * (0.18 + 0.16 * i), r: height * (0.45 + random() * 0.45) }));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const inside = puffs.some((puff) => ((x - puff.x) / 1.7) ** 2 + (height - y) ** 2 < puff.r ** 2);
        if (inside && dither(x, y, 0.95 - (y / height) * 0.75)) dot(x, y, 1);
      }
    }
    return image;
  }

  function build() {
    const style = getComputedStyle(root);
    tones = ["--ink", "--tone-1", "--tone-2", "--text"].map((name) => style.getPropertyValue(name).trim());
    scale = innerWidth < 700 ? 3 : 4;
    width = innerWidth;
    height = stage.clientHeight;
    W = canvas.width = Math.ceil(width / scale);
    H = canvas.height = Math.ceil(height / scale);
    canvas.style.width = `${W * scale}px`;
    const gutter = Math.min(96, Math.max(20, innerWidth * 0.06));
    column = Math.min(innerWidth - gutter * 2, 1160) / 2 / scale + 4;
    layers = [{ image: mountains(), depth: 4 }, { image: hills(), depth: 9 }, { image: foreground(), depth: 16 }];
    moon = fullMoon(home ? 27 : 17);
    clouds = [[62, 3, 0.1, 0.012], [44, 8, 0.2, 0.02], [78, 14, 0.3, 0.008]].map(([width, seed, y, speed]) => ({
      image: cloud(width, seed), x: seeded(seed)() * W, y, speed,
    }));
    const random = seeded(3);
    stars = Array.from({ length: Math.round((W * H) / 520) }, () => ({ x: Math.floor(random() * W), y: Math.floor(random() * H), big: random() > 0.8, phase: Math.floor(random() * 60) }));
    flies = Array.from({ length: Math.round(W / 26) }, () => ({ x: random() * W, y: 8 + random() * 26, phase: random() * 40 }));
    dirty = true;
  }

  /** The canvas hangs from the bottom edge, so its top can sit above the visible page. */
  const artY = (y: number) => H - (innerHeight - y) / scale;

  function fallen() {
    if (!home) return LOW;
    const copy = document.querySelector(".intro-actions")!.getBoundingClientRect().bottom + scrollY;
    return drop(scrollY, root.scrollHeight - innerHeight, (innerHeight - copy) / scale, (calm.matches ? 1 : 0.42) / scale);
  }

  function moonSpot() {
    const machine = home && document.querySelector(".machine")?.getBoundingClientRect();
    if (machine) return { x: (machine.right - machine.width * 0.16) / scale, y: artY(machine.top + machine.height * 0.18) };
    return { x: W - (W / 2 - column) * 0.4, y: H * 0.26 };
  }

  function draw() {
    ctx.fillStyle = tones[0];
    ctx.fillRect(0, 0, W, H);
    const down = fallen();
    const spot = moonSpot();
    // Phones have no open sky beside the copy, so clouds and meteors stay around the computer.
    const phone = scale === 3;
    const lift = Math.round(scrollY * (calm.matches ? 0 : 0.03));

    for (const star of stars) {
      const y = (((star.y - lift) % H) + H) % H;
      const behindText = Math.abs(star.x - W / 2) < column;
      // Copy sits on a clear sky; narrow screens keep a few faint stars behind it.
      if (behindText && (down > 20 || star.x < W / 2) && !(phone && star.big)) continue;
      const beat = (tick + star.phase) % 60;
      const tone = behindText ? 1 : beat < 6 ? 3 : beat < 12 ? 2 : star.big ? 2 : 1;
      ctx.fillStyle = tones[tone];
      ctx.fillRect(star.x, y, 1, 1);
      if (star.big && !behindText && beat < 9) {
        const arm = beat < 5 ? 2 : 1;
        ctx.fillRect(star.x - arm, y, arm * 2 + 1, 1);
        ctx.fillRect(star.x, y - arm, 1, arm * 2 + 1);
      }
    }

    // Inner pages show the moon only where the margin can hold it clear of the text.
    if (moon && (home || W / 2 - column > 28)) {
      ctx.drawImage(moon, Math.round(spot.x - moon.width / 2 - pointer), Math.round(spot.y - moon.height / 2));
    }

    for (const item of home ? clouds : []) {
      const span = W + item.image.width;
      const x = (item.x + tick * item.speed * 4) % span;
      const y = phone ? spot.y - 20 + item.y * 60 : item.y * H - (scrollY * 0.6) / scale;
      ctx.drawImage(item.image, Math.floor(x) - item.image.width, Math.round(y));
    }

    // One meteor at a time, on a long loop.
    const flight = tick % 130;
    if (flight < 18 && (home || !phone)) {
      const lane = Math.floor(tick / 130) % 3;
      const x = Math.round(W * [0.98, 0.3, 0.7][lane]) - flight * 5, y = Math.round(phone ? spot.y - 20 + lane * 8 : H * [0.12, 0.05, 0.3][lane]) + flight * 2;
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = tones[i < 2 ? 3 : i < 5 ? 2 : 1];
        ctx.fillRect(x + i * 3, y - Math.floor(i * 1.2), i < 2 ? 2 : 3, 1);
      }
    }

    const ground = H - LAND + down;
    for (const { image, depth } of layers) {
      const slide = Math.round(pointer * (depth / 8)) - SPARE / 2;
      // Nearer layers fall away sooner, which reads as distance.
      ctx.drawImage(image, slide, ground + Math.round(Math.min(down, 40) * (depth / 60)));
    }

    const front = layers[2];
    const shop = { x: shopX() - SPARE / 2 + Math.round(pointer * (front.depth / 8)), y: ground + LAND - 9 - forge.length + 1 + Math.round(Math.min(down, 40) * (front.depth / 60)) };
    // Firelight in the window and door flickers between the two light tones.
    if (tick % 11 < 3) {
      ctx.fillStyle = tones[2];
      ctx.fillRect(shop.x + 13, shop.y + 10, 4, 2);
      ctx.fillRect(shop.x + 13, shop.y + 13, 4, 2);
    }
    if (moving() && down < 50 && tick % 5 === 0) sparks.push({ x: shop.x + 20, y: shop.y - 1, vx: Math.random() * 0.9 - 0.2, vy: -0.9 - Math.random() * 0.6, life: 16 });

    for (const fly of flies) {
      if ((tick + fly.phase) % 40 > 12) continue;
      ctx.fillStyle = tones[3];
      ctx.fillRect(Math.round(fly.x + Math.sin((tick + fly.phase) / 14) * 5), H - Math.round(fly.y) + down, 1, 1);
    }

    for (const spark of sparks) {
      ctx.fillStyle = tones[spark.life > 9 ? 3 : spark.life > 4 ? 2 : 1];
      ctx.fillRect(Math.round(spark.x), Math.round(spark.y), 1, 1);
    }
  }

  function advance() {
    tick++;
    for (const spark of sparks) {
      spark.x += spark.vx;
      spark.y += spark.vy;
      spark.vy += 0.07;
      spark.life--;
    }
    sparks = sparks.filter((spark) => spark.life > 0);
  }

  function frame(now: number) {
    queued = false;
    const run = moving();
    if (run && now - last >= FRAME) {
      last = now;
      advance();
      dirty = true;
    }
    if (dirty) {
      dirty = false;
      draw();
    }
    if (run) queue();
  }
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  }
  const redraw = () => { dirty = true; queue(); };

  build();
  draw();
  queue();
  addEventListener("resize", () => {
    // The stage is as tall as the largest viewport, so a sliding mobile toolbar never rebuilds it.
    if (innerWidth !== width || stage.clientHeight !== height) build();
    redraw();
  });
  addEventListener("scroll", redraw, { passive: true });
  addEventListener("load", redraw);
  document.addEventListener("visibilitychange", redraw);
  calm.addEventListener("change", redraw);
  new MutationObserver((changes) => {
    if (changes.some((change) => change.attributeName === "data-theme")) { build(); draw(); }
    redraw();
  }).observe(root, { attributeFilter: ["data-theme", "data-sky"] });
  addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !moving()) return;
    pointer = Math.round((0.5 - event.clientX / innerWidth) * 6);
  }, { passive: true });
  addEventListener("pointerdown", (event) => {
    if (!moving()) return;
    for (let i = 0; i < 14; i++) {
      sparks.push({ x: event.clientX / scale, y: artY(event.clientY), vx: (Math.random() - 0.5) * 3, vy: -Math.random() * 2.2, life: 8 + Math.floor(Math.random() * 9) });
    }
  }, { passive: true });
}
