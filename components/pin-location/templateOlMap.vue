<template>
  <div class="template-map-container">
    <div class="selectors">
      <el-select v-model="selectedHole" placeholder="Select" popper-class="pin-select" class="select-box">
        <el-option v-for="item in holes" :key="item.holeId" :label="`Hole ${item.hole}`" :value="item.hole">
        </el-option>
      </el-select>

      <div class="select-arrow-box">
        <div @click="editInfoModal">
          <span class="dot" :style="{
            backgroundColor: selectedColor || color,
            marginRight: '8px'
          }"></span>
          <span class="template-name">{{ templateName || name }}</span>
          <img src="~@/assests/img/pencil-icons.png" style="width: 14px; height: 14px" alt="">
        </div>
      </div>
      <!-- Add/Edit Dialogue Box -->
      <el-dialog :visible.sync="dialogVisible" @close="dialogVisible = false">
        <template #title>
          <div class="temp-title">
            <span class="dot" :style="{
              backgroundColor: selectedColor || color,
              marginRight: '8px',
            }"></span>
            <span>{{ templateName || name }}</span>
          </div>
        </template>
        <!-- Dialog Content -->
        <div class="dialog-content">
          <!-- Name Input -->
          <div class="form-group col-lg-7 col-md-7 col-sm-6 col-xs-6 col-6 ">
            <div class="me-3">
              <label for="template-name" style="margin-bottom: 10px;" >Name:</label>
              <el-input id="template-name" v-model="templateName" placeholder="Start typing" class="input-field" ></el-input>
            </div>

          </div>

          <!-- Color Selector -->
          <div class="form-group  col-lg-5 col-md-5 col-sm-6 col-xs-6 col-6 ">
            <label for="template-color" style="margin-bottom: 10px;">Colour:</label>
            <el-select class="color-selector" placeholder=" " v-model="selectedColor"
               popper-class="custom-select-dropdown" >
              <el-option v-for="(color, index) in colors" :key="index" :value="color.value"
                :label="color.label"
                :disabled="color.label === 'White'"
                >
                <!-- Dot for each color option -->
                <span class="color-option">
                  <span class="dot" :style="{ backgroundColor: color.value }"></span>
                  <span>{{ color.label }}</span>
                </span>
              </el-option>
            </el-select>

          </div>
        </div>
        <!-- Action Buttons -->
        <template #footer>
          <div class="dialog-buttons">
            <button @click="cancelAction" class="cancel-btn">Cancel</button>
            <!-- <button @click="deleteTemplatePrompt" class="delete-btn">Delete</button> -->
            <button @click="deleteTemplate" class="delete-btn">Delete</button>
            <button @click="dialogVisible = false" class="save-btn">Save</button>
          </div>
        </template>
      </el-dialog>
        <!-- CONFIRM DELETE Dialogue Box -->
      <el-dialog
        title="Delete Template"
        :visible.sync="deleteConfirmVisible"
        width="350px">
        <span>Are you sure you want to delete this template?</span>
        <span slot="footer" class="dialog-footer">
          <el-button class="cancel-btn" @click="deleteConfirmVisible = false">Cancel</el-button>
          <el-button class="delete-btn" type="primary" @click="deleteTemplateConfirm">Delete</el-button>
        </span>
      </el-dialog>

    </div>


    <div class="hole-count desktop-only">
      <div v-for="(row, index) in holeRows" :key="index" class="hole-row">
        <span v-for="count in row" :key="count" :class="['hole-item', { selected: count === selectedHole }]"
          @click="onHoleCountClick(count)">
          {{ count }}
        </span>
      </div>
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
      <el-button class="position-cancel" @click="backToList">Back</el-button>
      <el-button class="position-confirm" @click="selectedPins.length ? updateTemplate() : saveTemplate()">
        <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon pe-2" />
        {{selectedPins.length ? 'Update Pins' : 'Save Pins'}}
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
import OlMap from 'ol/Map';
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
  components: {
  },
  props: {
    name: {
      type: String,
      required: true
    },
    color: {
      type: String,
      required: true
    },
    selectedTemplateId: {
      type: String,
      required: true
    },
    selectedPins: {
      type: Array,
      required: true
    }
  },
  watch: {
    holes(newHoles) {
      if (newHoles.length > 0 && (this.selectedHole === null || this.selectedHole === undefined)) {
        // alert('Once the holes are loaded and the selectedHole is set to 1')
        // Once the holes are loaded and the selectedHole is set to 1
        this.selectedHole = newHoles[0].hole;
        this.zoomToSelectedHole(this.selectedHole);
        this.placeHoleMarkers(this.selectedHole);
      }else{
        // alert('Please select a hole first')
      }
    },
    selectedHole(newHole) {
      this.zoomToSelectedHole(newHole)
      this.placeHoleMarkers(newHole)
    },
    selectedPins: {
      deep: true,
      handler(newPins) {
        if (Array.isArray(newPins) && newPins.length > 0) {
          this.markers.pins = newPins
            .filter(p => Array.isArray(p.pin) && p.pin.length === 2)
            .map(p => ({ holeId: p.holeId, pin: p.pin }));

          if (this.selectedHole !== null && this.selectedHole !== undefined) {
            this.placeHoleMarkers(this.selectedHole);
          }
        }
      }
    }
  },
  data() {
    return {
      map: null,
      mapUrl: "",
      mapBounds: [],
      center: [],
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
      selectedHole: null,
      pivotBackPoint: null,
      pivotFrontPoint: null,
      pivotCenterPoint: null,
      bottomPosition: '19 ON, 24 L',
      centerPosition: '-8, 24 L',
      displayPositionInput: false,
      hideHoleCount: true,
      dialogVisible: false,
      deleteConfirmVisible: false,
      templateName: this.name || '',
      selectedColor: this.color || '',
      colors: [
        { label: 'White', value: '#FFFFFF' },
        { label: 'Orange', value: '#EF8D3C' },
        { label: 'Yellow', value: '#F5CC38' },
        { label: 'Green', value: '#85B148' },
        { label: 'Blue', value: '#3B89C5' },
        { label: 'Purple', value: '#A940BE' },
        { label: 'Red', value: '#D33935' },
        { label: 'Gray', value: '#A3A3A3' },
        { label: 'Light Green', value: '#C2F877' }
      ],
    }
  },
  mounted() {

  this.fetchMapImage()
  this.getCurrentPinsData()
      .then(() => {
          const firstHole = this.holes && this.holes.length ? this.holes[0] : null;
          if (firstHole) {
              this.selectedHole = firstHole.hole;
              this.zoomToSelectedHole(this.selectedHole);
              this.placeHoleMarkers(this.selectedHole);
          }
      });
  },
  computed: {
    ...mapGetters('pinlocation', ['getPinLocation']),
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
        return {
            pins: this.holes.map(item => ({
                holeId: item.holeId,
                pin: item.pin || null
            }))
        };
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
            throw error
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
                    (response.data.northEastLatitude +
                        response.data.southWestLatitude) /
                    2,
                    (response.data.northEastLongitude +
                        response.data.southWestLongitude) /
                    2,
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
        // Transformed Bounds
        const extent = [
            transformedBounds[0][0], // minX
            transformedBounds[0][1], // minY
            transformedBounds[1][0], // maxX
            transformedBounds[1][1], // maxY
        ];
        // Image Extent
        const transformedCenter = fromLonLat([
            this.center[1],
            this.center[0],
        ]);
        // Transformed Center
        try {
            this.map = new OlMap({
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
            // Initialize marker source and layer once
            this.markerSource = new VectorSource();
            this.markerLayer = new VectorLayer({
                source: this.markerSource,
            });
            this.map.addLayer(this.markerLayer);
            // Map initialized successfully
        } catch (error) {
            // Error initializing map
        }
        this.map.on('click', this.onMapClick);
    },

    zoomToSelectedHole(holeNumber) {
        const selectedHole = this.holes.find(hole => String(hole.hole) === String(holeNumber));
        if (selectedHole && this.map) {
            const { center, angle } = selectedHole;
            const transformedCenter = fromLonLat([center[1], center[0]]);
            // Transformed Center

            // Convert angle from degrees to radians
            const rotationInRadians = (angle * Math.PI) / 180;
            // Rotation in angle
            // Rotation in Radians

            const view = this.map.getView();
            view.setCenter(transformedCenter);
            view.setZoom(19.8);
            view.setRotation(rotationInRadians);
        } else {
            // Hole not found or map is not initialized
        }
    },

    placeHoleMarkers(holeNumber) {

      const selectedHole = this.selectedPins && this.selectedPins.length > 0
      ? this.selectedPins.find(hole => String(hole.hole) === String(holeNumber))
      : this.holes.find(hole => String(hole.hole) === String(holeNumber));

      if (selectedHole) {
          // Clear existing markers before adding new ones
          if (this.markerSource) {
              this.markerSource.clear();
          }

          const holeId = selectedHole.holeId;
          // Convert coordinates to numbers (if needed)
          const front = selectedHole.front.map(coord => Number(coord));
          const center = selectedHole.center.map(coord => Number(coord));
          const back = selectedHole.back.map(coord => Number(coord));
          const pin = selectedHole.pin ? selectedHole.pin.map(coord => Number(coord)) : null;

          // Front, Center, Back, Pin

          // Create a custom icon function
          const createIconStyle = (color) =>
              new Style({
                  image: new Circle({
                      radius: 5,
                      fill: new Fill({ color: color }),
                  }),
              });
          const transformCoordinates = (coords) => fromLonLat([coords[1], coords[0]]);

          // Add markers to the map
          const addMarker = (coords, color) => {
              const feature = new Feature({
                  geometry: new Point(transformCoordinates(coords)),
              });
              feature.setStyle(createIconStyle(color));
              return feature;
          };

          // Create a vector source for markers if it doesn't exist
          if (!this.markerSource) {
              this.markerSource = new VectorSource();
          }
          let featuresArray = [
              addMarker(front, '#89bf40'),
              addMarker(center, '#fff'),
              addMarker(back, '#E93939'),
          ];
          if (pin)
          {

            var pinPoint =  fromLonLat([pin[1], pin[0]]);

            if (this.markers.pins.some(pin => pin.holeId === holeId)) {
              const centerPoint =  fromLonLat([center[1], center[0]]);
            const distanceFromCenter = this.calculateXYDistanceInYards(centerPoint, pinPoint);

            const bottomPoint =  fromLonLat([front[1], front[0]]);
            const distanceFromBottom = this.calculateXYDistanceInYards(bottomPoint, pinPoint);

            this.calculatePositions(distanceFromCenter, distanceFromBottom);

            } else {
                // Store the marker in the markers object and in the pins array for tracking
                let markerFeature = new Feature({
                  geometry: new Point(pinPoint),
                });
                markerFeature.setStyle(createIconStyle('#E93939'));

                this.markers[holeId] = markerFeature;
                this.markers.pins.push({
                    holeId: holeId,
                    pin: pinPoint // Initial pin position
                });
                featuresArray.push(markerFeature)
                // featuresArray
            }

            const centerPoint =  fromLonLat([center[1], center[0]]);
            const distanceFromCenter = this.calculateXYDistanceInYards(centerPoint, pinPoint);

            const bottomPoint =  fromLonLat([front[1], front[0]]);
            const distanceFromBottom = this.calculateXYDistanceInYards(bottomPoint, pinPoint);

            this.calculatePositions(distanceFromCenter, distanceFromBottom);

          }
          else{
            this.centerPosition = '--, --';
            this.bottomPosition = '--, --';
          }
          this.markerSource.addFeatures(featuresArray);

          this.pivotBackPoint = back
          this.pivotFrontPoint = front
          this.pivotCenterPoint = center
      }

    },

    onMapClick(event) {

        this.displayPositionInput = true;
        this.hideHoleCount = true;

        const coordinate = event.coordinate; // Get clicked coordinates in map projection
        const holeId = this.getSelectedId;
        // Clicked coordinates
        // Constants
        const yardInMeters = 0.9144; // 1 yard in meters
        const metersPerDegreeLat = 111111; // Approximate meters per degree of latitude
        // Calculate deltaLat for grid sizing
        const deltaLat = yardInMeters / metersPerDegreeLat; // Degrees per yard in latitude
        // Calculate degrees per yard in longitude based on the 'back' point latitude
        const latRadians = this.pivotBackPoint[0] * Math.PI / 180;
        const metersPerDegreeLng = metersPerDegreeLat * Math.cos(latRadians);
        const deltaLng = yardInMeters / metersPerDegreeLng;
        // Convert map coordinates to latitude/longitude for snapping


        const [lng, lat] = coordinate;

        const latLng = toLonLat(coordinate);


        // Snap to the nearest grid relative to the 'back' point
        const snappedLat = Math.floor((lat - this.pivotBackPoint[0]) / deltaLat) * deltaLat + this.pivotBackPoint[0];
        const snappedLng = Math.floor((lng - this.pivotBackPoint[1]) / deltaLng) * deltaLng + this.pivotBackPoint[1];
        // Snapped coordinates

        const snappedCoordinate = [snappedLng, snappedLat]; // Convert snapped lat/lng to map coordinates
        // Snapped coordinate
        // Check if a marker exists for the selected hole
        if (this.markers.pins.some(pin => pin.holeId === holeId)) {
            // Move the existing marker to the snapped position
            const existingPin = this.markers.pins.find(pin => pin.holeId === holeId);
            existingPin.pin = [latLng[1], latLng[0]]; // Update the pin's coordinates
            const markerFeature = this.markers[holeId];
            markerFeature.getGeometry().setCoordinates(snappedCoordinate); // Move the marker
        } else {
            // Create a new feature for the marker
            const markerFeature = new Feature({
                geometry: new Point(snappedCoordinate),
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
              pin: [latLng[1], latLng[0]], // Store the snapped position
            });
        }

        const centerPoint =  fromLonLat([this.pivotCenterPoint[1], this.pivotCenterPoint[0]]);
      const distanceFromCenter = this.calculateXYDistanceInYards(centerPoint, snappedCoordinate);

      const bottomPoint =  fromLonLat([this.pivotFrontPoint[1], this.pivotFrontPoint[0]]);
      const distanceFromBottom = this.calculateXYDistanceInYards(bottomPoint, snappedCoordinate);

      this.calculatePositions(distanceFromCenter, distanceFromBottom);

      // Cords
      // from center, from bottom
        // Log the marker placement
    },

    cancelPosition() {
        this.displayPositionInput = false;
        this.hideHoleCount = false;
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
        // else {
        //   // If on the first hole, wrap around to the last hole if needed
        //   this.selectedHole = this.holes.length; // Set to the last hole
        // }
    },
    selectNextHole() {
        if (this.selectedHole < this.holes.length) {
            this.selectedHole += 1;
        } else {
            // If on the last hole, you can wrap around to the first hole if needed
            this.selectedHole = 1; // Set to the first hole
        }
    },

    movePin(direction)
    {
      const holeId = this.getSelectedId;
      const existingPin = this.markers.pins.find(pin => pin.holeId === holeId);
      if(existingPin)
      {
        const marker = this.markers[holeId];

        // Get current marker position
        let [currentLon, currentLat] = toLonLat(marker.getGeometry().getCoordinates());

        // Define movement step in meters (~1 yard)
        let moveStep = 0.0000082;

        // Get map rotation (in radians)
        const rotation = this.map.getView().getRotation(); // ✅ Get current map rotation

        // Convert movement to map's rotated coordinate system
        let deltaX = 0, deltaY = 0;

        switch (direction)
        {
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

      // Update new coordinates
      let newLon = currentLon + rotatedX;
      let newLat = currentLat + rotatedY;

      // Convert back to OpenLayers projection and update marker position
      let newCoord = fromLonLat([newLon, newLat]);
      marker.getGeometry().setCoordinates(newCoord);

      existingPin.pin = [newLat, newLon];

      const centerPoint =  fromLonLat([this.pivotCenterPoint[1], this.pivotCenterPoint[0]]);
      const distanceFromCenter = this.calculateXYDistanceInYards(centerPoint, newCoord);

      const bottomPoint =  fromLonLat([this.pivotFrontPoint[1], this.pivotFrontPoint[0]]);
      const distanceFromBottom = this.calculateXYDistanceInYards(bottomPoint, newCoord);

      this.calculatePositions(distanceFromCenter, distanceFromBottom);

      // Cords
      // from center, from bottom
    }
    else
    {
      this.$vToastify.error('Please set the pin on the map first before moving it');
    }

    },

    calculateXYDistanceInYards(coord1, coord2)
    {

      const mapRotationRad = this.map.getView().getRotation(); // Already in radians

      const metersToYards = 1.09361; // Conversion factor
      // Rotation (radians)

      // Extract X and Y coordinates
      const [x1, y1] = coord1;
      const [x2, y2] = coord2;

      // Calculate raw distances in meters
      const dx = x2 - x1; // Standard X difference
      const dy = y2 - y1; // Standard Y difference

      // Rotate the distances to match the map rotation
      const rotatedX = dx * Math.cos(-mapRotationRad) - dy * Math.sin(-mapRotationRad);
      const rotatedY = dx * Math.sin(-mapRotationRad) + dy * Math.cos(-mapRotationRad);

      // Convert meters to yards
      const xDistanceYards = rotatedX * metersToYards;
      const yDistanceYards = rotatedY * metersToYards;

      return { x: Math.round(xDistanceYards), y: Math.round(yDistanceYards) };
    },

    calculatePositions(distanceFromCenter, distanceFromBottom)
    {
      const formatPosition = ({ x, y }) => {
          let yAxis = (y > 0 ? 'ON' : '');
          let xAxis = (x > 0 ? 'R' : 'L');

          return `${y} ${yAxis}, ${Math.abs(x)} ${xAxis}`;
      };

      this.bottomPosition = formatPosition(distanceFromBottom);
      this.centerPosition = formatPosition(distanceFromCenter);
    },
    editInfoModal() {
      this.dialogVisible = true
      if (!this.templateName){
        this.templateName = this.name;
      }
      if (!this.selectedColor) {
        this.selectedColor = this.color;
      }
    },
    handleColorChange(value) {
      this.template.color = value;

    },
    cancelAction() {
      this.dialogVisible = false;
    },
    deleteTemplate() {
      // Handle delete logic here
      this.dialogVisible = false;
      this.deleteConfirmVisible = true;
    },
    deleteTemplateConfirm() {
      this.deleteConfirmVisible = false;
    },
    backToList() {
      this.$emit('save-template')
    },

    async saveTemplate() {
      const pinsData = JSON.parse(JSON.stringify(this.pinsData));
      if (this.markers.pins.length > 0) {
        this.markers.pins.forEach(markerPin => {
          const existingPin = pinsData.pins.find(pin => pin.holeId === markerPin.holeId);
          if (existingPin) {
            existingPin.pin = markerPin.pin;
          }
        });
      }
      const payload = {
        name: this.templateName !== '' ? this.templateName : this.name,
        color: this.selectedColor !== '' ? this.selectedColor : this.color,
        pins: pinsData.pins
      }
      // return
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations/templates`, payload)
        this.dialogVisible = false;
        this.$vToastify.success('Pin template created successfully.')
        this.$emit('save-template');
      } catch (error) {
        this.$vToastify.error(error.response.data.error)
      }
    },

    async updateTemplate() {
      const basePins = Array.isArray(this.selectedPins)
        ? this.selectedPins
            .filter(p => Array.isArray(p.pin) && p.pin.length === 2)
            .map(p => ({ holeId: p.holeId, pin: p.pin }))
        : [];

      const mergedByHoleId = new Map(basePins.map(p => [String(p.holeId), p]));

      (this.markers.pins || []).forEach(p => {
        mergedByHoleId.set(String(p.holeId), { holeId: p.holeId, pin: p.pin });
      });

      const pins = Array.from(mergedByHoleId.values()).map(pinObj => {
          let pin = pinObj.pin;
          if (Array.isArray(pin) && pin.length === 2) {
            if (Math.abs(pin[0]) > 180 || Math.abs(pin[1]) > 90) {
              const ll = toLonLat(pin);
              pin = [ll[1], ll[0]];
            }
          }
          return {
            ...pinObj,
            pin
          };
        });

      const payload = {
        name: this.templateName !== '' ? this.templateName : this.name,
        color: this.selectedColor !== '' ? this.selectedColor :this.color,
        pins: pins
      }

      const res = await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations/templates/${this.selectedTemplateId}`, payload)

      this.$vToastify.success(res?.message || 'Template updated successfully');
      this.$emit('save-template');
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


.template-map-container {

  /* display: flex;
  flex-direction: column; */
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  height: auto;
  width: 100%;
  /* margin: 0px 45px; */
  background: #222222;
  /* padding: 10px 10px; */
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
  justify-content: flex-end;
  width: 45%;
  gap: 20px;
  color: #fff;
  font-size: 14px;
  cursor: pointer;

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
  color: #89BF40;
  width: 100%;
  align-items: center;
  justify-content: center;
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

.dot {
  height: 8px;
  width: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;
}

.template-name {
  margin-right: 5px;
}

::v-deep .selectors .el-dialog__wrapper .el-dialog {
  background: #222222;
  color: #fff;
  width: 350px !important;
  margin-top: 15vh !important;
  margin-left: 131px;
  border-radius: 10px;

}

::v-deep .selectors .el-dialog__wrapper .el-dialog .temp-title {
  padding: 4px 0px;
  border-bottom: #4A4A4A 0.5px solid;
}
::v-deep .selectors .el-dialog__wrapper .el-dialog .el-dialog__title {
  padding: 4px 0px;
  color: #fff;
}


::v-deep .selectors .el-dialog__wrapper .el-dialog .el-dialog__body {
  color: #fff;
}

::v-deep .selectors .el-dialog__wrapper .el-dialog .dialog-content {
  display: flex;
  padding-bottom: 30px;
  border-bottom: #4A4A4A 0.5px solid;
}

::v-deep .selectors .el-dialog__wrapper .el-dialog .el-input__inner {
  background: #4A4A4A !important;
}

::v-deep .selectors .el-dialog__wrapper .el-dialog .dialog-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

::v-deep .selectors .el-dialog__wrapper .el-dialog .cancel-btn {
  background-color: transparent;
  color: #89BF40;
  border: none;
  cursor: pointer;
}

::v-deep .selectors .el-dialog__wrapper .el-dialog .delete-btn {
  background-color: #E93939;
  color: white;
  border: none;
  cursor: pointer;
  padding: 5px 20px;
  border-radius: 4px;
}

::v-deep .selectors .el-dialog__wrapper .el-dialog .save-btn {
  background-color: #89BF40;
  color: white;
  border: none;
  cursor: pointer;
  padding: 5px 20px;
  border-radius: 4px;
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

  .template-map-container {
    display: flex;
    flex-direction: column;
    /* align-items: center; */
    justify-content: flex-start;
    height: auto;
    width: 100%;
    /* margin: 5% 0% 0% 0%; */
    background: #222222;
    border-radius: 10px;
    /* padding: 10px 10px; */

  }

  .map {
    width: 80% !important;
    height: 30vh;
  }

  .select-arrow-box {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    width: 45%;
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
    color: #89BF40;
    /* margin-left: 25px; */
    /* background: #2C3225; */

  }

  ::v-deep .position-cancel span {
    margin: 10px 26px;
  }

  ::v-deep .selectors .el-dialog__wrapper .el-dialog {
    background: #222222;
    color: #fff;
    width: 75% !important;
    margin-top: 15vh !important;
    margin-left: 0px !important;
    right: 0;
    position: fixed;
    left: 85px;
    border-radius: 10px;

  }
}

@media (min-width: 768px) {
  .mobile-only {
    display: none;
  }
}
</style>
