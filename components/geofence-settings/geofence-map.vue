<template>
  <div>
    <l-map
      v-if="isMapLoaded"
      :class="{ 'crosshair-cursor': isAddingGeofence }"
      :options="{ preferCanvas: true, zoom: zoom, zoomSnap: zoomSnap, maxZoom: maxZoom, minZoom: minZoom, zoomControl: false }"
      :center="center"
      :bounds="bounds"
      :maxBounds="maxBounds"
      @click="onMapClick"
      @ready="onMapReady"
      className="mainMap"
      style="height: 100%; width: 100%; position: fixed; background-color: #22222230">
      <l-image-overlay :url="mapUrl" className="leaflet-image-size" :bounds="mapBounds" />
      <l-image-overlay className="flags" @load="flagsLoaded" :url="flagUrl" :bounds="flagBounds" />
      <template v-for="item in polygonCoordinates">
        <template v-for="data in item.geometry.coordinates">
          <template v-for="location in data">
            <l-marker :lat-lng="location" :icon="dotIcon(location, item.properties.color, clickedPolygon == item.id ? clickedPolygon : null)" />
          </template>
        </template>
      </template>
      <template v-if="getisAddGeofence" v-for="item in newPolygonCoordinates.geometry.coordinates">
        <template v-for="location in item">
          <l-marker :lat-lng="location" :draggable="true" @dragend="onMarkerDragEnd" :icon="dotIcon(location, getGeofenceColor)" />
        </template>
      </template>
      <template v-if="getisAddGeofence" v-for="item in newPolygonCoordinates.geometry.coordinates">
        <l-polygon ref="polygon" :lat-lngs="[item]" :options="polygonOptionsData(getGeofenceColor)" />
      </template>
      <template v-for="item in polygonCoordinates">
        <template v-for="location in item.geometry.coordinates">
          <l-polygon ref="polygon" :lat-lngs="[location]" :options="polygonOptionsData(item.properties.color)" />
        </template>
      </template>
      <!--Round Markers On The Map-->
    </l-map>
    <GeofenceManagement 
        @geofenceSaved="geofenceSaved" 
        @deleteGeofence="deleteGeofence" 
        @deleteGeofenceGroup="deleteGeofenceGroup"
        @changeCursor="handleCursorChange"
         />
  </div>
</template>

<script>
import { latLng, icon, divIcon, CRS } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { latLngBounds } from 'leaflet'
import { LMap, LImageOverlay, LMarker, LPopup, LPolyline, LPolygon, LControlZoom } from 'vue2-leaflet'
import WidgetsModal from '../map-dashboard/WidgetsModal.vue'
import { mapActions, mapGetters } from 'vuex'
import GeofenceManagement from './geofence-management.vue'
import { cloneDeep } from 'lodash-es'
import * as turf from '@turf/turf'

