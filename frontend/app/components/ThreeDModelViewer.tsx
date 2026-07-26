'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  Environment,
  Center,
  useGLTF,
} from '@react-three/drei';

import './ThreeDModelViewer.css';

interface Props {
  modelPath: string;
  title?: string;
  description?: string;
  className?: string;
  style?: React.CSSProperties;
}

function Model({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);

  return (
    <Center>
      <group position={[0, 0.3, 0]}>
        <primitive object={scene} />
      </group>
    </Center>
  );
}

export default function ThreeDModelViewer({
  modelPath,
  title = 'Nuestra Grúa en 3D',
  description = 'Explora nuestro modelo 3D desde todos los ángulos.',
  className = '',
  style = {},
}: Props) {
  const [visible, setVisible] = useState(false);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`three-d-model-viewer ${className}`}
      style={style}
    >
      <div className="three-d-model-viewer-header">
        <h2 className="three-d-model-viewer-title">{title}</h2>

        <p className="three-d-model-viewer-description">
          {description}
        </p>
      </div>

      <div className="three-d-model-viewer-canvas">
        {visible ? (
          <Canvas
            shadows
            camera={{
              position: [6, 4, 8],
              fov: 40,
            }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
            }}
          >
            {/* Luces */}

            <ambientLight intensity={1.2} />

            <directionalLight
              position={[8, 8, 5]}
              intensity={2.5}
              castShadow
            />

            <directionalLight
              position={[-5, 3, -4]}
              intensity={1}
            />

            {/* HDR */}

            <Environment preset="city" />

            <Suspense fallback={null}>
              <Model modelPath={modelPath} />
            </Suspense>

            {/* Controles */}

            <OrbitControls

              makeDefault

              enablePan={false}

              enableZoom

              enableRotate

              enableDamping

              dampingFactor={0.08}

              autoRotate

              autoRotateSpeed={0.5}

              minDistance={1}

              maxDistance={2}

              rotateSpeed={0.8}

              minPolarAngle={Math.PI / 2.3}

              maxPolarAngle={Math.PI / 2.3}

            />
          </Canvas>
        ) : (
          <div className="viewer-loading">
            Cargando modelo 3D...
          </div>
        )}
      </div>
    </section>
  );
}