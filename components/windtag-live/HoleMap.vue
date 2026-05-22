<template>
  <div class="map-wrapper">
    <div class="widget-header-windtag">
                  <img src="@/assests/icons/pin-windtag.svg" class="header-icon" alt="Wind" />
                  <div class="header-text">
                      <h4 class="widget-title">HOLE MAP</h4>
                      <span class="widget-subtitle">CURRENT LOCATION OF PIN</span>
                  </div>
               </div>
    <client-only>
      <l-map
        v-if="ready"
        :zoom="zoom"
        :center="leafletCoordinates"
        style="height: 80%; width: 100%"
      >
        <l-tile-layer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
        />
        
        <l-marker :lat-lng="leafletCoordinates" >
          <l-popup>Location: {{ leafletCoordinates }}</l-popup>
        </l-marker>
      </l-map>
    </client-only>
  </div>
</template>

<script>
import { LMap, LTileLayer, LMarker, LPopup } from 'vue2-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

export default {
  name: 'LeafletMap',
  components: {
    LMap,
    LTileLayer,
    LMarker,
    LPopup
  },
  props: {
    location: {
      type: Array,
      // Default to [Longitude, Latitude]
      default: () => [18.988162, -33.820571]
    },
  },
  data() {
    return {
      ready: false,
      zoom: 20
    };
  },
  computed: {
    leafletCoordinates() {
      if (!this.location || this.location.length < 2) return [0, 0];
      
      const lng = this.location[0];
      const lat = this.location[1];
      
      return [lat, lng];
    }
  },
  mounted() {
    this.fixLeafletIcons();
    
    this.ready = true;
  },
  methods: {
    fixLeafletIcons() {

      delete L.Icon.Default.prototype._getIconUrl;

      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
      });
    }
  }
}
</script>

<style scoped>
.map-wrapper {
  height: 400px; 
  width: 100%;
  padding: 0 20px;
}
.widget-header-windtag {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
}
.header-icon {
    width: 40px;
    height: 40px;
    margin-right: 15px;
}

.header-text {
    display: flex;
    flex-direction: column;
    font-size: 30px;
}

.widget-title {
    color: #eee;
    font-size: 16px; 
    font-weight: bold;
    margin: 0;
    line-height: 1.2;
    text-transform: uppercase;
}

.widget-subtitle {
    color: #888;
    font-size: 11px;
    text-transform: uppercase;
    font-weight: normal;
}
</style>