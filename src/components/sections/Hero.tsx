import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

/* ══════════════════════════════════════════
   Ocean 3D Background
══════════════════════════════════════════ */
const OceanCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;
    let W = mount.clientWidth, H = mount.clientHeight;

    /* ── Renderer ── */
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000a14, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    mount.appendChild(renderer.domElement);

    /* ── Scene / Camera ── */  
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x00111f, 0.018);

    const camera = new THREE.PerspectiveCamera(65, W / H, 0.1, 2000);
    camera.position.set(0, 6, 18);
    camera.lookAt(0, 0, 0);

    /* ── Sky gradient background ── */
    const skyGeo = new THREE.SphereGeometry(800, 32, 32);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        uTop:    { value: new THREE.Color(0x000814) },
        uMid:    { value: new THREE.Color(0x001832) },
        uBottom: { value: new THREE.Color(0x002244) },
      },
      vertexShader: `
        varying vec3 vPos;
        void main() { vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
      `,
      fragmentShader: `
        uniform vec3 uTop, uMid, uBottom;
        varying vec3 vPos;
        void main() {
          float t = clamp((vPos.y + 800.0) / 1600.0, 0.0, 1.0);
          vec3 col = mix(uBottom, mix(uMid, uTop, clamp((t-0.4)/0.6,0.0,1.0)), clamp(t/0.4,0.0,1.0));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    scene.add(new THREE.Mesh(skyGeo, skyMat));

    /* ── Stars ── */
    const starGeo = new THREE.BufferGeometry();
    const starCount = 3000;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 400 + Math.random() * 300;
      const phi = Math.acos(2 * Math.random() - 1);
      const th  = Math.random() * Math.PI * 2;
      // keep stars in upper hemisphere (above horizon)
      const yy = Math.abs(r * Math.cos(phi));
      starPos[i * 3]     = r * Math.sin(phi) * Math.cos(th);
      starPos[i * 3 + 1] = yy;
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(th);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xaaccff, size: 0.9, sizeAttenuation: true, transparent: true, opacity: 0.8 });
    scene.add(new THREE.Points(starGeo, starMat));

    /* ── Moon glow billboard ── */
    const moonCanvas = document.createElement('canvas');
    moonCanvas.width = moonCanvas.height = 256;
    const mctx = moonCanvas.getContext('2d')!;
    const mg = mctx.createRadialGradient(128,128,4, 128,128,128);
    mg.addColorStop(0,    'rgba(200,230,255,1.0)');
    mg.addColorStop(0.12, 'rgba(170,210,255,0.92)');
    mg.addColorStop(0.35, 'rgba(100,170,255,0.40)');
    mg.addColorStop(0.65, 'rgba(50,120,255,0.12)');
    mg.addColorStop(1,    'rgba(0,40,100,0)');
    mctx.fillStyle = mg;
    mctx.fillRect(0,0,256,256);
    const moonTex = new THREE.CanvasTexture(moonCanvas);
    const moonSprite = new THREE.Mesh(
      new THREE.PlaneGeometry(28, 28),
      new THREE.MeshBasicMaterial({ map: moonTex, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
    );
    moonSprite.position.set(-80, 120, -400);
    scene.add(moonSprite);

    /* ── Ocean plane with custom wave shader ── */
    const SEGS = 256;
    const SIZE = 200;
    const oceanGeo = new THREE.PlaneGeometry(SIZE, SIZE, SEGS, SEGS);
    // Flatten — shader drives the displacement
    oceanGeo.rotateX(-Math.PI / 2);

    const oceanUniforms = {
      uTime:       { value: 0.0 },
      uDeep:       { value: new THREE.Color(0x001428) },
      uShallow:    { value: new THREE.Color(0x003d6b) },
      uFoam:       { value: new THREE.Color(0x8ac8ff) },
      uSunDir:     { value: new THREE.Vector3(0.4, 0.7, 0.6).normalize() },
      uSunColor:   { value: new THREE.Color(0x88ccff) },
      uCameraPos:  { value: camera.position },
    };

    const oceanMat = new THREE.ShaderMaterial({
      uniforms: oceanUniforms,
      transparent: true,
      side: THREE.FrontSide,
      vertexShader: `
        uniform float uTime;
        varying vec3  vWorldPos;
        varying float vWaveHeight;
        varying vec3  vNormal3;

        // Gerstner wave
        vec3 gerstner(vec3 pos, vec2 dir, float amp, float freq, float speed, float steep) {
          float phase = freq * dot(dir, pos.xz) + speed * uTime;
          float c = cos(phase), s = sin(phase);
          return vec3(
            steep * amp * dir.x * c,
            amp * s,
            steep * amp * dir.y * c
          );
        }

        vec3 gerstnerNormal(vec3 pos, vec2 dir, float amp, float freq, float speed, float steep) {
          float phase = freq * dot(dir, pos.xz) + speed * uTime;
          float WA = freq * amp;
          float c = cos(phase), s = sin(phase);
          return vec3(
            -dir.x * WA * c,
            1.0 - steep * WA * s,
            -dir.y * WA * c
          );
        }

        void main() {
          vec3 pos = position;

          vec3 w1  = gerstner(pos, normalize(vec2(1.0,  0.3)), 0.55, 0.30, 0.8, 0.95);
          vec3 w2  = gerstner(pos, normalize(vec2(-0.6, 1.0)), 0.38, 0.55, 1.2, 0.85);
          vec3 w3  = gerstner(pos, normalize(vec2(0.4, -0.8)), 0.22, 0.80, 1.6, 0.75);
          vec3 w4  = gerstner(pos, normalize(vec2(-1.0, 0.5)), 0.14, 1.20, 2.0, 0.65);
          vec3 w5  = gerstner(pos, normalize(vec2(0.7,  0.7)), 0.09, 1.80, 2.8, 0.50);
          vec3 w6  = gerstner(pos, normalize(vec2(-0.3,-0.9)), 0.06, 2.50, 3.2, 0.40);

          pos += w1 + w2 + w3 + w4 + w5 + w6;

          vec3 n1 = gerstnerNormal(position, normalize(vec2(1.0,  0.3)), 0.55, 0.30, 0.8, 0.95);
          vec3 n2 = gerstnerNormal(position, normalize(vec2(-0.6, 1.0)), 0.38, 0.55, 1.2, 0.85);
          vec3 n3 = gerstnerNormal(position, normalize(vec2(0.4, -0.8)), 0.22, 0.80, 1.6, 0.75);
          vec3 n4 = gerstnerNormal(position, normalize(vec2(-1.0, 0.5)), 0.14, 1.20, 2.0, 0.65);
          vec3 n5 = gerstnerNormal(position, normalize(vec2(0.7,  0.7)), 0.09, 1.80, 2.8, 0.50);
          vec3 n6 = gerstnerNormal(position, normalize(vec2(-0.3,-0.9)), 0.06, 2.50, 3.2, 0.40);
          vec3 N = normalize(n1 + n2 + n3 + n4 + n5 + n6);

          vWaveHeight = pos.y;
          vWorldPos   = pos;
          vNormal3    = N;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3  uDeep, uShallow, uFoam;
        uniform vec3  uSunDir, uSunColor;
        uniform vec3  uCameraPos;
        uniform float uTime;

        varying vec3  vWorldPos;
        varying float vWaveHeight;
        varying vec3  vNormal3;

        // Quick hash for foam flicker
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }

        void main() {
          vec3 N = normalize(vNormal3);
          vec3 viewDir = normalize(uCameraPos - vWorldPos);

          // Depth-based colour blend
          float depth = clamp((vWaveHeight + 0.3) / 1.2, 0.0, 1.0);
          vec3 waterCol = mix(uDeep, uShallow, depth);

          // Specular highlight (Blinn-Phong)
          vec3 H = normalize(uSunDir + viewDir);
          float spec = pow(max(dot(N, H), 0.0), 180.0);
          float spec2 = pow(max(dot(N, H), 0.0), 32.0) * 0.3;

          // Fresnel
          float fresnel = pow(1.0 - max(dot(N, viewDir), 0.0), 4.0);

          // Moon reflection strip
          float moonRef = pow(max(dot(reflect(-viewDir, N), normalize(vec3(-0.4, 0.6, -1.0))), 0.0), 60.0) * 1.8;

          // Foam on wave crests
          float foam = smoothstep(0.65, 1.0, depth) * 0.55;
          // Add sparkle flicker to foam
          foam += hash(vWorldPos.xz * 0.8 + uTime * 0.3) * 0.08 * smoothstep(0.5, 1.0, depth);

          waterCol = mix(waterCol, uFoam, foam);

          // Combine
          vec3 col = waterCol
            + uSunColor * spec * 2.8
            + uSunColor * spec2
            + vec3(0.5, 0.75, 1.0) * fresnel * 0.35
            + vec3(0.8, 0.9, 1.0) * moonRef * 0.6;

          // Atmospheric depth fade (darker at horizon)
          float horizonFade = clamp(1.0 - length(vWorldPos.xz) / 120.0, 0.0, 1.0);
          col = mix(vec3(0.0, 0.03, 0.08), col, horizonFade * 0.88 + 0.12);

          gl_FragColor = vec4(col, 0.97);
        }
      `,
    });

    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    scene.add(ocean);

    /* ── Underwater / depth haze plane (below ocean, tinted) ── */
    const hazeGeo = new THREE.PlaneGeometry(SIZE * 2, SIZE * 2);
    hazeGeo.rotateX(-Math.PI / 2);
    const hazeMat = new THREE.MeshBasicMaterial({ color: 0x000810, side: THREE.DoubleSide });
    const haze = new THREE.Mesh(hazeGeo, hazeMat);
    haze.position.y = -2.5;
    scene.add(haze);

    /* ── Caustic light patches (additive sprites near surface) ── */
    const causticCount = 18;
    const caustics: { mesh: THREE.Mesh; ox: number; oz: number; phase: number } [] = [];
    const cCanvas = document.createElement('canvas');
    cCanvas.width = cCanvas.height = 64;
    const cCtx = cCanvas.getContext('2d')!;
    const cg = cCtx.createRadialGradient(32,32,0, 32,32,32);
    cg.addColorStop(0,   'rgba(100,200,255,0.55)');
    cg.addColorStop(0.5, 'rgba(50,150,255,0.18)');
    cg.addColorStop(1,   'rgba(0,80,200,0)');
    cCtx.fillStyle = cg;
    cCtx.fillRect(0,0,64,64);
    const causticTex = new THREE.CanvasTexture(cCanvas);

    for (let i = 0; i < causticCount; i++) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(8 + Math.random() * 10, 8 + Math.random() * 10),
        new THREE.MeshBasicMaterial({ map: causticTex, transparent: true, opacity: 0.12 + Math.random() * 0.15, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })
      );
      mesh.rotation.x = -Math.PI / 2;
      const ox = (Math.random() - 0.5) * 60;
      const oz = (Math.random() - 0.5) * 60;
      mesh.position.set(ox, 0.1, oz);
      scene.add(mesh);
      caustics.push({ mesh, ox, oz, phase: Math.random() * Math.PI * 2 });
    }

    /* ── Floating bioluminescent particles ── */
    const particleCount = 600;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    const pPhases = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pPos[i*3]   = (Math.random() - 0.5) * 80;
      pPos[i*3+1] = (Math.random() - 0.5) * 4;
      pPos[i*3+2] = (Math.random() - 0.5) * 80;
      pPhases[i]  = Math.random() * Math.PI * 2;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x44aaff, size: 0.12, sizeAttenuation: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    /* ── Lights ── */
    scene.add(new THREE.AmbientLight(0x001830, 2.5));
    const moonLight = new THREE.DirectionalLight(0x99ccff, 1.8);
    moonLight.position.set(-2, 5, -8);
    scene.add(moonLight);
    const rimLight = new THREE.PointLight(0x0055ff, 3.5, 60);
    rimLight.position.set(0, 8, 0);
    scene.add(rimLight);

    /* ── Resize ── */
    const onResize = () => {
      W = mount.clientWidth; H = mount.clientHeight;
      camera.aspect = W / H; camera.updateProjectionMatrix();
      renderer.setSize(W, H);
    };
    window.addEventListener('resize', onResize);

    /* ── Gentle camera sway ── */
    const baseCamY = camera.position.y;
    const baseCamZ = camera.position.z;

    /* ── Animation loop ── */
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Update ocean time
      oceanUniforms.uTime.value = t;

      // Slow camera sway — like being on a boat
      camera.position.y = baseCamY + Math.sin(t * 0.22) * 0.4 + Math.sin(t * 0.37) * 0.18;
      camera.position.x = Math.sin(t * 0.15) * 1.2;
      camera.position.z = baseCamZ + Math.sin(t * 0.18) * 0.6;
      camera.lookAt(0, -0.5, 0);

      // Moon billboard always faces camera
      moonSprite.quaternion.copy(camera.quaternion);

      // Caustic patches drift and pulse
      caustics.forEach(({ mesh, ox, oz, phase }, i) => {
        mesh.position.y = 0.05 + 0.08 * Math.sin(t * 1.2 + phase);
        mesh.position.x = ox + Math.sin(t * 0.4 + phase) * 1.5;
        mesh.position.z = oz + Math.cos(t * 0.35 + phase) * 1.5;
        (mesh.material as THREE.MeshBasicMaterial).opacity = (0.08 + 0.10 * Math.sin(t * 1.8 + phase));
      });

      // Bioluminescent particles bob gently
      const posArr = pGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i*3+1] = Math.sin(t * 0.6 + pPhases[i]) * 1.8;
      }
      pGeo.attributes.position.needsUpdate = true;
      pMat.opacity = 0.5 + 0.25 * Math.sin(t * 0.9);

      // Rim light pulse
      rimLight.intensity = 3.0 + 1.2 * Math.sin(t * 0.55);

      // Star twinkle
      starMat.opacity = 0.65 + 0.2 * Math.sin(t * 1.3);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: 'absolute', inset: 0, cursor: 'default' }}
    />
  );
};

/* ══════════════════════════════════════════
   Hero Section
══════════════════════════════════════════ */
export const Hero = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden" style={{ background: '#000814' }}>

      {/* 3D Ocean Background */}
      <div className="absolute inset-0 z-0">
        <OceanCanvas />
        {/* Vignette: dark edges, clear centre */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,4,14,0.65) 0%, transparent 22%, transparent 72%, rgba(0,4,14,0.80) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-blue-400 font-medium tracking-[0.3em] uppercase text-sm md:text-base mb-6"
            style={{ textShadow: '0 0 20px rgba(96,165,250,0.8)' }}>
            Ministry of Jal Shakti
          </h2>
          <h1
            className="text-7xl md:text-9xl lg:text-[10rem] font-bold tracking-tighter mb-6"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #a8d8ff 50%, #60a5fa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 28px rgba(96,165,250,0.65))',
            }}
          >
            INGRES
          </h1>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mb-8" />
          <p className="text-xl md:text-2xl text-slate-200 font-light tracking-wide max-w-2xl mx-auto leading-relaxed"
            style={{ textShadow: '0 2px 16px rgba(0,0,0,0.8)' }}>
            The intelligence beneath the surface.
            <br />
            <span className="text-blue-300/80 text-lg mt-2 block">
              India's National Groundwater Decision Support System
            </span>
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 pointer-events-none"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-blue-400 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 64] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white blur-[1px]"
          />
        </div>
      </motion.div>
    </div>
  );
};
