import React, { Component, useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import * as T from "three";
import { cuddle } from "./Cuddle";
import { LilyIcon } from "./Art";
import { gsap } from "gsap";
function group(parent, x = 0, y = 0, z = 0) {
  const obj = new T.Group();
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}
function mesh(parent, geo, color, x = 0, y = 0, z = 0) {
  const o = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ color, side: T.DoubleSide, roughness: 0.65 }),
  );
  parent.add(o);
  o.position.set(x, y, z);
  return o;
}
function ball(parent, color, x, y, z, a, b, c) {
  const o = mesh(parent, new T.SphereGeometry(1, 16, 12), color, x, y, z);
  o.scale.set(a, b, c);
  return o;
}
function wire(parent, color, pts, r) {
  return mesh(
    parent,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))),
      12,
      r,
      6,
    ),
    color,
  );
}
function blade() {
  const geo = new T.PlaneGeometry(1, 1, 8, 18),
    p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5,
      u = p.getX(i);
    p.setXYZ(
      i,
      u * 0.65 * Math.pow(Math.max(0, Math.sin(t * Math.PI)), 0.75),
      t * 1.24,
      Math.sin(t * 2.8) * 0.4 + 0.33 * u * u - 0.21 * t * t,
    );
  }
  geo.computeVertexNormals();
  return geo;
}
function bouquet(root, count) {
  if (count > 1) {
    const wrap = mesh(
      root,
      new T.CylinderGeometry(0.89, 0.19, 1.7, 9, 1, true),
      "#f6c389",
      0,
      -1.01,
      -0.06,
    );
    wrap.rotation.y = 0.15;
    for (const s of [-1, 1])
      wire(
        root,
        "#ce315d",
        [
          [0, -1.2, 0.59],
          [s * 0.53, -0.92, 0.61],
          [s * 0.54, -1.32, 0.6],
          [0, -1.22, 0.62],
          [s * 0.28, -1.9, 0.6],
        ],
        0.071,
      );
  }
  const petals = [],
    shape = blade();
  root.position.y = -0.15;
  root.scale.setScalar(count === 1 ? 1.02 : count > 10 ? 0.78 : 0.93);
  for (let i = 0; i < count; i++) {
    const a = i * 2.4,
      r = Math.sqrt(i) * 0.54,
      x = r * Math.cos(a),
      y = 0.64 + 0.72 * r * Math.sin(a),
      z = 0.82 - 0.32 * r;
    wire(
      root,
      "#609073",
      [
        [0, -1.94, 0],
        [x * 0.3, -0.92, 0],
        [x, y, z],
      ],
      0.032,
    );
    if (i < 5) {
      const leaf = mesh(root, shape, "#679574", x * 0.32, -1, 0);
      leaf.rotation.z = (i % 2 ? 1 : -1) * (0.5 + i * 0.12);
      leaf.scale.setScalar(1.4);
      leaf.scale.x = 0.7;
    }
    const flower = group(root, x, y, z);
    flower.rotation.set(-0.22 + y * -0.2, x * 0.27, a);
    flower.scale.setScalar(count > 5 ? 0.72 : 0.95);
    for (let j = 0; j < 6; j++) {
      const pivot = group(flower);
      pivot.rotation.z = (j * Math.PI) / 3;
      const petal = mesh(pivot, shape, j % 2 ? "#ff719d" : "#ffd9e6");
      petals.push([petal, i]);
      for (let k = 1; k <= 3; k++)
        ball(
          petal,
          "#ac4262",
          0.06 * (k - 2),
          0.23 + k * 0.09,
          0.232 + k * 0.041,
          0.012,
          0.025,
          0.01,
        );
      const x = 0.18 * Math.sin(j * 1.05),
        y = 0.18 * Math.cos(j * 1.05);
      wire(
        pivot,
        "#ffde8c",
        [
          [0, 0, 0],
          [x * 0.2, 0.1, 0.38],
          [x, y, 0.61],
        ],
        0.012,
      );
      ball(pivot, "#ad4822", x, y, 0.61, 0.03, 0.072, 0.026);
    }
  }
  for (let side of [-1, 1])
    ball(
      root,
      "#dc477b",
      side * 0.25,
      -1.24,
      0.17,
      0.33,
      0.15,
      0.15,
    ).rotation.z = side * 0.38;
  return (t) =>
    petals.forEach(
      ([o, i]) =>
        (o.rotation.x =
          0.04 + 1.23 * Math.max(0, 1 - Math.max(0, t - i * 0.09) * 0.85)),
    );
}
function bird(root, sheet) {
  if (sheet) {
    mesh(root, new T.BoxGeometry(2.5, 3, 0.03), "#ffedd3").rotation.set(
      -0.3,
      0.25,
      0.22,
    );
    return;
  }
  function tri(parent, color, ...v) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    mesh(parent, g, color);
  }
  const wings = [];
  for (let side of [-1, 1]) {
    const half = group(root);
    half.scale.z = side;
    tri(half, "#ffcecd", -2, 0.85, 0, 0, -0.64, 0, 0.6, 0, 0.35);
    tri(half, "#fff0df", 0, -0.64, 0, 0.6, 0, 0.35, 1.3, 1.42, 0);
    tri(half, "#f6aaae", 1.3, 1.42, 0, 1.15, 1, 0, 1.91, 0.89, 0);
    const wing = group(half);
    wings.push(wing);
    tri(wing, "#ffebe3", -1, 0, 0, 0.65, 0, 0.3, -0.7, 0.35, 2.5);
    tri(wing, "#fbb6c9", -0.7, 0.35, 2.5, 0.65, 0, 0.3, -0.1, 0.52, 1);
  }
  root.rotation.set(0.26, -0.52, 0.06);
  return (t) =>
    wings.forEach(
      (w) =>
        (w.rotation.x = -0.42 - 0.14 * Math.sin(3 * t) - Math.max(0, 1 - t)),
    );
}
function classroom(root) {
  const parts = [];
  function box(x, y, z, w, h, d, color) {
    return mesh(root, new T.BoxGeometry(w, h, d), color, x, y, z);
  }
  box(0, -1, 0, 5, 0.15, 4, "#e3af91");
  box(0, 0.42, -2, 5, 3, 0.14, "#ffe2bd");
  box(0, 0.65, -1.89, 3.7, 1.7, 0.08, "#37685a");
  for (let i = 0; i < 5; i++)
    ball(
      root,
      "#ffe5a1",
      i * 0.55 - 1,
      0.7 + 0.23 * Math.sin(i * 2),
      -1.8,
      0.12,
      0.12,
      0.05,
    );
  for (let x of [-1.5, 0, 1.5])
    for (let z of [-0.72, 1]) {
      const desk = group(root, x, -1, z);
      parts.push(desk);
      mesh(desk, new T.BoxGeometry(1.2, 0.12, 0.8), "#f5ba8b", 0, 0.8);
      mesh(desk, new T.BoxGeometry(0.5, 0.08, 0.4), "#eb739e", 0.09, 0.91);
      for (let a of [-0.43, 0.43])
        mesh(desk, new T.BoxGeometry(0.1, 0.8, 0.5), "#a36954", a, 0.4);
    }
  for (const desk of parts) {
    for (let i = 0; i < 4; i++)
      mesh(
        desk,
        new T.CylinderGeometry(0.02, 0.02, 0.38, 6),
        ["#ff6871", "#edca52", "#438ab9", "#ef8881"][i],
        -0.38 + i * 0.038,
        0.97,
        0,
      ).rotation.z = i * 0.09;
    mesh(
      desk,
      new T.CylinderGeometry(0.1, 0.08, 0.21, 12),
      "#628098",
      -0.34,
      0.94,
      0,
    );
    box(
      desk.position.x,
      -0.44,
      desk.position.z + 0.49,
      0.62,
      0.12,
      0.34,
      "#c67d51",
    );
    box(
      desk.position.x,
      -0.23,
      desk.position.z + 0.63,
      0.62,
      0.44,
      0.08,
      "#995642",
    );
  }
  for (let i = 0; i < 12; i++)
    box(
      -2.32 + i * 0.09,
      -0.46,
      -1.35,
      0.08,
      0.96 + Math.cos(i) * 0.12,
      0.36,
      ["#ae3955", "#84ae83", "#eab45b"][i % 3],
    );
  ball(root, "#5baac0", 1.93, -0.3, -1.3, 0.34, 0.34, 0.34);
  box(1.94, -0.78, -1.3, 0.12, 0.45, 0.1, "#785447");
  root.rotation.x = 0.29;
  return (t) =>
    parts.forEach(
      (p, i) => (p.scale.y = T.MathUtils.clamp((t - i * 0.13) * 3, 0, 1)),
    );
}

