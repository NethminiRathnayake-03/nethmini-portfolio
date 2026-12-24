"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useRouter } from "next/navigation";
import {
  glowTexture,
  paintTexture,
  rugTexture,
  skyTexture,
  tileTexture,
  vinylTexture,
  woodTexture,
} from "./textures";

/** 1 world unit is about 45 cm. The wall is the plane z = 0 and the camera looks straight at it. */
export const FLOOR = -4;
const DESK_TOP = -2.45;
/** the desk area sits left of centre so it lines up with the card columns */
const DX = -1.28;

export type SceneProps = {
  lit: number;
  onLit: (v: number) => void;
  playing: boolean;
  onRecord: () => void;
  scene: boolean;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const glowOf = (lit: number) => Math.min(1, lit * 3.2) * (1 - lit * 0.82);
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const pointer = (on: boolean) => {
  document.body.style.cursor = on ? "pointer" : "";
};

/* ───────────── camera, environment, lights ───────────── */

export function CameraRig({ scene }: { scene: boolean }) {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const D = 26;
    let visH: number;
    let cx = 0;
    let cy = 0;
    if (scene) {
      const stageH = Math.min(size.height, 0.625 * size.width);
      const upp = 10 / stageH;
      visH = size.height * upp;
      cy = -5 + visH / 2;
    } else {
      const upp = 7.4 / size.width;
      visH = size.height * upp;
      cx = 0.4 + DX;
      cy = -0.8;
    }
    cam.fov = (2 * Math.atan(visH / 2 / D) * 180) / Math.PI;
    cam.position.set(cx, cy, D);
    cam.lookAt(cx, cy, 0);
    cam.near = 1;
    cam.far = 140;
    cam.updateProjectionMatrix();
  }, [scene, size, camera]);
  return null;
}

/** Shadows are drawn once and again only when the light changes: cheaper than every frame. */
function StaticShadows({ lit, playing }: { lit: number; playing: boolean }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
  }, [gl]);
  useEffect(() => {
    const t = window.setTimeout(() => {
      gl.shadowMap.needsUpdate = true;
    }, 60);
    return () => window.clearTimeout(t);
  }, [gl, lit, playing]);
  return null;
}

function Env({ lit }: { lit: number }) {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pm.dispose();
    };
  }, [gl, scene]);
  useEffect(() => {
    scene.environmentIntensity = 0.03 + 0.45 * lit;
  }, [lit, scene]);
  return null;
}

function SpotAt({
  position,
  target,
  ...rest
}: {
  position: [number, number, number];
  target: [number, number, number];
  color: string;
  intensity: number;
  angle: number;
  penumbra: number;
  distance: number;
  castShadow?: boolean;
}) {
  const ref = useRef<THREE.SpotLight>(null);
  const tgt = useMemo(() => new THREE.Object3D(), []);
  useEffect(() => {
    tgt.position.set(...target);
    if (ref.current) ref.current.target = tgt;
  }, [tgt, target]);
  return (
    <>
      <primitive object={tgt} />
      <spotLight ref={ref} position={position} decay={2} {...rest} />
    </>
  );
}

function Lights({ lit }: { lit: number }) {
  const glow = glowOf(lit);
  const led = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    if (led.current) led.current.color.setHSL((clock.elapsedTime * 0.05) % 1, 0.8, 0.6);
  });
  return (
    <>
      <hemisphereLight args={["#fff4e0", "#7a6a52", 0.04 + 0.9 * lit]} />
      <directionalLight
        position={[12, 6, 9]}
        intensity={0.03 + 4.4 * lit * lit}
        color="#fff0d2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={14}
        shadow-camera-bottom={-10}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={6}
      />
      <directionalLight position={[-4, 3, 24]} intensity={0.02 + 0.65 * lit} color="#ffffff" />
      {/* floor lamp */}
      <pointLight position={[-6.8, -1.4, 2.4]} color="#ffcf8a" intensity={34 * glow} distance={18} decay={2} />
      {/* desk lamp */}
      <SpotAt
        position={[3.6 + DX, -0.9, 1.0]}
        target={[3.3 + DX, DESK_TOP, 1.0]}
        color="#ffd7a0"
        intensity={46 * glow}
        angle={0.95}
        penumbra={1}
        distance={9}
        castShadow
      />
      {/* TV backlight */}
      <pointLight ref={led} position={[0.1 + DX, -0.3, 0.7]} intensity={5 * (1 - lit)} distance={10} decay={2} />
    </>
  );
}

/* ───────────── room shell ───────────── */

