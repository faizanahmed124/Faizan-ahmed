import React, { useEffect, useRef } from "react";

// Matte-black background with an animated neural network:
// layered nodes, glowing signals that travel along the connections
// and fire the next layer, plus a cursor that excites nearby nodes.

const MATTE = "#0b0b0d";
const COLORS = ["167,139,250", "124,58,237", "56,189,248"]; // violet, deep violet, cyan

const NeuralBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1, raf = 0;
    let layers = [];      // layers[l] = array of nodes
    let edges = [];       // { a, b } node refs between adjacent layers
    let signals = [];     // pulses travelling along an edge
    let grain = null;     // pre-rendered noise tile for the matte finish
    const mouse = { x: -999, y: -999 };

    const makeGrain = () => {
      const g = document.createElement("canvas");
      g.width = g.height = 128;
      const gc = g.getContext("2d");
      const img = gc.createImageData(128, 128);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 9; // very faint
      }
      gc.putImageData(img, 0, 0);
      return ctx.createPattern(g, "repeat");
    };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = W <= 768;
      const nLayers = mobile ? 4 : W <= 1100 ? 5 : 7;
      const perLayer = mobile ? 7 : 10;

      layers = [];
      for (let l = 0; l < nLayers; l++) {
        const x = (W * (l + 0.5)) / nLayers;
        const nodes = [];
        for (let i = 0; i < perLayer; i++) {
          const y = (H * (i + 0.5)) / perLayer + (Math.random() - 0.5) * (H / perLayer) * 0.6;
          nodes.push({
            hx: x + (Math.random() - 0.5) * (W / nLayers) * 0.35,
            hy: y,
            x, y,
            ph: Math.random() * Math.PI * 2,
            sp: 0.25 + Math.random() * 0.35,
            r: 1.4 + Math.random() * 1.4,
            col: COLORS[Math.floor(Math.random() * COLORS.length)],
            glow: 0,
            layer: l,
            out: [],
          });
        }
        layers.push(nodes);
      }

      edges = [];
      for (let l = 0; l < nLayers - 1; l++) {
        for (const a of layers[l]) {
          const next = [...layers[l + 1]]
            .sort((p, q) => Math.abs(p.hy - a.hy) - Math.abs(q.hy - a.hy))
            .slice(0, 3);
          for (const b of next) {
            const e = { a, b };
            edges.push(e);
            a.out.push(e);
          }
        }
      }
      signals = [];
      grain = makeGrain();
    };

    const fire = (edge) => signals.push({ edge, t: 0, speed: 0.35 + Math.random() * 0.35 });

    const spawnRandom = () => {
      const node = layers[0][Math.floor(Math.random() * layers[0].length)];
      node.glow = 1;
      node.out.forEach((e) => Math.random() < 0.6 && fire(e));
    };

    const draw = (ts, dt) => {
      ctx.fillStyle = MATTE;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 0.4; // keep the network subtle so page text stays readable

      // gentle drift + cursor attraction
      for (const layer of layers) {
        for (const n of layer) {
          const t = ts * 0.001 * n.sp + n.ph;
          let tx = n.hx + Math.cos(t) * 10;
          let ty = n.hy + Math.sin(t * 1.3) * 12;
          const dx = mouse.x - tx, dy = mouse.y - ty;
          const d = Math.hypot(dx, dy);
          if (d < 160) {
            const k = (1 - d / 160) * 0.18;
            tx += dx * k;
            ty += dy * k;
            n.glow = Math.max(n.glow, (1 - d / 160) * 0.9);
          }
          n.x += (tx - n.x) * 0.08;
          n.y += (ty - n.y) * 0.08;
          n.glow = Math.max(0, n.glow - dt * 0.9);
        }
      }

      // connections
      ctx.lineWidth = 0.6;
      for (const { a, b } of edges) {
        const lit = Math.max(a.glow, b.glow);
        ctx.strokeStyle = `rgba(140,115,225,${0.12 + lit * 0.4})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // travelling signals
      for (let i = signals.length - 1; i >= 0; i--) {
        const s = signals[i];
        s.t += dt * s.speed;
        const { a, b } = s.edge;
        if (s.t >= 1) {
          b.glow = 1;
          if (b.out.length) b.out.forEach((e) => Math.random() < 0.45 && fire(e));
          signals.splice(i, 1);
          continue;
        }
        const x = a.x + (b.x - a.x) * s.t;
        const y = a.y + (b.y - a.y) * s.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
        g.addColorStop(0, "rgba(190,160,255,0.95)");
        g.addColorStop(1, "rgba(124,58,237,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes
      for (const layer of layers) {
        for (const n of layer) {
          if (n.glow > 0.05) {
            const gr = n.r * 5 + n.glow * 8;
            const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, gr);
            g.addColorStop(0, `rgba(${n.col},${n.glow * 0.4})`);
            g.addColorStop(1, `rgba(${n.col},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(n.x, n.y, gr, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = `rgba(${n.col},${0.6 + n.glow * 0.4})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + n.glow * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;

      // matte grain + soft vignette so content stays readable
      ctx.fillStyle = grain;
      ctx.fillRect(0, 0, W, H);
      const v = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.8);
      v.addColorStop(0, "rgba(0,0,0,0)");
      v.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);
    };

    build();

    let last = performance.now();
    let spawnTimer = 0;
    const frame = (ts) => {
      const dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnRandom();
        spawnTimer = 0.25 + Math.random() * 0.4;
      }
      draw(ts, dt);
      raf = requestAnimationFrame(frame);
    };

    if (reduceMotion) {
      draw(performance.now(), 0);
    } else {
      raf = requestAnimationFrame(frame);
    }

    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onTouch = (e) => {
      if (e.touches[0]) { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }
    };
    const onLeave = () => { mouse.x = mouse.y = -999; };
    const onResize = () => {
      build();
      if (reduceMotion) draw(performance.now(), 0);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        display: "block",
        background: MATTE,
      }}
    />
  );
};

export default NeuralBackground;
