<template>
  <div style="position: relative; margin: 50px">
    <div class="testmove" ref="parentEl">
      <movable class="modaltitle" target="parentEl">modal behavior</movable>`
      <span>not movable</span>
    </div>
    <movable class="testmove" posTop="444" :grid="20"><span>grid:20</span></movable>
    <movable class="testmove" posTop="222" posLeft="222" shiftKey="true"><span>Shift Key Behavior</span></movable>
    <movable class="testmove" posLeft="444" :bounds="{ x: [0, 0] }"><span>bounds:only y</span></movable>
    <movable class="testmove" posTop="444" posLeft="444" :bounds="{ y: [0, 0] }"><span>bounds:only x</span></movable>
  </div>
</template>
<style>
/* .testmove {
    display:block;
    position: absolute;
    top: 0;
    height: 150px;
    width: 150px;
    margin: 200px;
    background: #333;
    color: white;
  }
  .modaltitle {
    background: blue;
    display:block;
    width:100%;
    color: white;
  } */
</style>