function Curtain({ x, w }: { x: number; w: number }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(w, 8.3, 60, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) / 0.3) * Math.PI) * 0.11);
    g.computeVertexNormals();
    return g;
  }, [w]);
  return (
    <mesh geometry={geo} position={[x, 0.15, 0.55]} castShadow receiveShadow>
      <meshStandardMaterial color="#8d8867" roughness={0.98} side={THREE.DoubleSide} />
    </mesh>
  );
}

function Shell({ lit }: { lit: number }) {
  const wall = useMemo(() => paintTexture("#b3841a", [14, 5]), []);
  const tile = useMemo(() => tileTexture([20, 8]), []);
  const dayRef = useRef<THREE.MeshBasicMaterial>(null);
  const day = useMemo(() => skyTexture(false), []);
  const night = useMemo(() => skyTexture(true), []);
  useEffect(() => {
    if (dayRef.current) dayRef.current.opacity = smooth(0.2, 0.7, lit);
  }, [lit]);
  const white = <meshStandardMaterial color="#f5f1e6" roughness={0.6} />;

  return (
    <group>
      {/* mustard accent wall */}
      <mesh position={[0, 11, -0.02]} receiveShadow>
        <planeGeometry args={[110, 30]} />
        <meshStandardMaterial map={wall} roughness={0.94} />
      </mesh>
      {/* cream lower wall */}
      <mesh position={[0, -3.1, 0]} receiveShadow>
        <planeGeometry args={[110, 1.8]} />
        <meshStandardMaterial color="#ece2cc" roughness={0.8} />
      </mesh>
      <mesh position={[0, -2.2, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[110, 0.07, 0.07]} />
        {white}
      </mesh>
      <mesh position={[0, -3.87, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[110, 0.26, 0.06]} />
        {white}
      </mesh>
      {/* stone-effect floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR, 16]} receiveShadow>
        <planeGeometry args={[110, 36]} />
        <meshStandardMaterial map={tile} roughness={0.28} metalness={0.02} envMapIntensity={0.7} />
      </mesh>

      {/* window: sky, skyline, frame, sill, curtains */}
      <group>
        <mesh position={[8.2, 0.95, 0.03]}>
          <planeGeometry args={[3.0, 6.0]} />
          <meshBasicMaterial map={night} toneMapped={false} />
        </mesh>
        <mesh position={[8.2, 0.95, 0.035]}>
          <planeGeometry args={[3.0, 6.0]} />
          <meshBasicMaterial ref={dayRef} map={day} toneMapped={false} transparent />
        </mesh>
        {[
          [8.2, 4.05, 0.36, 3.3, 0.2],
          [8.2, -2.1, 0.5, 3.5, 0.2],
        ].map(([x, y, z, w, h]) => (
          <mesh key={`${y}`} position={[x, y, z / 2]} castShadow receiveShadow>
            <boxGeometry args={[w, h, z]} />
            {white}
          </mesh>
        ))}
        {[6.6, 9.8].map((x) => (
          <mesh key={x} position={[x, 0.97, 0.18]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 6.2, 0.36]} />
            {white}
          </mesh>
        ))}
        <mesh position={[8.2, 0.97, 0.12]} castShadow>
          <boxGeometry args={[0.12, 6.0, 0.22]} />
          {white}
        </mesh>
        <mesh position={[8.2, 1.0, 0.12]} castShadow>
          <boxGeometry args={[3.0, 0.12, 0.22]} />
          {white}
        </mesh>
        <mesh position={[8.2, 4.4, 0.55]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 5.4, 12]} />
          <meshStandardMaterial color="#25272c" roughness={0.4} metalness={0.6} />
        </mesh>
        <Curtain x={6.05} w={1.3} />
        <Curtain x={10.35} w={1.3} />
      </group>
    </group>
  );
}

/* ───────────── desk, cabinets, screen ───────────── */

function drawTv(c: HTMLCanvasElement, now: Date | null) {
  const g = c.getContext("2d")!;
  const w = c.width;
  const h = c.height;
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#1b2a3b");
  bg.addColorStop(1, "#0d1520");
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  g.textAlign = "center";
  g.fillStyle = "#f6efdf";
  g.font = '500 70px Fraunces, Georgia, "Times New Roman", serif';
  g.fillText("Hey, I\u2019m Nethmini", w / 2, h * 0.5);
  g.fillStyle = "#b9c6d4";
  g.font = '28px "Space Grotesk", system-ui, sans-serif';
  g.fillText("Software engineer intern \u00B7 Full-stack & AI", w / 2, h * 0.5 + 52);
  g.strokeStyle = "rgba(242,194,122,0.6)";
  g.lineWidth = 2;
  g.beginPath();
  g.roundRect(w / 2 - 270, h * 0.86 - 40, 540, 60, 30);
  g.stroke();
  g.fillStyle = "#f2c27a";
  g.font = '26px "Space Grotesk", system-ui, sans-serif';
  g.fillText("Pick any card on the wall to open it", w / 2, h * 0.86);
  if (now) {
    g.textAlign = "right";
    g.fillStyle = "#e9f0f8";
    g.font = '500 44px Fraunces, Georgia, serif';
    g.fillText(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }), w - 36, 66);
    g.fillStyle = "#8fa3b8";
    g.font = '22px "Space Grotesk", system-ui, sans-serif';
    g.fillText(`${now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })} \u00B7 Colombo`, w - 36, 98);
  }
}

