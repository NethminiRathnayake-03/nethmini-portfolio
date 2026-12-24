"use client";

import { useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import Scene, { type SceneProps } from "./Scene";

/** The whole 3D room. In wide landscape it fills the screen; on narrow screens it is a desk banner. */
export default function Room3D(props: Omit<SceneProps, "scene">) {
  const [scene, setScene] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (min-aspect-ratio: 5/4)");
    const on = () => setScene(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <Canvas
      shadows={{ type: THREE.PCFSoftShadowMap }}
      dpr={[1, 1.4]}
      camera={{ fov: 30, position: [0, 0, 26], near: 1, far: 140 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.0 }}
      aria-hidden="true"
    >
      <Scene {...props} scene={scene} />
    </Canvas>
  );
}
