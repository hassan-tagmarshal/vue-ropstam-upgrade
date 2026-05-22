<template>
  <div>
    <div ref="fixInfo" id="fixInfo" class="fix-info">
      <div class="fix-information-widget bar-main widget-container" style="
          margin-top: 20px !important;
          position: absolute;
          top: -252px;
          margin-left: 5px !important;
        ">
        <div class="settings-round-left">
          <p>Fix Information</p>
          <div>
            <img src="~@/assests/icons/close.svg" @click="resetWidgetFlags" :class="{ maparrow: collapse }"
              class="gap-arrow-widgets" />
          </div>
        </div>
        <template v-if="!collapse">
          <el-row :gutter="10" class="row-hole">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple start-info info-time">
                <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                  <div class="timeline-current">
                    <div class="round-main-boxes">
                      <div class="round-number-boxes">
                        <div class="round-box main-round-box-tag-fix" style="background-color: #89bf40 !important">
                          <p class="mb-0"> {{fixInformationTag}}</p>
                          <!-- <img v-if="isFB" src="@/assests/icons/drinks-icon.svg" width="22" height="22" alt="" /> -->
                          <!-- <img v-else-if="isSup" src="@/assests/icons/superintendent-icon.svg" width="22" height="22"
                            alt="" />
                          <img v-else-if="isMarshal" src="@/assests/icons/marshal-icon.svg" width="22" height="22"
                            alt="" />
                          <img v-else src="@/assests/icons/device-icon.svg" width="22" height="22" alt="" /> -->
                        </div>
                      </div>
                      <span class="box-img-widgets" style="background-color: #313131 !important">
                        <span class="text-white">
                          <!-- {{ fixInformationTag }} -->
                          <img v-if="isFB" src="@/assests/icons/drinks-icon.svg" width="15" height="15" alt="" />
                          <img v-else-if="isSup" src="@/assests/icons/superintendent-icon.svg" width="15" height="15"
                            alt="" />
                          <img v-else-if="isMarshal" src="@/assests/icons/marshal-icon.svg" width="15" height="15"
                            alt="" />
                          <img v-else src="@/assests/icons/device-icon.svg" width="15" height="15" alt="" />
                        </span>
                      </span>
                    </div>
                  </div>
                </el-col>

                <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8"
                  class="settings-round-information-row intervention-bubble me-3">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                    <div class="timeline-current">
                      <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                      <p class="p-0 m-0">
                        <span class="fix-info-speed">{{
                          fixInformationSpeed
                        }}</span>
                        mph<br />
                        <span> Speed</span>
                      </p>
                    </div>
                  </div>
                </el-col>
                <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8"
                  class="settings-round-information-row intervention-bubble">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                    <div class="timeline-current">
                      <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                      <p class="p-0 m-0">
                        {{ fixInformationSection }} <br />
                        <span></span>
                      </p>
                    </div>
                  </div>
                </el-col>
              </div>
            </el-col>
          </el-row>

          <el-row :gutter="10" class="row-hole mt-2">
            <div class="flex">
              <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12">
                <div class="grid-content bg-purple start-info info-time-trackmap">
                  <p>Time:</p>
                </div>
              </el-col>

              <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12">
                <div class="grid-content bg-purple start-info info-time-trackmap ps-3">
                  <p>Date:</p>
                </div>
              </el-col>
            </div>

            <div class="time-hole daily-info time">
              <el-col :xs="11" :sm="11" :md="11" :lg="11" :xl="11"
                class="settings-round-information-row intervention-bubble">
                <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                  <div class="timeline-current">
                    <p class="p-0 m-0">
                      <img class="" src="~@/assests/icons/watch.svg" alt="" />
                      <span class="ms-2">{{ fixInformationTime }}</span>
                    </p>
                  </div>
                </div>
              </el-col>

              <el-col :xs="11" :sm="11" :md="11" :lg="11" :xl="11"
                class="settings-round-information-row intervention-bubble">
                <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                  <div class="timeline-current">
                    <p class="p-0 m-0">
                      <img class="" src="~@/assests/icons/calender-icon.svg" alt="" />
                      <span class="ms-2">{{ fixInformationDate }}</span>
                    </p>
                  </div>
                </div>
              </el-col>
            </div>
          </el-row>
          <el-row :gutter="10" class="row-hole">
            <div class="text-end">
              <div class="text-center line-round-infor-fixinfo"></div>
              <div class="d-flex progress-bar-device">
                <el-progress :percentage="fixInformationBattery"></el-progress>
                <img src="~@/assests/icons/battery-icon.svg" alt="" />
              </div>
            </div>
          </el-row>
        </template>
        <div class="bottom-cone-fixInfo"></div>
      </div>
    </div>
    <!--  Fix Information Widget  Ends -->

    <l-map v-if="isMapLoaded" :options="{
      preferCanvas: true,
      zoom: zoom,
      zoomSnap: zoomSnap,
      maxZoom: maxZoom,
      minZoom: minZoom,
      zoomControl: false,
    }" ref="map" :center="center" :bounds="bounds" :maxBounds="maxBounds" @click="onMapClick" @ready="onMapReady"
      className="mainMap" style="
        height: 100%;
        width: 100%;
        position: fixed;
        background-color: #22222230;
      ">
      <l-image-overlay :url="mapUrl" className="leaflet-image-size" :bounds="mapBounds" />
      <template v-if="showFlags">
        <l-image-overlay className="flags" @load="flagsLoaded" :url="flagUrl" :bounds="flagBounds" />
      </template>
      <!-- Plot the polygons -->
      <l-polygon v-for="(coordinates, index) in sectionCoordinates" :key="index" :lat-lngs="coordinates"
        :color="'#FCD6A4'" :weight="2" :opacity="1.0" />
      <!-- Plot the Geofences -->
      <div v-if="showGeofences">
        <l-polygon v-for="(geofenceCoordinates, index) in geofences" :key="index"
          :lat-lngs="geofenceCoordinates.coordinates" :color="geofenceCoordinates.color"
          :fillColor="geofenceCoordinates.color" :weight="2" :opacity="1.0" />
      </div>
      <!-- Plot the points -->

      <template>
        <l-marker v-for="(point, index) in startPoints" :key="'start-' + index" :lat-lng="point"
          :icon="createCustomIcon('white')">
          <l-popup>{{ point }}</l-popup>
        </l-marker>

        <l-marker v-for="(point, index) in endPoints" :key="'end-' + index" :lat-lng="point"
          :icon="createCustomIcon('red')">
          <l-popup>{{ point }}</l-popup>
        </l-marker>

        <l-marker v-for="(point, index) in centerPoints" :key="'end-' + index" :lat-lng="point"
          :icon="createCustomIcon('orange')">
          <l-popup>{{ point }}</l-popup>
        </l-marker>

        <l-marker v-for="(point, index) in frontPoints" :key="'end-' + index" :lat-lng="point"
          :icon="createCustomIcon('green')">
          <l-popup>{{ point }}</l-popup>
        </l-marker>
      </template>

      <!--Round Markers On The Map-->
      <template v-for="(player, index) in players">
        <template v-if="roundEnded">
          <l-marker v-if="player.roundId != undefined" :key="index" :center="player.lagLng" :lat-lng="player.lagLng"
            :icon="player.icon" @click="openRoundDetails(player)" />
          <l-marker v-else-if="
            player.roundId == undefined && player.isMarshal != undefined
          " :key="index" :lat-lng="player.lagLng" @click="openDeviceTracker(player)" :icon="player.icon" />
          <template v-else>
            <l-marker v-if="getActiveInactiveRounds == 'set-inactive'" :lat-lng="player.lagLng" :center="player.lagLng"
              :icon="player.icon" @click="openRoundDetails(player)" :key="index" />
          </template>
        </template>


        <!-- IF LOCATION CHANGED -->
        <template v-else>
          <l-moving-marker v-if="player.roundId != undefined" :key="player.deviceId" :duration="5000"
            :lat-lng="player.lagLng" :icon="player.icon" @click="openRoundDetails(player)" />

          <l-moving-marker v-else-if="player.roundId == undefined && player.isMarshal != undefined"
            :key="player.deviceId" :duration="5000" :lat-lng="player.lagLng" @click="openDeviceTracker(player)"
            :icon="player.icon" />
          <template v-else>
            <l-marker v-if="getActiveInactiveRounds == 'set-inactive'" :lat-lng="player.lagLng" :center="player.lagLng"
              :icon="player.icon" @click="openRoundDetails(player)" :key="index" />
          </template>
        </template>
      </template>
      <!-------- DEVICE TRACKER ----------->
      <template v-for="item in devicesOnMap">
        <!---------- DEVICES ----------->
        <template v-for="(coos, index) in item.fixes">
          <!-- <l-marker v-if="index + 1 == item.fixes.length" :lat-lng="[coos.lat, coos.lng]" :icon="deviceIcon(item)" /> -->
          <l-marker :lat-lng="[coos.lat, coos.lng]" :icon="dotIcon(item)" @click="
            openFixInformationDetails([coos.lat, coos.lng], item, coos.id)
            " :key="index" />
          <!-------- POLYLINE ------------->
          <template v-if="item.fixes[index + 1]">
            <l-polyline :lat-lngs="[
              [coos.lat, coos.lng],
              [item.fixes[index + 1].lat, item.fixes[index + 1].lng],
            ]" :color="polyLineColor(item)" weight="4" :key="index"></l-polyline>
          </template>
        </template>
      </template>
      <!------- FIX INFORMATION WIDGET ON THE MAP ---------->
      <template v-if="openWidget == 'FixInformation'">
        <l-marker :lat-lng="fixInformationMarker" :icon="fixInformationMarkerIcon()">
        </l-marker>
      </template>
      <l-control-zoom position="topright"></l-control-zoom>
    </l-map>
  </div>