function Screen() {
  const [tex, canvas] = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 576;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return [t, c] as const;
  }, []);
  useEffect(() => {
    const paint = () => {
      drawTv(canvas, new Date());
      tex.needsUpdate = true;
    };
    paint();
    document.fonts?.load('500 70px Fraunces').then(() => document.fonts.load('28px "Space Grotesk"')).then(paint).catch(() => {});
    const t = window.setInterval(paint, 20000);
    return () => window.clearInterval(t);
  }, [canvas, tex]);
  return (
    <group position={[0.1, -0.25, 0.06]}>
      <RoundedBox args={[3.72, 2.12, 0.1]} radius={0.03} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#0c0d10" roughness={0.35} metalness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[3.6, 2.0]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Backlight({ lit }: { lit: number }) {
  const tex = useMemo(() => glowTexture(), []);
  const ref = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.color.setHSL((clock.elapsedTime * 0.05) % 1, 0.85, 0.55);
      ref.current.opacity = 0.18 + (1 - lit) * 0.75;
    }
  });
  return (
    <mesh position={[0.1, -0.25, 0.012]}>
      <planeGeometry args={[6.2, 3.9]} />
      <meshBasicMaterial ref={ref} map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </mesh>
  );
}

function Desk() {
  const oak = useMemo(() => woodTexture("#d4b185", [3, 1], 7), []);
  const walnut = useMemo(() => woodTexture("#6f4c33", [1, 1], 9), []);
  const slab = <meshStandardMaterial map={oak} roughness={0.55} />;
  const laminate = <meshStandardMaterial color="#f1ece0" roughness={0.45} />;
  return (
    <group>
      {/* floating slab */}
      <RoundedBox args={[9.4, 0.14, 1.5]} radius={0.04} smoothness={3} position={[0, DESK_TOP - 0.07, 0.75]} castShadow receiveShadow>
        {slab}
      </RoundedBox>
      <mesh position={[0, DESK_TOP - 0.17, 0.72]} castShadow receiveShadow>
        <boxGeometry args={[9.1, 0.06, 1.4]} />
        <meshStandardMaterial color="#1f2f55" roughness={0.5} />
      </mesh>
      {/* left drawer unit */}
      <group position={[-3.35, -3.1, 0]}>
        <RoundedBox args={[2.9, 0.9, 1.35]} radius={0.03} position={[0, 0, 0.68]} castShadow receiveShadow>
          {laminate}
        </RoundedBox>
        <RoundedBox args={[1.38, 0.78, 0.04]} radius={0.015} position={[-0.72, 0, 1.37]} castShadow>
          {laminate}
        </RoundedBox>
        <RoundedBox args={[1.38, 0.78, 0.04]} radius={0.015} position={[0.72, 0, 1.37]} castShadow>
          <meshStandardMaterial map={oak} roughness={0.55} />
        </RoundedBox>
        <mesh position={[-0.72, 0.28, 1.41]}>
          <boxGeometry args={[0.5, 0.025, 0.025]} />
          <meshStandardMaterial color="#9a9ea6" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.72, 0.28, 1.41]}>
          <boxGeometry args={[0.5, 0.025, 0.025]} />
          <meshStandardMaterial color="#9a9ea6" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
      {/* right unit with an open walnut niche */}
      <group position={[3.35, -3.1, 0]}>
        <RoundedBox args={[2.9, 0.9, 1.35]} radius={0.03} position={[0, 0, 0.68]} castShadow receiveShadow>
          <meshStandardMaterial map={walnut} roughness={0.5} />
        </RoundedBox>
        <mesh position={[-0.72, 0, 1.0]}>
          <boxGeometry args={[1.25, 0.7, 0.7]} />
          <meshStandardMaterial color="#2a1b10" roughness={0.9} />
        </mesh>
        <RoundedBox args={[1.38, 0.78, 0.04]} radius={0.015} position={[0.72, 0, 1.37]} castShadow>
          {laminate}
        </RoundedBox>
        <mesh position={[0.72, 0.28, 1.41]}>
          <boxGeometry args={[0.5, 0.025, 0.025]} />
          <meshStandardMaterial color="#9a9ea6" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function Leaf({ r, h, a, tilt, color }: { r: number; h: number; a: number; tilt: number; color: string }) {
  return (
    <group rotation={[0, a, 0]}>
      <mesh position={[0, h * 0.5, 0]} rotation={[tilt, 0, 0]} scale={[r, h, r * 0.18]} castShadow>
        <sphereGeometry args={[0.5, 14, 10]} />
        <meshStandardMaterial color={color} roughness={0.55} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Plant({ position, scale = 1, pot = "#efe9da", leaves = 9 }: { position: [number, number, number]; scale?: number; pot?: string; leaves?: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (g.current) g.current.rotation.z = Math.sin(clock.elapsedTime * 0.9 + position[0]) * 0.025;
  });
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.36, 0.28, 0.6, 28]} />
        <meshStandardMaterial color={pot} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.33, 0.33, 0.02, 24]} />
        <meshStandardMaterial color="#2a1d14" roughness={1} />
      </mesh>
      <group ref={g} position={[0, 0.6, 0]}>
        {Array.from({ length: leaves }, (_, i) => (
          <Leaf
            key={i}
            r={0.34 + (i % 3) * 0.06}
            h={1.1 + (i % 4) * 0.28}
            a={(i / leaves) * Math.PI * 2 + i}
            tilt={0.35 + (i % 3) * 0.2}
            color={i % 2 ? "#4f7a4a" : "#6a9164"}
          />
        ))}
      </group>
    </group>
  );
}

