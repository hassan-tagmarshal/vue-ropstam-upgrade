<template>
  <div class="top-div">
    <div class="selectors">
      <el-select v-model="selectedHole" placeholder="Select" popper-class="pin-select" class="select-box">
        <el-option v-for="item in holes" :key="item.holeId" :label="`Hole ${item.hole}`" :value="item.hole">
        </el-option>
      </el-select>

      <div class="select-arrow-box">
        <div class="select-arrow" @click="selectPreviousHole">
          <i class="el-icon-arrow-left"></i>
        </div>
        <div class="select-arrow" @click="selectNextHole">
          <i class="el-icon-arrow-right"></i>
        </div>
      </div>
    </div>

    <div class="hole-count desktop-only">
      <div v-for="(row, index) in holeRows" :key="index" class="hole-row">
        <span v-for="count in row" :key="count" :class="['hole-item', { selected: count === selectedHole }]"
          @click="onHoleCountClick(count)">
          {{ count }}
        </span>
      </div>
    </div>
    <div class="pin-locations-spinner" v-if="getFetichingPins">
        <el-spinner />
      </div>
    <div id="map" class="map">
    </div>
    

    <div class="position-label">Position:</div>
    <div class="position-section">
      <div class="position-option-bottom">
        <sub>From Bottom:</sub>
        <div v-if="!displayPositionInput" class="position-select" @click="showPositionInput('bottom')">
          <i class="el-icon-setting"></i>
          <span>{{ bottomPosition }}</span>
        </div>
        <div v-else class="position-input">
          <div class="counter-box-bottom">
            <div class="counter-up" @click="movePin('up')">
              <i class="el-icon-arrow-up"></i>
            </div>
            <span>{{ bottomPosition }}</span>
            <div class="counter-up" @click="movePin('down')">
              <i class="el-icon-arrow-down"></i>
            </div>
          </div>
        </div>
      </div>

      <div class="position-option-center">
        <sub>From Center:</sub>
        <div v-if="!displayPositionInput" class="position-select" @click="showPositionInput('center')">
          <i class="el-icon-setting"></i>
          <span>{{ centerPosition }}</span>
        </div>
        <div v-else class="position-input">
          <div class="counter-box-center">
            <div class="counter-down" @click="movePin('left')">
              <i class="el-icon-arrow-left"></i>
            </div>
            <span>{{ centerPosition }}</span>
            <div class="counter-down" @click="movePin('right')">
              <i class="el-icon-arrow-right"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="displayPositionInput" class="position-buttons">
      <el-button class="position-cancel" @click="cancelPosition">Cancel</el-button>
      <el-button class="position-confirm" @click="confirmPosition">
        <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon pe-2" />
        Save Pins
      </el-button>
    </div>


    <div v-if="!displayPositionInput" class="hole-count mobile-only">
      <div v-for="(row, index) in holeRows" :key="index" class="hole-row">
        <span v-for="count in row" :key="count" :class="['hole-item', { selected: count === selectedHole }]"
          @click="onHoleCountClick(count)">
          {{ count }}
        </span>
      </div>
    </div>


  </div>
</template>
<script>
import "ol/ol.css";
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import XYZ from 'ol/source/XYZ';
import { fromLonLat, toLonLat } from "ol/proj";
import Point from "ol/geom/Point";
import { Feature } from "ol";
import { Style, Icon, Circle, Fill, Stroke } from "ol/style";
import VectorSource from "ol/source/Vector";
import VectorLayer from "ol/layer/Vector";
import ImageLayer from "ol/layer/Image";
import ImageStatic from 'ol/source/ImageStatic';
import { mapActions, mapGetters } from "vuex";

