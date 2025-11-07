import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, useState, useEffect } from "react";
import * as THREE from "three";
import { Text } from "@react-three/drei";

// Code symbol component
const CodeSymbol = ({ 
  position, 
  symbol, 
  mousePosition 
}: { 
  position: [number, number, number];
  symbol: string;
  mousePosition: { x: number; y: number };
}) => {
  const textRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);
  const speed = useMemo(() => Math.random() * 0.3 + 0.2, []);

  useFrame((state) => {
    if (textRef.current) {
      // Floating animation
      const baseY = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
      textRef.current.position.y = baseY;
      
      // Rotation
      textRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      
      // Mouse interaction
      const targetX = position[0] + mousePosition.x * 0.2;
      const targetZ = position[2] + mousePosition.y * 0.15;
      
      textRef.current.position.x += (targetX - textRef.current.position.x) * 0.03;
      textRef.current.position.z += (targetZ - textRef.current.position.z) * 0.03;
    }
  });

  return (
    <Text
      ref={textRef}
      position={position}
      fontSize={0.5}
      color={hovered ? "#ec4899" : "#8b5cf6"}
      anchorX="center"
      anchorY="middle"
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      outlineWidth={0.02}
      outlineColor="#000000"
    >
      {symbol}
      <meshBasicMaterial transparent opacity={hovered ? 0.9 : 0.6} />
    </Text>
  );
};

// Mouse tracker
const MouseTracker = ({ onMouseMove }: { onMouseMove: (x: number, y: number) => void }) => {
  const { viewport } = useThree();
  
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      onMouseMove(x * viewport.width / 2, y * viewport.height / 2);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [viewport, onMouseMove]);
  
  return null;
};

// Floating geometric shape component
const FloatingShape = ({ 
  position, 
  geometry, 
  color,
  mousePosition 
}: { 
  position: [number, number, number];
  geometry: THREE.BufferGeometry;
  color: string;
  mousePosition: { x: number; y: number };
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const speed = useMemo(() => Math.random() * 0.5 + 0.3, []);
  const rotationSpeed = useMemo(() => ({
    x: (Math.random() - 0.5) * 0.01,
    y: (Math.random() - 0.5) * 0.01,
    z: (Math.random() - 0.5) * 0.01,
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      // Base rotation
      meshRef.current.rotation.x += rotationSpeed.x;
      meshRef.current.rotation.y += rotationSpeed.y;
      meshRef.current.rotation.z += rotationSpeed.z;
      
      // Floating animation
      const baseY = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      meshRef.current.position.y = baseY;
      
      // Mouse interaction - shapes slightly follow mouse
      const targetX = position[0] + mousePosition.x * 0.3;
      const targetZ = position[2] + mousePosition.y * 0.2;
      
      meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.05;
      meshRef.current.position.z += (targetZ - meshRef.current.position.z) * 0.05;
      
      // Scale effect on hover
      const targetScale = hovered ? 1.3 : 1;
      const currentScale = meshRef.current.scale.x;
      meshRef.current.scale.setScalar(currentScale + (targetScale - currentScale) * 0.1);
    }
  });

  return (
    <mesh 
      ref={meshRef} 
      position={position} 
      geometry={geometry}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={hovered ? 0.35 : 0.15}
        wireframe
        emissive={color}
        emissiveIntensity={hovered ? 0.5 : 0}
      />
    </mesh>
  );
};

// Particle field component
const ParticleField = ({ mousePosition }: { mousePosition: { x: number; y: number } }) => {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05 + mousePosition.x * 0.1;
      particlesRef.current.rotation.x = mousePosition.y * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#8b5cf6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

// Main scene content
const SceneContent = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const geometries = useMemo(() => ({
    box: new THREE.BoxGeometry(1, 1, 1),
    sphere: new THREE.SphereGeometry(0.5, 16, 16),
    torus: new THREE.TorusGeometry(0.5, 0.2, 16, 32),
    octahedron: new THREE.OctahedronGeometry(0.6),
  }), []);

  const shapes = useMemo(() => [
    { position: [-3, 2, -2] as [number, number, number], geometry: geometries.box, color: "#8b5cf6" },
    { position: [3, -1, -3] as [number, number, number], geometry: geometries.sphere, color: "#ec4899" },
    { position: [0, 3, -4] as [number, number, number], geometry: geometries.torus, color: "#06b6d4" },
    { position: [-4, -2, -2] as [number, number, number], geometry: geometries.octahedron, color: "#8b5cf6" },
    { position: [4, 2, -5] as [number, number, number], geometry: geometries.box, color: "#06b6d4" },
    { position: [2, 3.5, -3] as [number, number, number], geometry: geometries.octahedron, color: "#ec4899" },
    { position: [-2, -3, -4] as [number, number, number], geometry: geometries.sphere, color: "#06b6d4" },
  ], [geometries]);

  const codeSymbols = useMemo(() => [
    { position: [-5, 1, -3] as [number, number, number], symbol: "</>" },
    { position: [5, 2, -4] as [number, number, number], symbol: "{}" },
    { position: [-3, -1.5, -2] as [number, number, number], symbol: "[ ]" },
    { position: [3, 3.5, -5] as [number, number, number], symbol: "( )" },
    { position: [0, -2.5, -3] as [number, number, number], symbol: "=>" },
    { position: [-4.5, 3, -4] as [number, number, number], symbol: "fn" },
    { position: [4.5, -1.5, -3] as [number, number, number], symbol: "<div>" },
    { position: [1, 1, -2] as [number, number, number], symbol: "{ }" },
    { position: [-1.5, 2.5, -5] as [number, number, number], symbol: "const" },
  ], []);

  const handleMouseMove = (x: number, y: number) => {
    setMousePosition({ x, y });
  };

  return (
    <>
      <MouseTracker onMouseMove={handleMouseMove} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#8b5cf6" />
      <pointLight position={[0, 0, 5]} intensity={0.4} color="#ec4899" />
      
      <ParticleField mousePosition={mousePosition} />
      
      {shapes.map((shape, index) => (
        <FloatingShape key={index} {...shape} mousePosition={mousePosition} />
      ))}
      
      {codeSymbols.map((symbol, index) => (
        <CodeSymbol key={`symbol-${index}`} {...symbol} mousePosition={mousePosition} />
      ))}
    </>
  );
};

export const Scene3D = () => {
  return (
    <div className="fixed inset-0 -z-10 opacity-40">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
};
