'use client';
import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import { motion } from 'framer-motion';

export default function Hero3D() {
  const cameraRef = useRef();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} gl={{ powerPreference: 'high-performance', antialias: true }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1.2} color="#5b4dcc" />
          <pointLight position={[-10, -10, -10]} intensity={0.8} color="#0ea5e9" />
          <OrbitControls ref={cameraRef} enableZoom enablePan={false} autoRotate speed={0.5} />
          <Stars radius={120} depth={50} count={200} factor={4} saturation={0} fade speed={1} />
          <group>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.6, 2.2, 0.12]} />
              <meshStandardMaterial
                color="#ffffff"
                roughness={0.15}
                metalness={0.25}
                emissive="#3a2bc2"
                emissiveIntensity={0.15}
              />
            </mesh>
            <mesh position={[0, 0, 0.08]} castShadow>
              <boxGeometry args={[1.48, 2.08, 0.02]} />
              <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.1} transparent opacity={0.9} />
            </mesh>
            {/* text lines on the "document" */}
            <mesh position={[0, 0.65, 0.081]}>
              <boxGeometry args={[0.5, 0.02, 0.005]} />
              <meshStandardMaterial color="#5b4dcc" />
            </mesh>
            <mesh position={[0, 0.3, 0.081]}>
              <boxGeometry args={[0.9, 0.02, 0.005]} />
              <meshStandardMaterial color="#5b4dcc" />
            </mesh>
            <mesh position={[0, -0.05, 0.081]}>
              <boxGeometry args={[0.7, 0.02, 0.005]} />
              <meshStandardMaterial color="#5b4dcc" />
            </mesh>
            <mesh position={[0, -0.4, 0.081]}>
              <boxGeometry args={[0.85, 0.02, 0.005]} />
              <meshStandardMaterial color="#5b4dcc" />
            </mesh>
            <mesh position={[0, -0.75, 0.081]}>
              <boxGeometry args={[0.6, 0.02, 0.005]} />
              <meshStandardMaterial color="#5b4dcc" />
            </mesh>
            <mesh position={[0.5, -0.3, 0.081]}>
              <boxGeometry args={[0.3, 0.3, 0.005]} />
              <meshStandardMaterial color="#0ea5e9" />
            </mesh>
          </group>
          <Float speed={2} rotationIntensity={0.05} floatIntensity={0.12}>
            <mesh position={[0, 0, 0]}>
              <torusKnotGeometry args={[0.45, 0.15, 64, 16]} />
              <meshStandardMaterial color="#0ea5e9" metalness={0.8} roughness={0.1} emissive="#0ea5e9" emissiveIntensity={0.3} />
            </mesh>
          </Float>
        </Canvas>
      </div>
    </section>
  );
}

export function RevealText({ children }) {
  return (
    <motion.span
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {children}
    </motion.span>
  );
}