function Shelf() {
  const oak = useMemo(() => woodTexture("#c79f6e", [1, 1], 13), []);
  const wood = <meshStandardMaterial map={oak} roughness={0.55} />;
  return (
    <group position={[1.22, -1.15, 0.1]} scale={0.9}>
      {/* cube frame */}
      <mesh position={[0, 0.48, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.05, 0.42]} />
        {wood}
      </mesh>
      <mesh position={[0, 0, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.05, 0.42]} />
        {wood}
      </mesh>
      <mesh position={[0, -0.48, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.05, 0.42]} />
        {wood}
      </mesh>
      {[-0.6, 0.6, 0].map((x) => (
        <mesh key={x} position={[x, 0, 0.2]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 1.0, 0.42]} />
          {wood}
        </mesh>
      ))}
      {/* top left: books */}
      {[
        ["#2c4a7c", -0.5, 0.09, 0.62],
        ["#c0392b", -0.43, 0.08, 0.55],
        ["#e8c14a", -0.36, 0.1, 0.6],
      ].map(([c, x, w, h], i) => (
        <mesh key={i} position={[Number(x) + 0.12, 0.5 + Number(h) / 2 - 0.5 + 0.03, 0.2]} castShadow>
          <boxGeometry args={[Number(w), Number(h) * 0.9, 0.3]} />
          <meshStandardMaterial color={String(c)} roughness={0.7} />
        </mesh>
      ))}
      <Plant position={[0.3, 0.02, 0.2]} scale={0.5} pot="#e9e1cf" leaves={6} />
      {/* bottom: stacked books and a lantern */}
      <mesh position={[-0.3, -0.42, 0.2]} castShadow>
        <boxGeometry args={[0.5, 0.07, 0.32]} />
        <meshStandardMaterial color="#efe6d2" roughness={0.8} />
      </mesh>
      <mesh position={[-0.3, -0.35, 0.2]} castShadow>
        <boxGeometry args={[0.46, 0.07, 0.3]} />
        <meshStandardMaterial color="#8a55c9" roughness={0.8} />
      </mesh>
      <mesh position={[0.3, -0.33, 0.2]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.28, 20]} />
        <meshStandardMaterial color="#d9c9a8" roughness={0.6} />
      </mesh>
    </group>
  );
}

/* ───────────── things on the desk ───────────── */

