import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.153.0/build/three.module.js";

// setup scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("cursorCanvas"), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// bikin objek 3D (bola)
const geometry = new THREE.SphereGeometry(0.2, 20, 20);
const material = new THREE.MeshStandardMaterial({ color: 0xff6347, emissive: 0xff6347 });
const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

// lighting
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);

camera.position.z = 5;

// posisi mouse
let mouse = { x: 0, y: 0 };
document.addEventListener("mousemove", (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

// animasi
function animate() {
  requestAnimationFrame(animate);

  // bikin sphere ngikutin mouse
  sphere.position.x += (mouse.x * 8 - sphere.position.x) * 0.1;
  sphere.position.y += (mouse.y * 4 - sphere.position.y) * 0.1;

  sphere.rotation.y += 0.08;
  sphere.rotation.x += 0.04;

  renderer.render(scene, camera);
}

animate();

// resize handling
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
