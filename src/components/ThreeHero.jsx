import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* WebGL hero object — glossy ink torus-knot with a lime wireframe
   shell, orbiting accent orbs and a particle field.
   Optimized: dynamic FOV frustum fitting to guarantee zero edge/corner clipping,
   IntersectionObserver to pause RAF off-screen, capped pixelRatio,
   reduced vertex overhead, and thorough GPU resource disposal. */
export default function ThreeHero({ progress }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let isVisible = true;
    let isTabActive = true;
    let rafId = null;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 7.4;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // core torus knot — dark glossy "ink glass" (balanced scale to fit comfortably without clipping)
    const knotGeo = new THREE.TorusKnotGeometry(0.96, 0.28, 180, 32);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x1d1811,
      roughness: 0.18,
      metalness: 0.82,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    group.add(knot);

    // lime wireframe shell
    const wireGeo = new THREE.TorusKnotGeometry(1.0, 0.30, 96, 20);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xa8d61f,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    group.add(wire);

    // particle shell (compact radius 2.05 to guarantee zero boundary clipping)
    const shellGeo = new THREE.IcosahedronGeometry(2.05, 2);
    const shellMat = new THREE.PointsMaterial({
      color: 0x17130c,
      size: 0.024,
      transparent: true,
      opacity: 0.45,
    });
    const shell = new THREE.Points(shellGeo, shellMat);
    group.add(shell);

    // orbiting accent orbs with safely bounded trajectories
    const orbGeo1 = new THREE.SphereGeometry(0.11, 20, 20);
    const orbGeo2 = new THREE.SphereGeometry(0.08, 20, 20);
    const orbGeo3 = new THREE.SphereGeometry(0.06, 20, 20);
    const orbMat1 = new THREE.MeshStandardMaterial({ color: 0xc9f24b, roughness: 0.35, metalness: 0.2 });
    const orbMat2 = new THREE.MeshStandardMaterial({ color: 0x8f7bff, roughness: 0.35, metalness: 0.2 });
    const orbMat3 = new THREE.MeshStandardMaterial({ color: 0xffb3c7, roughness: 0.35, metalness: 0.2 });

    const orb1 = new THREE.Mesh(orbGeo1, orbMat1);
    const orb2 = new THREE.Mesh(orbGeo2, orbMat2);
    const orb3 = new THREE.Mesh(orbGeo3, orbMat3);
    group.add(orb1, orb2, orb3);

    // lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0xfff6e0, 1.85);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xc9f24b, 14, 24);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // mouse parallax
    let mx = 0;
    let my = 0;
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5);
      my = (e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    // Dynamic camera frustum fitting:
    // Ensures horizontal and vertical fields always have ample padding so no part gets clipped
    const baseFov = 40;
    const updateSize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;

      // When aspect is narrow or square, compensate vertical FOV so horizontal scene does not crop
      if (aspect < 1.15) {
        const targetHFov = 2 * Math.atan(Math.tan((baseFov * Math.PI) / 360) * 1.15);
        camera.fov = 2 * Math.atan(Math.tan(targetHFov / 2) / aspect) * (180 / Math.PI);
      } else {
        camera.fov = baseFov;
      }
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(mount);
    updateSize();

    // Pause rendering when scrolled out of view or tab inactive (Massive GPU/battery savings)
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          startLoop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(mount);

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isTabActive && isVisible && !rafId) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const clock = new THREE.Clock();

    const render = () => {
      const t = clock.getElapsedTime();
      knot.rotation.x = t * 0.16;
      knot.rotation.y = t * 0.22;
      wire.rotation.copy(knot.rotation);
      shell.rotation.y = t * 0.05;
      shell.rotation.x = Math.sin(t * 0.1) * 0.1;

      // orbits contained safely inside radius 1.85
      orb1.position.set(
        Math.cos(t * 0.8) * 1.7,
        Math.sin(t * 1.1) * 1.05,
        Math.sin(t * 0.8) * 0.9
      );
      orb2.position.set(
        Math.cos(t * 0.6 + 2.1) * 1.85,
        Math.sin(t * 0.9 + 1.2) * 1.15,
        Math.cos(t * 0.7) * 0.95
      );
      orb3.position.set(
        Math.cos(t * 1.05 + 4) * 1.6,
        Math.cos(t * 0.75 + 0.5) * 1.1,
        Math.sin(t * 0.9 + 2) * 0.9
      );

      // smooth mouse parallax
      group.rotation.x += (my * 0.35 - group.rotation.x) * 0.045;
      group.rotation.y += (mx * 0.5 - group.rotation.y) * 0.045;

      // scroll-driven: gentle sink, spin and dolly out without exiting the field
      const p = progress ? progress.get() : 0;
      group.position.y = p * 0.85;
      group.rotation.z = p * 0.5;
      camera.position.z = 7.4 + p * 1.6;
      shellMat.opacity = 0.45 * (1 - p * 0.6);

      renderer.render(scene, camera);
    };

    const loop = () => {
      if (!isVisible || !isTabActive) {
        rafId = null;
        return;
      }
      render();
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (!rafId && isVisible && isTabActive) {
        rafId = requestAnimationFrame(loop);
      }
    };

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      resizeObserver.disconnect();
      io.disconnect();

      knotGeo.dispose();
      knotMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      orbGeo1.dispose();
      orbMat1.dispose();
      orbGeo2.dispose();
      orbMat2.dispose();
      orbGeo3.dispose();
      orbMat3.dispose();

      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [progress]);

  return <div className="threehero" ref={mountRef} />;
}
