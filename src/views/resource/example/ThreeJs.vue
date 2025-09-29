<template>
  <div><div id="threejs"></div></div>
</template>

<script lang="ts" setup>
import * as THREE from 'three'
// import { OrbitControls } from 'three/addons/controls/OrbitControls'
import { onMounted } from 'vue'
// 1. 创建场景
// 创建一个3D场景对象
const scene = new THREE.Scene()
// 创建一个长方体几何对象Geometry
const geometry = new THREE.BoxGeometry(100, 100, 100)
// 创建一个材质对象Material(物体的外观)
const material = new THREE.MeshLambertMaterial({
  color: 0xff00ff,
  transparent: true,
  opacity: 0.5
})

// for (let i = 0; i < 10; i++) {
//   // 物体：网格模型Mesh
//   // 两个参数分别为几何体geometry、材质material
//   const mesh = new THREE.Mesh(geometry, material) //网格模型对象Mesh
//   // 沿x轴分布
//   mesh.position.set(i * 200, 0, 0)
//   // 把网格模型mesh添加到三维场景scene中。
//   scene.add(mesh)
// }
// // 物体：网格模型Mesh
// // 两个参数分别为几何体geometry、材质material
const mesh = new THREE.Mesh(geometry, material) //网格模型对象Mesh
//设置网格模型在三维空间中的位置坐标，默认是坐标原点
mesh.position.set(0, 0, 0)
// 把网格模型mesh添加到三维场景scene中。
scene.add(mesh)

// AxesHelper：辅助观察的坐标系
const axesHelper = new THREE.AxesHelper(400)
scene.add(axesHelper)

//点光源：两个参数分别表示光源颜色和光照强度
// 参数1：0xffffff是纯白光,表示光源颜色
// 参数2：1.0,表示光照强度，可以根据需要调整
const pointLight = new THREE.PointLight(0xffffff, 1.0)
//点光源位置
pointLight.position.set(800, 400, 400) //点光源放在x轴上
scene.add(pointLight)

// 光源辅助观察
const pointLightHelper = new THREE.PointLightHelper(pointLight, 10)
scene.add(pointLightHelper)

//环境光:没有特定方向，整体改变场景的光照明暗
const ambient = new THREE.AmbientLight(0xffffff, 0.4)
scene.add(ambient)

// 平行光
const directionalLight = new THREE.DirectionalLight(0xffffff, 1)
// 设置光源的方向：通过光源position属性和目标指向对象的position属性计算
directionalLight.position.set(50, 100, 60)
// 方向光指向对象网格模型mesh，可以不设置，默认的位置是0,0,0
directionalLight.target = mesh
scene.add(directionalLight)

// DirectionalLightHelper：可视化平行光
const dirLightHelper = new THREE.DirectionalLightHelper(directionalLight, 5, 0xff0000)
scene.add(dirLightHelper)

// 2. 透视投影相机
// width和height用来设置Three.js输出的Canvas画布尺寸(像素px)
const width = 800 //宽度
const height = 500 //高度
// 30:视场角度, width / height:Canvas画布宽高比, 1:近裁截面, 3000：远裁截面
const camera = new THREE.PerspectiveCamera(30, width / height, 1, 3000)
// 相机在Three.js三维坐标系中的位置
camera.position.set(200, 200, 200)
// 指向mesh对应的位置
camera.lookAt(0, 0, 0)

// 3. 渲染器渲染
// 创建渲染器对象
const renderer = new THREE.WebGLRenderer()
renderer.setSize(width, height) //设置three.js渲染区域的尺寸(像素px)
renderer.render(scene, camera) //执行渲染操作

// 渲染函数
const clock = new THREE.Clock()
function render() {
  const spt = clock.getDelta() * 1000 // 毫秒
  console.log('两帧渲染时间间隔(毫秒)', spt)
  // console.log('帧率FPS', 1000 / spt)
  renderer.render(scene, camera) // 执行渲染操作
  // mesh.rotateY(0.01) // 每次绕y轴旋转0.01弧度
  window.requestAnimationFrame(render) // 请求再次执行渲染函数render，渲染下一帧
}
render()

// 设置相机控件轨道控制器OrbitControls
// const controls = new OrbitControls(camera, renderer.domElement)
// // 如果OrbitControls改变了相机参数，重新调用渲染器渲染三维场景
// controls.addEventListener('change', function () {
//   // 设置了循环渲染就不用再监听change事件执行renderer.render(scene, camera)
//   // renderer.render(scene, camera) //执行渲染操作
// }) //监听鼠标、键盘事件

onMounted(() => {
  ;(document as any).getElementById('threejs').appendChild(renderer.domElement)
})
</script>

<style scoped lang="scss"></style>
