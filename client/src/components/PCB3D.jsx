import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Box, RoundedBox } from '@react-three/drei'

const PCBModel = () => {
  const pcbRef = useRef()

  useFrame((state) => {
    if (pcbRef.current) {
      pcbRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3
      pcbRef.current.rotation.x = -0.3
    }
  })

  // PCB components positions
  const components = [
    { pos: [0.3, 0.05, 0.2], size: [0.3, 0.08, 0.3], color: '#1a1a1a' },
    { pos: [-0.3, 0.05, 0.2], size: [0.25, 0.08, 0.25], color: '#2a2a2a' },
    { pos: [0.3, 0.05, -0.3], size: [0.2, 0.12, 0.2], color: '#1a1a1a' },
    { pos: [-0.3, 0.05, -0.3], size: [0.15, 0.06, 0.15], color: '#3a3a3a' },
    { pos: [0, 0.05, 0], size: [0.4, 0.1, 0.1], color: '#1a1a1a' },
  ]

  // Resistors and capacitors
  const smallComponents = Array.from({ length: 20 }, (_, i) => ({
    pos: [
      (Math.random() - 0.5) * 1.8,
      0.03,
      (Math.random() - 0.5) * 1.2,
    ],
    size: [0.08, 0.04, 0.03],
    color: Math.random() > 0.5 ? '#8B4513' : '#FFD700',
  }))

  return (
    <group ref={pcbRef}>
      {/* PCB Base */}
      <RoundedBox args={[2, 0.05, 1.3]} radius={0.02}>
        <meshStandardMaterial color="#0d4f1a" roughness={0.7} metalness={0.3} />
      </RoundedBox>

      {/* Circuit traces */}
      <Box args={[1.8, 0.051, 0.02]} position={[0, 0.001, 0.3]}>
        <meshStandardMaterial color="#c87533" metalness={0.9} roughness={0.1} />
      </Box>
      <Box args={[0.02, 0.051, 1.2]} position={[0.4, 0.001, 0]}>
        <meshStandardMaterial color="#c87533" metalness={0.9} roughness={0.1} />
      </Box>
      <Box args={[1.8, 0.051, 0.02]} position={[0, 0.001, -0.3]}>
        <meshStandardMaterial color="#c87533" metalness={0.9} roughness={0.1} />
      </Box>

      {/* Large components */}
      {components.map((comp, idx) => (
        <Box key={idx} args={comp.size} position={comp.pos}>
          <meshStandardMaterial
            color={comp.color}
            roughness={0.5}
            metalness={0.8}
          />
        </Box>
      ))}

      {/* Small components */}
      {smallComponents.map((comp, idx) => (
        <Box key={`small-${idx}`} args={comp.size} position={comp.pos}>
          <meshStandardMaterial color={comp.color} roughness={0.6} />
        </Box>
      ))}

      {/* LED indicators */}
      {[
        [-0.8, 0.04, 0.5],
        [-0.7, 0.04, 0.5],
        [-0.6, 0.04, 0.5],
      ].map((pos, idx) => (
        <Box key={`led-${idx}`} args={[0.05, 0.03, 0.05]} position={pos}>
          <meshStandardMaterial
            color={idx === 0 ? '#00ff00' : '#ff0000'}
            emissive={idx === 0 ? '#00ff00' : '#ff0000'}
            emissiveIntensity={0.5}
          />
        </Box>
      ))}

      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} color="#3b82f6" />
    </group>
  )
}

const PCB3D = () => {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 2, 3], fov: 50 }}>
        <PCBModel />
        <OrbitControls
          enableZoom={true}
          minDistance={2}
          maxDistance={6}
          enablePan={false}
        />
      </Canvas>
    </div>
  )
}

export default PCB3D
