'use client';

import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  Environment,
  useGLTF,
} from '@react-three/drei';
import { FaTruckLoading } from 'react-icons/fa';

import './ThreeDModelViewer.css';

// Una variante del modelo 3D (p. ej. grúa estándar, con techo, con techo y cuchara).
export interface ModelLevel {
  id: string;
  label: string;
  modelPath: string;
}

interface Props {
  levels: ModelLevel[];
  title?: string;
  description?: string;
  className?: string;
  style?: React.CSSProperties;
}

function Model({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);

  return (
    <group position={[0, -0.1, 0]}>
      <primitive object={scene} />
    </group>
  );
}

// Algunos modelos (techo, cuchara) todavía no se han entregado. Si el archivo
// .glb no existe, useGLTF lanza un error durante el render: lo capturamos aquí
// y avisamos al padre con `onError` en vez de romper el visor entero. No
// renderizamos ningún aviso aquí dentro: este boundary vive dentro del
// <Canvas> de react-three-fiber, que solo entiende objetos de Three.js, no
// HTML normal.
class ModelErrorBoundary extends Component<
  { modelPath: string; onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  componentDidUpdate(prevProps: { modelPath: string }) {
    if (prevProps.modelPath !== this.props.modelPath && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return null;
    }

    return this.props.children;
  }
}

export default function ThreeDModelViewer({
  levels,
  title = 'Nuestra Grúa en 3D',
  description = 'Explora nuestro modelo 3D desde todos los ángulos.',
  className = '',
  style = {},
}: Props) {
  const [visible, setVisible] = useState(false);
  const [selectedLevelId, setSelectedLevelId] = useState(levels[0].id);
  const [modelError, setModelError] = useState(false);
  const selectedLevel =
    levels.find((level) => level.id === selectedLevelId) ?? levels[0];

  const ref = useRef<HTMLDivElement>(null);

  const handleSelectLevel = (levelId: string) => {
    setModelError(false);
    setSelectedLevelId(levelId);
  };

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

      {levels.length > 1 && (
        <div className="three-d-model-viewer-levels" role="group" aria-label="Nivel de carga de la grúa">
          {levels.map((level) => (
            <button
              key={level.id}
              type="button"
              onClick={() => handleSelectLevel(level.id)}
              className={`three-d-model-viewer-level-btn ${
                level.id === selectedLevelId ? 'is-active' : ''
              }`}
              aria-pressed={level.id === selectedLevelId}
            >
              {level.label}
            </button>
          ))}
        </div>
      )}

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

            <ModelErrorBoundary
              modelPath={selectedLevel.modelPath}
              onError={() => setModelError(true)}
            >
              <Suspense fallback={null}>
                <Model
                  key={selectedLevel.modelPath}
                  modelPath={selectedLevel.modelPath}
                />
              </Suspense>
            </ModelErrorBoundary>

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

              rotateSpeed={0.5}

              minPolarAngle={Math.PI / 2.3}

              maxPolarAngle={Math.PI / 2.3}

            />
          </Canvas>
        ) : (
          <div className="viewer-loading">
            Cargando modelo 3D...
          </div>
        )}

        {modelError && (
          <div className="three-d-model-viewer-fallback">
            <FaTruckLoading className="three-d-model-viewer-fallback-icon" />
            <span>Este modelo estará disponible próximamente.</span>
          </div>
        )}
      </div>
    </section>
  );
}