export default {
  components: {
    LMap,
    LImageOverlay,
    LMarker,
    LPopup,
    LPolyline,
    LControlZoom,
    WidgetsModal,
    latLng,
    icon,
    divIcon,
    GeofenceManagement,
    LPolygon,
  },
  watch: {
    getisAddGeofence: {
      handler(newValue, oldValue) {
        if (newValue == false) {
          this.addNewPolygon()
        }
      },
    },
    getGroupColor: {
      handler(newValue, oldValue) {
        this.changeOptions(newValue)
      },
    },
    getEditGeofence: {
      handler(newVal, oldVal) {
        this.findEditGeofence(newVal)
      },
    },
    getUpdatedProperties: {
      handler(newVal, oldVal) {
        this.updateGoefence()
      },
    },
  },
  computed: {
    ...mapGetters('geofence', ['getisAddGeofence', 'getGroupColor', 'getProperties', 'getGroupId', 'getGeofenceColor', 'getEditGeofence', 'getUpdatedProperties']),
  },

  data() {
    return {
      clickedPolygon: null,
      geofenceToEdit: '',
      allGeofences: '',
      polygonCoordinates: [
       
      ],
      newPolygonCoordinates: {
        group: '',
        geometry: {
          type: 'Polygon',
          coordinates: [
            [
             
            ],
          ],
        },
        properties: {
          color: '',
          name: 'Geofence Group Name',
          isActive: true,
          message: 'CART PATH ONLY!! PLEASE RETURN TO PATH!!',
        },
      },
      isAddingGeofence: false,
      createGeofence: {
        geometry: {
          type: 'Polygon',
          coordinates: [],
        },
        group: '',
        properties: {},
      },
      newPolygon: false,
      polygonOptions: {
        color: '#D009E6',
        fill: true,
        fillColor: '#D009E6',
        fillOpacity: 0.3,
      },
      drawOptions: {
        draw: {
          polygon: true, // Enable polygon drawing
          polyline: false,
          rectangle: false,
          circle: false,
          marker: false,
        },
        edit: {
          featureGroup: this.polygonCoordinates,
        },
      },
      lineDrawing: [],
      tagsWithInactive: '',
      roundsData: '',
      bounds: '',
      maxBounds: '',
      isMapLoaded: false,
      isPlayersLoaded: false,
      players: [],
      mapUrl: '',
      flagUrl: '',
      mapBounds: [],
      flagBounds: [],
      maxZoom: 20,
      minZoom: 14,
      center: [],
      zoom: 10,
      zoomIn: 11,
      zoomSnap: 0.05,
      crs: CRS.Simple,
    }
  },
  async mounted() {
    await this.getMapDetails()
    this.getAllGeofence()
  },
  methods: {
    ...mapActions('tagSideBar', ['index']),
    ...mapActions('geofence', ['setLatestGeofence']),

    handleCursorChange(isAddingGeofence) {
      this.isAddingGeofence = isAddingGeofence
    },
    flagsLoaded(e) {
      e.target.options.className
    },
    onMapReady(map) {
      map.dragging.enable()
      this.bounds = latLngBounds([this.mapBounds[0], this.mapBounds[1]])
    },
    onMarkerDragEnd(event) {
      const marker = event.target
      const position = marker.getLatLng()
    },
    //---------------GET ALL GEOFENCE-------------
    async getAllGeofence() {
      try {
        this.allGeofences = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/geofences/true`)
        console.log('getAllGeofence', this.allGeofences)
        this.setCoordinates()
      } catch (err) {}
    },
    //--------------SET COORDINATES--------------
    setCoordinates() {
      this.allGeofences.map((item) => {
        this.polygonCoordinates.push(item)
      })
    },
    //---------------SAVE GEOFENCE-------------
    async saveNewGeofence() {
      let lastIndex = this.newPolygonCoordinates.geometry.coordinates[0].length
      this.newPolygonCoordinates.geometry.coordinates[0][lastIndex] = this.newPolygonCoordinates.geometry.coordinates[0][0]
      let newPolygonCoordinates = this.newPolygonCoordinates.geometry.coordinates[0]
      this.newPolygonCoordinates.group = this.getGroupId
      this.createGeofence.geometry.coordinates = [cloneDeep(newPolygonCoordinates)]
      newPolygonCoordinates.splice(0, newPolygonCoordinates.length)
      this.createGeofence.properties = this.getProperties
      this.createGeofence.group = this.getGroupId
      this.$vToastify.removeToast()
      try {
        let res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/geofences`, this.createGeofence)
        this.setLatestGeofence(res.id)
        this.$vToastify.success('Saved Successfully!')
      } catch (err) {
        if (err.response.status == 401) {
        }
      }
    },
    //--------------UPDATE GEOFENCE--------------------
    async updateGoefence() {
      let lastIndex = this.newPolygonCoordinates.geometry.coordinates[0].length
      this.newPolygonCoordinates.geometry.coordinates[0][lastIndex] = this.newPolygonCoordinates.geometry.coordinates[0][0]
      this.newPolygonCoordinates.properties = this.getUpdatedProperties
      this.newPolygonCoordinates.properties.color = this.getGeofenceColor
      let id = this.newPolygonCoordinates ? this.newPolygonCoordinates.id : ''
      let data = cloneDeep(this.newPolygonCoordinates)
      data.group = data.groupId
      delete data.groupId
      delete data.id
      this.polygonCoordinates.map((item, index) => {
        if (item.id == this.clickedPolygon) {
          this.polygonCoordinates.splice(index, 1)
        }
      })
      this.polygonCoordinates.push(data)
      try {
        res = await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/` + id + ``, data)
      } catch (err) {}
    },
    //-----------------REMOVE GEOFENCE-----------------
    deleteGeofence(geofenceId) {
      if (geofenceId == null) {
        let index = this.polygonCoordinates.length - 1
        this.polygonCoordinates.splice(index, 1)
      }
      const indexToRemove = this.polygonCoordinates.findIndex((item) => item.id === geofenceId)
      if (indexToRemove !== -1) {
        this.polygonCoordinates.splice(indexToRemove, 1)
      }
    },
    //-----------------REMOVE GEOFENCE GROUP------------
    deleteGeofenceGroup(id) {
      const indexToRemove = this.polygonCoordinates.findIndex((item) => item.groupId === id)
      if (indexToRemove !== -1) {
        const geofencesToRemove = this.polygonCoordinates.filter((item) => item.groupId === id)
        this.polygonCoordinates.splice(indexToRemove, 1)

        this.removeGeofencesFromMap(geofencesToRemove)
      }
    },
    removeGeofencesFromMap(geofences) {
      geofences.forEach((geofence) => {
        // Remove geofence polygon from the map
        const indexToRemove = this.$refs.polygon.findIndex((polygon) => polygon && polygon.geofenceId === geofence.id);

        if (indexToRemove !== -1) {
          this.$refs.polygon[indexToRemove].remove(); // Remove the polygon from the map
        }
      });
    },
    findEditGeofence(id) {
      this.polygonCoordinates.map((item) => {
        if (item.id == id) {
          this.geofenceToEdit = item
          console.log('GeofenceEditing 03', item)
        }
      })
      this.newPolygonCoordinates = this.geofenceToEdit
    },
    //-------CHANGE POLGON COLOR-------------
    changeOptions(color) {
      this.polygonOptions.color = color
      this.polygonOptions.fillColor = color
    },
    polygonOptionsData(color) {
      return {
        fillColor: color,
        color: color,
      }
    },
    //------------ADD NEW POLGON--------------
    addNewPolygon() {
      this.newPolygonCoordinates.properties.color = this.getGeofenceColor
      this.polygonCoordinates.push(cloneDeep(this.newPolygonCoordinates))
      this.saveNewGeofence()
    },
    geofenceSaved(isAddingGeofence) {
      this.isAddingGeofence = isAddingGeofence
      // this.newPolygonCoordinates = {
      //   group: '',
      //   geometry: {
      //     type: 'Polygon',
      //     coordinates: [[]],
      //   },
      // }
    },
    //------------DRAW POLYGONS ON CLICK--------------
    onMapClick(e) {
      let location = e.latlng
      let point = [location.lat, location.lng]
      if (this.getisAddGeofence) {
        this.newPolygonCoordinates.geometry.coordinates[0].push(point)
        this.$emit('mapClicked')
      }
      if (this.getEditGeofence != null) {
        const indexToInsert = this.newPolygonCoordinates.geometry.coordinates[0].length - 2
        this.newPolygonCoordinates.geometry.coordinates[0].splice(indexToInsert, 0, point)
      }
      this.checkIfEdit(point)
    },
    //--------------CHECK IF POLGON CLICKED--------------
    checkIfEdit(point) {
      let check = false
      this.polygonCoordinates.forEach((item) => {
        const polygonGeoJSON = turf.polygon([item.geometry.coordinates[0]])
        const pointGeoJSON = turf.point(point)
        if (turf.booleanPointInPolygon(pointGeoJSON, polygonGeoJSON)) {
          this.clickedPolygon = item.id
          check = true
          this.$store.dispatch('geofence/setGeofenceEdit', this.clickedPolygon)
        }
      })
      if (check == false) {
        this.clickedPolygon = null
      }
    },
    //------------LOCATION DOTS ON THE MAP---------------
    dotIcon(data, color, id = null) {
      let locationsClass = 'custom-div-icon'
      let isEdit = false
      if (id != null) {
        locationsClass = 'custom-div-icon edit-points'
        isEdit = true
      }
      let icon = divIcon({
        className: locationsClass,
        html: this.getDeviceTrackerTag(`background-color:${color}`, isEdit),
      })
      return icon
    },
    //-----------LOCATION DOTS HTML--------------
    getDeviceTrackerTag(color, isEdit) {
      if (isEdit) {
        return "<div class='locations-dot geofence-points device-tracker-fixes edit-locations' style=" + color + "><span style='font-weight: bold'></div>"
      } else {
        return "<div class='locations-dot geofence-points device-tracker-fixes' style=" + color + "><span style='font-weight: bold'></div>"
      }
    },
    //-----------GET MAP AND FLAGS ---------------
    async getMapDetails() {
      const payload = {
        url: '/dashboard/getBoundsMapAndFlags',
      }
      let response = ''
      try {
        response = await this.index(payload)
      } catch (error) {}
      if (response == 500) {
        return
      }
      if (response) {
        this.mapUrl = 'http://' + response.data.map
        this.flagUrl = 'http://' + response.data.flags
        this.mapBounds = [
          [response.data.northEastLatitude, response.data.northEastLongitude],
          [response.data.southWestLatitude, response.data.southWestLongitude],
        ]
        this.flagBounds = [
          [response.data.northEastLatitude, response.data.northEastLongitude],
          [response.data.southWestLatitude, response.data.southWestLongitude],
        ]
        this.center = [0, 0]
      }
      this.isMapLoaded = true
    },
  },
}
</script>

<style scoped>
.crosshair-cursor {
    cursor: crosshair;
  }
.leaflet-container {
  margin: 0;
}
.leaflet-marker-icon.leaflet-interactive {
  margin-top: -25px !important;
}
.leaflet-marker-icon {
  height: 0px !important;
}
.custom-div-icon i {
  position: absolute;
  width: 22px;
  font-size: 22px;
  left: 0;
  right: 0;
  margin: 10px auto;
  text-align: center;
}
.leaflet-control-zoom {
  display: none;
}

.m-badge {
  color: white;
  width: 28px;
  height: 28px;
  text-align: center;
  line-height: 26px;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
  border: 1px solid white;
  text-decoration: none;
  position: relative;
  font-size: 19px;
  display: inline-block;
  border-radius: 2px;
  font-family: 'Barlow Condensed';
  font-style: normal;
  font-weight: 500;
}

.m-badge-app {
  width: 35px;
  height: 35px;
  color: white;
  display: flex;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
  justify-content: center;
  align-items: center;

  border-radius: 28px;
  text-align: center;
  line-height: 28px;
  border: 1px solid white;
  text-decoration: none;
  position: relative;

  font-family: 'Barlow Condensed';
  font-style: normal;
  font-weight: 500;
  font-size: 19px;
  text-transform: uppercase;
  color: #ffffff;
}

.m-badge:hover {
  background: #89bf40;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
}

.badge-top-icon:hover {
  cursor: pointer;
}
.app-badge-top-icon {
  position: absolute;
  bottom: 24px;
  right: -12px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  line-height: 15px;
  border-radius: 50%;
  border: 1px solid white;
  /* background-color: #231f20; */
  color: white;
}
.inactive-tag {
  opacity: 0.4;
}
.m-badge .badge-top-icon {
  position: absolute;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
  top: -10px;
  right: -10px;
  height: 19px !important;
  width: 17px !important;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 15px;
  border: 1px solid white;
  background-color: #231f20;
  color: white;
}
.geofence-points {
  color: white;
  width: 12px;
  height: 12px;
  border-radius: 28px;
  text-align: center;
  margin-top: 19px;
  line-height: 28px;
  border: 1px solid white;
  text-decoration: none;
  position: relative;
  display: inline-block;
}
.badge-top-icon {
  top: -13px !important;
  border-radius: 0% !important;
}
.edit-locations {
  border-radius: 0px !important ;
  border: 2px solid white !important;
}
.leaflet-control-attribution {
  display: none !important;
}
</style>
