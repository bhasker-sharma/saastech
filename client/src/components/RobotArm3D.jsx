import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Cylinder, Box } from '@react-three/drei'
import * as THREE from 'three'

const RobotArmModel = () => {
  const baseRef = useRef()
  const arm1Ref = useRef()
  const arm2Ref = useRef()
  const gripperRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime

    // Rotate base
    if (baseRef.current) {
      baseRef.current.rotation.y = Math.sin(t * 0.5) * 0.5
    }

    // Move first arm
    if (arm1Ref.current) {
      arm1Ref.current.rotation.z = Math.sin(t * 0.3) * 0.3 - 0.2
    }

    // Move second arm
    if (arm2Ref.current) {
      arm2Ref.current.rotation.z = Math.sin(t * 0.4) * 0.4
    }

    // Animate gripper
    if (gripperRef.current) {
      const grip = Math.sin(t * 2) * 0.05 + 0.1
      gripperRef.current.children[0].position.x = grip
      gripperRef.current.children[1].position.x = -grip
    }
  })

  return (
    <group position={[0, -1, 0]}>
      {/* Base */}
      <group ref={baseRef}>
        <Cylinder args={[0.5, 0.6, 0.3, 32]}>
          <meshStandardMaterial color="#1e3a8a" metalness={0.8} roughness={0.2} />
        </Cylinder>

        {/* First arm segment */}
        <group ref={arm1Ref} position={[0, 0.15, 0]}>
          {/* Joint */}
          <Cylinder args={[0.15, 0.15, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
          </Cylinder>

          {/* Arm segment 1 */}
          <Box args={[0.15, 1.2, 0.15]} position={[0, 0.6, 0]}>
            <meshStandardMaterial color="#3b82f6" metalness={0.7} roughness={0.3} />
          </Box>

          {/* Second arm segment */}
          <group ref={arm2Ref} position={[0, 1.2, 0]}>
            {/* Joint */}
            <Cylinder args={[0.12, 0.12, 0.2, 32]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
            </Cylinder>

            {/* Arm segment 2 */}
            <Box args={[0.12, 1, 0.12]} position={[0, 0.5, 0]}>
              <meshStandardMaterial color="#0ea5e9" metalness={0.7} roughness={0.3} />
            </Box>

            {/* Gripper base */}
            <group ref={gripperRef} position={[0, 1, 0]}>
              {/* Gripper fingers */}
              <Box args={[0.05, 0.3, 0.08]} position={[0.1, 0, 0]}>
                <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
              </Box>
              <Box args={[0.05, 0.3, 0.08]} position={[-0.1, 0, 0]}>
                <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
              </Box>

              {/* Gripper palm */}
              <Box args={[0.25, 0.08, 0.08]} position={[0, -0.15, 0]}>
                <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
              </Box>
            </group>
          </group>
        </group>
      </group>

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-3, 3, -3]} intensity={0.6} color="#0ea5e9" />
      <pointLight position={[0, 3, 0]} intensity={0.5} color="#3b82f6" />
    </group>
  )
}

const RobotArm3D = () => {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [3, 2, 3], fov: 50 }}>
        <RobotArmModel />
        <OrbitControls
          enableZoom={true}
          minDistance={3}
          maxDistance={8}
          enablePan={false}
        />
        <gridHelper args={[10, 10, '#1e3a8a', '#1e3a8a']} position={[0, -1, 0]} />
      </Canvas>
    </div>
  )
}

export default RobotArm3D
