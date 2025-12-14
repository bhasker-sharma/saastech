import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Html } from '@react-three/drei'
import * as THREE from 'three'
import { SERVICES } from '../utils/constants'

const ServiceMarker = ({ position, service, onClick, isHovered, onHover }) => {
  const markerRef = useRef()

  useFrame((state) => {
    if (markerRef.current && isHovered) {
      markerRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.2)
    } else if (markerRef.current) {
      markerRef.current.scale.setScalar(1)
    }
  })

  return (
    <group position={position}>
      <Sphere
        ref={markerRef}
        args={[0.08, 16, 16]}
        onClick={onClick}
        onPointerOver={() => onHover(service.id)}
        onPointerOut={() => onHover(null)}
      >
        <meshStandardMaterial
          color={isHovered ? "#f59e0b" : "#0ea5e9"}
          emissive={isHovered ? "#f59e0b" : "#0ea5e9"}
          emissiveIntensity={isHovered ? 1 : 0.5}
        />
      </Sphere>

      {/* Pulsing ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.12, 0.01, 16, 32]} />
        <meshBasicMaterial color="#0ea5e9" transparent opacity={0.5} />
      </mesh>

      {/* Label - only visible on hover */}
      {isHovered && (
        <Html distanceFactor={8} position={[0, 0.25, 0]} center>
          <div className="bg-gray-900/95 text-white px-3 py-2 rounded-lg shadow-xl border border-blue-500 whitespace-nowrap">
            <div className="font-semibold text-sm">{service.title}</div>
            <div className="text-xs text-blue-300 mt-1">{service.description}</div>
          </div>
        </Html>
      )}
    </group>
  )
}

const GlobeWithNodes = ({ onServiceClick }) => {
  const globeRef = useRef()
  const [hoveredService, setHoveredService] = useState(null)
  const [isPaused, setIsPaused] = useState(false)

  useFrame((state) => {
    if (globeRef.current && !isPaused) {
      globeRef.current.rotation.y += 0.001 // Slower rotation
    }
  })

  const handleServiceHover = (serviceId) => {
    setHoveredService(serviceId)
    setIsPaused(serviceId !== null) // Pause rotation when hovering
  }

  // Calculate positions for 6 services evenly distributed on globe surface
  const getServicePosition = (index, total) => {
    const radius = 1.35
    const phi = Math.acos(-1 + (2 * index) / total)
    const theta = Math.sqrt(total * Math.PI) * phi

    return [
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi),
      radius * Math.cos(phi),
    ]
  }

  const servicePositions = SERVICES.map((_, index) =>
    getServicePosition(index, SERVICES.length)
  )

  return (
    <group>
      {/* Main Globe */}
      <Sphere ref={globeRef} args={[1.2, 64, 64]}>
        <MeshDistortMaterial
          color="#1e3a8a"
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.4}
          metalness={0.8}
        />
      </Sphere>

      {/* Wireframe overlay */}
      <Sphere args={[1.21, 32, 32]}>
        <meshBasicMaterial
          color="#3b82f6"
          wireframe
          transparent
          opacity={0.1}
        />
      </Sphere>

      {/* Service Markers */}
      {SERVICES.map((service, idx) => (
        <ServiceMarker
          key={service.id}
          position={servicePositions[idx]}
          service={service}
          isHovered={hoveredService === service.id}
          onHover={handleServiceHover}
          onClick={() => onServiceClick && onServiceClick(service)}
        />
      ))}

      {/* Connection lines between services */}
      {SERVICES.map((_, idx) => {
        if (idx < SERVICES.length - 1) {
          return (
            <Line
              key={`line-${idx}`}
              points={[servicePositions[idx], servicePositions[idx + 1]]}
              color="#0ea5e9"
              lineWidth={1}
            />
          )
        }
        return null
      })}

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0ea5e9" />
    </group>
  )
}

const Line = ({ points, color, lineWidth }) => {
  const ref = useRef()

  const geometry = new THREE.BufferGeometry().setFromPoints(
    points.map(p => new THREE.Vector3(...p))
  )

  return (
    <line ref={ref} geometry={geometry}>
      <lineBasicMaterial
        color={color}
        linewidth={lineWidth}
        transparent
        opacity={0.3}
      />
    </line>
  )
}

const Globe3D = ({ onServiceClick }) => {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <GlobeWithNodes onServiceClick={onServiceClick} />
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          minDistance={4}
          maxDistance={8}
        />
      </Canvas>
    </div>
  )
}

export default Globe3D
