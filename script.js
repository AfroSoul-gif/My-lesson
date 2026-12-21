import * as THREE from 'three';

let scene = new THREE.Scene();

const cubeGeo = new THREE.BoxGeometry(1,1,1);
const cubeMa = new THREE.MeshBasicMaterial({color: "green"});

const cubeMesh = new THREE.Mesh(
  cubeGeo,
  cubeMa
);
scene.add(cubeMesh);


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


