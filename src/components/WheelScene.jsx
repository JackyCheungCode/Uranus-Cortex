import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';

function Wheel({ model, finish }) {
  const spokeCount = model === 'mesh-10' ? 10 : model === 'y-spoke' ? 7 : 5;
  const spokes = Array.from({ length: spokeCount }, (_, index) => index);
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1.12, 0.12, 24, 96]} />
        <meshStandardMaterial color={finish} metalness={0.82} roughness={0.24} />
      </mesh>
      <mesh><cylinderGeometry args={[0.98, 0.98, 0.13, 96, 1, true]} /><meshStandardMaterial color="#242424" metalness={0.72} roughness={0.3} side={2} /></mesh>
      {spokes.map((index) => (
        <group key={index} rotation={[0, 0, (index / spokeCount) * Math.PI * 2]}>
          <mesh position={[0, 0.52, 0]} rotation={[0, 0, -0.16]} castShadow><boxGeometry args={[model === 'mesh-10' ? 0.075 : 0.13, 0.95, 0.11]} /><meshStandardMaterial color={finish} metalness={0.86} roughness={0.22} /></mesh>
          {model === 'split-5' && <mesh position={[0.12, 0.56, 0]} rotation={[0, 0, -0.16]} castShadow><boxGeometry args={[0.065, 0.82, 0.1]} /><meshStandardMaterial color={finish} metalness={0.86} roughness={0.22} /></mesh>}
        </group>
      ))}
      <mesh position={[0, 0, 0.09]}><cylinderGeometry args={[0.28, 0.28, 0.12, 48]} /><meshStandardMaterial color="#171717" metalness={0.7} roughness={0.28} /></mesh>
      <mesh position={[0, 0, 0.17]}><cylinderGeometry args={[0.19, 0.19, 0.035, 48]} /><meshStandardMaterial color={finish} metalness={0.9} roughness={0.18} /></mesh>
    </group>
  );
}

export default function WheelScene({ model, finish }) {
  return (
    <div className="canvas-wrap">
      <Canvas camera={{ position: [3.2, 2.4, 3.2], fov: 34 }} dpr={[1, 1.8]} shadows>
        <color attach="background" args={['#171717']} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 5, 4]} intensity={3.2} castShadow />
        <directionalLight position={[-4, 1, -3]} intensity={1.4} />
        <Wheel model={model} finish={finish} />
        <ContactShadows position={[0, -1.25, 0]} opacity={0.42} scale={5} blur={2.6} />
        <Environment preset="studio" />
        <OrbitControls enablePan={false} minDistance={2.4} maxDistance={6} />
      </Canvas>
    </div>
  );
}
