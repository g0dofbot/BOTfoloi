import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PAPER = '#f2ece0';
const PAPER_2 = '#e7dcc6';
const INK = '#14110e';
const RED = '#d93f26';

/* one hard number per project, taken from the published impact line */
const METRICS = {
  'video-localization': { value: '600+', label: 'minutes localized' },
  botsarches: { value: '4', label: 'agents in the graph' },
  'hr-onboarding': { value: '80%+', label: 'less manual operations' },
  insightviz: { value: '15+', label: 'analysis types' },
  curawave: { value: '200ms', label: 'consultation latency' },
  facerecogpro: { value: '94%', label: 'recognition accuracy' },
};

/* ---------- drawing helpers ---------- */

function paper(ctx, w, h) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, w - 10, h - 10);
}

function halftone(ctx, x, y, w, h, options = {}) {
  const { gap = 8, size = 3.6, alpha = 0.4, cx = w / 2, cy = h / 2, reach = Math.max(w, h) * 0.85 } = options;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = INK;
  ctx.globalAlpha = alpha;
  for (let py = y; py < y + h; py += gap) {
    for (let px = x; px < x + w; px += gap) {
      const d = Math.hypot(px - cx, py - cy) / reach;
      const r = size * (1 - d);
      if (r < 0.5) continue;
      ctx.beginPath();
      ctx.arc(px, py, Math.min(r, size), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function speedLines(ctx, x, y, w, h, originX, originY, count = 26) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + 0.14;
    ctx.beginPath();
    ctx.moveTo(originX + Math.cos(angle) * 12, originY + Math.sin(angle) * 12);
    ctx.lineTo(originX + Math.cos(angle) * 700, originY + Math.sin(angle) * 700);
    ctx.stroke();
  }
  ctx.restore();
}

function bubble(ctx, cx, cy, rx, ry, tailX, tailY) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = PAPER;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - rx * 0.25, cy + ry * 0.86);
  ctx.lineTo(tailX, tailY);
  ctx.lineTo(cx + rx * 0.22, cy + ry * 0.92);
  ctx.closePath();
  ctx.fillStyle = PAPER;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx - rx * 0.2, cy + ry * 0.9);
  ctx.lineTo(tailX, tailY);
  ctx.moveTo(cx + rx * 0.18, cy + ry * 0.95);
  ctx.lineTo(tailX, tailY);
  ctx.lineWidth = 6;
  ctx.stroke();
}

function bars(ctx, x, y, widths, height = 10, gap = 12) {
  ctx.fillStyle = INK;
  widths.forEach((width, index) => {
    ctx.fillRect(x, y + index * (height + gap), width, height);
  });
}