function Laptop() {
  const router = useRouter();
  const [hover, setHover] = useState(false);
  const [tex, canvas] = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 400;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return [t, c] as const;
  }, []);
  useEffect(() => {
    const paint = () => {
      const g = canvas.getContext("2d")!;
      const w = canvas.width;
      const h = canvas.height;
      const bg = g.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, hover ? "#2a3f86" : "#13224a");
      bg.addColorStop(1, hover ? "#0d6f8a" : "#0b3a5e");
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.textAlign = "center";
      g.fillStyle = "#ffffff";
      g.font = '500 64px Fraunces, Georgia, serif';
      g.fillText("See my journey", w / 2, 130);
      g.strokeStyle = "rgba(255,255,255,0.3)";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(90, 235);
      g.lineTo(w - 90, 235);
      g.stroke();
      ["#4f7bd0", "#2f9e6e", "#e0653f", "#8a55c9"].forEach((c, i) => {
        g.fillStyle = c;
        g.beginPath();
        g.arc(110 + i * 140, 235, 16, 0, Math.PI * 2);
        g.fill();
      });
      g.fillStyle = "#ffd978";
      g.font = '28px "Space Grotesk", sans-serif';
      ["2023", "2024", "2025", "2026"].forEach((y, i) => g.fillText(y, 110 + i * 140, 300));
      g.fillStyle = hover ? "#ffffff" : "#ffd978";
      g.beginPath();
      g.roundRect(w / 2 - 125, 326, 250, 56, 28);
      g.fill();
      g.fillStyle = "#13224a";
      g.font = '600 28px "Space Grotesk", sans-serif';
      g.fillText("Click to open", w / 2, 364);
      tex.needsUpdate = true;
    };
    paint();
    document.fonts?.load('500 64px Fraunces').then(paint).catch(() => {});
  }, [canvas, tex, hover]);

  const aluminium = <meshStandardMaterial color="#c4c8ce" metalness={0.85} roughness={0.32} />;
  return (
    <group
      position={[-0.05, DESK_TOP, 1.0]}
      scale={hover ? 1.02 : 0.98}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        router.push("/home");
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        pointer(true);
      }}
      onPointerOut={() => {
        setHover(false);
        pointer(false);
      }}
    >
      <RoundedBox args={[1.5, 0.05, 1.0]} radius={0.02} smoothness={3} position={[0, 0.025, 0]} castShadow receiveShadow>
        {aluminium}
      </RoundedBox>
      <mesh position={[0, 0.052, 0.08]}>
        <boxGeometry args={[1.3, 0.004, 0.5]} />
        <meshStandardMaterial color="#1b1d22" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.052, 0.38]}>
        <boxGeometry args={[0.5, 0.004, 0.28]} />
        <meshStandardMaterial color="#b4b8be" metalness={0.8} roughness={0.4} />
      </mesh>
      <group position={[0, 0.05, -0.48]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[1.5, 0.98, 0.04]} radius={0.02} smoothness={3} position={[0, 0.49, 0]} castShadow>
          {aluminium}
        </RoundedBox>
        <mesh position={[0, 0.49, 0.024]}>
          <planeGeometry args={[1.4, 0.88]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function DeskLamp({ lit }: { lit: number }) {
  const glow = glowOf(lit);
  return (
    <group position={[3.5, DESK_TOP, 1.0]}>
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.26, 0.06, 28]} />
        <meshStandardMaterial color="#17181c" roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0.1, 0.62, 0]} rotation={[0, 0, -0.18]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1.25, 10]} />
        <meshStandardMaterial color="#17181c" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0.02, 1.52, 0]} rotation={[0, 0, 0.7]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.5, 10]} />
        <meshStandardMaterial color="#17181c" roughness={0.4} metalness={0.5} />
      </mesh>
      <group position={[-0.17, 1.66, 0]} rotation={[0, 0, 0.5]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.3, 0.38, 28, 1, true]} />
          <meshStandardMaterial color="#17181c" roughness={0.45} metalness={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.16, 0]}>
          <sphereGeometry args={[0.09, 14, 10]} />
          <meshBasicMaterial color={`rgb(${Math.round(255 * (0.4 + 0.6 * glow))},${Math.round(210 * (0.4 + 0.6 * glow))},${Math.round(150 * (0.4 + 0.6 * glow))})`} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Mug() {
  const steam = useMemo(() => glowTexture(), []);
  const refs = [useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null)];
  useFrame(({ clock }) => {
    refs.forEach((r, i) => {
      const m = r.current;
      if (!m) return;
      const t = ((clock.elapsedTime * 0.35 + i / 3) % 1);
      m.position.y = 0.34 + t * 0.7;
      m.position.x = Math.sin(t * 6 + i) * 0.05;
      (m.material as THREE.MeshBasicMaterial).opacity = Math.sin(t * Math.PI) * 0.35;
      m.scale.setScalar(0.5 + t * 0.7);
    });
  });
  return (
    <group position={[4.35, DESK_TOP, 0.95]}>
      <mesh position={[0, 0.13, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.13, 0.11, 0.26, 28]} />
        <meshStandardMaterial color="#f3eee2" roughness={0.3} />
      </mesh>
      <mesh position={[0.14, 0.13, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.07, 0.018, 10, 20, Math.PI * 1.2]} />
        <meshStandardMaterial color="#f3eee2" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.115, 24]} />
        <meshStandardMaterial color="#3a2414" roughness={0.2} />
      </mesh>
      {refs.map((r, i) => (
        <mesh key={i} ref={r} position={[0, 0.4, 0.05]}>
          <planeGeometry args={[0.28, 0.28]} />
          <meshBasicMaterial map={steam} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Headphones() {
  return (
    <group position={[-1.5, DESK_TOP, 1.0]}>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.04, 20]} />
        <meshStandardMaterial color="#1b1d22" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.56, 10]} />
        <meshStandardMaterial color="#1b1d22" />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <torusGeometry args={[0.2, 0.022, 10, 28, Math.PI]} />
        <meshStandardMaterial color="#2a2e36" roughness={0.5} />
      </mesh>
      {[-0.2, 0.2].map((x, i) => (
        <group key={x} position={[x, 0.5, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 0.1, 24]} />
            <meshStandardMaterial color="#2a2e36" roughness={0.45} />
          </mesh>
          <mesh position={[i ? 0.052 : -0.052, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.07, 0.07, 0.012, 20]} />
            <meshBasicMaterial color={i ? "#22d3ee" : "#ff5fa2"} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function RecordPlayer({ playing, onRecord }: { playing: boolean; onRecord: () => void }) {
  const wood = useMemo(() => woodTexture("#7b5233", [1, 1], 21), []);
  const vinyl = useMemo(() => vinylTexture(), []);
  const disc = useRef<THREE.Group>(null);
  const arm = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (disc.current && playing) disc.current.rotation.y -= dt * 3.4;
    if (arm.current) {
      const target = playing ? 0 : -0.4;
      arm.current.rotation.y += (target - arm.current.rotation.y) * Math.min(1, dt * 3);
    }
  });
  return (
    <group
      position={[-3.1, DESK_TOP, 0.8]}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onRecord();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        pointer(true);
      }}
      onPointerOut={() => pointer(false)}
    >
      <RoundedBox args={[1.8, 0.2, 1.3]} radius={0.03} position={[0, 0.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial map={wood} roughness={0.5} />
      </RoundedBox>
      <mesh position={[-0.2, 0.21, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.03, 48]} />
        <meshStandardMaterial color="#b9bdc4" metalness={0.8} roughness={0.35} />
      </mesh>
      <group ref={disc} position={[-0.2, 0.24, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.57, 0.57, 0.014, 64]} />
          <meshStandardMaterial roughness={0.3} metalness={0.2} map={vinyl} />
        </mesh>
      </group>
      <group ref={arm} position={[0.7, 0.3, -0.45]}>
        <mesh position={[0, -0.06, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.1, 0.2, 20]} />
          <meshStandardMaterial color="#2a2d33" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[-0.46, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.014, 0.014, 0.95, 10]} />
          <meshStandardMaterial color="#e2e5ea" metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[-0.96, -0.02, 0.02]} castShadow>
          <boxGeometry args={[0.16, 0.03, 0.07]} />
          <meshStandardMaterial color="#1b1d22" roughness={0.5} />
        </mesh>
        <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.09, 14]} />
          <meshStandardMaterial color="#8b8f97" metalness={0.8} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────── floor: lamp with dimmer, chair, rug, plant ───────────── */

