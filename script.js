import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';


let scene = new THREE.Scene();

const cubeGeo = new THREE.BoxGeometry(1,1,1,20,20,20);
const cubeMa = new THREE.MeshStandardMaterial({color: "white"});
const light = new THREE.DirectionalLight(0xffffff, 3);
const pointLight = new THREE.PointLight(0xffffff, 5);
const gridHelper = new THREE.GridHelper(100, 100);
const axes = new THREE.AxesHelper(5);
const ambient = new THREE.AmbientLight(0xffffff, 0.5);
pointLight.position.set(2, 2, 2);
const cubeMesh = new THREE.Mesh(
  cubeGeo,
  cubeMa
);
scene.add(cubeMesh);
scene.background = new THREE.Color("black");
scene.add(pointLight);
scene.add(gridHelper);
scene.add(axes);
light.position.set(2,3,0);
scene.add(light);
scene.add(ambient);

cubeMesh.scale.x = 1;
cubeMesh.scale.y = 1;
cubeMesh.scale.z = 1;
cubeMesh.position.y=1;

//const lightHelper = new THREE.DirectionalLightHelper(light, 1);
//scene.add(lightHelper);
//lightHelper.update();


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
const autoRotateButton = document.querySelector('.button1');
const stopAutoRotateButton = document.querySelector('.button2');

autoRotateButton.addEventListener('click', () => {
  controls.autoRotate = true;
});
stopAutoRotateButton.addEventListener('click', () => {
  controls.autoRotate = false;
});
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

