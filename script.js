import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
let scene = new THREE.Scene();

// Create the geometry and material for the cube mesh.
const cubeGeo = new THREE.SphereGeometry(1,64,64);
const cubeMa = new THREE.MeshStandardMaterial({color: "white"});
const light = new THREE.DirectionalLight(0xffffff, 2);
const pointLight = new THREE.PointLight(0xffffff, 5);
const gridHelper = new THREE.GridHelper(50, 50);
const axes = new THREE.AxesHelper(5);
const ambient = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const fill = new THREE.DirectionalLight(0xffffff, 2);
//fill.position.set(5, 10, 7);
//scene.add(fill);
let mode = 0;
//pointLight.position.set(5, 10, 7);
const cubeMesh = new THREE.Mesh(
  cubeGeo,
  cubeMa
);

// Add the cube mesh to the scene.
scene.add(cubeMesh);
scene.background = new THREE.Color("black");
scene.add(pointLight);
scene.add(gridHelper);
scene.add(axes);
//light.position.set(-5,3,-5);
//scene.add(light);
scene.add(ambient);

// Initialize the cube mesh with default scale and position.
cubeMesh.scale.x = 1;
cubeMesh.scale.y = 1;
cubeMesh.scale.z = 1;
cubeMesh.position.y=1;

//const lightHelper = new THREE.DirectionalLightHelper(light, 1);
//scene.add(lightHelper);
//lightHelper.update();


const camera = new THREE.PerspectiveCamera(45, window.innerWidth/window.innerHeight,0.9, 1000);
camera.position.set(0, 10, 16);


const mycanvas = document.querySelector('.showOn');
const renderer = new THREE.WebGLRenderer({canvas: mycanvas, antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
const maxPixelRatio = Math.min(window.devicePixelRatio, 2);
renderer.setPixelRatio(maxPixelRatio);

const controls = new OrbitControls(camera, mycanvas);
controls.enableDamping = true;

// Buttons for controlling auto rotation and transform controls modes.
const autoRotateButton = document.querySelector('.button1');
const stopAutoRotateButton = document.querySelector('.button2');
const modeButton = document.querySelector('.button3');

autoRotateButton.addEventListener('click', () => {
  controls.autoRotate = true;
});
stopAutoRotateButton.addEventListener('click', () => {
  controls.autoRotate = false;
});
// Pointer events for interaction with the mesh vertices, allowing the user to deform the sphere based on mouse movement and modifier keys
window.addEventListener('pointerdown', e =>{
  mode = e.shiftKey ? 1: e.altKey ? -1 : 0;
  controls.enabled = mode === 0 && !transformControls.axis;
});
window.addEventListener('pointerup', () => {
  mode = 0;
  controls.enabled = true;
});

// Pointer events for interaction with the mesh vertices, allowing the user to deform the sphere based on mouse movement and modifier keys.
window.addEventListener('pointermove', e => {
  if (!mode) return;
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects([cubeMesh]);
  if (!intersects.length) return;
  const hit = intersects[0];
  const pos = cubeGeo.attributes.position;
  const p = new THREE.Vector3();
  const local = cubeMesh.worldToLocal(hit.point.clone());
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    if (p.distanceTo(local) < 0.5) {
      const falloff = Math.cos((p.distanceTo(local)/0.5)*Math.PI * 0.5);
      const dir = local.clone().normalize();
      p.addScaledVector(dir, mode * falloff * falloff * 0.1);
      pos.setXYZ(i, p.x, p.y, p.z);
    }
  }
  pos.needsUpdate = true;
  cubeMesh.geometry.computeVertexNormals();
});

// Initialize transform controls for the cube mesh.
const transformControls = new TransformControls(camera, mycanvas);
transformControls.attach(cubeMesh);
transformControls.setMode('scale');
scene.add(transformControls);

transformControls.addEventListener('dragging-changed', (event) => {
  controls.enabled = !event.value;
});

// Buttons for controlling transform controls modes.
let moveButton = document.querySelector('.move');
let rotateButton = document.querySelector('.rotate');
let scaleButton = document.querySelector('.scale');
let detachButton = document.querySelector('.detach');
moveButton.addEventListener('click', () => {
  transformControls.attach(cubeMesh);
  transformControls.setMode('translate');
});
rotateButton.addEventListener('click', () => {
  transformControls.attach(cubeMesh);
  transformControls.setMode('rotate');
});
scaleButton.addEventListener('click', () => {
  transformControls.attach(cubeMesh);
  transformControls.setMode('scale');
});
detachButton.addEventListener('click', () => {
  transformControls.detach();
});

// Keyboard shortcuts for transform controls modes.
window.addEventListener('keydown', (event) => {
  if (event.key === '1') {
    transformControls.attach(cubeMesh);
    transformControls.setMode('translate');
  } else if (event.key === '2') {
    transformControls.attach(cubeMesh);
    transformControls.setMode('rotate');
  } else if (event.key === '3') {
    transformControls.attach(cubeMesh);
    transformControls.setMode('scale');
  }else if (event.key === '4') { 
    transformControls.detach();
  }
});

// Handle window resize to update camera and renderer.
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop for rendering the scene.
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();