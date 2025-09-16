import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.153.0/build/three.module.js";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true }); // transparan biar background bisa kelihatan
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById("bg-canvas").appendChild(renderer.domElement);

// --- Dodecahedron ---
const dodeGeo = new THREE.DodecahedronGeometry(2);
const dodeMat = new THREE.MeshStandardMaterial({
  color: 0xff6347,
  flatShading: true,
  metalness: 0.6,
  roughness: 0.3,
});
const dodecahedron = new THREE.Mesh(dodeGeo, dodeMat);
scene.add(dodecahedron);

// Lighting
const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);

camera.position.z = 5;

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth) * 0.5 - 1; // -1 sampai 1
  mouseY = (event.clientY / window.innerHeight) * 0.5 - 1; // -1 sampai 1
});

// Animasi
function animate() {
  requestAnimationFrame(animate);

  // Rotasi berdasarkan kursor
  dodecahedron.rotation.x = mouseY * Math.PI; 
  dodecahedron.rotation.y = mouseX * Math.PI;

  renderer.render(scene, camera);
}
animate();

// Responsive resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
