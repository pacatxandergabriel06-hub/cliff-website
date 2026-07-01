"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import type { Group } from "three";

function Model() {
  const { scene } = useGLTF("/models/cliff.glb");
  const ref = useRef<Group>(null);

  return <primitive ref={ref} object={scene} scale={1} position={[0, -0.6, 0]} />;
}

function Loader() {
  return (
    <mesh>
      <boxGeometry args={[0.4, 0.4, 0.4]} />
      <meshBasicMaterial color="#eab308" wireframe />
    </mesh>
  );
}

export default function CliffModel() {
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [2.2, 1.4, 2.6], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 2]} intensity={1.4} color="#fde68a" />
        <spotLight position={[-3, 4, -2]} angle={0.4} intensity={0.6} color="#eab308" />

        <Suspense fallback={<Loader />}>
          <Model />
          <Environment preset="city" />
          <ContactShadows position={[0, -1.05, 0]} opacity={0.5} scale={6} blur={2.5} far={2} color="#000000" />
        </Suspense>

        <OrbitControls
          enablePan={false}
          minDistance={1.8}
          maxDistance={5}
          autoRotate
          autoRotateSpeed={1.2}
        />
      </Canvas>
    </div>
  );
}
