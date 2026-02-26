"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CommerceBackbone.module.css";

type Theme =
  | "predawn"
  | "sunrise"
  | "daytime"
  | "dusk"
  | "sunset"
  | "night";

const themeGradients: Record<
  Theme,
  { bg: string; line: string; glow: string }
> = {
  predawn: {
    bg: "linear-gradient(180deg,#0b1a2b 0%,#142c4a 60%,#1b3b63 100%)",
    line: "#6ea8ff",
    glow: "#9ec5ff",
  },
  sunrise: {
    bg: "linear-gradient(180deg,#fff3c4 0%,#ffd7a8 50%,#ffb199 100%)",
    line: "#4c6fff",
    glow: "#ffb347",
  },
  daytime: {
    bg: "linear-gradient(180deg,#eaf3ff 0%,#cfe3ff 60%,#bdd8ff 100%)",
    line: "#2f6fff",
    glow: "#ffffff",
  },
  dusk: {
    bg: "linear-gradient(180deg,#dfe7f1 0%,#b8cbe2 50%,#9fb7d3 100%)",
    line: "#3a6cff",
    glow: "#ffd27a",
  },
  sunset: {
    bg: "linear-gradient(180deg,#ffe0d2 0%,#ffb199 50%,#ff7e5f 100%)",
    line: "#3a6cff",
    glow: "#ffd27a",
  },
  night: {
    bg: "linear-gradient(180deg,#0a2540 0%,#081a2e 60%,#050f1d 100%)",
    line: "#4c6fff",
    glow: "#9ec5ff",
  },
};

export default function CommerceBackbone() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [theme, setTheme] = useState<Theme>("dusk");
  const [playing, setPlaying] = useState(true);
  const [open, setOpen] = useState(false);

 useEffect(() => {
  const canvas = canvasRef.current!;
  const ctx = canvas.getContext("2d")!;

  let frame: number;
  let t = 0;

  let mouseX = 0;
  let mouseY = 0;
  let hovering = false;

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  resize();
  window.addEventListener("resize", resize);

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    hovering = true;
  });

  canvas.addEventListener("mouseleave", () => {
    hovering = false;
  });

  const lines = 260;
  const points: {
    baseAngle: number;
    velocityX: number;
    velocityY: number;
    offsetX: number;
    offsetY: number;
  }[] = [];

  for (let i = 0; i < lines; i++) {
    points.push({
      baseAngle: (Math.PI * i) / lines,
      velocityX: 0,
      velocityY: 0,
      offsetX: 0,
      offsetY: 0,
    });
  }

  const draw = () => {
    const { line, glow } = themeGradients[theme];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height;
    const maxLen = canvas.height * 0.9;

    points.forEach((p, i) => {
      const wave =
        Math.sin(t * 0.02 + i * 0.08) * 18 +
        Math.sin(t * 0.01 + i * 0.03) * 10;

      const len =
        maxLen *
        (0.6 + Math.sin(i * 0.25 + t * 0.015) * 0.25);

      let x = cx + Math.cos(p.baseAngle) * len;
      let y = cy - Math.sin(p.baseAngle) * (len + wave);

   

      if (hovering) {
        const dx = x - mouseX;
        const dy = y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const influenceRadius = 200;

        if (dist < influenceRadius) {
          const force = (1 - dist / influenceRadius) * 0.6;

          p.velocityX += (dx / dist) * force * 10;
          p.velocityY += (dy / dist) * force * 10;
        }
      }

      p.velocityX += -p.offsetX * 0.08;
      p.velocityY += -p.offsetY * 0.08;

      p.velocityX *= 0.88;
      p.velocityY *= 0.88;

      p.offsetX += p.velocityX;
      p.offsetY += p.velocityY;

      x += p.offsetX;
      y += p.offsetY;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.strokeStyle = line;
      ctx.globalAlpha = 0.85;
      ctx.stroke();

      if (hovering) {
        const dist = Math.hypot(x - mouseX, y - mouseY);
        if (dist < 120) {
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.globalAlpha = 0.9;
          ctx.fill();
        }
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.globalAlpha = 0.8;
        ctx.fill();
      }
    });

    if (playing) t++;
    frame = requestAnimationFrame(draw);
  };

  draw();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}, [theme, playing]);

  const themeStyle = { background: themeGradients[theme].bg };

  return (
    <section className={styles.section} style={themeStyle}>
      <h2 className={styles.title}>
        The backbone <br /> of global commerce
      </h2>

      <div className={styles.stats}>
        <div>
          <h3>135+</h3>
          <p>currencies and payment methods supported</p>
        </div>
        <div>
          <h3>US $1.4 TN</h3>
          <p>in payments volume processed in 2024</p>
        </div>
        <div>
          <h3>99.999%</h3>
          <p>historical uptime for Stripe services</p>
        </div>
        <div>
          <h3>200M+</h3>
          <p>active subscriptions managed on Stripe Billing</p>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.controls}>
        <button onClick={() => setPlaying(!playing)}>Ⅱ</button>
        <button onClick={() => setOpen(!open)}>☀</button>

        {open && (
          <div className={styles.menu}>
            {Object.keys(themeGradients).map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTheme(t as Theme);
                  setOpen(false);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className={styles.canvas} />
    </section>
  );
}