function FloorLamp({ lit, onLit }: { lit: number; onLit: (v: number) => void }) {
  const glow = glowOf(lit);
  const warm = Math.min(1, lit * 2.4);
  const base: [number, number, number] = [-6.85, FLOOR, 1.6];
  const bottom = FLOOR + 0.55;
  const top = FLOOR + 1.25;
  const fromEvent = (e: ThreeEvent<PointerEvent>) => onLit(clamp((e.point.y - bottom) / (top - bottom)));
  return (
    <group position={base}>
      {/* tripod legs */}
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.22, 0.75, Math.sin(a) * 0.22]} rotation={[Math.sin(a) * -0.18, 0, Math.cos(a) * 0.18]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 1.6, 8]} />
          <meshStandardMaterial color="#17181c" roughness={0.4} metalness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 1.9, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 2.2, 10]} />
        <meshStandardMaterial color="#17181c" roughness={0.4} metalness={0.5} />
      </mesh>
      {/* paper lantern */}
      <mesh position={[0, 2.85, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 1.4, 32, 1, true]} />
        <meshStandardMaterial
          color="#f4e4c4"
          emissive="#ffc77a"
          emissiveIntensity={0.05 + 1.4 * glow + 0.5 * warm * lit}
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.cos((i * Math.PI) / 2) * 0.42, 2.85, Math.sin((i * Math.PI) / 2) * 0.42]}>
          <boxGeometry args={[0.025, 1.4, 0.025]} />
          <meshStandardMaterial color="#7a5a30" />
        </mesh>
      ))}
      {[2.1, 3.6].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.018, 8, 32]} />
          <meshStandardMaterial color="#2a2420" />
        </mesh>
      ))}
      {/* dimmer panel */}
      <group position={[0, 1.0, 0.2]}>
        <RoundedBox args={[0.5, 0.95, 0.16]} radius={0.05} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color="#1d1e22" roughness={0.4} metalness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0, 0.082]}>
          <boxGeometry args={[0.06, 0.7, 0.01]} />
          <meshBasicMaterial color="#000" />
        </mesh>
        <mesh position={[0, bottom - (FLOOR + 1.0) + (lit * (top - bottom)) / 2 + 0.0, 0.088]}>
          <boxGeometry args={[0.06, Math.max(0.02, lit * (top - bottom)), 0.01]} />
          <meshBasicMaterial color="#ffc778" toneMapped={false} />
        </mesh>
        <mesh position={[0, bottom - (FLOOR + 1.0) + lit * (top - bottom), 0.1]}>
          <sphereGeometry args={[0.1, 20, 14]} />
          <meshStandardMaterial color="#f6efdf" emissive="#ffc778" emissiveIntensity={0.6} roughness={0.3} />
        </mesh>
      </group>
      {/* invisible hit area for dragging */}
      <mesh
        position={[0, 1.0, 0.3]}
        onPointerDown={(e) => {
          e.stopPropagation();
          (e.target as Element & { setPointerCapture?: (id: number) => void }).setPointerCapture?.(e.pointerId);
          fromEvent(e);
        }}
        onPointerMove={(e) => {
          if (e.buttons) {
            e.stopPropagation();
            fromEvent(e);
          }
        }}
        onPointerOver={() => (document.body.style.cursor = "ns-resize")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <boxGeometry args={[0.9, 1.3, 0.5]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Chair() {
  const oak = useMemo(() => woodTexture("#a8743f", [1, 1], 31), []);
  const wood = <meshStandardMaterial map={oak} roughness={0.42} />;
  // one solid curved backrest that wraps over both rear posts
  const rail = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.56, 0.36);
    s.quadraticCurveTo(0, 0.68, 0.56, 0.36);
    s.lineTo(0.53, 0.29);
    s.quadraticCurveTo(0, 0.59, -0.53, 0.29);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelThickness: 0.025, bevelSize: 0.02, bevelSegments: 3, curveSegments: 32 });
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);
  return (
    <group position={[1.9, FLOOR, 2.7]} rotation={[0, 0.5, 0]}>
      {[-0.43, 0.43].map((x) => (
        <group key={x}>
          {/* rear leg runs straight up into the backrest */}
          <mesh position={[x, 1.0, -0.44]} castShadow>
            <cylinderGeometry args={[0.045, 0.035, 2.0, 16]} />
            {wood}
          </mesh>
          <mesh position={[x, 0.46, 0.38]} castShadow>
            <cylinderGeometry args={[0.045, 0.028, 0.93, 16]} />
            {wood}
          </mesh>
        </group>
      ))}
      <RoundedBox args={[1.02, 0.1, 0.96]} radius={0.04} position={[0, 0.91, 0]} castShadow receiveShadow>
        {wood}
      </RoundedBox>
      <RoundedBox args={[0.94, 0.13, 0.86]} radius={0.06} smoothness={4} position={[0, 1.01, 0.02]} castShadow receiveShadow>
        <meshStandardMaterial color="#6f737c" roughness={0.95} />
      </RoundedBox>
      <mesh geometry={rail} position={[0, 1.88, 0]} castShadow>
        {wood}
      </mesh>
      <mesh position={[0, 1.45, -0.475]} rotation={[-0.07, 0, 0]} castShadow>
        <boxGeometry args={[0.24, 0.94, 0.045]} />
        {wood}
      </mesh>
    </group>
  );
}

