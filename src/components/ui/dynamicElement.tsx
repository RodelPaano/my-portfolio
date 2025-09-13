import { useEffect, useRef } from "react";
import * as THREE from "three";
import Stats from "stats.js";

const ThreeJSComponent = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<Stats | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const raycasterRef = useRef<THREE.Raycaster | null>(null);
  const pointerRef = useRef(new THREE.Vector2());
  const INTERSECTED = useRef<THREE.Mesh | null>(null);
  const thetaRef = useRef(0);
  const radius = 25;

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 100);
    camera.position.z = 25;
    cameraRef.current = camera;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);

    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(1, 1, 1).normalize();
    scene.add(light);

    // Geometry
    const geometry = new THREE.BoxGeometry();
    for (let i = 0; i < 2000; i++) {
      const material = new THREE.MeshPhongMaterial({ color: Math.random() * 0xffffff });
      const object = new THREE.Mesh(geometry, material);
      object.position.set(
        Math.random() * 40 - 20,
        Math.random() * 40 - 20,
        Math.random() * 40 - 20
      );
      object.rotation.set(
        Math.random() * 2 * Math.PI,
        Math.random() * 2 * Math.PI,
        Math.random() * 2 * Math.PI
      );
      const scale = Math.random() + 0.5;
      object.scale.set(scale, scale, scale);
      scene.add(object);
    }
    sceneRef.current = scene;

    // Raycaster
    const raycaster = new THREE.Raycaster();
    raycasterRef.current = raycaster;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    rendererRef.current = renderer;
    containerRef.current.appendChild(renderer.domElement);

    // Stats
    const stats = new Stats();
    statsRef.current = stats;
    containerRef.current.appendChild(stats.dom);

    // Pointer move
    const onPointerMove = (event: MouseEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    // Resize
    const onWindowResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    document.addEventListener("pointermove", onPointerMove);
    window.addEventListener("resize", onWindowResize);

    // Animation
    let reqId: number;
    const animate = () => {
      thetaRef.current += 0.1;

      if (cameraRef.current && sceneRef.current) {
        const camera = cameraRef.current;
        const scene = sceneRef.current;

        // Orbit camera
        camera.position.x = radius * Math.sin(THREE.MathUtils.degToRad(thetaRef.current));
        camera.position.y = radius * Math.sin(THREE.MathUtils.degToRad(thetaRef.current));
        camera.position.z = radius * Math.cos(THREE.MathUtils.degToRad(thetaRef.current));
        camera.lookAt(scene.position);

        // Raycasting
        if (raycasterRef.current) {
          raycasterRef.current.setFromCamera(pointerRef.current, camera);
          const meshes = scene.children.filter(obj => obj instanceof THREE.Mesh) as THREE.Mesh[];
          const intersects = raycasterRef.current.intersectObjects(meshes, false);

          if (intersects.length > 0) {
            const mesh = intersects[0].object as THREE.Mesh;
            if (INTERSECTED.current !== mesh) {
              if (INTERSECTED.current) {
                const prevMat = INTERSECTED.current.material as THREE.MeshPhongMaterial;
                prevMat.emissive.setHex(prevMat.userData.currentHex);
              }
              INTERSECTED.current = mesh;
              const mat = mesh.material as THREE.MeshPhongMaterial;
              mat.userData.currentHex = mat.emissive.getHex();
              mat.emissive.setHex(0xff0000);
            }
          } else if (INTERSECTED.current) {
            const mat = INTERSECTED.current.material as THREE.MeshPhongMaterial;
            mat.emissive.setHex(mat.userData.currentHex);
            INTERSECTED.current = null;
          }
        }
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }

      if (statsRef.current) statsRef.current.update();
      reqId = requestAnimationFrame(animate);
    };
    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(reqId);
      document.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onWindowResize);
      if (statsRef.current && containerRef.current) containerRef.current.removeChild(statsRef.current.dom);
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
    };
  }, []);

  return <div ref={containerRef} style={{ width: "100%", height: "100vh" }} />;
};

export default ThreeJSComponent;
