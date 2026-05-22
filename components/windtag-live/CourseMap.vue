<template>
  <div class="course-map-widget">
      <div class="header">
          <h4 class="title">COURSE MAP</h4>
      </div>
      <div class="map-wrapper">
          <Map />
      </div>
  </div>
</template>

<script>
import Map from '../map-dashboard/Map.vue';

export default {
    name: 'CourseMap',
    components: {
        Map
    }
}
</script>

<style scoped>
.course-map-widget {
    background-color: #222;
    border-radius: 8px;
    padding: 20px;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.title {
    font-size: 16px;
    color: #fff;
    margin-bottom: 12px;
    text-transform: uppercase;
    font-family: 'Roboto Condensed', sans-serif;
    font-weight: 400; 
    letter-spacing: 0.5px;
}

.map-wrapper {
    flex-grow: 1;
    background-color: #313131;
    border-radius: 4px;
    position: relative;
    overflow: hidden;
    min-height: 500px;
}
</style>
