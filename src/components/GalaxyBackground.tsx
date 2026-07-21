import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
  speed: number;
  angle: number;
  radius: number;
  armIndex: number;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
}

interface WireframeObject {
  type: 'cube' | 'octahedron' | 'ring';
  center: Point3D;
  vertices: Point3D[];
  edges: Edge[];
  rotX: number;
  rotY: number;
  rotZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  scale: number;
}

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef({ y: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Color definitions matching design spec
    const colors = [
      '#8B5CF6', // Purple
      '#00BFFF', // Electric Blue
      '#00E5FF', // Neon Cyan
      '#FF3CAC', // Pink Accent
    ];

    // Handle mouse move
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - width / 2) * 0.5;
      mouseRef.current.targetY = (e.clientY - height / 2) * 0.5;
    };

    // Handle mobile gyroscope / device tilt
    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta !== null && e.gamma !== null) {
        // Natural resting angle is tilting ~45 degrees back
        const deltaBeta = e.beta - 55;
        const deltaGamma = e.gamma;

        // Clamp the tilt values
        const maxTilt = 25;
        const clampedBeta = Math.max(-maxTilt, Math.min(maxTilt, deltaBeta));
        const clampedGamma = Math.max(-maxTilt, Math.min(maxTilt, deltaGamma));

        // Scale tilt to match mouse-like target offsets
        mouseRef.current.targetX = clampedGamma * 12;
        mouseRef.current.targetY = clampedBeta * 12;
      }
    };

    // Handle scroll
    const handleScroll = () => {
      scrollRef.current.targetY = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Request permission if needed (iOS 13+) and register gyroscope listener
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      const requestGyroPermission = async () => {
        try {
          const response = await (DeviceOrientationEvent as any).requestPermission();
          if (response === 'granted') {
            window.addEventListener('deviceorientation', handleDeviceOrientation);
          }
        } catch (err) {
          console.warn('Gyroscope permission request failed:', err);
        }
      };
      
      // Let iOS register on first interaction click
      window.addEventListener('click', requestGyroPermission, { once: true });
    } else {
      window.addEventListener('deviceorientation', handleDeviceOrientation);
    }

    // Handle resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // --- GENERATE 3D GALAXY PARTICLES ---
    const particleCount = width < 768 ? 800 : 1800;
    const particles: Particle[] = [];
    const focalLength = 400; // perspective focal length
    const galaxyArms = 4;

    for (let i = 0; i < particleCount; i++) {
      // Logarithmic spiral math
      const r = Math.pow(Math.random(), 1.5) * 500 + 5; // density near center
      const armIndex = i % galaxyArms;
      const baseAngle = (armIndex * 2 * Math.PI) / galaxyArms;
      const spiralFactor = 1.8;
      const angle = baseAngle + r * 0.005 * spiralFactor + (Math.random() - 0.5) * 0.35;

      // Convert spiral coord to 3D with depth thickness
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      // Stars are distributed in a thin disk with a thicker central bulge
      const bulgeFactor = Math.max(0, 1 - r / 200);
      const z = (Math.random() - 0.5) * (30 + bulgeFactor * 100);

      // Select color based on distance
      let color = colors[Math.floor(Math.random() * colors.length)];
      if (r < 60) {
        // Bright white/cyan core
        color = '#E0F7FA';
      } else if (r > 350) {
        // Deep purple/magenta outer arms
        color = Math.random() > 0.5 ? '#FF3CAC' : '#8B5CF6';
      }

      particles.push({
        x,
        y,
        z,
        color,
        size: Math.random() * 1.5 + 0.4,
        speed: (Math.random() * 0.002 + 0.0005) * (1 - r / 1200), // core rotates slightly faster
        angle,
        radius: r,
        armIndex,
      });
    }

    // --- GENERATE FLOATING WIREFRAME 3D OBJECTS ---
    const wireframes: WireframeObject[] = [
      // 1. Rotating Cube
      {
        type: 'cube',
        center: { x: -280, y: -150, z: 120 },
        vertices: [
          { x: -1, y: -1, z: -1 }, { x: 1, y: -1, z: -1 }, { x: 1, y: 1, z: -1 }, { x: -1, y: 1, z: -1 },
          { x: -1, y: -1, z: 1 }, { x: 1, y: -1, z: 1 }, { x: 1, y: 1, z: 1 }, { x: -1, y: 1, z: 1 }
        ],
        edges: [
          { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 0 }, // Back
          { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 4 }, // Front
          { a: 0, b: 4 }, { a: 1, b: 5 }, { a: 2, b: 6 }, { a: 3, b: 7 }  // Connections
        ],
        rotX: Math.random(), rotY: Math.random(), rotZ: 0,
        rotSpeedX: 0.003, rotSpeedY: 0.005, rotSpeedZ: 0.001,
        scale: 40
      },
      // 2. Octahedron (Double Pyramid)
      {
        type: 'octahedron',
        center: { x: 300, y: 180, z: 50 },
        vertices: [
          { x: 0, y: -1.4, z: 0 }, // top
          { x: -1, y: 0, z: -1 }, { x: 1, y: 0, z: -1 }, { x: 1, y: 0, z: 1 }, { x: -1, y: 0, z: 1 }, // middle plane
          { x: 0, y: 1.4, z: 0 }  // bottom
        ],
        edges: [
          { a: 0, b: 1 }, { a: 0, b: 2 }, { a: 0, b: 3 }, { a: 0, b: 4 }, // Top pyramid
          { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 1 }, // Belt
          { a: 5, b: 1 }, { a: 5, b: 2 }, { a: 5, b: 3 }, { a: 5, b: 4 }  // Bottom pyramid
        ],
        rotX: Math.random(), rotY: Math.random(), rotZ: 0,
        rotSpeedX: 0.006, rotSpeedY: 0.002, rotSpeedZ: 0.004,
        scale: 45
      }
    ];

    // Helper to rotate point in 3D
    const rotatePoint = (pt: Point3D, rx: number, ry: number, rz: number): Point3D => {
      // Rotate Z
      let x1 = pt.x * Math.cos(rz) - pt.y * Math.sin(rz);
      let y1 = pt.x * Math.sin(rz) + pt.y * Math.cos(rz);
      let z1 = pt.z;

      // Rotate Y
      let x2 = x1 * Math.cos(ry) + z1 * Math.sin(ry);
      let y2 = y1;
      let z2 = -x1 * Math.sin(ry) + z1 * Math.cos(ry);

      // Rotate X
      let x3 = x2;
      let y3 = y2 * Math.cos(rx) - z2 * Math.sin(rx);
      let z3 = y2 * Math.sin(rx) + z2 * Math.cos(rx);

      return { x: x3, y: y3, z: z3 };
    };

    // Synthwave horizontal-perspective grid parameter
    let gridOffset = 0;

    // --- ANIMATION LOOP ---
    const render = () => {
      // Smooth interpolation (lerp) for mouse & scroll
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      const scroll = scrollRef.current;
      scroll.y += (scroll.targetY - scroll.y) * 0.1;

      // Set up deep dark futuristic background
      ctx.fillStyle = '#03030c';
      ctx.fillRect(0, 0, width, height);

      // 1. DRAW AMBIENT NEON GLOWS (Blurry morphing blobs)
      // Top-right purple glow
      const trGlow = ctx.createRadialGradient(
        width * 0.85 + mouse.x * 0.3,
        height * 0.15 + mouse.y * 0.3,
        0,
        width * 0.85 + mouse.x * 0.3,
        height * 0.15 + mouse.y * 0.3,
        450
      );
      trGlow.addColorStop(0, 'rgba(139, 92, 246, 0.14)');
      trGlow.addColorStop(0.5, 'rgba(139, 92, 246, 0.04)');
      trGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = trGlow;
      ctx.fillRect(0, 0, width, height);

      // Bottom-left cyan glow
      const blGlow = ctx.createRadialGradient(
        width * 0.15 - mouse.x * 0.2,
        height * 0.8 - scroll.y * 0.2,
        0,
        width * 0.15 - mouse.x * 0.2,
        height * 0.8 - scroll.y * 0.2,
        500
      );
      blGlow.addColorStop(0, 'rgba(0, 229, 255, 0.12)');
      blGlow.addColorStop(0.5, 'rgba(0, 229, 255, 0.03)');
      blGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = blGlow;
      ctx.fillRect(0, 0, width, height);

      // Middle pink glow (subtle)
      const midGlow = ctx.createRadialGradient(
        width / 2 + mouse.x * 0.5,
        height / 2 + mouse.y * 0.5 - scroll.y * 0.1,
        0,
        width / 2 + mouse.x * 0.5,
        height / 2 + mouse.y * 0.5 - scroll.y * 0.1,
        300
      );
      midGlow.addColorStop(0, 'rgba(255, 60, 172, 0.08)');
      midGlow.addColorStop(0.6, 'rgba(255, 60, 172, 0.01)');
      midGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = midGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. DRAW PERSPECTIVE CYBER GRID (at bottom of screen)
      const gridY = height * 0.72;
      const horizonY = height * 0.58;
      const gridWidth = width * 2;
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 191, 255, 0.11)'; // Electric Blue low opacity
      ctx.lineWidth = 1;

      // Animate grid offset forward
      gridOffset += 0.45;
      if (gridOffset >= 40) gridOffset = 0;

      // Draw horizontal vanishing lines
      const maxGridLines = 14;
      for (let j = 0; j < maxGridLines; j++) {
        // Logarithmic spacing to simulate perspective
        const progress = j / maxGridLines;
        const mappedY = horizonY + Math.pow(progress, 1.9) * (height - horizonY) + gridOffset * (progress * 0.8);
        if (mappedY > horizonY && mappedY < height) {
          ctx.beginPath();
          ctx.moveTo((width - gridWidth) / 2, mappedY);
          ctx.lineTo((width + gridWidth) / 2, mappedY);
          ctx.stroke();
        }
      }

      // Draw vertical perspective grid lines pointing to vanishing center
      const columns = 28;
      const vanX = width / 2;
      const vanY = horizonY;
      for (let col = -columns / 2; col <= columns / 2; col++) {
        const xOnGridBottom = width / 2 + (col * (gridWidth / columns));
        ctx.beginPath();
        ctx.moveTo(vanX + (col * 2), vanY); // small offset at vanishing point
        ctx.lineTo(xOnGridBottom, height);
        ctx.stroke();
      }

      // Draw horizontal divider at horizon
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.15)';
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(width, horizonY);
      ctx.stroke();
      ctx.restore();

      // 3. RENDER 3D GALAXY
      ctx.save();
      // Apply center translate + mouse reactive parallax
      ctx.translate(width / 2 + mouse.x * 0.15, height * 0.45 + mouse.y * 0.15 - scroll.y * 0.08);

      const radX = scroll.y * 0.0004 + 0.35; // Slight isometric tilt
      const radY = scroll.y * 0.0006 + 0.001; // Tiny base rotation

      particles.forEach((p) => {
        // Rotate the star in 3D
        p.angle += p.speed;

        // Current coordinates relative to galaxy center
        const currX = Math.cos(p.angle) * p.radius;
        const currY = Math.sin(p.angle) * p.radius;

        // Apply a slight 3D rotation matrix
        // Rotated Z remains same in simple isometric tilt
        const rotX_3d = currX;
        const rotY_3d = currY * Math.cos(radX) - p.z * Math.sin(radX);
        const rotZ_3d = currY * Math.sin(radX) + p.z * Math.cos(radX);

        // Project 3D coordinate onto 2D viewport
        const zDepth = rotZ_3d + 600; // translate on Z to avoid behind-camera clipping
        if (zDepth <= 0) return;

        const scale = focalLength / zDepth;
        const px = rotX_3d * scale;
        const py = rotY_3d * scale;

        // Depth Cueing (Fog - make further stars fainter and smaller)
        const alpha = Math.min(1.0, Math.max(0.1, scale * 1.3));
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;

        ctx.beginPath();
        ctx.arc(px, py, p.size * scale * 1.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 4. DRAW FLOATING 3D WIREFRAME GEOMETRIES WITH PERSPECTIVE
      wireframes.forEach((obj) => {
        // Update rotations
        obj.rotX += obj.rotSpeedX;
        obj.rotY += obj.rotSpeedY;
        obj.rotZ += obj.rotSpeedZ;

        // Subtle floating bounce animation
        const bounce = Math.sin(Date.now() * 0.0012 + obj.center.x) * 12;

        ctx.save();
        ctx.lineWidth = 1.2;

        const projectedVertices: { x: number; y: number }[] = [];

        // Project all vertices
        obj.vertices.forEach((v) => {
          // Scale vertex first
          const sv = { x: v.x * obj.scale, y: v.y * obj.scale, z: v.z * obj.scale };

          // Rotate vertex
          const rv = rotatePoint(sv, obj.rotX, obj.rotY, obj.rotZ);

          // Translate to its world position in 3D
          const wx = obj.center.x + rv.x + mouse.x * 0.28;
          const wy = obj.center.y + rv.y + bounce + mouse.y * 0.28 - scroll.y * 0.04;
          const wz = obj.center.z + rv.z;

          // Project to 2D
          const zDepth = wz + 500;
          const scale = focalLength / zDepth;
          const px = width / 2 + wx * scale;
          const py = height / 2 + wy * scale;

          projectedVertices.push({ x: px, y: py });
        });

        // Set neon gradient stroke based on shape position
        const primaryColor = obj.type === 'cube' ? '#8B5CF6' : '#00E5FF';
        ctx.strokeStyle = primaryColor;
        ctx.shadowBlur = 8;
        ctx.shadowColor = primaryColor;
        ctx.globalAlpha = 0.52;

        // Draw edges
        obj.edges.forEach((edge) => {
          const ptA = projectedVertices[edge.a];
          const ptB = projectedVertices[edge.b];
          if (ptA && ptB) {
            ctx.beginPath();
            ctx.moveTo(ptA.x, ptA.y);
            ctx.lineTo(ptB.x, ptB.y);
            ctx.stroke();
          }
        });

        // Optionally, draw small shiny dots on vertices
        ctx.fillStyle = '#ffffff';
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#ffffff';
        ctx.globalAlpha = 0.7;
        projectedVertices.forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();
      });

      // 5. DRAW FINE FLOATING PARTICLES (Dust overlay)
      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = '#00BFFF';
      for (let j = 0; j < 35; j++) {
        const dustX = (Math.sin(j * 153 + Date.now() * 0.0001) * 0.5 + 0.5) * width;
        const dustY = ((j * 373 + Date.now() * 0.02) % height);
        const dustSize = (j % 3) + 1;
        ctx.beginPath();
        ctx.arc(dustX, dustY, dustSize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none select-none">
      {/* Underlying Noise Texture / Cyber Grid Matrix */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none bg-repeat z-10" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
      
      {/* 3D Canvas rendering Galaxy and Geometries */}
      <canvas ref={canvasRef} className="block w-full h-full" />
      
      {/* Bottom fog to blend grid nicely with footer/page backgrounds */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050510] to-transparent pointer-events-none" />
    </div>
  );
}