export default {
    data() {
      return {
          map: null,
          mapUrl: "",
          mapBounds: [],
          center: [],
          mapZoom: '',
          isMapLoaded: false,
          newCoordinates: [],
          currentCoordinates: [],
          initialCoordinates: [],
          updateFlag: '',
          clickedMarker: null,
          marker: null,  // To store the Leaflet marker instance
          markerCoordinates: null,
          markers: {
              pins: [],
          },
          pinMarkers: {},
          mutatePins: {},
          selectedHole: null,
          pivotBackPoint: null,
          pivotFrontPoint: null,
          pivotCenterPoint: null,
          bottomPosition: '',
          centerPosition: '',
          displayPositionInput: false,
          hideHoleCount: true,
          markerSource: null,
          markerLayer: null,
      }
  },
  watch: {
      holes(newHoles) {
        if (newHoles.length > 0 && this.selectedHole === 1) {
          this.zoomToSelectedHole(this.selectedHole);
          this.placeHoleMarkers(this.selectedHole);
        }
      },
      selectedHole(newHole) {
          this.zoomToSelectedHole(newHole)
          this.placeHoleMarkers(newHole)
          // this.rotateMapToFrontPoint(newHole)
      },
  },
  mounted() {
      this.fetchMapImage()
      this.getCurrentPinsData()
          .then(() => {
              const firstHole = this.getPinLocation.find(hole => hole.hole === 1);
              const queryPinHoleId = this.$route.query.pinHoleId;
              if (queryPinHoleId) {
                   const holeToSelect = this.holes.find(hole => hole.holeId === queryPinHoleId);
                   if (holeToSelect) {
                       this.selectedHole = holeToSelect.hole;
                   } else {
                       this.selectedHole = firstHole.hole;
                   }
               } else if (firstHole) {
                  this.selectedHole = firstHole.hole;
                  this.zoomToSelectedHole(this.selectedHole);
                  this.placeHoleMarkers(this.selectedHole);
              }
          });
  },
  computed: {
      ...mapGetters('pinlocation', ['getPinLocation', 'getFetichingPins']),
      getSelectedId() {
          const selected = this.holes.find(hole => String(hole.hole) === String(this.selectedHole));
          return selected ? selected.holeId : null; // Return the id or null if not found
      },
      // Extract the list of holes for the hole selector
      holes() {
          return this.getPinLocation.map(item => ({
              hole: item.hole,
              holeId: item.id,
              front: item.front,
              center: item.center,
              back: item.back,
              pin: item.pin,
              angle: item.angleToRotate,
              // pin: [-34.07200148221311, 18.42870035629818],
          }));
      },
      pinsData() {
          this.mutatePins = {
              pins: this.holes.map(item => ({
                  holeId: item.holeId,
                  pin: item.pin || null
              }))
          };
          return this.mutatePins;
      },
      holeCount() {
          return this.getPinLocation.map(item => item.hole);
      },
      holeRows() {
          const rows = [];
          for (let i = 0; i < this.holeCount.length; i += 9) {
              rows.push(this.holeCount.slice(i, i + 9));
          }
          return rows;
      },
      formattedPins() {
          return {
              pins: this.markers.pins
          };
      },

  },

  methods: {
      ...mapActions('tagSideBar', ['index']),

      async getCurrentPinsData() {
        try {
          await this.$store.dispatch('pinlocation/fetchCurrentPins')
        } catch (error) {
          this.$vToastify.error('Error fetching pin data. Please try again later.');
          console.error('Error fetching pin data:', error);
        }
      },

      async fetchMapImage() {
        const payload = {
          url: "/dashboard/getBoundsMapAndFlags",
        }
        let response = ""
        try {
          let response = await this.index(payload)
          if (response.status === 200) {
            this.mapUrl = response.data.map
            this.mapBounds = [
              [response.data.northEastLatitude, response.data.northEastLongitude],
              [response.data.southWestLatitude, response.data.southWestLongitude],
            ]
            this.center = [
              (response.data.northEastLatitude + response.data.southWestLatitude) / 2,
              (response.data.northEastLongitude + response.data.southWestLongitude) / 2,
            ]
            this.mapZoom = response.data.zoom
            this.initializeMap()
          } else {
            // Failed to fetch map details
          }
        } catch (error) {
          // Error fetching map details
        }
        this.isMapLoaded = true
      },

      initializeMap() {
        if (this.map) {
          return;
        }
        // Transform bounds to Web Mercator (EPSG:3857)
        const transformedBounds = [
          fromLonLat([this.mapBounds[1][1], this.mapBounds[1][0]]), // South-West (minX, minY)
          fromLonLat([this.mapBounds[0][1], this.mapBounds[0][0]]), // North-East (maxX, maxY)
        ];
        const extent = [
          transformedBounds[0][0], // minX
          transformedBounds[0][1], // minY
          transformedBounds[1][0], // maxX
          transformedBounds[1][1], // maxY
        ];
        const transformedCenter = fromLonLat([
          this.center[1],
          this.center[0],
        ]);
        try {
          this.map = new Map({
            target: 'map',
            layers: [
              new ImageLayer({
                source: new ImageStatic({
                  url: this.mapUrl,
                  imageExtent: extent, // Use the transformed bounds
                }),
              }),
            ],
            view: new View({
              center: transformedCenter,
              zoom: this.mapZoom,
              extent, // Constrain the view to the image extent
            }),
          });
          this.markerSource = new VectorSource();
          this.markerLayer = new VectorLayer({
              source: this.markerSource,
          });
          this.map.addLayer(this.markerLayer);
        } catch (error) {
          // Error initializing map
        }
        this.map.on('click', this.onMapClick);
      },

      zoomToSelectedHole(holeNumber) {
        const selectedHole = this.holes.find(hole => hole.hole === holeNumber);
        if (selectedHole && this.map) {
          const { center, angle } = selectedHole;
          // Center coordinates come from API as GPS, convert to Web Mercator
          const transformedCenter = fromLonLat([center[1], center[0]]);

          // Convert angle from degrees to radians
          const rotationInRadians = (angle * Math.PI) / 180;

          const view = this.map.getView();
          view.setCenter(transformedCenter);
          view.setZoom(19.8);
          view.setRotation(rotationInRadians);
        }
      },

      placeHoleMarkers(holeNumber) {
        const selectedHole = this.holes.find(hole => String(hole.hole) === String(holeNumber));
        if (selectedHole) {

          if (this.markerSource) {
            this.markerSource.clear();
          }

          const holeId = selectedHole.holeId;
          
          // Convert GPS coordinates from API to numbers
          const front = selectedHole.front.map(coord => Number(coord));
          const center = selectedHole.center.map(coord => Number(coord));
          const back = selectedHole.back.map(coord => Number(coord));
          const locallyUpdatedPin = this.markers.pins.find(p => p.holeId === holeId);

          let pin;
          if (locallyUpdatedPin) {
              pin = locallyUpdatedPin.pin.map(coord => Number(coord));
          } else {
              pin = selectedHole.pin ? selectedHole.pin.map(coord => Number(coord)) : null;
          }

          // Create a custom icon function
          const createIconStyle = (color) =>
            new Style({
              image: new Circle({
                radius: 5,
                fill: new Fill({ color: color }),
              }),
            });

          // Convert GPS coordinates to Web Mercator for map display
          const transformCoordinates = (coords) => fromLonLat([coords[1], coords[0]]);

          // Add markers to the map
          const addMarker = (coords, color) => {
            const feature = new Feature({
              geometry: new Point(transformCoordinates(coords)),
            });
            feature.setStyle(createIconStyle(color));
            return feature;
          };

          
          let featuresArray = [
            addMarker(front, '#89bf40'),
            addMarker(center, '#fff'),
            addMarker(back, '#E93939'),
          ];

          if (pin) {
            // Convert GPS pin coordinates to Web Mercator for display
            const pinWebMercator = fromLonLat([pin[1], pin[0]]);
            
            if (this.markers.pins.some(existingPin => existingPin.holeId === holeId)) {
              // Update existing pin data
              const existingPin = this.markers.pins.find(p => p.holeId === holeId);
              existingPin.pin = [pin[0], pin[1]]; // Store as GPS [lat, lng]
            } else {
              // Store the pin in GPS coordinates for API
              this.markers.pins.push({
                holeId: holeId,
                pin: [pin[0], pin[1]] // Store as GPS [lat, lng]
              });
            }

            // Create marker feature for map display (using Web Mercator)
            let markerFeature = new Feature({
              geometry: new Point(pinWebMercator),
            });
            markerFeature.setStyle(createIconStyle('#E93939'));

            this.markers[holeId] = markerFeature;
            featuresArray.push(markerFeature);

            // Calculate distances using Web Mercator coordinates
            const centerPointMercator = fromLonLat([center[1], center[0]]);
            const distanceFromCenter = this.calculateXYDistanceInYards(centerPointMercator, pinWebMercator);

            const bottomPointMercator = fromLonLat([front[1], front[0]]);
            const distanceFromBottom = this.calculateXYDistanceInYards(bottomPointMercator, pinWebMercator);

            this.calculatePositions(distanceFromCenter, distanceFromBottom);
          } else {
            this.centerPosition = '--, --';
            this.bottomPosition = '--, --';
          }

          this.markerSource.addFeatures(featuresArray);
          
          // Store pivot points in GPS coordinates
          this.pivotBackPoint = back;
          this.pivotFrontPoint = front;
          this.pivotCenterPoint = center;
        }
      },

      onMapClick(event) {
        this.displayPositionInput = true;
        this.hideHoleCount = true;

        const coordinate = event.coordinate; // Web Mercator coordinates from map click
        const holeId = this.getSelectedId;
        
        // Constants for grid snapping
        const yardInMeters = 0.9144;
        const metersPerDegreeLat = 111111;
        
        // Calculate deltaLat for grid sizing
        const deltaLat = yardInMeters / metersPerDegreeLat;
        
        // Calculate degrees per yard in longitude based on the 'back' point latitude
        const latRadians = this.pivotBackPoint[0] * Math.PI / 180;
        const metersPerDegreeLng = metersPerDegreeLat * Math.cos(latRadians);
        const deltaLng = yardInMeters / metersPerDegreeLng;
        
        // Convert Web Mercator coordinates to GPS for snapping calculation
        const [lng, lat] = toLonLat(coordinate);
        
        // Snap to the nearest grid relative to the 'back' point (in GPS coordinates)
        const snappedLat = Math.floor((lat - this.pivotBackPoint[0]) / deltaLat) * deltaLat + this.pivotBackPoint[0];
        const snappedLng = Math.floor((lng - this.pivotBackPoint[1]) / deltaLng) * deltaLng + this.pivotBackPoint[1];

        // Store GPS coordinates for API
        const snappedGPS = [snappedLat, snappedLng];
        
        // Convert back to Web Mercator for map display
        const snappedCoordinate = fromLonLat([snappedLng, snappedLat]);

        // Check if a marker exists for the selected hole
        if (this.markers.pins.some(pin => pin.holeId === holeId)) {  
          // Move the existing marker to the snapped position
          const existingPin = this.markers.pins.find(pin => pin.holeId === holeId);
          
          existingPin.pin = snappedGPS; // Store GPS coordinates [lat, lng]
          
          const markerFeature = this.markers[holeId];
          markerFeature.getGeometry().setCoordinates(snappedCoordinate); // Display using Web Mercator
        } else {
          // Create a new feature for the marker
          const markerFeature = new Feature({
            geometry: new Point(snappedCoordinate), // Display using Web Mercator
          });
          markerFeature.setStyle(
            new Style({
              image: new Circle({
                radius: 5,
                fill: new Fill({ color: "#E93939" }),
              }),
            })
          );
          
          // Add the marker to the vector source
          this.markerSource.addFeature(markerFeature);
          
          // Store the marker in the markers object with the hole ID as the key
          this.markers[holeId] = markerFeature;
          this.markers.pins.push({
            holeId: holeId,
            pin: snappedGPS, // Store GPS coordinates [lat, lng]
          });
        }

        // Calculate distances using Web Mercator coordinates
        const centerPointMercator = fromLonLat([this.pivotCenterPoint[1], this.pivotCenterPoint[0]]);
        const distanceFromCenter = this.calculateXYDistanceInYards(centerPointMercator, snappedCoordinate);

        const bottomPointMercator = fromLonLat([this.pivotFrontPoint[1], this.pivotFrontPoint[0]]);
        const distanceFromBottom = this.calculateXYDistanceInYards(bottomPointMercator, snappedCoordinate);

        this.calculatePositions(distanceFromCenter, distanceFromBottom);
      },
      
      async cancelPosition() {
          try {
            // Show loading state (optional)
            this.isMapLoaded = false;
            
            // Clear current markers from map
            if (this.markerSource) {
              this.markerSource.clear();
            }
            
            // Re-fetch the pins from the server
            await this.getCurrentPinsData();
            
            // Re-render the current hole with fresh data
            this.placeHoleMarkers(this.selectedHole);
            
            // Hide the input UI
            this.displayPositionInput = false;
            this.hideHoleCount = false;
            
            this.isMapLoaded = true;
            
          } catch (error) {
            console.error('Error refreshing pins:', error);
            this.$vToastify.error('Error refreshing pin data');
          }
        },
      
      async confirmPosition() {
        this.displayPositionInput = false;
        this.hideHoleCount = false;
        const payload = this.formattedPins;
        try {
          const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations`, payload)
          this.$vToastify.success('Holes updated successfully')
        } catch (error) {
          this.$vToastify.error('Error occured while updating holes. Please try again')
          throw error
        }
      },

      onHoleCountClick(count) {
        this.selectedHole = count
      },

      showPositionInput(positionType) {
        if (positionType === 'bottom' || 'center') {
          this.displayPositionInput = true;
          this.hideHoleCount = true;
        }
      },

      selectPreviousHole() {
        if (this.selectedHole > 1) {
          this.selectedHole -= 1;
        }
      },

      selectNextHole() {
        if (this.selectedHole < this.holes.length) {
          this.selectedHole += 1;
        } else {
          this.selectedHole = 1;
        }
      },

      movePin(direction) {
        const holeId = this.getSelectedId;
        const existingPin = this.markers.pins.find(pin => pin.holeId === holeId);
        
        if (existingPin) {
          const marker = this.markers[holeId];

          // Get current marker position (in Web Mercator)
          let currentMercatorCoord = marker.getGeometry().getCoordinates();

          // Define movement step in Web Mercator units (~1 yard in meters)
          let moveStep = 0.9144; // 1 yard in meters

          // Get map rotation (in radians)
          const rotation = this.map.getView().getRotation();

          // Convert movement to map's rotated coordinate system
          let deltaX = 0, deltaY = 0;

          switch (direction) {
            case 'up':
              deltaY = moveStep;
              break;
            case 'down':
              deltaY = -moveStep;
              break;
            case 'left':
              deltaX = -moveStep;
              break;
            case 'right':
              deltaX = moveStep;
              break;
          }

          // Apply rotation transformation
          const rotatedX = deltaX * Math.cos(rotation) - deltaY * Math.sin(rotation);
          const rotatedY = deltaX * Math.sin(rotation) + deltaY * Math.cos(rotation);

          // Update coordinates in Web Mercator
          let newMercatorCoord = [
            currentMercatorCoord[0] + rotatedX,
            currentMercatorCoord[1] + rotatedY
          ];

          // Update marker position on map
          marker.getGeometry().setCoordinates(newMercatorCoord);

          // Convert to GPS coordinates for storage
          const [lng, lat] = toLonLat(newMercatorCoord);
          existingPin.pin = [lat, lng]; // Store as GPS [lat, lng]

          // Calculate distances using Web Mercator coordinates
          const centerPointMercator = fromLonLat([this.pivotCenterPoint[1], this.pivotCenterPoint[0]]);
          const distanceFromCenter = this.calculateXYDistanceInYards(centerPointMercator, newMercatorCoord);

          const bottomPointMercator = fromLonLat([this.pivotFrontPoint[1], this.pivotFrontPoint[0]]);
          const distanceFromBottom = this.calculateXYDistanceInYards(bottomPointMercator, newMercatorCoord);

          this.calculatePositions(distanceFromCenter, distanceFromBottom);
        } else {
          this.$vToastify.error('Please set the pin on the map first before moving it');
        }
      },

      calculateXYDistanceInYards(coord1, coord2) {
        const mapRotationRad = this.map.getView().getRotation();
        const metersToYards = 1.09361;

        // Extract X and Y coordinates (both should be in Web Mercator)
        const [x1, y1] = coord1;
        const [x2, y2] = coord2;

        // Calculate raw distances in meters
        const dx = x2 - x1;
        const dy = y2 - y1;

        // Rotate the distances to match the map rotation
        const rotatedX = dx * Math.cos(-mapRotationRad) - dy * Math.sin(-mapRotationRad);
        const rotatedY = dx * Math.sin(-mapRotationRad) + dy * Math.cos(-mapRotationRad);

        // Convert meters to yards
        const xDistanceYards = rotatedX * metersToYards;
        const yDistanceYards = rotatedY * metersToYards;

        return { x: Math.round(xDistanceYards), y: Math.round(yDistanceYards) };
      },

      calculatePositions(distanceFromCenter, distanceFromBottom) {
        const formatPosition = ({ x, y }) => {
          let yAxis = (y > 0 ? 'ON' : '');
          let xAxis = (x > 0 ? 'R' : 'L');

          return `${y} ${yAxis}, ${Math.abs(x)} ${xAxis}`;
        };

        this.bottomPosition = formatPosition(distanceFromBottom);
        this.centerPosition = formatPosition(distanceFromCenter);
      }
    }
  }
</script>
<style>
.pin-select .el-select-dropdown__list {
  padding: 5px 0px;
  background: none !important;
}
</style>
<style scoped>
.desktop-only {
  display: block;
}

.pin-locations-spinner {
  position: absolute;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 380px !important;
  height: 36vh;
  background: black;
  opacity: 0.6;
}

.top-div {

  /* display: flex;
  flex-direction: column; */
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  height: auto;
  width: 400px;
  margin: 0px 45px;
  background: #222222;
  padding: 10px 10px;
}

.selectors {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.el-select-dropdown__item.hover,
.el-select-dropdown__item:hover {
  background: none !important;
}

.select-box {
  margin: 20px 0px 10px 0px;
  width: 30%;
}

.select-arrow-box {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 25%;
  gap: 20px;

}

.select-arrow {
  height: 30px;
  width: 30px;
  border-radius: 50px;
  background: #383838;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  cursor: pointer;
}

.map {
  height: 35vh;
  width: 95% !important;
  background-color: rgb(49, 49, 49);
  border-radius: 10px;
  /* border: 3px solid rgb(0, 0, 0); */
  transform-origin: center;
  transition: transform 0.5s ease;
  margin: 5px 0px 10px 10px;
  cursor: pointer;
}

::v-deep .leaflet-control-container {
  right: 0px;
  position: absolute;

}

::v-deep .leaflet-left {
  left: -50px;
  position: relative;
}

::v-deep .leaflet-right {
  display: none !important;
}

.hole-count {
  color: white;
  display: flex;
  flex-wrap: wrap;
  height: auto;
}

.hole-count span {
  width: 25px;
  height: 25px;
  border-radius: 100%;
  /* background: green; */
  display: flex;
  justify-content: center;
  align-content: center;
  margin: 5px 7px;
  align-items: center;
}

.hole-row {
  display: flex;
  justify-content: center;
  width: 100%;
}

.hole-item {
  /* margin: 0 5px;
  padding: 5px; */
  cursor: pointer;
  border-radius: 5px;
}

.hole-item.selected {
  background-color: #89bf40;
  color: white;
}

.distance-input {
  color: #fff;
}

.position-section {
  height: auto;
  display: flex;
  justify-content: space-between;
  /* margin: 10px 0; */
  padding: 0 10px;
  color: #fff;
  /* border-bottom: #808080 1px solid; */
}

.position-option-bottom {
  align-items: flex-start;
  flex-direction: column;
  justify-content: space-around;
  margin-right: 10px;
}

.position-option-center {
  align-items: flex-start;
  flex-direction: column;
  justify-content: space-around;
}

.position-label {
  margin-left: 10px;
  color: #fff;
}

.position-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  background-color: #333;
  /* Adjust to match your theme */
  border-radius: 5px;
  cursor: pointer;
  width: 145px;
}

.position-select:hover {
  background-color: #444;
  /* Hover state */
}

.position-select i {
  margin-right: 5px;
  font-size: 1.2em;
}

.position-select span {
  flex-grow: 1;
  text-align: center;
}

.position-input {
  height: 72%;
  /* border-bottom: #808080 1px solid; */
}

.counter-box-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 5px 5px;
  background-color: #333;
  /* Adjust to match your theme */
  border-radius: 5px;
  cursor: pointer;
  width: 145px;
  margin: 5px 0;
  height: 100px;
}

.counter-box-bottom span {
  height: 60%;
  display: flex;
  align-items: center;
}

.counter-box-center {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 5px 5px;
  background-color: #333;
  /* Adjust to match your theme */
  border-radius: 5px;
  cursor: pointer;
  width: 145px;
  margin: 5px 0;
  height: 100px;
}

.counter-box-center span {
  width: 80%;
  display: flex;
  justify-content: space-around;
}

.el-icon-arrow-down:before {
  content: "\e6df" !important;
}

.el-icon-arrow-right:before {
  font-size: 14px !important;
}

.counter-up {
  background: #808080;
  width: 100%;
  text-align: center;
  border-radius: 3px;
}

.counter-down {
  background: #808080;
  height: 100%;
  display: flex;
  align-items: center;
  border-radius: 3px;
  width: 25px;
  justify-content: center;
}

.position-buttons {
  border-top: #808080 1px solid;
  display: flex;
  justify-content: space-around;
  width: 100%;
  padding-top: 10px;
}

.position-cancel {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  color: #ADADAD;
  /* margin-left: 25px; */
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
}

.position-confirm {
  display: flex;
  background: #89bf40;
  margin-left: 25px;
  color: #fff;
  border: none;

}

::v-deep .position-confirm span {
  margin: 10px 40px;
}

/* Media query for mobile devices */
@media (max-width: 768px) {
  .desktop-only {
      display: none;
  }

  .mobile-only {
      display: block;
      width: 100%;
      margin-top: 10px;
  }

  .top-div {
      display: flex;
      flex-direction: column;
      /* align-items: center; */
      justify-content: flex-start;
      height: auto;
      width: 100%;
      margin: 5% 0% 0% 0%;
      background: #222222;
      border-radius: 10px;
      padding: 10px;
      box-sizing: border-box;

  }

  .position-section {
      flex: 1;
      /* Allow it to grow and shrink with the parent */
      width: 100%;
      /* Matches parent's width */
      display: flex;
      justify-content: space-between;
      color: #fff;
  }

  .counter-box-bottom {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 5px 5px;
      background-color: #333;
      /* Adjust to match your theme */
      border-radius: 5px;
      cursor: pointer;
      width: 145px;
      margin: 5px 0;
      height: 100px;
  }

  .counter-box-bottom span {
      height: 60%;
      display: flex;
      align-items: center;
  }

  .map {
      width: 80% !important;
      height: 30vh;
  }

  .select-arrow-box {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      width: 26%;
      gap: 28px;
  }

  .select-box {
      width: 40%;
      margin-right: 40px;
  }

  .hole-count {

      width: 100%;
      padding-top: 20px;
      padding-bottom: 30px;
  }

  .position-label {
      margin-right: 235px;
      color: #fff;
  }

  .position-select {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5px 10px;
      background-color: #333;
      /* Adjust to match your theme */
      border-radius: 5px;
      cursor: pointer;
      width: 145px;
      /* margin: 0px 12px; */
  }

  .position-buttons {
      border-top: #808080 1px solid;
      display: flex;
      justify-content: space-around;
      width: 100%;
      padding-top: 10px;
      padding-right: 17px;
  }

  .position-cancel {
      display: flex;
      align-items: center;
      color: #ADADAD;
      /* margin-left: 25px; */
      background: #2C3225;

  }

  ::v-deep .position-cancel span {
      margin: 10px 26px;
  }
}

@media (min-width: 768px) {
  .mobile-only {
      display: none;
  }
}
</style>
