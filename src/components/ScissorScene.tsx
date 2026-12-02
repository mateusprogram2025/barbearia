import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float, Environment } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Scissors as ScissorsIcon } from 'lucide-react';
import * as THREE from 'three';

function Blade({ flip = false }: { flip?: boolean }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.02);
    shape.lineTo(0.16, 0.11);
    shape.lineTo(1.72, 1.1);
    shape.lineTo(1.83, 1.16);
    shape.lineTo(1.72, 1.02);
    shape.lineTo(0.1, -0.1);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.065, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.025, bevelThickness: 0.025 });
  }, []);

  return (
    <mesh geometry={geometry} position={[0, 0.03, 0.02]} rotation={[0, 0, flip ? Math.PI / 2.7 : -Math.PI / 2.7]} castShadow>
      <meshPhysicalMaterial color="#bfc4c8" metalness={0.94} roughness={0.18} clearcoat={1} clearcoatRoughness={0.12} />
    </mesh>
  );
}

function Scissors() {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ pointer }, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const targetScale = hovered ? 1.045 : 1;
    group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, targetScale, 7, delta));
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, -0.18 + pointer.x * 0.15, 3.5, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, 0.13 - pointer.y * 0.09, 3.5, delta);
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, -0.16 + pointer.x * 0.035, 3.5, delta);
  });

  const steel = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#aeb5bb', metalness: 0.92, roughness: 0.2, clearcoat: 1 }), []);
  const darkSteel = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#303438', metalness: 0.86, roughness: 0.28 }), []);

  return (
    <group
      ref={groupRef}
      rotation={[0.13, -0.18, -0.16]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Blade />
      <Blade flip />
      <mesh position={[0.39, -0.53, 0.01]} rotation={[0, 0, -0.32]} castShadow>
        <torusGeometry args={[0.31, 0.07, 18, 64]} />
        <primitive object={steel} attach="material" />
      </mesh>
      <mesh position={[-0.39, -0.53, 0.01]} rotation={[0, 0, 0.32]} castShadow>
        <torusGeometry args={[0.31, 0.07, 18, 64]} />
        <primitive object={steel} attach="material" />
      </mesh>
      <mesh position={[0, -0.06, 0.13]} castShadow>
        <cylinderGeometry args={[0.115, 0.115, 0.13, 48]} />
        <primitive object={darkSteel} attach="material" />
      </mesh>
      <mesh position={[0, -0.06, 0.205]}>
        <cylinderGeometry args={[0.045, 0.045, 0.018, 32]} />
        <meshStandardMaterial color="#d7d9d9" metalness={1} roughness={0.14} />
      </mesh>
      <mesh position={[0, -0.22, -0.02]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.12, 0.72, 0.09]} />
        <primitive object={darkSteel} attach="material" />
      </mesh>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <spotLight position={[4, 6, 5]} angle={0.42} penumbra={0.8} intensity={75} color="#fff1d5" castShadow />
      <pointLight position={[-4, 1, 2]} intensity={20} color="#aeb9c8" />
      <pointLight position={[1, -3, -3]} intensity={15} color="#b87947" />
      <Float speed={1.1} rotationIntensity={0.22} floatIntensity={0.35}>
        <Scissors />
      </Float>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.42} scale={5} blur={2.5} far={3} />
      <Environment preset="studio" />
    </>
  );
}

export default function ScissorScene() {
  const [staticMode, setStaticMode] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStaticMode(media.matches || window.innerWidth < 480);
    update();
    media.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => { media.removeEventListener('change', update); window.removeEventListener('resize', update); };
  }, []);

  return (
    <div className="scene-wrap" aria-label="Ilustração tridimensional de uma tesoura profissional de barbearia">
      {staticMode ? <div className="scene-fallback static-scene"><ScissorsIcon size={112} strokeWidth={0.8} /><span>PRECISÃO EM CADA DETALHE</span></div> : <Canvas fallback={<div className="scene-fallback"><ScissorsIcon size={86} strokeWidth={0.8} /></div>} camera={{ position: [0, 0, 5.1], fov: 34 }} dpr={[1, 1.5]} shadows gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>}
      <div className="scene-orbit scene-orbit-one" />
      <div className="scene-orbit scene-orbit-two" />
      <span className="scene-index">01 / PRECISÃO</span>
    </div>
  );
}