</template>

<script>
import { latLng, icon, divIcon, CRS } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { latLngBounds } from 'leaflet'
import { LMap, LImageOverlay, LIcon, LMarker, LPopup, LPolyline, LPolygon, LControlZoom } from 'vue2-leaflet'
import { mapActions, mapMutations, mapGetters } from 'vuex'
import WidgetsModal from './WidgetsModal.vue'
import { ref } from 'vue'
import { cloneDeep } from 'lodash-es'

export default {
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
  components: {
    LMap,
    LImageOverlay,
    LMarker,
    LPopup,
    LPolyline,
    LPolygon,
    LControlZoom,
    WidgetsModal,
    latLng,
    icon,
    divIcon,
  },
  computed: {
    ...mapGetters("deviceTracker", [
      "getOpenDeviceTracker",
      "getSelectedDateRange",
      "getPlayerDevices",
      "getMarshalDevices",
      "getSuperintendentDevices",
      "getFBDevices",
      "getFixInformation",
    ]),
    ...mapGetters("tagSideBar", [
      "getActiveInactiveRounds",
      "getRoundId",
      "getStartRoundId",
      "getEndRoundData",
    ]),
    ...mapGetters("mapDashboard", [
      "getGeoFenceManagement",
      "getAllFlags",
      "getShowZones",
      "getGeofenceCoordinates",
    ]),

    //Filtered Devices
    filteredDevices() {
      return this.getOpenDeviceTracker ? this.devicesOnMap : [];
    },
    //Geofence Dashboard
    showGeofences() {
      return this.$store.getters["mapDashboard/getShowGeofences"];
    },
    geofences() {
      return this.$store.getters["mapDashboard/getGeofences"];
    },

    showFlags() {
      if (this.flagsData) {
        return this.flagsData.showFlags;
      }
    },
    showSuperintendant() {
      return this.flagsData.showSuperintendant;
    },
    showMarshal() {
      return this.flagsData.showMarshal;
    },
    showDrinks() {
      return this.flagsData.showDrinks;
    },
    fixInformationSection() {
      const section = this.getFixInformation
        ? this.getFixInformation.section
        : "";
      return section !== undefined && section !== null ? section : "N/A";
    },
    fixInformationSpeed() {
      const speed = this.getFixInformation ? this.getFixInformation.speed : "";
      if (!isNaN(parseFloat(speed)) && isFinite(speed)) {
        return parseFloat(speed).toFixed(2);
      } else {
        return "";
      }
    },
    fixInformationTime() {
      return this.getFixInformation ? this.getFixInformation.time : "";
    },
    fixInformationTag() {
      return this.getFixInformation ? this.getFixInformation.tag : "";
    },
    fixInformationDate() {
      return this.getFixInformation ? this.getFixInformation.date : "";
    },
    fixInformationBattery() {
      return this.getFixInformation
        ? this.getFixInformation.batteryPercentage
        : "";
    },
    from() {
      const startDate = this.getSelectedDateRange
        ? this.getSelectedDateRange.startDate
        : "";
      const startTime = this.getSelectedDateRange
        ? this.getSelectedDateRange.startTime
        : "00:00";

      return `${startDate} ${startTime}`;
    },
    to() {
      const endDate = this.getSelectedDateRange
        ? this.getSelectedDateRange.endDate
        : "";
      const endTime = this.getSelectedDateRange
        ? this.getSelectedDateRange.endTime
        : "23:59";

      return `${endDate} ${endTime}`;
    },
  },
  watch: {
    show(newVal) {
      if (newVal === true) {
        this.openRoundDetails(this.saveCallData);
      }
    },
    getActiveInactiveRounds: {
      async handler(newValue, oldValue) {
        if (this.getActiveInactiveRounds == "set-inactive") {
          await this.getRounds();
        }
      },
    },
    getStartRoundId: {
      async handler(newValue, oldValue) {
        if (newValue != null) {
          await this.getRounds();
          await this.selectStartedRound(newValue);
        }
      },
    },
    getEndRoundData: {
      immediate: true,
      async handler(newValue, oldValue) {
        // alert('received')
        // console.log('getEndRoundData watcher triggered with value:', newValue)
        if (newValue != null) {
          this.roundEnded = true;
          this.isPlayersLoaded = false;
          await this.getRounds();
          await this.selectEndedRound(newValue);
          this.isPlayersLoaded = true;
        }
      },
    },
    getGeoFenceManagement: {
      async handler(newValue, oldValue) { },
    },
    getPlayerDevices: {
      deep: true,
      async handler() {
        this.getPlayerDevicesData("players");
      },
    },
    getMarshalDevices: {
      deep: true,
      handler() {
        this.getPlayerDevicesData("marshals");
      },
    },
    getSuperintendentDevices: {
      deep: true,
      handler() {
        this.getPlayerDevicesData("sup");
      },
    },
    getFBDevices: {
      deep: true,
      handler() {
        this.getPlayerDevicesData("FB");
      },
    },
    getOpenDeviceTracker: {
      handler(newValue, oldValue) {
        if (newValue == false) {
          this.devicesOnMap = [];
          this.isDateFristTimeRander = true;

          if (this.getRoundId) {
            this.getRounds();

            if (this.openedRound) {
              const data = this.roundsData.find(item => item.deviceId === this.openedRound);
              if (data) {
                this.openRoundDetails(data);
              }
            }
          }
        }
      },
    },
    getSelectedDateRange: {
      deep: true,
      handler() {
        if (!this.isDateFristTimeRander) {
          this.getPlayerDevicesData("players");
          this.getPlayerDevicesData("marshals");
          this.getPlayerDevicesData("sup");
          this.getPlayerDevicesData("FB");
        } else {
          this.isDateFristTimeRander = false;
        }
      },
    },
    getAllFlags: {
      deep: true,
      immediate: true,
      handler(newValue, oldValue) {
        // console.log("getAllFlags", newValue);
        this.flagsData = newValue;
        this.getRounds();
      },
    },
    getShowZones: {
      // deep: true,
      immediate: true,
      handler(newValue, oldValue) {
        if (newValue) {
          this.getCourseLayout();
        } else {
          this.sectionCoordinates = [];
          this.endPoints = [];
          this.startPoints = [];
          this.centerPoints = [];
          this.frontPoints = [];
        }
      },
    },
  },
  data() {
    return {
      flagsData: {
        showDrinks: true,
        showFlags: true,
        showMarshal: true,
        showSuperintendant: true,
      },
      saveCallData: [],
      isSup: false,
      isFB: false,
      isMarshal: false,
      isDateFristTimeRander: true,
      isAdded: "",
      devicesLength: "",
      fixInformationTag: "",
      fixInformationMarker: ref({
        lat: "",
        lng: "",
      }),
      customIcon: icon({
        iconUrl: require("@/assests/icons/marker-end.svg"),
        iconSize: [25, 41], // size of the icon
        iconAnchor: [12, 41], // point of the icon which will correspond to marker's location
      }),
      fixInformationData: "",
      devicesOnMap: [],
      openWidget: "",
      collapse: false,
      tagsWithInactive: "",
      roundsData: "",
      bounds: "",
      maxBounds: "",
      isMapLoaded: false,
      isPlayersLoaded: false,
      players: [],
      previousDevices: [],
      mapUrl: "",
      flagUrl: "",
      mapBounds: [],
      flagBounds: [],
      maxZoom: 20, // maximum zoom in.
      minZoom: 14,
      center: [],
      zoom: 10, // default zoom
      zoomIn: 11,
      zoomSnap: 0.05,
      crs: CRS.Simple, // display on dashboard properly
      openedRound: null,
      roundEnded: false,
      courseLayout: null,
      sectionCoordinates: [],
      startPoints: [],
      endPoints: [],
      centerPoints: [],
      frontPoints: [],
      displayGeofences: false,
      intervalId: null,
    };
  },
  async mounted() {
    this.$store.dispatch("mapDashboard/addtoDashboardCount");
    await this.getMapDetails();
    await this.getRounds();
    localStorage.setItem('processedData', []);
  },
  created() {
    this.intervalId = setInterval(async () => {
      await this.getRounds();
    }, 15000);
  },
  beforeDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    this.devicesOnMap = [];
    this.openWidget = "";
    this.$store.commit('deviceTracker/commitFixInformation', null);
  },
  methods: {
    ...mapActions("tagSideBar", ["index", "store", "isInactiveROundAction"]),
    ...mapMutations("tagSideBar", ["setRoundId", "setIsInactiveRound"]),
    ...mapMutations("gapTimeMonitor", ["commitActiveRoundsData"]),

    async getCourseLayout() {
      try {
        const response = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/course/layout`
        );
        this.courseLayout = response;
        const sectionCoordinates = response.sections.map((section) =>
          section.section.coordinates[0].map((coord) => [coord[1], coord[0]])
        );
        // console.log("Extracted Coordinates:", sectionCoordinates);
        this.sectionCoordinates = sectionCoordinates;

        const startPoints = response.holes.map((hole) => [
          hole.startPoint[0],
          hole.startPoint[1],
        ]);
        const endPoints = response.holes.map((hole) => [
          hole.endPoint[0],
          hole.endPoint[1],
        ]);
        const centerPoints = response.holes.map((hole) => [
          parseFloat(hole.centerPoint[0]),
          parseFloat(hole.centerPoint[1]),
        ]);
        const frontPoints = response.holes.map((hole) => [
          hole.frontPoint[0],
          hole.frontPoint[1],
        ]);

        // console.log("Extracted Start Points:", startPoints);
        // console.log("Extracted End Points:", endPoints);
        // console.log("Extracted Center Points:", centerPoints);
        // console.log("Extracted Front Points:", frontPoints);

        // Store the coordinates in new properties if needed
        this.startPoints = startPoints;
        this.endPoints = endPoints;
        this.centerPoints = centerPoints;
        this.frontPoints = frontPoints;
      } catch (error) {
        console.error("Error fetching course layout:", error);
      }
    },
    createCustomIcon(color) {
      return divIcon({
        className: "custom-icon",
        html: `<div style="background-color: ${color}; width: 10px; height: 10px; margin-top: 20px; border-radius: 50%;"></div>`,
      });
    },
    flagsLoaded(e) {
      e.target.options.className;
    },
    TrackMovement() { },
    onMapReady(map) {
      map.dragging.enable();
      // map.on('drag', this.TrackMovement);
      // map.on('down', this.TrackMovement);
      // map.on('dragstart',  this.TrackMovement);
      // map.on('dragend',  this.TrackMovement);
      this.bounds = latLngBounds([this.mapBounds[0], this.mapBounds[1]]);
      // this.maxBounds=latLngBounds(
      //   [
      //   this.mapBounds[0],
      //   this.mapBounds[1]
      //   ]
      // );
      // setTimeout(() => {
      //   map.removeControl(map.zoomControl);
      //   map.attributionControl.removeFrom(map);
      // },4000);
      // this.$nextTick(() => {
      //   map.removeControl(map.zoomControl);
      //   map.attributionControl.removeFrom(map);
      // });
    },
    iconMethod() {
      return divIcon({
        className: "",
        html: `<div><img src="${require("../../assests/icons/location-marker.png")}" style="height:30px;width:30px;" class=""  alt="icon">
            </div>`,
      });
    },
    onMapClick() {
      this.$emit("mapClicked");
      this.$store.commit("interactions/setApiResponse", false);
      this.openWidget = "";
    },
    //----------OPEN DEVICE TRACKER---------------
    openDeviceTracker(data) {
      this.$store.dispatch("deviceTracker/setOpenDeviceTracker", true);
      this.$store.dispatch("deviceTracker/setSelectedRound", data.deviceId);
    },
    checkIfLocationChanged(player) {
      let roundId = player.roundId;
      let status = false;
      this.previousDevices.map((item) => {
        if (item.roundId == roundId) {
          if (
            item.lagLng[0] == player.lagLng[1] &&
            item.lagLng[1] == player.lagLng[0]
          ) {
            status = false;
          } else {
            status = true;
          }
        }
      });
      return status;
    },
    //----------------GET TAGS ICON------------------
    getImage(number, color, item) {
      // console.log('getImage', item, number, color)
      let topIconColor = 'background-color:#353535'
      let tagClass = item.isCart ? 'm-badge' : 'm-badge-app'
      let iconClass = 'app-badge-top-icon'

      if (item.isProblem === true) {
        return (
          "<div class=" +
          tagClass +
          " style=" +
          color +
          "><span>" +
          number +
          "</span><span class=" +
          iconClass +
          " style='background-color:#E93939;'><img style='width:14px; height:14px;' src=" +
          require("../../assests/icons/problem.svg") +
          "> </span></div>"
        );
      }

      else if (item.isProjected === true) {
        return (
          "<div class=" +
          tagClass +
          " style=" +
          color +
          "><span>" +
          number +
          '</span><span style="background-color:#231F20;" class=' +
          iconClass +
          "><img src=" +
          require("../../assests/icons/projected.svg") +
          "> </span></div>"
        );
      }
      // Conditions to show the tag on the map
       if (item.isApp === false && item.isCart === true) {
        return (
          "<div class='m-badge' style=" +
          color +
          "><span >" +
          number +
          "</span></div>"
        );
      }

      else if (item.isApp === true && item.isCart === false) {
        return (
          "<div class='m-badge-app' style=" +
          color +
          "><span >" +
          number +
          "</span> <span style=" +
          topIconColor +
          " class=" +
          iconClass +
          '><svg width="11" height="13" viewBox="0 0 12 23" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
          '<path d="M10.2927 0.444458H1.70717C1.51205 0.444497 1.31885 0.485357 1.1386 0.564704C0.95836 0.64405 0.794607 0.760328 0.6567 0.906894C0.518794 1.05346 0.409437 1.22744 0.334879 1.41889C0.26032 1.61035 0.222021 1.81553 0.222168 2.0227V20.5344C0.222094 20.7415 0.260455 20.9465 0.335057 21.1379C0.409659 21.3292 0.519041 21.503 0.656951 21.6495C0.794861 21.7959 0.958596 21.912 1.1388 21.9913C1.319 22.0705 1.51214 22.1112 1.70717 22.1111H10.2927C10.6865 22.111 11.0642 21.9449 11.3427 21.6492C11.6212 21.3535 11.7776 20.9525 11.7777 20.5344V2.0227C11.7778 1.60436 11.6214 1.20311 11.3429 0.907156C11.0645 0.611203 10.6867 0.444775 10.2927 0.444458V0.444458ZM3.8805 1.403H8.11995C8.22717 1.403 8.31412 1.57272 8.31412 1.78277C8.31412 1.99282 8.22717 2.16344 8.11995 2.16344H3.8805C3.77272 2.16344 3.68717 1.99282 3.68717 1.78277C3.68717 1.57272 3.77357 1.403 3.8805 1.403ZM6.00065 20.5535C5.81306 20.5537 5.62962 20.4949 5.47353 20.3844C5.31743 20.2739 5.19571 20.1168 5.12374 19.9329C5.05177 19.7489 5.0328 19.5464 5.06922 19.3511C5.10564 19.1557 5.19581 18.9761 5.32834 18.8352C5.46087 18.6942 5.62979 18.5981 5.81375 18.5591C5.99771 18.5201 6.18843 18.5399 6.36179 18.616C6.53516 18.6921 6.68337 18.821 6.7877 18.9866C6.89202 19.1521 6.94777 19.3468 6.94788 19.546C6.94773 19.8128 6.84794 20.0687 6.67038 20.2576C6.49282 20.4465 6.25198 20.5529 6.00065 20.5535ZM10.6653 17.1039H1.33543V3.10764H10.6653V17.1039Z" fill="white"/>\n' +
          "</svg></span></div>"
        );
      }

      else if (item.isApp === true && item.isCart === true) {
        return (
          "<div class='m-badge' style=" +
          color +
          "><span >" +
          number +
          "</span> <span style=" +
          topIconColor +
          " class=" +
          iconClass +
          '><svg width="11" height="13" viewBox="0 0 12 23" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
          '<path d="M10.2927 0.444458H1.70717C1.51205 0.444497 1.31885 0.485357 1.1386 0.564704C0.95836 0.64405 0.794607 0.760328 0.6567 0.906894C0.518794 1.05346 0.409437 1.22744 0.334879 1.41889C0.26032 1.61035 0.222021 1.81553 0.222168 2.0227V20.5344C0.222094 20.7415 0.260455 20.9465 0.335057 21.1379C0.409659 21.3292 0.519041 21.503 0.656951 21.6495C0.794861 21.7959 0.958596 21.912 1.1388 21.9913C1.319 22.0705 1.51214 22.1112 1.70717 22.1111H10.2927C10.6865 22.111 11.0642 21.9449 11.3427 21.6492C11.6212 21.3535 11.7776 20.9525 11.7777 20.5344V2.0227C11.7778 1.60436 11.6214 1.20311 11.3429 0.907156C11.0645 0.611203 10.6867 0.444775 10.2927 0.444458V0.444458ZM3.8805 1.403H8.11995C8.22717 1.403 8.31412 1.57272 8.31412 1.78277C8.31412 1.99282 8.22717 2.16344 8.11995 2.16344H3.8805C3.77272 2.16344 3.68717 1.99282 3.68717 1.78277C3.68717 1.57272 3.77357 1.403 3.8805 1.403ZM6.00065 20.5535C5.81306 20.5537 5.62962 20.4949 5.47353 20.3844C5.31743 20.2739 5.19571 20.1168 5.12374 19.9329C5.05177 19.7489 5.0328 19.5464 5.06922 19.3511C5.10564 19.1557 5.19581 18.9761 5.32834 18.8352C5.46087 18.6942 5.62979 18.5981 5.81375 18.5591C5.99771 18.5201 6.18843 18.5399 6.36179 18.616C6.53516 18.6921 6.68337 18.821 6.7877 18.9866C6.89202 19.1521 6.94777 19.3468 6.94788 19.546C6.94773 19.8128 6.84794 20.0687 6.67038 20.2576C6.49282 20.4465 6.25198 20.5529 6.00065 20.5535ZM10.6653 17.1039H1.33543V3.10764H10.6653V17.1039Z" fill="white"/>\n' +
          "</svg></span></div>"
        );
      }

      else if (item.isApp === false && item.isCart === false) {
        return (
          "<div class='m-badge-app' style=" +
          color +
          "><span >" +
          number +
          "</span></div>"
        );
      }


      else if (item.isMarshal) {
        return (
          "<span class='staff-tag' style=" +
          topIconColor +
          ">" +
          number +
          "</span><div class=' staff-cart' style=" +
          color +
          '><span > <img class="staff-icon" src="' +
          require("../../assests/icons/marshal-icon-grey.svg") +
          '"> </span></div>'
        );
      } else if (item.isDrinks) {
        return (
          "<span class='staff-tag' style=" +
          topIconColor +
          ">" +
          number +
          "</span><div class=' staff-cart' style=" +
          color +
          '><span > <img class="staff-icon" src="' +
          require("../../assests/icons/drinks-icon.svg") +
          '"> </span></div>'
        );
      } else if (item.isSuper) {
        return (
          "<span class='staff-tag' style=" +
          topIconColor +
          ">" +
          number +
          "</span><div class=' staff-cart' style=" +
          color +
          '><span > <img class="staff-icon" src="' +
          require("../../assests/icons/superintendent-icon.svg") +
          '"> </span></div>'
        );
      } else {
        return "";
      }
    },
    //----------EMIT THE SELECTED TAG DATA-------------
    openRoundDetails(player) {
      // alert('player')
      console.log("player", player);
      this.saveCallData = player;
      const data = player;
      this.$store.dispatch("deviceTracker/setSelectedRound", data.deviceId);
      this.openedRound = data.deviceId;
      if (data.roundId) {
        this.isInactiveROundAction("active");
      } else {
        this.isInactiveROundAction("inactive");
      }
      this.$emit("getRoundDetails", data);
    },
    //-----------GET MAP AND FLAGS ---------------
    async getMapDetails() {
      const payload = {
        url: "/dashboard/getBoundsMapAndFlags",
      };
      let response = "";
      try {
        response = await this.index(payload);
      } catch (error) { }
      if (response == 500) {
        return;
      }
      if (response) {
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
        this.center = [0, 0];
      }
      this.isMapLoaded = true;
    },
    //---------------GET ROUNDS DATA-----------------
    async getRounds() {
      const checkIfRoundEnded = cloneDeep(this.roundEnded);
      const activePayload = {
        url: "/dashboard/getActiveRounds",
      };
      const inactivePayload = {
        url: "/dashboard/getInactiveTags",
      };
      const activeresponse = await this.index(activePayload);
      this.roundsData = activeresponse.data
        ? activeresponse.data.map((item) => {
          return item;
        })
        : [];
      this.commitActiveRoundsData(activeresponse);
      let inactiveresponse;
      if (this.getActiveInactiveRounds == "set-inactive") {
        inactiveresponse = await this.index(inactivePayload);
        this.roundsData = [...activeresponse.data, ...inactiveresponse.data];
      } else {
        //this.roundsData = [...activeresponse.data];
      }

      this.previousDevices = cloneDeep(this.players);
      if (checkIfRoundEnded) {
        this.roundEnded = true;
      } else if (this.previousDevices.length < this.roundsData.length) {
        this.roundEnded = true;
      } else if (this.roundsData.length < this.previousDevices.length) {
        this.roundEnded = true;
      }

      await this.mapCurrentPlayers();

      if (checkIfRoundEnded) {
        this.roundEnded = false;
      } else if (this.previousDevices.length < this.roundsData.length) {
        this.roundEnded = false;
      } else if (this.roundsData.length < this.previousDevices.length) {
        this.roundEnded = false;
      }
    },
    //--------------GET TAGS DATA----------------
    async mapCurrentPlayers() {
      this.previousDevices = cloneDeep(this.players);
      let response;
      response = this.roundsData;
      // if (this.previousDevices.length < response.length) {
      //   this.players = null
      // }
      // console.log("response", this.roundsData);
      if (response) {
        this.players = response;
        let counter = 0;
        if (this.players) {
          this.players.filter((item) => {
            let color = item.color;
            let classname = "custom-div-icon" + " device-" + item.deviceId;
            if (item.roundId != undefined) {
              classname = "custom-div-icon" + " device-" + item.deviceId;
            } else if (
              item.roundId === undefined &&
              item.isMarshal != undefined
            ) {
              classname = "custom-div-icon" + " device-" + item.deviceId;
            } else if (
              item.roundId === undefined &&
              item.isMarshal === undefined
            ) {
              classname = "custom-div-icon inactive-tag";
            }
            item.icon = divIcon({
              className: classname,
              html: this.getImage(item.tag, `background-color:${color}`, item),
              iconSize: [30, 42],
              iconAnchor: [15, 42],
            });
            item.lagLng = [
              item.position.coordinates[1],
              item.position.coordinates[0],
            ];
          });
          this.isPlayersLoaded = true;
        }
      }
    },

    //------------SELECT THE NEWLY STARTED ROUND---------------
    selectStartedRound(newRoundId) {
      let data = this.roundsData;
      let newRoundData = data.filter((item) => {
        if (item.roundId == newRoundId) {
          return item;
        }
      });
      this.openRoundDetails(newRoundData[0]);
    },
    //------------SELECT THE ENDED ROUND---------------
    selectEndedRound(endedRoundData) {
      this.openRoundDetails(endedRoundData);
    },
    //------------------PLAYERS LOCATION DATA-------------------
    async getPlayerDevicesData(type) {
      let devices = [];
      let selectedDevices = "";
      if (type == "players") {
        selectedDevices = this.getPlayerDevices;
      } else if (type == "marshals") {
        selectedDevices = this.getMarshalDevices;
      } else if (type == "sup") {
        selectedDevices = this.getSuperintendentDevices;
      } else if (type == "FB") {
        selectedDevices = this.getFBDevices;
      }
      selectedDevices
        ? selectedDevices.devices.map((item) => {
          if (item.isVisible) {
            this.devicesLength++;
            devices.push(item.id);
          }
        })
        : "";
      let status = true;
      status = await this.removeLine(selectedDevices);
      if (!status && devices.length > 0) {
        try {
          let res = await this.$axios.$post(
            `${this.$auth.$storage.getLocalStorage("baseUrl")}/device/tracker/${this.from
            }/${this.to}`,
            devices
          );
          this.checkIfDeviceExist(devices);
          res.forEach((device) => {
            this.devicesOnMap.push(device);
          });
          this.modificationHandler();
        } catch (err) { }
      } else if (status) {
        status = await this.removeLine(selectedDevices);
      }
    },
    //------------REMOVE THE OLD DATA IF TAG ALREADY EXIST---------------
    checkIfDeviceExist(newDevices) {
      this.devicesOnMap = this.devicesOnMap.filter((item) => {
        return !newDevices.includes(item.deviceId);
      });
    },
    //---------------REMOVE LINE FROM MAP----------------------
    removeLine(selectedDevices) {
      let status = false;
      selectedDevices
        ? selectedDevices.devices.map((object) => {
          this.devicesOnMap.map((item, index) => {
            if (item.deviceId == object.id) {
              if (object.isVisible == false) {
                this.devicesOnMap.splice(index, 1);
                status = true;
              }
            }
          });
        })
        : "";
      return status;
    },
    //---------------MODIFICATION HANDLER----------------------
    modificationHandler() {
      this.modifyDevices(this.devicesOnMap, "players");
      this.modifyDevices(this.devicesOnMap, "marshals");
      this.modifyDevices(this.devicesOnMap, "FB");
      this.modifyDevices(this.devicesOnMap, "sup");
    },
    //------------------MODIFY PLAYER DEVICES DATA--------------------
    modifyDevices(data, type) {
      let devicesType = "";
      let matched = false;
      if (type == "players") {
        let players = this.getPlayerDevices
          ? this.getPlayerDevices.devices
          : "";
        devicesType = [devicesType, ...players];
      } else if (type == "marshals") {
        let marshals = this.getMarshalDevices
          ? this.getMarshalDevices.devices
          : "";
        devicesType = [devicesType, ...marshals];
      } else if (type == "FB") {
        let FB = this.getFBDevices ? this.getFBDevices.devices : "";
        devicesType = [devicesType, ...FB];
      } else if (type == "sup") {
        let sup = this.getSuperintendentDevices
          ? this.getSuperintendentDevices.devices
          : "";
        devicesType = [devicesType, ...sup];
      }
      devicesType.map((playerItem) => {
        data.map((deviceLine) => {
          if (playerItem.id == deviceLine.deviceId) {
            deviceLine.tag = playerItem.tag;
            deviceLine.isApp = playerItem.isApp;
            deviceLine.isCart = playerItem.isCart;
            deviceLine.isPlayer = type == "players" ? true : false;
            deviceLine.isMarshal = type == "marshals" ? true : false;
            deviceLine.isSup = type == "sup" ? true : false;
            deviceLine.isFB = type == "FB" ? true : false;
            matched = true;
          }
        });
      });
      return matched;
    },
    //------------------LOCATION DOTS ON THE MAP-------------------
    dotIcon(data) {
      let color = "";
      if (data.isPlayer) {
        color = "#89BF40";
      } else if (data.isMarshal) {
        color = "#FFD700";
      } else if (data.isSup) {
        color = "#0090D0";
      } else if (data.isFB) {
        color = "#1E3382";
      }
      let icon = divIcon({
        className: "custom-div-icon",
        html: this.getDeviceTrackerTag(`background-color:${color}`),
      });
      return icon;
    },
    //------------------LOCATION DOTS HTML-------------------
    getDeviceTrackerTag(color) {
      return (
        "<div class='locations-dot device-tracker-fixes' style=" +
        color +
        "><span style='font-weight: bold'></div>"
      );
    },
    //--------------OPEN FIXInformation WIDGET---------------
    async openFixInformationDetails(location, data, fixId) {
      this.isSup = false;
      this.isMarshal = false;
      this.isFB = false;
      if (data.isSup == true) {
        this.isSup = true;
      }
      if (data.isMarshal == true) {
        this.isMarshal = true;
      }
      if (data.isFB == true) {
        this.isFB = true;
      }
      this.fixInformationTag = data.tag;
      this.openWidget = "FixInformation";
      this.fixInformationData = "";
      this.fixInformationMarker.lat = location[0];
      this.fixInformationMarker.lng = location[1];
      await this.$store.dispatch("deviceTracker/getFixInformationData", fixId);
      this.$forceUpdate();
    },
    resetWidgetFlags() {
      alert("resetWidgetFlags");
      if (this.isSup == true) {
        this.isSup = false;
      }
      if (this.isFB == true) {
        this.isFB = false;
      }
      if (this.isMarshal == true) {
        this.isMarshal = false;
      }
    },
    //---------------FIX INFORMATION MARKER--------------
    fixInformationMarkerIcon() {
      // alert('icons!!')
      let fixInfoHtml = document.getElementById("fixInfo");
      fixInfoHtml = fixInfoHtml.innerHTML;
      return divIcon({
        className: "FixInfoDisplay",
        html: fixInfoHtml,
      });
    },
    //--------------PLAYER DEVICES ICON------------------
    deviceIcon(device) {
      let classname = "custom-div-icon";
      let color = "";
      if (device.isPlayer) {
        color = "#89BF40";
        return divIcon({
          className: classname,
          html: this.getPlayerIcon(
            device.tag,
            `background-color:${color}`,
            device
          ),
          iconSize: [30, 42],
          iconAnchor: [15, 42],
        });
      } else if (device.isMarshal) {
        color = "#353535";
        return divIcon({
          className: classname,
          html: this.getMarshalIcon(
            device.tag,
            `background-color:${color}`,
            device
          ),
          iconSize: [30, 42],
          iconAnchor: [15, 42],
        });
      }
    },
    //--------------PLAYER ICON--------------------
    getPlayerIcon(tag, color, device) {
      let tagClass = device.isCart ? "m-badge" : "m-badge-app";
      let iconClass = "app-badge-top-icon";
      return (
        "<div class=" +
        tagClass +
        " style=" +
        color +
        "><span>" +
        tag +
        "</span><span class=" +
        iconClass +
        " style='background-color:#89BF40;'><img style='width:14px; height:14px;' src=" +
        require("../../assests/icons/device-icon.svg") +
        "> </span></div>"
      );
    },
    //--------------MARSHAL ICON--------------------
    getMarshalIcon(tag, color, device) {
      let tagClass = "custom-div-icon";
      let iconClass = "app-badge-top-icon";
      return (
        "<div class=" +
        tagClass +
        " style=" +
        color +
        "><span>" +
        tag +
        "</span><span class=" +
        iconClass +
        " style='background-color:#89BF40;'><img  src=" +
        require("../../assests/icons/marshals-icon.svg") +
        "> </span></div>"
      );
    },
    //--------------GET PLAYER ICON-----------------
    polyLineColor(data) {
      let color = "";
      if (data.isPlayer) {
        color = "white";
      } else if (data.isMarshal) {
        color = "#FFD700";
      } else if (data.isSup) {
        color = "#0090D0";
      } else if (data.isFB) {
        color = "#1E3382";
      }
      return color;
    },
  },
};
</script>

<style>
.leaflet-container {
  margin: 0;
  width: -webkit-fill-available !important;
}

.leaflet-marker-icon.leaflet-interactive {
  margin-top: -25px !important;
  height: 45px !important;
}

/*.leaflet-marker-icon {
  height: 0px !important;
}*/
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
  display: block !important;
  margin-top: 35px !important;
  margin-right: -75px !important;
}

.m-badge {
  color: white;
  width: 28px;
  height: 28px;
  text-align: center;
  line-height: 26px;
  border: 1px solid white;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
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
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
  color: white;
  display: flex;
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

.staff-cart {
  color: white;
  width: 28px;
  height: 28px;
  text-align: center;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
  line-height: 26px;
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

.staff-icon {
  margin-bottom: 5px;
  margin-left: 2px;
}

.staff-tag {
  color: white;
  position: absolute;
  top: -19px;
  left: 18px;
  z-index: 100;
  width: 28px;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
  height: 28px;
  border: 1px solid white;
  border-radius: 28px;
  text-align: center;
  line-height: 26px;
  text-decoration: none;
  font-size: 19px;
  display: inline-block;
  font-family: "Barlow Condensed";
  font-style: normal;
  font-weight: 500;
}

.m-badge:hover {
  background: #89bf40;
}

.badge-top-icon:hover {
  cursor: pointer;
}

.app-badge-top-icon {
  position: absolute;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);

  bottom: 17px;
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
  top: -10px;
  right: -10px;
  height: 19px !important;
  width: 17px !important;
  display: flex;
  align-items: center;
  box-shadow: 2px 3px 4px 0px rgba(0, 0, 0, 0.25);
  justify-content: center;
  line-height: 15px;
  border: 1px solid white;
  background-color: #231f20;
  color: white;
}

.badge-top-icon {
  top: -13px !important;
  border-radius: 0% !important;
}

.trackmap-fix-date {
  padding-left: 175px !important;
}
</style>

<style scoped>
::v-deep .FixInfoDisplay {
  z-index: 0 !important;
}

.box-img-widgets {
  display: flex;
  position: absolute;
  height: 22px;
  width: 22px;
  top: 5px;
  padding: 0px 2px;
  left: 50px;
  border: 1px solid #ffffff;
  background-color: #89bf40 !important;
  align-content: space-around;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  border-radius: 100%;
}

.fix-info-speed {
  color: #fff;
  font-family: "Barlow Condensed";
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
}
</style>
