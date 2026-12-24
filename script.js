import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene = new THREE.Scene();

const cubeGeo = new THREE.BoxGeometry(1,1,1,2,2,2);
const cubeMa = new THREE.MeshStandardMaterial({color: "grey", wireframe: false});
const light = new THREE.DirectionalLight(0xffffff, 3);
const cubeMesh = new THREE.Mesh(
  cubeGeo,
  cubeMa
);
scene.add(cubeMesh);
scene.background = new THREE.Color("black");
cubeMesh.scale.x = 2;
cubeMesh.position.y=2;

const gridHelper = new THREE.GridHelper(100, 100);
scene.add(gridHelper);
const axes = new THREE.AxesHelper(5);
scene.add(axes);
light.position.set(2,3,4);
scene.add(light);
const ambient = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambient);


const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight,0.1, 1000);
camera.position.z=5;

const mycanvas = document.querySelector('.showOn');
const renderer = new THREE.WebGLRenderer({canvas: mycanvas, antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
const maxPixelRatio = Math.min(window.devicePixelRatio, 2);
renderer.setPixelRatio(maxPixelRatio);

const controls = new OrbitControls(camera, mycanvas);
controls.enableDamping = true;
//controls.autoRotate = true;

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