/** Glass filament bulbs on a draped wire, each with a soft halo on the wall. */
function FairyLights({ lit }: { lit: number }) {
  const halo = useMemo(() => glowTexture(), []);
  const { wires, bulbs } = useMemo(() => {
    const span = 2.4;
    const wires: THREE.TubeGeometry[] = [];
    const bulbs: [number, number][] = [];
    for (let x = -19.2; x < 19.2; x += span) {
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(x, 4.97, 0.35),
        new THREE.Vector3(x + span / 2, 4.55, 0.35),
        new THREE.Vector3(x + span, 4.97, 0.35),
      );
      wires.push(new THREE.TubeGeometry(curve, 24, 0.012, 6));
      for (const t of [0.17, 0.5, 0.83]) {
        const p = curve.getPoint(t);
        bulbs.push([p.x, p.y]);
      }
    }
    return { wires, bulbs };
  }, []);
  const on = 1 - lit * 0.55;
  return (
    <group>
      {wires.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshStandardMaterial color="#2b2318" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
      {bulbs.map(([x, y], i) => (
        <group key={i} position={[x, y, 0.35]}>
          <mesh position={[0, -0.045, 0]}>
            <cylinderGeometry args={[0.035, 0.042, 0.08, 12]} />
            <meshStandardMaterial color="#b08a4a" metalness={0.9} roughness={0.28} />
          </mesh>
          <mesh position={[0, -0.15, 0]} scale={[1, 1.3, 1]}>
            <sphereGeometry args={[0.068, 20, 16]} />
            <meshPhysicalMaterial color="#ffe3ae" emissive="#ffb347" emissiveIntensity={0.35 + on} roughness={0.05} clearcoat={1} transparent opacity={0.8} />
          </mesh>
          <mesh position={[0, -0.15, 0.09]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial color="#fffaf0" toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.15, -0.2]}>
            <planeGeometry args={[0.8, 0.8]} />
            <meshBasicMaterial map={halo} color="#ffbe62" transparent opacity={0.55 * on} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Rug() {
  const tex = useMemo(() => rugTexture(), []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR + 0.01, 3.4]} scale={[1, 0.64, 1]} receiveShadow>
      <circleGeometry args={[3.6, 64]} />
      <meshStandardMaterial map={tex} roughness={1} />
    </mesh>
  );
}

function FloorBooks() {
  return (
    <group position={[5.1, FLOOR, 2.0]}>
      {[
        ["#8a6a8f", 1.3, 0.2, 0],
        ["#d9a73a", 1.15, 0.2, 0.2],
        ["#4f7bd0", 1.25, 0.2, 0.4],
      ].map(([c, w, h, y], i) => (
        <mesh key={i} position={[Number(i) * 0.04, Number(y) + 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[Number(w), Number(h), 0.85]} />
          <meshStandardMaterial color={String(c)} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Cat() {
  const body = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (body.current) body.current.scale.set(1, 1 + Math.sin(clock.elapsedTime * 1.7) * 0.04, 1);
  });
  const fur = <meshStandardMaterial color="#d49b5e" roughness={0.95} />;
  return (
    <group position={[2.6, FLOOR + 0.03, 3.9]} rotation={[0, -0.5, 0]}>
      <group ref={body}>
        <mesh position={[0, 0.2, 0]} scale={[1.2, 0.58, 0.8]} castShadow>
          <sphereGeometry args={[0.38, 24, 16]} />
          {fur}
        </mesh>
        <mesh position={[-0.5, 0.2, 0.12]} castShadow>
          <sphereGeometry args={[0.22, 20, 14]} />
          {fur}
        </mesh>
        {[-0.6, -0.42].map((x, i) => (
          <mesh key={i} position={[x, 0.42, 0.12]} rotation={[0, 0, i ? 0.25 : -0.25]} castShadow>
            <coneGeometry args={[0.07, 0.14, 4]} />
            {fur}
          </mesh>
        ))}
      </group>
      <mesh position={[0.55, 0.12, 0.2]} rotation={[0, 0, 0.3]} castShadow>
        <capsuleGeometry args={[0.07, 0.5, 6, 12]} />
        {fur}
      </mesh>
    </group>
  );
}

/* ───────────── the whole scene ───────────── */

export default function Scene({ lit, onLit, playing, onRecord, scene }: SceneProps) {
  return (
    <>
      <color attach="background" args={["#14100a"]} />
      <CameraRig scene={scene} />
      <Env lit={lit} />
      <StaticShadows lit={lit} playing={playing} />
      <Lights lit={lit} />
      <Shell lit={lit} />
      <FairyLights lit={lit} />
      <group position={[DX, 0, 0]}>
        <Backlight lit={lit} />
        <Desk />
        <Screen />
        <Laptop />
        <DeskLamp lit={lit} />
        <Mug />
        <Headphones />
        <Plant position={[4.65, DESK_TOP, 1.0]} scale={0.38} pot="#c4793a" leaves={6} />
        <RecordPlayer playing={playing} onRecord={onRecord} />
        <Chair />
        <Rug />
        {/* warm strip light under the floating desk */}
        <mesh position={[0, DESK_TOP - 0.215, 1.36]}>
          <boxGeometry args={[8.8, 0.025, 0.05]} />
          <meshBasicMaterial color="#ffd59a" toneMapped={false} />
        </mesh>
      </group>
      <Shelf />
      <FloorLamp lit={lit} onLit={onLit} />
      <FloorBooks />
      <Plant position={[6.9, FLOOR, 1.6]} scale={1.5} leaves={12} />
    </>
  );
}
