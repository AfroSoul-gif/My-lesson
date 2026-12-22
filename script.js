import * as THREE from 'three';

let scene = new THREE.Scene();

const cubeGeo = new THREE.BoxGeometry(1,1,1);
const cubeMa = new THREE.MeshStandardMaterial({color: "green"});
const light = new THREE.DirectionalLight(0xffffff, 3);
const axes = new THREE.AxesHelper(5);

const cubeMesh = new THREE.Mesh(
  cubeGeo,
  cubeMa
);
scene.add(cubeMesh);
light.position.set(2,3,4);
scene.add(light);
const ambient = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(axes);
scene.add(ambient);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight,0.1, 1000);
camera.position.z=5;

const mycanvas = document.querySelector('.showOn');
const renderer = new THREE.WebGLRenderer({canvas: mycanvas});
renderer.setSize(window.innerWidth, window.innerHeight);
function tick(){
  cubeMesh.rotation.x += 0.01;
  cubeMesh.rotation.y += 0.01;
  renderer.render(scene,camera);
  requestAnimationFrame(tick);
}
tick();


