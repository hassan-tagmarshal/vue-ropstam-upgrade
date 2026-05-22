<template>
  <div>
    <div id="map" style="
        height: 100vh;
        width: 100%;
        position: fixed;
        background-color: #313131;
      "></div>

      <!-- Custom Zoom Controls -->
<div class="custom-zoom-controls">
  <button class="zoom-btn zoom-in" @click="zoomIn" title="Zoom in">+</button>
  <button class="zoom-btn zoom-out" @click="zoomOut" title="Zoom out">−</button>
</div>

    <GeofenceManagement 
      ref="appendDiv"
      @drawPolygon="drawPolygon"
      @geofenceSaved="geofenceSaved" 
      @initiateEdit="initiateEdit"
      @geofenceEdit="geofenceEdit" 
      @deleteGeofence="deleteGeofence" 
      @geofenceIds="reloadFence"
      @updateDrawFlag="isCreateGeofecnce = $event" 
      @fetchGeofencePolygonData="displayPolygons()" 
      @deleteGeofenceGroup="displayPolygons()"
      @groupToggeled="displayPolygons()"
      :isCreateGeofecnce="isCreateGeofecnce" 
      :polygonCompleted="polygonCompleted" 
      :latestGeofenceId="latestGeofenceId"
      :geofenceclicked="geofenceclicked"
    />
  </div>
</template>

<script>
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import "leaflet-toolbar/dist/leaflet.toolbar.css";
import "leaflet/dist/leaflet-src.js";
import "leaflet-toolbar/dist/leaflet.toolbar-src.js";
import "leaflet-draw/dist/leaflet.draw-src.js";

import { mapActions, mapGetters } from "vuex";
import GeofenceManagement from "./geofence-management.vue";