function coverMap() {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 980;
  const g = c.getContext("2d");
  g.fillStyle = "#983052";
  g.fillRect(0, 0, 768, 980);
  for (let i = 0; i < 980; i += 3) {
    g.fillStyle = "#ffddb311";
    g.fillRect(0, i, 768, 1);
  }
  g.fillStyle = "#6a2044";
  g.fillRect(0, 0, 55, 980);
  g.fillStyle = "#f2af80";
  g.fillRect(51, 0, 4, 980);
  for (const d of [42, 55]) {
    g.strokeStyle = "#ffce87";
    g.lineWidth = 4;
    g.strokeRect(d + 30, d, 738 - 2 * d, 980 - 2 * d);
  }
  g.setLineDash([5, 8]);
  g.lineWidth = 3;
  g.strokeRect(97, 68, 603, 844);
  g.setLineDash([]);
  g.translate(396, 458);
  g.fillStyle = "#ffe4b5";
  g.textAlign = "center";
  g.font = "italic 76px Georgia";
  g.fillText("Sophal", 0, 325);
  for (let i = 0; i < 6; i++) {
    g.rotate(Math.PI / 3);
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(125, -130, 20, -146, 0, -259);
    g.bezierCurveTo(-36, -157, -115, -119, 0, 0);
    g.fillStyle = i % 2 ? "#ffb6b0" : "#ffddbc";
    g.fill();
    g.stroke();
    g.fillStyle = "#b04c64";
    g.beginPath();
    g.ellipse(0, -75, 9, 74, 0, 0, 7);
    g.fill();
  }
  g.fillStyle = "#ffd282";
  g.beginPath();
  g.arc(0, 0, 31, 0, 7);
  g.fill();
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
function journal(root) {
  const width = 2.78,
    h = 3.56;
  function box(parent, z, d, c, w = width, H = h) {
    return mesh(parent, new RoundedBoxGeometry(w, H, d, 3, 0.055), c, 0, 0, z);
  }
  box(root, -0.24, 0.13, "#7e2546");
  box(root, 0, 0.38, "#ffe0b0", 2.67, 3.43);
  for (let i = 0; i < 6; i++)
    box(root, i * 0.053 - 0.14, 0.014, "#fff3d4", 2.68, 3.45);
  const hinge = group(root, -width / 2, 0, 0.215);
  const cover = box(hinge, 0, 0.14, "#992d4c");
  cover.position.x = width / 2;
  const design = mesh(
    cover,
    new T.PlaneGeometry(2.72, 3.5),
    "white",
    0,
    0,
    0.074,
  );
  design.material = new T.MeshBasicMaterial({ map: coverMap() });
  const spine = mesh(
    root,
    new T.CylinderGeometry(0.285, 0.285, h, 32),
    "#75243c",
    -1.31,
    0,
    0,
  );
  spine.scale.x = 0.63;
  for (let i of [-1.42, -1.25, 1.25, 1.42])
    mesh(
      root,
      new T.CylinderGeometry(0.295, 0.295, 0.05, 32),
      "#ffcf87",
      -1.31,
      i,
      0,
    ).scale.x = 0.64;
  box(root, 0.05, 0.033, "#e54d69", 0.22, 1).position.set(0.91, -1.75, 0.05);
  const band = box(root, 0.31, 0.054, "#f49790", 0.18, 3.6);
  band.position.x = 0.98;
  const bow = group(root, 0.98, -0.51, 0.39);
  for (let s of [-1, 1]) {
    ball(bow, "#e8627f", s * 0.23, 0.05, 0.05, 0.25, 0.14, 0.11).rotation.z =
      s * 0.49;
    wire(
      bow,
      "#df5370",
      [
        [0, 0, 0],
        [s * 0.17, -0.35, 0.1],
        [s * 0.38, -0.66, 0.03],
      ],
      0.066,
    );
  }
  ball(bow, "#ffbd9a", 0, 0, 0.13, 0.115, 0.104, 0.11);
  return (t, el) => {
    const f = Number(el.dataset.open || 0);
    hinge.rotation.y = -f * 2.94;
    band.scale.x = bow.scale.x = bow.scale.y = 1 - f;
    root.rotation.set(-0.76 + f * 0.68, 0.08, -0.13 + 0.05 * Math.sin(t));
    root.position.x = f * 1.32;
  };
}
function leaf(root) {
  const geo = new T.PlaneGeometry(1, 1, 44, 12),
    pos = geo.attributes.position;
  const page = mesh(root, geo, "#fff1cc");
  page.material.roughness = 1;
  return (_, el) => {
    const f = Number(el.dataset.fold || 0),
      dir = Number(el.dataset.side || 1);
    const single = el.clientWidth < 681;
    root.visible = f > 0 && f < 1;
    for (let i = 0; i < pos.count; i++) {
      const u = geo.attributes.uv.getX(i),
        v = geo.attributes.uv.getY(i) - 0.5;
      const a =
        Math.PI * (f + (u - 0.5 + v * 0.33) * 0.28 * Math.sin(f * Math.PI));
      const x = (single ? -0.5 : 0) + u * (single ? 1 : 0.5) * Math.cos(a);
      pos.setXYZ(
        i,
        x * dir,
        v + 0.035 * u * Math.sin(a),
        Math.sin(a) * u * 0.6,
      );
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  };
}
function make(el) {
  const root = new T.Group(),
    kind = el.dataset.kind;
  let update;
  if (kind === "hug") {
    const p = group(root, 0, -2.4, 0);
    p.scale.setScalar(0.83);
    const pose = cuddle(p, {
      live: group,
      group,
      mesh,
      ball,
      wire,
      charm: (parent) => group(parent),
    });
    update = (t) => pose(t, t, false, true);
  } else if (kind === "cover") update = journal(root);
  else if (kind === "leaf") update = leaf(root);
  else if (kind === "school") update = classroom(root);
  else if (kind === "flower")
    update = bouquet(root, Number(el.dataset.count) || 1);
  else update = bird(root, kind === "sheet");
  const holder = new T.Group();
  holder.add(root);
  return { holder, update, age: 0, el, kind };
}
function free(item) {
  item.holder.removeFromParent();
  item.holder.traverse((o) => {
    o.geometry?.dispose();
    o.material?.map?.dispose();
    o.material?.dispose();
  });
}
function World({ calm }) {
  const ref = useRef(),
    items = useMemo(() => new Map(), []),
    mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e) => {
      mouse.current = {
        x: (2 * e.clientX) / window.innerWidth - 1,
        y: 1 - (2 * e.clientY) / window.innerHeight,
      };
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useEffect(
    () => () => {
      items.forEach(free);
      items.clear();
    },
    [items],
  );
  useFrame(({ size }, dt) => {
    const pointer = mouse.current;
    const anchors = [...document.querySelectorAll("[data-kind]")];
    for (const [el, item] of items)
      if (!anchors.includes(el) || el.dataset.kind !== item.kind) {
        free(item);
        items.delete(el);
      }
    for (const el of anchors) {
      if (!items.has(el)) {
        const item = make(el);
        items.set(el, item);
        ref.current.add(item.holder);
      }
      const obj = items.get(el),
        { holder, kind } = obj,
        rect = el.getBoundingClientRect();
      const inBook = document.querySelector(".reader");
      holder.visible =
        (!inBook || kind === "leaf") &&
        rect.bottom > 0 &&
        rect.top < size.height;
      if (!holder.visible) continue;
      holder.position.set(
        rect.left + rect.width / 2 - size.width / 2,
        size.height / 2 - rect.top - rect.height / 2,
        0,
      );
      if (kind === "leaf")
        holder.scale.set(rect.width, rect.height, rect.width * 0.4);
      else {
        holder.scale.setScalar(
          Math.min(rect.height / 4.7, rect.width / 5.9) *
            (kind === "cover" ? 1.42 : 1) *
            Number(el.dataset.zoom || 1),
        );
        holder.rotation.y +=
          (Number(el.dataset.angle || 0) +
            (calm ? 0 : pointer.x * 0.22) -
            holder.rotation.y) *
          0.12;
        holder.rotation.x = calm ? 0 : -pointer.y * 0.1;
      }
      obj.age += dt;
      obj.update?.(calm ? 6 : obj.age, el);
    }
  });
  return <group ref={ref} />;
}
class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function Renderer({ calm }) {
  return (
    <div className="renderer">
      <Guard fallback={null}>
        <Canvas
          orthographic
          camera={{ position: [0, 0, 1200], near: 1, far: 3000, zoom: 1 }}
          dpr={[1, 1.6]}
          gl={{ alpha: true, antialias: true }}
          onCreated={() => document.body.classList.add("webgl")}
        >
          <ambientLight intensity={1.44} />
          <directionalLight position={[-5, 8, 5]} intensity={2.15} />
          <directionalLight
            position={[4, 2, 1]}
            color="#ffc3aa"
            intensity={1.2}
          />
          <World calm={calm} />
        </Canvas>
      </Guard>
    </div>
  );
}
export function Sculpture({ kind, count = 1 }) {
  const [key, set] = React.useState(0);
  return (
    <div className="model">
      <div
        className="anchor"
        key={kind + key}
        data-kind={kind}
        data-count={count}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          const el = e.currentTarget;
          if (el.hasPointerCapture(e.pointerId))
            el.dataset.angle =
              Number(el.dataset.angle || 0) + e.movementX * 0.017;
        }}
      >
        <span className="fallback">
          {kind === "flower" ? (
            <LilyIcon />
          ) : (
            { hug: "🧸 🐥", school: "🏫", bird: "🕊️", sheet: "📜" }[kind]
          )}
        </span>
      </div>
      <button
        className="replay"
        onClick={() => set(key + 1)}
        aria-label="Replay and reset model"
      >
        ↻
      </button>
    </div>
  );
}
export function turn(dir = 1) {
  const el = document.querySelector("[data-kind=leaf]");
  if (!el || document.querySelector(".calm")) return;
  el.dataset.side = dir;
  gsap.fromTo(
    el.dataset,
    { fold: 0 },
    { fold: 1, duration: 0.68, ease: "power2.inOut", overwrite: true },
  );
}