function texture(w, h, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext('2d'), w, h);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function fitFont(ctx, text, maxSize, maxWidth, family) {
  let size = maxSize;
  do {
    ctx.font = `700 ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 6;
  } while (size > 48);
  return size;
}

/* ---------- front pages ---------- */

function sunSheet() {
  return texture(560, 760, (ctx, w, h) => {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, w, h);
    halftone(ctx, 0, 0, w, h, { cx: 410, cy: 300, reach: 440, size: 4.2, alpha: 0.34 });

    ctx.beginPath();
    ctx.arc(300, 320, 186, 0, Math.PI * 2);
    ctx.fillStyle = RED;
    ctx.fill();
    halftone(ctx, 0, 0, w, h, { cx: 470, cy: 360, reach: 300, gap: 7, size: 3.4, alpha: 0.22 });

    ctx.fillStyle = INK;
    ctx.fillRect(26, 26, w - 52, 92);
    ctx.fillStyle = PAPER;
    ctx.fillRect(46, 56, 196, 13);
    ctx.fillRect(46, 80, 118, 9);

    ctx.fillStyle = INK;
    for (let i = 0; i < 12; i += 1) {
      ctx.globalAlpha = 0.16;
      ctx.fillRect(330 + i * 14, 250 + i * 4, 3, 150 - i * 8);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = INK;
    ctx.fillRect(26, h - 186, w - 52, 108);
    ctx.fillStyle = PAPER;
    ctx.fillRect(46, h - 156, 168, 10);
    ctx.fillRect(46, h - 132, 240, 10);
    ctx.fillRect(46, h - 108, 96, 8);

    ctx.fillStyle = RED;
    ctx.fillRect(w - 112, 148, 58, 58);
    ctx.fillStyle = PAPER;
    ctx.fillRect(w - 100, 160, 34, 34);
    ctx.fillStyle = RED;
    ctx.fillRect(w - 90, 170, 14, 14);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, w - 12, h - 12);
  });
}

function gutterSheet() {
  return texture(520, 700, (ctx, w, h) => {
    paper(ctx, w, h);

    ctx.fillStyle = PAPER_2;
    ctx.fillRect(30, 34, 460, 236);
    halftone(ctx, 30, 34, 460, 236, { cx: 300, cy: 60, reach: 320, size: 3.2, alpha: 0.5 });
    speedLines(ctx, 30, 34, 460, 236, 260, 250, 22);
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 34, 460, 236);

    ctx.fillStyle = PAPER;
    ctx.fillRect(30, 292, 220, 250);
    ctx.strokeRect(30, 292, 220, 250);
    halftone(ctx, 30, 292, 220, 250, { cx: 140, cy: 540, reach: 240, size: 3, alpha: 0.3 });

    ctx.fillStyle = INK;
    ctx.fillRect(270, 292, 220, 250);
    ctx.fillStyle = RED;
    ctx.fillRect(300, 322, 82, 82);
    ctx.fillStyle = PAPER;
    ctx.fillRect(300, 430, 150, 9);
    ctx.fillRect(300, 452, 110, 9);
    ctx.fillRect(300, 474, 134, 9);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.strokeRect(30, 564, 460, 96);
    bars(ctx, 48, 584, [220, 160], 9, 10);

    bubble(ctx, 330, 132, 66, 44, 286, 196);
  });
}

function bubbleSheet() {
  return texture(520, 700, (ctx, w, h) => {
    paper(ctx, w, h);

    ctx.lineWidth = 6;
    ctx.fillStyle = PAPER_2;
    ctx.fillRect(32, 36, 456, 300);
    ctx.strokeRect(32, 36, 456, 300);
    halftone(ctx, 320, 36, 168, 300, { cx: 470, cy: 180, reach: 220, size: 3.2, alpha: 0.42 });

    bubble(ctx, 190, 150, 96, 62, 232, 232);
    bubble(ctx, 316, 262, 74, 46, 268, 320);

    ctx.fillStyle = PAPER;
    ctx.fillRect(32, 360, 456, 190);
    ctx.strokeRect(32, 360, 456, 190);
    speedLines(ctx, 32, 360, 456, 190, 470, 360, 18);

    ctx.fillStyle = INK;
    ctx.fillRect(32, 574, 456, 92);
    bars(ctx, 50, 592, [190, 240, 120], 8, 9);

    ctx.fillStyle = RED;
    ctx.fillRect(444, 366, 34, 34);
  });
}

function speedSheet() {
  return texture(440, 600, (ctx, w, h) => {
    paper(ctx, w, h);
    ctx.fillStyle = PAPER_2;
    ctx.fillRect(28, 30, 384, 400);
    ctx.strokeRect(28, 30, 384, 400);
    speedLines(ctx, 28, 30, 384, 400, 220, 230, 30);

    ctx.beginPath();
    ctx.arc(220, 230, 44, 0, Math.PI * 2);
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.fillRect(28, 452, 384, 120);
    ctx.fillStyle = PAPER;
    ctx.fillRect(48, 476, 210, 10);
    ctx.fillRect(48, 500, 150, 10);
    ctx.fillRect(48, 524, 96, 8);
  });
}

function stripSheet() {
  return texture(600, 500, (ctx, w, h) => {
    paper(ctx, w, h);

    const rows = [
      { y: 28, h: 96 },
      { y: 138, h: 96 },
      { y: 248, h: 96 },
      { y: 358, h: 114 },
    ];

    rows.forEach((row, index) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(28, row.y, 544, row.h);
      ctx.clip();
      if (index === 0) {
        ctx.fillStyle = PAPER_2;
        ctx.fillRect(28, row.y, 544, row.h);
        halftone(ctx, 28, row.y, 544, row.h, { cx: 300, cy: row.y, reach: 400, size: 3, alpha: 0.4 });
      } else if (index === 1) {
        speedLines(ctx, 28, row.y, 544, row.h, 60, row.y + row.h / 2, 16);
      } else if (index === 2) {
        ctx.fillStyle = INK;
        ctx.fillRect(28, row.y, 544, row.h);
        ctx.fillStyle = RED;
        ctx.fillRect(60, row.y + 24, 48, 48);
        ctx.fillStyle = PAPER;
        ctx.fillRect(140, row.y + 36, 220, 8);
        ctx.fillRect(140, row.y + 56, 160, 8);
      } else {
        halftone(ctx, 28, row.y, 544, row.h, { cx: 300, cy: row.y + row.h, reach: 260, gap: 6, size: 2.6, alpha: 0.5 });
        ctx.fillStyle = RED;
        ctx.fillRect(430, row.y + 24, 70, 70);
      }
      ctx.restore();
      ctx.lineWidth = 5;
      ctx.strokeStyle = INK;
      ctx.strokeRect(28, row.y, 544, row.h);
    });
  });
}

function sealSheet() {
  return texture(520, 700, (ctx, w, h) => {
    paper(ctx, w, h);
    halftone(ctx, 0, 0, w, h, { cx: 120, cy: 620, reach: 520, size: 3.4, alpha: 0.28 });

    ctx.fillStyle = INK;
    ctx.fillRect(32, 34, 456, 96);
    ctx.fillStyle = PAPER;
    ctx.fillRect(52, 62, 210, 12);
    ctx.fillRect(52, 88, 140, 8);

    ctx.strokeStyle = RED;
    ctx.lineWidth = 10;
    ctx.strokeRect(120, 190, 280, 280);
    ctx.fillStyle = RED;
    ctx.fillRect(146, 216, 228, 228);
    ctx.fillStyle = PAPER;
    ctx.fillRect(196, 266, 128, 128);

    ctx.fillStyle = INK;
    ctx.fillRect(32, 520, 456, 10);
    bars(ctx, 52, 556, [260, 180, 300], 9, 12);

    ctx.fillStyle = INK;
    for (let i = 0; i < 9; i += 1) {
      ctx.globalAlpha = 0.12;
      ctx.fillRect(360 + i * 12, 590, 4, 70);
    }
    ctx.globalAlpha = 1;
  });
}

/* ---------- the back of a sheet: one printed number ---------- */

function backSheet(project, index) {
  const metric = METRICS[project.id] || { value: '—', label: 'project' };
  const shortTitle = project.title.split(':')[0];

  return texture(560, 700, (ctx, w, h) => {
    paper(ctx, w, h);
    halftone(ctx, 380, 340, 180, 360, { cx: 560, cy: 700, reach: 300, size: 3.2, alpha: 0.3 });

    ctx.fillStyle = INK;
    ctx.font = '500 19px "JetBrains Mono", monospace';
    ctx.fillText(`PROJ. ${String(index + 1).padStart(2, '0')} · ${project.dates}`, 46, 68);

    ctx.font = '700 30px Archivo, sans-serif';
    ctx.fillText(shortTitle, 46, 118);

    ctx.fillStyle = INK;
    ctx.fillRect(46, 146, w - 92, 3);

    ctx.fillStyle = RED;
    fitFont(ctx, metric.value, 210, w - 110, 'Anton, Impact, sans-serif');
    ctx.fillText(metric.value, 44, 400);

    ctx.fillStyle = INK;
    ctx.font = '500 21px "JetBrains Mono", monospace';
    ctx.fillText(metric.label.toUpperCase(), 48, 446);

    ctx.fillStyle = RED;
    ctx.fillRect(w - 108, 520, 62, 62);
    ctx.fillStyle = PAPER;
    ctx.fillRect(w - 96, 532, 38, 38);

    ctx.fillStyle = INK;
    ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('CLICK TO TURN BACK', 46, h - 54);
  });
}

/* ---------- placement ---------- */

const SHEETS = [
  { paint: sunSheet, w: 1.94, h: 2.62, pos: [0.02, -0.02, 0.5], rot: [-0.02, -0.14, 0], depth: 1 },
  { paint: gutterSheet, w: 1.4, h: 1.88, pos: [1.28, 0.5, -1.2], rot: [0.02, -0.5, -0.03], depth: 0.55 },
  { paint: bubbleSheet, w: 1.32, h: 1.76, pos: [-1.28, 0.3, -1.0], rot: [0, 0.48, 0.04], depth: 0.72 },
  { paint: speedSheet, w: 1.18, h: 1.58, pos: [0.55, 1.5, -1.9], rot: [0.05, -0.28, -0.05], depth: 0.42 },
  { paint: stripSheet, w: 1.34, h: 1.1, pos: [-0.95, -1.45, -0.55], rot: [0.02, 0.32, 0.02], depth: 0.85 },
  { paint: sealSheet, w: 1.24, h: 1.62, pos: [1.12, -1.35, -0.9], rot: [0.02, -0.3, 0.02], depth: 0.66 },
];

export default function PanelScene({ projects = [], onHover, onFlip }) {
  const hostRef = useRef(null);
  const callbacks = useRef({ onHover, onFlip });

  useEffect(() => {
    callbacks.current = { onHover, onFlip };
  }, [onHover, onFlip]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let cleanup = () => {};

    const init = () => {
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch {
        return () => {};
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      renderer.setClearAlpha(0);
      const canvas = renderer.domElement;
      canvas.setAttribute('aria-hidden', 'true');
      host.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, host.clientWidth / Math.max(host.clientHeight, 1), 0.1, 40);
      camera.position.set(0, 0, 8.6);
      camera.lookAt(0, 0, 0);

      const sheets = SHEETS.map((sheet, index) => {
        const frontMap = sheet.paint();
        const backMap = backSheet(projects[index] || { title: 'Project', dates: '', id: '' }, index);

        const group = new THREE.Group();
        const frontMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(sheet.w, sheet.h),
          new THREE.MeshBasicMaterial({ map: frontMap })
        );
        const backMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(sheet.w, sheet.h),
          new THREE.MeshBasicMaterial({ map: backMap })
        );
        backMesh.rotation.y = Math.PI;
        backMesh.position.z = -0.002;
        group.add(frontMesh, backMesh);
        group.position.set(...sheet.pos);
        group.rotation.set(...sheet.rot);
        scene.add(group);

        return {
          group,
          frontMesh,
          backMesh,
          frontMap,
          backMap,
          base: {
            x: sheet.pos[0],
            y: sheet.pos[1],
            z: sheet.pos[2],
            rx: sheet.rot[0],
            ry: sheet.rot[1],
            rz: sheet.rot[2],
          },
          depth: sheet.depth,
          target: {
            x: sheet.pos[0],
            y: sheet.pos[1],
            z: sheet.pos[2],
            rx: sheet.rot[0],
            ry: sheet.rot[1],
            rz: sheet.rot[2],
            tone: 1,
          },
        };
      });

      const stage = host.parentElement || host;
      const pointer = { x: 0, y: 0 };
      const ndc = new THREE.Vector2();
      const raycaster = new THREE.Raycaster();
      let hovered = -1;
      let flipped = -1;

      const applyTargets = () => {
        sheets.forEach((sheet, index) => {
          const isHovered = index === hovered;
          const isFlipped = index === flipped;
          const dimmed = (hovered !== -1 || flipped !== -1) && !isHovered && !isFlipped;
          const parallax = reduced ? 0 : 1;

          sheet.target.x = sheet.base.x + pointer.x * 0.15 * sheet.depth * parallax * (isHovered || isFlipped ? 0.3 : 1);
          sheet.target.y = sheet.base.y - pointer.y * 0.11 * sheet.depth * parallax * (isHovered || isFlipped ? 0.3 : 1);
          sheet.target.z = isHovered || isFlipped ? Math.max(sheet.base.z + 1.3, 1.15) : sheet.base.z;
          sheet.target.rx = isFlipped ? 0 : isHovered ? 0 : sheet.base.rx + pointer.y * 0.04 * sheet.depth * parallax;
          sheet.target.ry = isFlipped ? Math.PI : isHovered ? 0 : sheet.base.ry + pointer.x * 0.07 * sheet.depth * parallax;
          sheet.target.rz = isFlipped || isHovered ? 0 : sheet.base.rz;
          sheet.target.tone = dimmed && index !== 0 ? 0.82 : 1;
        });
      };

      let raf = 0;
      let lastInput = 0;

      const step = (sheet) => {
        const { group, target } = sheet;
        const ease = reduced ? 1 : 0.16;
        let moving = false;

        ['x', 'y', 'z'].forEach((axis) => {
          const delta = target[axis] - group.position[axis];
          if (Math.abs(delta) > 0.001) moving = true;
          group.position[axis] += delta * ease;
        });
        ['rx', 'ry', 'rz'].forEach((axis) => {
          const key = axis === 'rx' ? 'x' : axis === 'ry' ? 'y' : 'z';
          const delta = target[axis] - group.rotation[key];
          if (Math.abs(delta) > 0.0015) moving = true;
          group.rotation[key] += delta * ease;
        });

        const tone = sheet.frontMesh.material.color.r;
        if (Math.abs(target.tone - tone) > 0.004) {
          moving = true;
          const next = tone + (target.tone - tone) * (reduced ? 1 : 0.16);
          sheet.frontMesh.material.color.setScalar(next);
          sheet.backMesh.material.color.setScalar(next);
        }

        return moving;
      };

      const render = () => {
        raf = 0;
        let moving = false;
        sheets.forEach((sheet) => {
          moving = step(sheet) || moving;
        });
        renderer.render(scene, camera);
        if (moving || performance.now() - lastInput < 260) {
          raf = requestAnimationFrame(render);
        }
      };

      const kick = () => {
        lastInput = performance.now();
        if (!raf) raf = requestAnimationFrame(render);
      };

      const pick = () => {
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(sheets.flatMap((sheet) => [sheet.frontMesh, sheet.backMesh]));
        if (!hits.length) return -1;
        return sheets.findIndex(
          (sheet) => sheet.frontMesh === hits[0].object || sheet.backMesh === hits[0].object
        );
      };

      const onPointerMove = (event) => {
        if (event.target !== canvas) return;
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        ndc.set(pointer.x, -pointer.y);
        const hit = pick();
        if (hit !== hovered) {
          hovered = hit;
          canvas.style.cursor = hit === -1 ? 'default' : 'pointer';
          callbacks.current.onHover?.(hit === -1 ? null : projects[hit]?.id ?? null);
          applyTargets();
        }
        kick();
      };

      const onPointerLeave = () => {
        pointer.x = 0;
        pointer.y = 0;
        ndc.set(0, 0);
        hovered = -1;
        canvas.style.cursor = 'default';
        callbacks.current.onHover?.(null);
        applyTargets();
        kick();
      };

      const onClick = (event) => {
        if (event.target !== canvas) return;
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        ndc.set(pointer.x, -pointer.y);
        const hit = pick();
        if (hit === -1) return;
        flipped = flipped === hit ? -1 : hit;
        callbacks.current.onFlip?.(flipped === -1 ? null : projects[flipped]?.id ?? null);
        applyTargets();
        kick();
      };

      // listen on the framed stage so moving to the caption bar keeps the selection
      stage.addEventListener('pointermove', onPointerMove);
      stage.addEventListener('pointerleave', onPointerLeave);
      stage.addEventListener('click', onClick);

      const resize = () => {
        const w = host.clientWidth;
        const h = Math.max(host.clientHeight, 1);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      applyTargets();
      sheets.forEach((sheet) => {
        sheet.group.position.set(sheet.target.x, sheet.target.y, sheet.target.z);
        sheet.group.rotation.set(sheet.target.rx, sheet.target.ry, sheet.target.rz);
      });
      renderer.render(scene, camera);

      return () => {
        if (raf) cancelAnimationFrame(raf);
        ro.disconnect();
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerleave', onPointerLeave);
        stage.removeEventListener('click', onClick);
        sheets.forEach((sheet) => {
          sheet.frontMesh.geometry.dispose();
          sheet.backMesh.geometry.dispose();
          sheet.frontMesh.material.dispose();
          sheet.backMesh.material.dispose();
          sheet.frontMap.dispose();
          sheet.backMap.dispose();
        });
        renderer.dispose();
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      };
    };

    // wait for the display + mono faces so the printed numbers use the real type
    const ready =
      typeof document !== 'undefined' && document.fonts
        ? Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1600))])
        : Promise.resolve();

    ready.then(() => {
      if (disposed) return;
      cleanup = init();
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [projects]);

  return <div className="panel-scene" ref={hostRef} />;
}
