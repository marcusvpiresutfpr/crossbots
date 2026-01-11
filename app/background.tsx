"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, OrbitControls, Stars, Loader } from "@react-three/drei";

import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

type GLTFResult = THREE.Object3D & {
  nodes: {
    planet002: THREE.Mesh;
    planet003: THREE.Mesh;
  };
};

export function Model({ url }: { url: string }) {
  const gltf = useGLTF(url) as unknown as GLTFResult;

  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -7, 0]} scale={7}>
      <group rotation={[Math.PI / 13.5, -Math.PI / 5.8, Math.PI / 5.6]}>
        <mesh
          receiveShadow
          castShadow
          geometry={gltf.nodes.planet002.geometry}
          material={gltf.nodes.planet002.material}
        />
        <mesh
          geometry={gltf.nodes.planet003.geometry}
          material={gltf.nodes.planet003.material}
        />
      </group>
    </group>
  );
}

export default function Background() {
  return (
    <div className="fixed inset-0">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle,rgba(79, 69, 0, 1) 0%, rgba(54, 46, 0, 1) 35%, rgba(0, 0, 0, 1) 100%)",
        }}
      />

      <Canvas shadows dpr={[1.5, 2]} linear>
        <fog attach="fog" args={["#272730", 16, 30]} />
        <ambientLight intensity={0.75} />
        <PerspectiveCamera makeDefault position={[0, 0, 16]} fov={75}>
          <pointLight intensity={1} position={[-10, -25, -10]} />
          <spotLight
            castShadow
            intensity={2.25}
            angle={0.2}
            penumbra={1}
            position={[-25, 20, -15]}
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />
        </PerspectiveCamera>
        <Suspense fallback={null}>
          <Model url="/scene.glb" />
        </Suspense>
        <OrbitControls
          autoRotate
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Stars radius={500} depth={50} count={1000} factor={10} />
      </Canvas>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(0deg, rgba(63, 12, 88, 0.25) 0%, transparent 100%)",
        }}
      />

      <Loader />
    </div>
  );
}