export default {
  components: {
    GeofenceManagement,
  },
  watch: {
    isAddingGeofence(newValue) {
      if (newValue) {
        this.saveGeofence();
      }
    },
    getGroupColor: {
      handler(newValue, oldValue) {
        this.changeOptions(newValue);
      },
    },
    getLatestGeofence: {
      handler(newValue, oldValue) {
        if (newValue) {
          this.latestGeofenceId = newValue;
        }
      },
    },
    getGeofenceStatus: {
      deep: true,
      handler( ) {
        this.displayPolygons()
      },
    },
    getGroupStatus: {
      deep: true,
      handler() {
        this.displayPolygons()
      },
    },
    getGroupVisibleStatus: {
      deep: true,
      handler() {
        this.displayPolygons()
      },
    },
    getEditCancel: {
      handler(newValue) {
        if (newValue === "cancel-edit") {
          this.cancelEdit();
        }
      },
      immediate: true,
    },
    getUpdatedProperties: {
      async handler(newValue) {
        if (newValue ) {
            this.displayPolygons()
        }
        
      },
      immediate: true,
    },
  },
  computed: {
    ...mapGetters("geofence", [
      "getisAddGeofence",
      "getLatestGoefence",
      "getGroupColor",
      "getProperties",
      "getGroupId",
      "getGeofenceColor",
      "getEditGeofence",
      "getUpdatedProperties",
      "getGeofenceStatus",
      "getLatestGoefenceId",
      "getEditCancel",
      "getGroupStatus",
      "getGroupVisibleStatus",
      "getGeofenceGroups"
    ]),
  },

  data() {
    return {
      map: null,
      polygonLayers: new Map(),
      groupPolygonLayers: new Map(),
      drawnPolygonLayer: null,
      drawnPolygonId: null,
      drawnFeatures: null,
      latestGeofenceId: null,
      newPolygon: null,
      mapUrl: "",
      flagUrl: "",
      mapBounds: [],
      flagBounds: [],
      center: [],
      isMapLoaded: false,
      allGeofences: "",
      drawPolygonProp: false,
      drawControlInitialized: false,
      polygonColor: "",
      isAddingGeofence: false,
      editGeofenceId: "",
      newCoordinates: [],
      geofenceclicked: null,
      createGeofence: {
        geometry: {
          type: "Polygon",
          coordinates: [],
        },
        group: "",
        properties: {},
      },
      editGeofence: {
        geometry: {
          type: "Polygon",
          coordinates: [],
        },
        group: "",
        properties: {},
      },
      editProperties: "",
      isPolygonEdited: false,
      currentCoordinates: [],
      initialCoordinates: [],
      currentlyEditedPolygonId: null,
      updateFlag: "",
      groupDeleted: null,
      polygonCoordinates: [],
      geofenceIds: [],
      isCreateGeofecnce: true,
      drawHandler: null,
      polygonCompleted: null,
    };
  },
  async mounted() {
    await this.fetchMapImage();
    this.displayPolygons();
  },
  methods: {
    ...mapActions("tagSideBar", ["index"]),
    ...mapActions("geofence", ["setLatestGeofence"]),

    zoomIn() {
      if (this.map) this.map.zoomIn();
    },
    zoomOut() {
      if (this.map) this.map.zoomOut();
    },
    //---------------GET ALL GEOFENCE-------------
    async getAllGeofence() {
      try {
        const response = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/geofence/geofences/true`
        );
        const extractedData = response.map((geofence) => ({
          id: geofence.id,
          groupId: geofence.groupId,
          name: geofence.properties?.name || geofence.name || "Unnamed geofence",
          color: geofence.properties.color,
          isActive: this.getGeofenceGroups.find(group => group.id === geofence.groupId)?.isActive,
          coordinates: geofence.geometry.coordinates[0].map((coordinate) => [
            coordinate[1],
            coordinate[0],
          ]),
        }));
        this.polygonCoordinates = extractedData;
        // this.setCoordinates()
      } catch (err) { }
    },
    //--------------SET COORDINATES--------------
    setCoordinates() {
      this.allGeofences.map((item) => {
        this.polygonCoordinates.push(item);
      });
    },

    //-----------GET MAP AND FLAGS ---------------
    async fetchMapImage() {
      const payload = {
        url: "/dashboard/getBoundsMapAndFlags",
      };
      let response = "";
      try {
        let response = await this.index(payload);
        if (response.status === 200) {
          this.mapUrl = response.data.map;
          this.flagUrl = response.data.flags;
          this.mapBounds = [
            [response.data.northEastLatitude, response.data.northEastLongitude],
            [response.data.southWestLatitude, response.data.southWestLongitude],
          ];
          this.flagBounds = [
            [response.data.northEastLatitude, response.data.northEastLongitude],
            [response.data.southWestLatitude, response.data.southWestLongitude],
          ];
          this.center = [
            (response.data.northEastLatitude +
              response.data.southWestLatitude) /
            2,
            (response.data.northEastLongitude +
              response.data.southWestLongitude) /
            2,
          ];
          this.initializeMap();
        } else {
          console.error("Failed to fetch map details:", response.status);
        }
      } catch (error) {
        console.error("Error fetching map details:", error);
      }
      this.isMapLoaded = true;
    },
    initializeMap() {
      const map = L.map("map", { rotate: true }).setView(this.center, 16);

      // Add the image overlay
      L.imageOverlay(this.mapUrl, this.mapBounds, { zIndex: 0 }).addTo(map);
      L.imageOverlay(this.flagUrl, this.mapBounds, { zIndex: 0 }).addTo(map);
      this.map = map; // Save map instance
      // Create a FeatureGroup to store drawn features
      this.drawnFeatures = new L.FeatureGroup().addTo(map);
      // const drawnFeatures = new L.FeatureGroup()
      // map.addLayer(drawnFeatures)

      // Leaflet Draw
      // Initialize Leaflet Draw control with the featureGroup option set
      const drawControl = new L.Control.Draw({
        position: "topright",
        draw: {
          polygon: {
            shapeOptions: {
              color: "#6D6D6D",
            },
          },
          polyline: false,
          rectangle: false,
          circle: false,
          marker: false,
        },
        edit: {
          featureGroup: this.drawnFeatures, // Assign the drawnFeatures group
          edit: true,
          remove: true,
        },
      });
      map.addControl(drawControl);

      // Initialize leaflet-rotate controls
      // L.control.rotate({
      //   angle: 0,
      //   spin: true,
      // }).addTo(map);

      map.on("draw:created", (e) => {
        const layer = e.layer;
        this.drawnFeatures.addLayer(layer);
        this.drawnPolygonLayer = layer;
        this.drawnPolygonId = '123';
        this.polygonLayers.set(this.drawnPolygonId, layer);
        this.newCoordinates = layer.toGeoJSON().geometry.coordinates;
        layer.on('click', (event) => {
          // Prevent the click from bubbling to the map
          L.DomEvent.stopPropagation(event);
          this.handleGeofenceClick({
            id: this.drawnPolygonId,
            coordinates: this.newCoordinates,
            isNew: true
          });
        });
        layer.bindPopup(
          `<p>Coordinates: ${JSON.stringify(this.newCoordinates)}</p>`
        );

        this.polygonCompleted = "polygonCompleted";
      });
      // Create custom edit feature group and toolbar
      this.editFeatureGroup = L.featureGroup();
      this.editToolbar = new L.EditToolbar({
        featureGroup: this.editFeatureGroup,
      });
      // Get the edit handler
      this.editHandler = this.editToolbar.getModeHandlers()[0].handler;
      this.editHandler._map = map; // Required hack to avoid errors

      this.drawControlInitialized = true;
    },

    updatePolygonCoordinates(id, newCoordinates) {
      const polygonLayer = this.polygonLayers.get(id);
      if (polygonLayer) {
        polygonLayer.setLatLngs(newCoordinates);
        polygonLayer.bindPopup(
          `<p>Coordinates: ${JSON.stringify(newCoordinates)}</p>`
        );
        // Update coordinates in your data structure (this.polygonCoordinates) if needed
      }
    },
    async displayPolygons() {
      await this.getAllGeofence();
      const map = this.map;
      if (!map) return;

      this.polygonLayers.forEach(layer => map.removeLayer(layer));
      this.polygonLayers.clear();

      this.polygonCoordinates.forEach((polygon) => {
        const { id, coordinates, color, isActive, name } = polygon;

        // Define the style based on the isActive status
        const polygonStyle = {
          color: color,
          fillColor: color,
          fillOpacity: 0.2,
          weight: 3, 
        };

        // If active, apply the "dotted" appearance
        if (!isActive) {
          polygonStyle.dashArray = "1, 10"; // Creates the dotted effect (1px dot, 10px space)
          polygonStyle.lineCap = "round";  // Makes the dots circular
          polygonStyle.weight = 5;         // Slightly thicker to make dots visible
        }

        const polygonLayer = L.polygon(coordinates, polygonStyle).addTo(map);

        if (name) {
          polygonLayer.bindTooltip(name, {
            sticky: true,
            direction: "top",
            className: "geofence-name-tooltip",
            opacity: 0.95,
          });
        }
        
        this.polygonLayers.set(id, polygonLayer); 
        this.drawnFeatures.addLayer(polygonLayer);

        polygonLayer.on("click", (e) => {
          L.DomEvent.stopPropagation(e);
          this.handleGeofenceClick(polygon);
        });
      });
    },
    // handlePolygonClick(polygonId) {

    //   const polygonLayer = this.polygonLayers.get(polygonId)
    //   if (polygonLayer) {
    //     const map = this.map
    //     const drawnFeatures = this.drawnFeatures

    //     // Disable editing on other layers
    //     drawnFeatures.eachLayer(layer => {
    //       if (layer !== polygonLayer && layer.editing) {

    //         layer.editing.disable()
    //       }
    //     })

    //     // Toggle edit mode for the clicked polygon layer
    //     if (polygonLayer.editing) {
    //       if (polygonLayer.editing.enabled()) {
    //         polygonLayer.editing.disable()
    //       } else {
    //         polygonLayer.editing.enable()
    //       }
    //     } else {
    //       // Enable edit mode if not already enabled
    //       polygonLayer.editing.enable()
    //     }
    //   }
    // },
    updateGeofenceCoordinates(polygonId, newCoordinates) {
      const polygonLayer = this.polygonLayers.get(polygonId);
      if (polygonLayer) {
        // Update the coordinates in the editGeofence object
        this.editGeofence.geometry.coordinates = [newCoordinates];
      }
    },

    changeOptions(color) {
      this.polygonColor = color;
    },
    drawPolygon(color) {
      this.polygonCompleted = null;
      this.drawPolygonProp = true;
      const map = this.map;
      if (!map) return;
      this.drawHandler = new L.Draw.Polygon(map); // Initialize polygon drawing handler
      // Set up an event listener for when drawing starts
      map.on("draw:created", (e) => {
        const layer = e.layer;

        const points = layer.toGeoJSON().geometry.coordinates[0];
        // const MAX_POINTS_ALLOWED = 30

        // if (points.length > MAX_POINTS_ALLOWED) {
        //   this.$vToastify.warning(
        //     `A geofence cannot have more than ${MAX_POINTS_ALLOWED} points. Your drawing has ${points.length}.`
        //   );

        //   this.map.removeLayer(layer);

        //   return;
        // }
        layer.setStyle({
          color: color,
          fillColor: color,
          fillOpacity: 0.2,
        });
        // Add the drawn polygon to the map
        map.addLayer(layer);
      });
      // Start the polygon drawing mode
      this.drawHandler.enable();
    },
    cancelDraw() {
      if (this.drawnPolygonLayer) {
        this.map.removeLayer(this.drawnPolygonLayer);
        this.drawnPolygonLayer = null;
        this.drawnPolygonId = null;
      }
    },
    // enableDrawing() {
    //   document.querySelector(".leaflet-draw-draw-polygon").click()
    // },
    initiateEdit(id) {
      const polygonLayer = this.polygonLayers.get(id);

      if (typeof polygonLayer !== "undefined") {
        let coordinates = polygonLayer.getLatLngs()[0];
        
        // Also defensively remove a duplicated closing point if one exists
        if (
          coordinates.length > 1 &&
          coordinates[0].equals(coordinates[coordinates.length - 1])
        ) {
          coordinates.pop();
          polygonLayer.setLatLngs(coordinates);
        }

        this.currentCoordinates = coordinates;
        this.initialCoordinates = this.currentCoordinates.map((coord) => ({ ...coord }));
        
        const drawnFeatures = this.drawnFeatures;
        drawnFeatures.eachLayer((layer) => {
          if (layer !== polygonLayer && layer.editing) {
            layer.editing.disable();
          }
        });

        this.editFeatureGroup.addLayer(polygonLayer);
        this.editHandler.enable();
        this.currentlyEditedPolygonId = id;
      }
    },

    handleGeofenceClick(data) {
      this.geofenceclicked = data;
    },

    cancelEdit() {
      const id = this.getEditGeofence;
      const polygonLayer = this.polygonLayers.get(id);

      if (polygonLayer) {
        this.editHandler.revertLayers();
        this.editHandler.disable();
        this.editFeatureGroup.removeLayer(polygonLayer);

        this.currentlyEditedPolygonId = null;
      } else {
        console.warn(`Polygon with ID ${id} not found.`);
      }
    },
    geofenceEdit(id, group) {
      this.editGeofenceId = id;
      this.editGeofence.group = group;
      this.editGeofence.properties = this.getUpdatedProperties;
      this.updateGeofence();
    },
    async updateGeofence() {
      const round = (n) => Number(n.toFixed(6));

      // Build the ring from current coordinates
      const ring = this.currentCoordinates.map(({ lat, lng }) => [round(lng), round(lat)]);

      // Close the ring (GeoJSON requires first === last)
      if (
        ring.length > 0 &&
        (ring[0][0] !== ring[ring.length - 1][0] ||
        ring[0][1] !== ring[ring.length - 1][1])
      ) {
        ring.push([ring[0][0], ring[0][1]]);
      }

      const coordinates = [ring];

      const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/geofence/${this.editGeofenceId}`;

      try {
        if (this.isPolygonEdited) {
          const res = await this.$axios.$patch(url, this.editGeofence);
          this.$vToastify.success("Updated Successfully!");
          this.setLatestGeofence(res.id);
        } else {
          const res = await this.$axios.$patch(url, {
            ...this.editGeofence,
            geometry: {
              type: "Polygon",
              coordinates: coordinates,
            },
          });
          this.$vToastify.success("Updated Successfully!");
          this.setLatestGeofence(res.id);
        }
        this.disableEdit();
        this.displayPolygons();
      } catch (err) {
        if (err.response && err.response.status == 401) {
          this.$vToastify.error("The message field is required.");
        }
      }
      this.isPolygonEdited = false;
    },
    disableEdit() {
      if (this.currentlyEditedPolygonId) {
        const polygonLayer = this.polygonLayers.get(this.currentlyEditedPolygonId);
        
        if (this.editHandler) {
          this.editHandler.save();
          this.editHandler.disable();
        }
        if (this.editFeatureGroup && polygonLayer) {
          this.editFeatureGroup.removeLayer(polygonLayer);
        }

        if (
          polygonLayer &&
          polygonLayer.editing &&
          polygonLayer.editing.enabled()
        ) {
          polygonLayer.editing.disable();
        }

        this.currentlyEditedPolygonId = null;
      }
    },
     geofenceSaved() {
      this.$refs.appendDiv.appendNewGeofence(this.latestGeofenceId);
      this.isAddingGeofence = true;
      // this.$router.go();
    },

    async saveGeofence() {
      const round = (n) => Number(n.toFixed(6));
      this.createGeofence.geometry.coordinates = [
        this.newCoordinates[0].map(([lng, lat]) => [round(lng), round(lat)])
      ];
      this.createGeofence.properties = this.getProperties;
      this.createGeofence.group = this.getGroupId;

      this.$vToastify.removeToast();
      this.newPolygon = "";
      try {
        let res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/geofence/geofences`,
          this.createGeofence
        );
        const savedId = res.id;

        // Replace the temporary ID in polygonLayers with the saved ID
        for (const [key, layer] of this.polygonLayers) {
          if (key.startsWith("123")) { // Adjust based on your random ID generation logic
            this.polygonLayers.delete(key);
            this.polygonLayers.set(savedId, layer);
            // Explicitly add the layer to drawnFeatures and initialize editing
            this.drawnFeatures.addLayer(layer);
            // layer.editing.enable(); // Enable editing for the new polygon

            break;
          }
        }

        this.latestGeofenceId = savedId;
        this.$store.dispatch("geofence/latestGeofenceId", res.id);
        this.setLatestGeofence(res.id);

        this.displayPolygons();

        // const polygonLayer = L.polygon(this.newCoordinates, {
        //   color: this.polygonColor,
        // }).addTo(this.map);
        // this.polygonLayers.set(res.id, polygonLayer);

        this.isAddingGeofence = false;
        this.isCreateGeofecnce = true;
        var text = res.message;
        this.$vToastify.success(text);
      } catch (err) {
        if (err.response.status == 401) {
        }
      }
    },
    reloadFence(ids) {
      ids.forEach((id) => {
        const polygonLayer = this.polygonLayers.get(id);
        if (polygonLayer) {
          this.map.removeLayer(polygonLayer);
          this.polygonLayers.delete(id);
        } else {
          console.error(`Polygon with ID ${id} not found in polygonLayers`);
        }
      });
    },
    deleteGeofence(geofenceId) {
      if (this.drawHandler) {
        this.drawHandler.disable();
      }
      if (this.drawnPolygonLayer) {
        this.map.removeLayer(this.drawnPolygonLayer);
        this.polygonLayers.delete(this.drawnPolygonId);
      }
      if (!geofenceId) {
        this.cancelDraw();
        return;
      }
      const polygonLayer = this.polygonLayers.get(geofenceId);
      if (polygonLayer) {
        this.map.removeLayer(polygonLayer);
        this.polygonLayers.delete(geofenceId);
      } else {
        console.error(
          `Polygon with ID ${geofenceId} not found in polygonLayers`
        );
      }
    },
  },
};
</script>

<style scoped>
.rotate-control {
  position: absolute;
  right: 20px;
  top: 115px;
}

.rotate-text {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
}

::v-deep .leaflet-right {
  top: 80px !important;
}

::v-deep .leaflet-control {
  visibility: hidden;
}

::v-deep .leaflet-draw-tooltip {
  display: none !important;
}
.crosshair-cursor {
  cursor: crosshair;
}

.leaflet-container {
  margin: 0;
}

::v-deep .leaflet-marker-icon.leaflet-interactive {
  margin-top: -4px !important;
  height: 8px !important;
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

/* .leaflet-control-zoom {
  display: none;
} */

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
  font-family: "Barlow Condensed";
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

  font-family: "Barlow Condensed";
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
  border-radius: 0px !important;
  border: 2px solid white !important;
}

.leaflet-control-attribution {
  display: none !important;
}

.custom-zoom-controls {
  position: fixed;
  top: 100px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  z-index: 1000;
}

.zoom-btn {
  width: 36px;
  height: 36px;
  background-color: #2a2a2a;
  color: #ffffff;
  border: 1px solid #555;
  border-radius: 4px;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 2px 3px 4px rgba(0, 0, 0, 0.35);
  transition: background-color 0.15s;
}

.zoom-btn:hover {
  background-color: #89bf40;
  border-color: #89bf40;
}

::v-deep .geofence-name-tooltip {
  background-color: #2a2a2a;
  color: #ffffff;
  border: 1px solid #555;
  border-radius: 4px;
  padding: 4px 8px;
  font-family: "Barlow Condensed", sans-serif;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 2px 3px 4px rgba(0, 0, 0, 0.35);
}

::v-deep .geofence-name-tooltip::before {
  border-top-color: #2a2a2a !important;
}
</style>
