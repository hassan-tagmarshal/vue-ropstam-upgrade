<template>
  <div>
    <!-- FIX INFORMATION WIDGET -->

    <!--  Fix Information Widget  Ends -->

    <l-map class="trackmap" id="trackmap" v-if="isMapLoaded" :options="{ preferCanvas: true, zoom: zoom, zoomSnap: zoomSnap, maxZoom: maxZoom, minZoom: minZoom, zoomControl: false, }" ref="map" :center="center" :bounds="bounds" @click="onMapClick($event)" @ready="onMapReady" style="height: 100%; width: 100%;position: fixed; background-color: #22222230;">
      <l-image-overlay :url="mapUrl" :className="'leaflet-image-map-size'" :bounds="mapBounds" />
      <l-image-overlay style="background-color: red !important;" :url="flagUrl" :className="'leaflet-image-flags-size'" :bounds="flagBounds" />

      <template v-if="roundId">
        <!-- ///////PRIMARY LINE/////////// -->
        <template v-if="this.getTrackmapSwitch.primary">
          <!-------Location Dots on the map---------->
          <template v-for="(location, index) in getPrimaryLocations">
            <l-marker :key="location.fix" v-if="location.fixCoordinates" :lat-lng="location.fixCoordinates"
                      :icon="dotIcon(location.locationColor)" @click="openFixInformationDetails(location, 'primary')"
                      className="trackmap" />
            <l-marker :key="location.fix" v-if="location.isProjected" :lat-lng="location.fixCoordinates"
                      :icon="projectedIcon()" />
            <l-marker :key="location.fix" v-if="location.isProblem" :lat-lng="location.fixCoordinates" :icon="problemIcon()" />
          </template>
          <!-- -----Solid Polyline------------->
          <template v-for="(item, index) in trackMapLines_primary">
            <l-polyline :lat-lngs="item" :key="index" :color="solidLineColor_primary" :weight="4"></l-polyline>
          </template>
          <!-- -----Second Solid Polyline------------->
          <template v-for="(item, index) in trackMapSecondSolidLine">
            <l-polyline :lat-lngs="item" :key="index" :color="solidLineSecondColor_primary" :weight="4"></l-polyline>
          </template>
          <!-- -----Dotted line------------->
          <template v-for="(item, index) in trackMapDottedLines">
            <l-polyline :lat-lngs="item" :key="index" :color="dottedLineColor_primary" :weight="3" :dashArray="'3,8'" dashOffset="0" :stroke="true"></l-polyline>
          </template>
          <!-- PRIMARY LINE WIDGETS -->
          <!-------Checkins Breach on the map---------->
          <template v-for="(location, index) in checkIns_primary">
            <l-marker :key="location.id + '_c_' + index" :lat-lng="location.fixCoordinates" :icon="checkInIcon()"
                      @click="openCheckInDetails(location, 'primary')" />
          </template>
          <!-------Interventions on the map---------->
          <template v-for="(location, index) in interventions">
            <l-marker :key="location.id + '_i_' + index" :lat-lng="location.fixCoordinates" :icon="interventionIcon()"
                      @click="openInterventionDetails(location, 'primary')" />
          </template>

          <!-------Notifications on the map---------->

          <template v-for="(location, index) in notifications">
            <l-marker :key="location.id + '_n_' + index" :lat-lng="location.fixCoordinates" :icon="notificationIcon()"
                      @click="openNotificationDetails(location, 'primary')" />
          </template>

          <!-------GeoFence on the map---------->
          <template v-for="(location, index) in geoFence_primary">
            <l-marker :lat-lng="location.fixCoordinates" :key="location.id + '_g_' + index" :icon="geoFenceIcon()"
                      @click="openGeofenceBreachDetails(location, 'primary')" />
          </template>

          <!------- GEOFENCE BREACH WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in geoFence_primary">
            <custom-marker :key="location.id + '-g-' + index" :marker="location.geoFenceMarker">
              <template v-if="openedGeoFence === location.id">
                <GeofenceBreach v-if="openWidget === 'GeofenceBreach'" />
              </template>
            </custom-marker>
          </template>
          <!------- CHECKIN WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in checkIns_primary">
            <custom-marker :key="location.id + '-c-' + index" :marker="location.checkInMarker">
              <template v-if="openedCheckIn === location.id">
                <CheckIn :key="index" :id="index" ref="checkin" v-if="openWidget === 'checkin'" />
              </template>
            </custom-marker>
          </template>


          <!------- Interventions WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in interventions">
            <custom-marker :id="index" :key="location.id + '-i-' + index" :marker="location.interventionMarker">
              <template v-if="openedIntervention === location.id">
                <Intervention v-if="openWidget === 'intervention'" />
              </template>
            </custom-marker>
          </template>
          <!------- notifications WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in notifications">
            <custom-marker :id="index" :key="location.id + '-n-' + index" :marker="location.notificationMarker">
              <template v-if="openedNotification === location.id">
                <Message v-if="openWidget === 'notification'" />
              </template>
            </custom-marker>
          </template>

          <!------- MESSAGE WIDGET ON THE MAP ---------->
<!--          <template v-for="(location, index) in notifications">
            <custom-marker :id="location.id + '-n-' + index">
              <template v-if="openedIntervention === location.id">
                <Intervention v-if="openWidget === 'message'" />
              </template>
            </custom-marker>
          </template>-->
          <!-- END PRIMARY LINE WIDGETS -->
        </template>
        <!-- ///////END PRIMARY LINE////////////// -->

        <!-- ///////SECONDARY LINE/////////// -->
        <template v-if="this.getTrackmapSwitch.secondary">
          <!-------Secondary Line Location Dots on the map---------->
          <template v-for="(location, index) in trackMapLocations_secondary">
            <l-marker :key="'s_' + index" v-if="location.fixCoordinates" :opacity="0.7"
                      :lat-lng="location.fixCoordinates" :icon="dotIcon(location.locationColor)"
                      @click="openFixInformationDetails(location, 'secondary')" className="trackmap" />
            <l-marker :key="'s_' + index" v-if="location.isProjected" :lat-lng="location.fixCoordinates"
                      :icon="projectedIcon()" />
            <l-marker :key="'s_' + index" v-if="location.isProblem" :lat-lng="location.fixCoordinates"
                      :icon="problemIcon()" />
          </template>

          <!-- -----First Solid Polyline Secondary------------->
          <template v-for="(itemData, index) in trackMapLines_secondary">
            <l-polyline :key="'si_' + index" :lat-lngs="itemData" :opacity="0.5" :color="solidLineColor_secondary"
                        :weight="3"></l-polyline>
          </template>

          <!-- -----Second Solid Polyline Secondary------------->
          <template v-for="(item, index) in trackMapSecondSolidLine_secondary">
            <l-polyline :lat-lngs="item" :key="'si_' + index" :opacity="0.5" :color="solidLineSecondColor_secondary"
                        :weight="3"></l-polyline>
          </template>

          <!-- -----Dotted line Secondary------------->
          <template v-for="(item, index) in trackMapDottedLines_secondary">
            <l-polyline :lat-lngs="item" :key="'si_' + index" :opacity="0.5" :color="dottedLineColor_secondary" :weight="3"
                        :dashArray="'2,8'" dashOffset="0" :stroke="true"></l-polyline>
          </template>

          <!-- SECONDARY LINE WIDGET MARKERS -->
          <!-------Checkins Breach on the map---------->
          <template v-for="(location, index) in checkIns_secondary">
            <l-marker :key="location.id + '_c_' + index" :lat-lng="location.fixCoordinates" :icon="checkInIcon()"
                      @click="openCheckInDetails(location, 'secondary')" />
          </template>
          <!-------Interventions on the map---------->
          <template v-for="(location, index) in interventions_secondary">
            <l-marker :key="location.id + '_i_' + index" :lat-lng="location.fixCoordinates" :icon="interventionIcon()"
                      @click="openInterventionDetails(location, 'secondary')" />
          </template>

          <!-------Notifications on the map---------->
          <template v-for="(location, index) in notifications_secondary">
            <l-marker :key="location.id + '_n_' + index" :lat-lng="location.fixCoordinates" :icon="notificationIcon()"
                      @click="openNotificationDetails(location, 'secondary')" />
          </template>

          <!-------GeoFence on the map---------->
          <template v-for="(location, index) in geoFence_secondary">
            <l-marker :key="location.id + '_g_' + index" :lat-lng="location.fixCoordinates" :icon="geoFenceIcon()"
                      @click="openGeofenceBreachDetails(location, 'secondary')" />
          </template>

          <!-- SECONDARY LINE WIDGETS -->

          <!------- GEOFENCE BREACH WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in geoFence_secondary">
            <custom-marker :key="location.id + '-g-' + index" :marker="location.geoFenceMarker">
              <template v-if="openedGeoFence === location.id">
                <GeofenceBreach v-if="openWidget === 'GeofenceBreach_secondary'" />
              </template>
            </custom-marker>
          </template>
          <!------- CHECKIN WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in checkIns_secondary">
            <custom-marker :key="location.id + '-c-' + index" :marker="location.checkInMarker">
              <template v-if="openedCheckIn === location.id">
                <CheckIn ref="checkin_secondary" v-if="openWidget == 'checkin_secondary'" />
              </template>
            </custom-marker>
          </template>
          <!------- INTERVENTION WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in interventions_secondary">
            <custom-marker :key="location.id + '-i-' + index" :id="index" :marker="location.interventionMarker">
              <template v-if="openedIntervention === location.id">
                <Intervention v-if="openWidget === 'intervention_secondary'" />
              </template>
            </custom-marker>
          </template>

          <!------- Notification WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in notifications_secondary">
            <custom-marker :key="location.id + '-n-' + index" :id="index" :marker="location.notificationMarker">
              <template v-if="openedNotification === location.id">
                <Message v-if="openWidget === 'notification_secondary'" />
              </template>
            </custom-marker>
          </template>
          <!-- END SECONDARY LINE WIDGETS -->
        </template>
        <!-- ///////END SECONDARY LINE////////////// -->

        <!-- ///////TERTIARY LINE/////////// -->
        <template v-if="this.getTrackmapSwitch.tertiary">
          <!-------Tertiary Line Location Dots on the map---------->
          <template v-for="(location, index) in trackMapLocations_tertiary">
            <l-marker :key="'t_' + index" v-if="location.fixCoordinates" :opacity="0.7"
                      :lat-lng="location.fixCoordinates" :icon="dotIcon(location.locationColor)"
                      @click="openFixInformationDetails(location, 'tertiary')" className="trackmap" />
            <l-marker :key="'t_' + index" v-if="location.isProjected" :lat-lng="location.fixCoordinates"
                      :icon="projectedIcon()" />
            <l-marker :key="'t_' + index" v-if="location.isProblem" :lat-lng="location.fixCoordinates"
                      :icon="problemIcon()" />
          </template>

          <!-- -----First Solid Polyline------------->
          <template v-for="(itemData, index) in trackMapLines_tertiary">
            <l-polyline :key="'ti_' + index" :lat-lngs="itemData" :opacity="0.5" :color="solidLineColor_tertiary"
                        :weight="3"></l-polyline>
          </template>

          <!-- -----Second Solid Polyline Tertiary------------->
          <template v-for="(item, index) in trackMapSecondSolidLine_tertiary">
            <l-polyline :key="'ti_' + index" :lat-lngs="item" :opacity="0.5" :color="solidLineSecondColor_tertiary"
                        :weight="3"></l-polyline>
          </template>

          <!-- -----Dotted line Tertiary------------->
          <template v-for="(item, index) in trackMapDottedLines_tertiary">
            <l-polyline :lat-lngs="item" :key="'ti_' + index" :opacity="0.5" :color="dottedLineColor_tertiary" :weight="3"
                        :dashArray="'2,8'" dashOffset="0" :stroke="true"></l-polyline>
          </template>

          <!-- Tertiary LINE WIDGET MARKERS -->

          <!-------Checkins Breach on the map---------->
          <template v-for="(location, index) in checkIns_tertiary">
            <l-marker :key="location.id + '-c-' + index" :lat-lng="location.fixCoordinates" :icon="checkInIcon()"
                      @click="openCheckInDetails(location, 'tertiary')" />
          </template>
          <!-------Interventions on the map---------->
          <template v-for="(location, index) in interventions_tertiary">
            <l-marker :key="location.id + '-i-' + index" :lat-lng="location.fixCoordinates" :icon="interventionIcon()"
                      @click="openInterventionDetails(location, 'tertiary')" />
          </template>

          <!-------Notification on the map---------->
          <template v-for="(location, index) in notifications_tertiary">
            <l-marker :key="location.id + '-n-' + index" :lat-lng="location.fixCoordinates" :icon="notificationIcon()"
                      @click="openNotificationDetails(location, 'tertiary')" />
          </template>
          <!-------GeoFence on the map---------->
          <template v-for="(location, index) in geoFence_tertiary">
            <l-marker :key="location.id + '-g-' + index" :lat-lng="location.fixCoordinates" :icon="geoFenceIcon()"
                      @click="openGeofenceBreachDetails(location, 'tertiary')" />
          </template>

          <!-- Tertiary LINE WIDGET -->

          <!------- GEOFENCE BREACH WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in geoFence_tertiary">
            <custom-marker :key="location.id + '_g_' + index" :marker="location.geoFenceMarker">
              <template v-if="openedGeoFence === location.id">
                <GeofenceBreach v-if="openWidget === 'GeofenceBreach_tertiary'" />
              </template>
            </custom-marker>
          </template>
          <!------- CHECKIN WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in checkIns_tertiary">
            <custom-marker :key="location.id + '_c_' + index" :marker="location.checkInMarker">
              <template v-if="openedCheckIn === location.id">
                <CheckIn ref="checkin_tertiary" v-if="openWidget === 'checkin_tertiary'" />
              </template>
            </custom-marker>
          </template>
          <!------- INTERVENTION WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in interventions_tertiary">
            <custom-marker :key="location.id + '_i_' + index" :marker="location.interventionMarker">
              <template v-if="openedIntervention === location.id">
                <Intervention v-if="openWidget === 'intervention_tertiary'" />
              </template>
            </custom-marker>
          </template>

          <!------- Notifications WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in notifications_tertiary">
            <custom-marker :key="location.id + '_n_' + index" :marker="location.notificationMarker">
              <template v-if="openedNotification === location.id">
                <Message v-if="openWidget === 'notification_tertiary'" />
              </template>
            </custom-marker>
          </template>
          <!-- END Tertiary LINE WIDGETS -->
        </template>
        <!-- ///////END TERTIARY LINE////////////// -->

        <!------- FIX INFORMATION WIDGET ON THE MAP ---------->

        <template v-if="openWidget === 'FixInformation'">
          <custom-marker :id="fixInfoData.time" :key="fixInfoData.time" :marker="fixInformationMarker">
            <template v-if="openWidget === 'FixInformation'">
              <FixInfo :fix-information="fixInfoData" v-if="openWidget === 'FixInformation'"/>
            </template>
          </custom-marker>
        </template>


      </template>
      <l-control-zoom position="topright"></l-control-zoom>
    </l-map>
  </div>
</template>

<script>
import { latLng, icon, divIcon, CRS } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { latLngBounds } from 'leaflet'
import {
  LMap,
  LImageOverlay,
  LMarker,
  LPopup,
  LPolyline,
  LPolygon,
  LControlZoom,
} from 'vue2-leaflet'
import { mapActions, mapGetters } from 'vuex'
import '../../../assests/css/trackmap.css'
import iconImg from '../../../assests/icons/geofence_icon.png'
import GeofenceBreach from '../../trackmap/widgets/GeofenceBreach.vue'
import Interaction from '../../trackmap/widgets/Interaction.vue'
import Message from '../../trackmap/widgets/Message.vue'

import Intervention from '../../trackmap/widgets/Intervention.vue'
import CheckIn from '../../trackmap/widgets/Checkin.vue'
import FixInfo from '../../trackmap/widgets/FixInfo.vue'
import { ref } from 'vue'
import CustomMarker from 'vue-leaflet-custom-marker'

export default {
  name: 'SharedTrackMap',
  components: {
    LMap,
    LImageOverlay,
    Message,
    LMarker,
    LPopup,
    LPolyline,
    LPolygon,
    LControlZoom,
    latLng,
    icon,
    divIcon,
    iconImg,
    GeofenceBreach,
    CheckIn,
    Interaction,
    Intervention,
    CustomMarker,
    FixInfo,
  },
  props: {
    roundId: String,
    trackMapDataPrimary: {
      type: Object,
      default: () => {}
    },
    trackMapDataSecondary: {
      type: Object,
      default: null
    },
    trackMapDataTertiary: {
      type: Object,
      default: null
    },
    boundsMapsAndFlagsData: {
      type: Object,
      default: () => {}
    },
  },
  data() {
    return {
      isLoading: false, // todo remove
      openedGeoFence: '',
      openedCheckIn: '',
      openedIntervention: '',
      openedNotification: '',
      collapse: false,
      fixInformation: true,
      fixInfoCheck: false,
      mainTrackMapResponse: null,
      bounds: null,
      fixInformationMarker: ref({
        lat: '',
        lng: '',
      }),
      //----------Primary Widgets Location-----------
      checkInMarker: {
        lat: '',
        lng: '',
      },
      interventionMarker: {
        lat: '',
        lng: '',
      },
      geoFenceMarker: {
        lat: '',
        lng: '',
      },
      //----------Secondary Widgets Location-----------
      checkInMarker_secondary: {
        lat: '',
        lng: '',
      },
      interventionMarker_secondary: {
        lat: '',
        lng: '',
      },
      geoFenceMarker_secondary: {
        lat: '',
        lng: '',
      },
      //----------Tertiary Widgets Location-----------
      checkInMarker_tertiary: {
        lat: '',
        lng: '',
      },
      interventionMarker_tertiary: {
        lat: '',
        lng: '',
      },
      geoFenceMarker_tertiary: {
        lat: '',
        lng: '',
      },
      geoFenceData: ref([]),
      openWidget: ref(''),
      lineData: { type: '', color: '' },
      lineData_secondary: { type: '', color: '' },
      lineData_tertiary: { type: '', color: '' },

      //----------PRIMARY LINES DATA ------------
      trackMapLocations_primary: [],
      trackMapLines_primary: [],
      trackMapDottedLines: [],
      trackMapSecondSolidLine: [],
      solidLineColor_primary: '',
      dottedLineColor_primary: '',
      solidLineSecondColor_primary: '',
      checkIns_primary: [],
      interventions: [],
      notifications: [],
      geoFence_primary: [],
      fixInfo: [],

      //---------- SECONDARY LINES DATA -----------
      trackMapLocations_secondary: [],
      trackMapLines_secondary: [],
      trackMapDottedLines_secondary: [],
      trackMapSecondSolidLine_secondary: [],
      solidLineColor_secondary: '',
      dottedLineColor_secondary: '',
      solidLineSecondColor_secondary: '',
      checkIns_secondary: [],
      interventions_secondary: [],
      notifications_secondary: [],
      geoFence_secondary: [],

      //---------- TERTIARY LINES DATA -------------
      trackMapLocations_tertiary: [],
      trackMapLines_tertiary: [],
      trackMapDottedLines_tertiary: [],
      trackMapSecondSolidLine_tertiary: [],
      solidLineColor_tertiary: '',
      dottedLineColor_tertiary: '',
      solidLineSecondColor_tertiary: '',
      checkIns_tertiary: [],
      interventions_tertiary: [],
      notifications_tertiary: [],
      geoFence_tertiary: [],

      isMapLoaded: false,
      isPlayersLoaded: false,
      players: [],
      mapUrl: '',
      flagUrl: '',
      mapBounds: [],
      flagBounds: [],
      maxZoom: 20, // maximum zoom in.
      minZoom: 14,
      center: [],
      zoom: 10, // default zoom
      zoomIn: 11,
      zoomSnap: 0.05,
      crs: CRS.Simple, // display on the dashboard properly
      dotColorIs: '',
      courseLayout: null,
      sectionCoordinates: [],
      startPoints: [],
      endPoints: [],
      centerPoints: [],
      frontPoints: [],
      flagsData: {
        showDrinks: true,
        showFlags: true,
        showMarshal: true,
      },
      geofenceBreachData: [],
      fixInfoData: null,
    }
  },
  watch: {
    getShowZones: {
      // deep: true,
      immediate: true,
      handler(newValue, oldValue) {
        if (newValue) {
          this.getCourseLayout()
        } else {
          this.sectionCoordinates = []
          this.endPoints = []
          this.startPoints = []
          this.centerPoints = []
          this.frontPoints = []
        }
      },
    },
  },
  computed: {
    ...mapGetters("trackMap", ["getInterventionsData", "getTrackmapSwitch", "getGeoFenceData", ]),//"getFixInformation"]),
    ...mapActions("trackMap", ["setGeofenceBreachData", "setFixInformation"]),
    getHost() {
      return this.$store.getters['shareRound/getHost']
    },
    getToken() {
      return this.$store.getters['shareRound/getToken']
    },

    showFlags() {
      if (this.flagsData) {
        return this.flagsData.showFlags
      }
    },

    getRoundId() {
      return this.$route.params.id
    },
    roundColorData() {
      return this.getGeoFenceData
        ? this.getGeoFenceData.round
          ? this.getGeoFenceData.round.color
          : 'NA'
        : 'NA'
    },
    roundTag() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.round.tag
          : ''
        : ''
    },
    roundPace() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.round.pace
          : ''
        : ''
    },
    paceStatus() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.round.paceStatus
          : 'NA'
        : 'NA'
    },
    roundColor() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.round.color
          : 'NA'
        : 'NA'
    },
    isApp() {
      return this.getFixInformation ? this.getFixInformation.isApp : 'NA'
    },
    isProjected() {
      return this.getFixInformation ? this.getFixInformation.isProjected : 'NA'
    },
    isProblem() {
      return this.getFixInformation ? this.getFixInformation.isProblem : 'NA'
    },
    isCart() {
      return this.getFixInformation ? this.getFixInformation.isCart : 'NA'
    },
    roundPlayTime() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.round.playTime
          : ''
        : ''
    },
    roundTime() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.time
          : ''
        : ''
    },
    section() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.section
          : ''
        : ''
    },
    batteryPercentage() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.batteryPercentage
          : 0
        : 0
    },
    roundEvents() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.events
          : ''
        : ''
    },
    getPrimaryLocations() {
      return this.trackMapLocations_primary
    },
    getFixInformationData() {
       return this.fixInfoData
    },
  },

  async mounted() {
    this.getMapDetails();
    this.getTrackMapData();
    /*await this.getNotification() // debug-taps returns trackmap data
    await this.getMainTrackMap() // debug-taps returns trackmap data
    await this.getMapDetails() // debug-taps returns map bounds and flags getBoundsMapAndFlags
    await this.getTrackMapData()
    this.applyHoverEffect()*/
  },
  beforeDestroy() {
    this.fixInfoCheck = true
  },
  methods: {
    // ...mapActions('tagSideBar', ['index', 'store']),
    // ...mapActions('trackMap', ['setTrackMapData']),
    // ...mapMutations('tagSideBar', ['setRoundId']),

    openTagDetails(tagId) {
      const url = `/trackmap/${tagId}`
      window.open(url, '_blank')
    },

    async getCourseLayout() {
      try {
        const response = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage('baseUrl')}/course/layout`,
        )
        this.courseLayout = response
        const sectionCoordinates = response.sections.map((section) =>
          section.section.coordinates[0].map((coord) => [coord[1], coord[0]]),
        )
        console.log('Extracted Coordinates:', sectionCoordinates)
        this.sectionCoordinates = sectionCoordinates

        const startPoints = response.holes.map((hole) => [
          hole.startPoint[0],
          hole.startPoint[1],
        ])
        const endPoints = response.holes.map((hole) => [
          hole.endPoint[0],
          hole.endPoint[1],
        ])
        const centerPoints = response.holes.map((hole) => [
          parseFloat(hole.centerPoint[0]),
          parseFloat(hole.centerPoint[1]),
        ])
        const frontPoints = response.holes.map((hole) => [
          hole.frontPoint[0],
          hole.frontPoint[1],
        ])

        console.log('Extracted Start Points:', startPoints)
        console.log('Extracted End Points:', endPoints)
        console.log('Extracted Center Points:', centerPoints)
        console.log('Extracted Front Points:', frontPoints)

        // Store the coordinates in new properties if needed
        this.startPoints = startPoints
        this.endPoints = endPoints
        this.centerPoints = centerPoints
        this.frontPoints = frontPoints
      } catch (error) {
        console.error('Error fetching course layout:', error)
      }
    },
    createCustomIcon(color) {
      return divIcon({
        className: 'custom-icon',
        html: `<div style="background-color: ${color}; width: 10px; height: 10px; margin-top: 20px; border-radius: 50%;"></div>`,
      })
    },

    onMapReady(map) {
      this.bounds = latLngBounds([this.mapBounds[0], this.mapBounds[1]])
    },
    fixInfoCoordinates(data) {
      this.fixInformationMarker.lat = data[0]
      this.fixInformationMarker.lng = data[1]
    },
    onMapClick(e) {
      this.$emit('mapClicked')
      const isTagButton = e.originalEvent.target.id === 'tag-round-button'

      if (isTagButton) {
        this.openTagDetails(e.originalEvent.target.attributes?.data?.value)
        return
      }

      this.closeWidgets()
    },
    getImage(color) {
      this.dotColorIs = color
      return (
        "<div class='locations-dot' style=" +
        color +
        "><span style='font-weight: bold'></div>"
      )
    },
    getCheckInImage() {
      return "<img src='~@/assests/img/geofence_breach.png'>"
    },
    openRoundDetails(player) {
      const data = player
      this.$emit('getRoundDetails', data)
    },

    getMapDetails() {
      this.mapUrl = this.boundsMapsAndFlagsData.map
      this.flagUrl = this.boundsMapsAndFlagsData.flags
      this.mapBounds = [
        [this.boundsMapsAndFlagsData.northEastLatitude, this.boundsMapsAndFlagsData.northEastLongitude],
        [this.boundsMapsAndFlagsData.southWestLatitude, this.boundsMapsAndFlagsData.southWestLongitude],
      ]
      this.flagBounds = [
        [this.boundsMapsAndFlagsData.northEastLatitude, this.boundsMapsAndFlagsData.northEastLongitude],
        [this.boundsMapsAndFlagsData.southWestLatitude, this.boundsMapsAndFlagsData.southWestLongitude],
      ]
      this.center = [0, 0]
      this.isMapLoaded = true
    },
    //-------------OPEN THE TRACK MAP SIDEBAR-------------
    openSidebar() {
      this.$emit('openSidebar')
    },
    async getNotification() {
      let roundID = this.$route.params.id
      try {
        await this.$store.dispatch('trackMap/fetchNotification', roundID)
      } catch (e) {
        console.error(e)
      }
    },
    async getMainTrackMap() {
      let roundID = this.getRoundId
      this.mainTrackMapResponse = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage(
          'baseUrl',
        )}/trackmap/mainTrackmap/${roundID}`,
      )
      await this.setTrackMapData(this.mainTrackMapResponse)
    },

    //---------------GET TRACK MAP DATA----------------
    getTrackMapData() {
      let response
      let response_primary
      let response_secondary
      let response_tertiary
      let locations
      let locations_secondary
      let locations_tertiary
      //------primary----------
      let solidLine
      let dottedLine
      let solidLineSecond
      let checkIns_primary
      let interventions
      let notifications

      let geoFence_primary
      //------secondary--------
      let solidLine_secondary
      let dottedLine_secondary
      let solidLineSecond_secondary
      let checkIns_secondary
      let interventions_secondary
      let notifications_secondary
      let geoFence_secondary
      //-------tertiary---------
      let solidLine_tertiary
      let dottedLine_tertiary
      let solidLineSecond_tertiary
      let checkIns_tertiary
      let interventions_tertiary
      let notifications_tertiary
      let geoFence_tertiary

      response = this.trackMapDataPrimary
      //----------primary line---------

      response_primary = this.trackMapDataPrimary
      let types_primary = this.findIndexes(response_primary)
      locations = response_primary ? response_primary.locations : ''
      checkIns_primary = response_primary ? response_primary.checkins : null
      interventions = response_primary ? response_primary.interventions : null
      notifications = response_primary ? response_primary.notifications : null

      geoFence_primary = response_primary ? response_primary.geofence : null
      //------------FIRST LINES---------
      if (types_primary.firstLineType === 'solid') {
        solidLine = this.setSolidLineData(response_primary, 0, 'primary')
      }
      if (types_primary.firstLineType === 'dotted') {
        dottedLine = this.setDottedLineData(
          response_primary,
          0,
          'primary',
        )
      }
      //-----------SECOND LINE---------
      if (
        types_primary.secondLineType === 'solid' &&
        solidLine.length === undefined
      ) {
        solidLine = this.setSolidLineData(response_primary, 1, 'primary')
      } else if (
        types_primary.secondLineType === 'solid' &&
        solidLine.length !== undefined
      ) {
        solidLineSecond = this.setSecondSolidLineData(
          response_primary,
          1,
          'primary',
        )
      }
      if (types_primary.secondLineType === 'dotted') {
        dottedLine = this.setDottedLineData(
          response_primary,
          1,
          'primary',
        )
      }
      //-----------THIRD LINE----------
      if (types_primary.thirdLineType === 'solid') {
        solidLineSecond = this.setSecondSolidLineData(
          response_primary,
          2,
          'primary',
        )
      }
      if (types_primary.thirdLineType === 'dotted') {
        dottedLine = this.setDottedLineData(
          response_primary,
          2,
          'primary',
        )
      }
      // }
      //----------secondary line---------
      response_secondary = this.trackMapDataSecondary
      let types_secondary = this.findIndexes(response_secondary)
      locations_secondary = response_secondary
        ? response_secondary.locations
        : ''
      checkIns_secondary = response_secondary ? response_secondary.checkins : ''
      interventions_secondary = response_secondary
        ? response_secondary.interventions
        : ''
      notifications_secondary = response_secondary
        ? response_secondary.notifications
        : ''
      geoFence_secondary = response_secondary ? response_secondary.geofence : ''
      //---------FIRST LINES-----------
      if (types_secondary.firstLineType === 'solid') {
        solidLine_secondary = this.setSolidLineData(
          response_secondary,
          0,
          'secondary',
        )
      }
      if (types_secondary.firstLineType === 'dotted') {
        dottedLine_secondary = this.setDottedLineData(
          response_secondary,
          0,
          'secondary',
        )
      }
      //----------SECOND LINE-----------
      if (
        types_secondary.secondLineType === 'solid' &&
        solidLine_secondary.length === undefined
      ) {
        solidLine_secondary = this.setSolidLineData(
          response_secondary,
          1,
          'secondary',
        )
      } else if (
        types_secondary.secondLineType === 'solid' &&
        solidLine_secondary.length !== undefined
      ) {
        solidLineSecond_secondary = this.setSecondSolidLineData(
          response_secondary,
          1,
          'secondary',
        )
      }
      if (types_secondary.secondLineType === 'dotted') {
        dottedLine_secondary = this.setDottedLineData(
          response_secondary,
          1,
          'secondary',
        )
      }
      //---------THIRD LINE-----------
      if (types_secondary.thirdLineType === 'solid') {
        solidLineSecond_secondary = this.setSecondSolidLineData(
          response_secondary,
          2,
          'secondary',
        )
      }
      if (types_secondary.thirdLineType === 'dotted') {
        dottedLine_secondary = this.setDottedLineData(
          response_secondary,
          2,
          'secondary',
        )
      }
      //----------tertiary line---------
      response_tertiary = this.trackMapDataTertiary
      let types_tertiary = this.findIndexes(response_tertiary)
      locations_tertiary = response_tertiary ? response_tertiary.locations : ''
      checkIns_tertiary = response_tertiary ? response_tertiary.checkins : ''
      interventions_tertiary = response_tertiary
        ? response_tertiary.interventions
        : ''
      notifications_tertiary = response_tertiary
        ? response_tertiary.notifications
        : ''
      geoFence_tertiary = response_tertiary ? response_tertiary.geofence : ''
      //---------FIRST LINES-----------
      if (types_tertiary.firstLineType === 'solid') {
        solidLine_tertiary = this.setSolidLineData(
          response_tertiary,
          0,
          'tertiary',
        )
      }
      if (types_tertiary.firstLineType === 'dotted') {
        dottedLine_tertiary = this.setDottedLineData(
          response_tertiary,
          0,
          'tertiary',
        )
      }
      //----------SECOND LINE-----------
      if (
        types_tertiary.secondLineType === 'solid' &&
        solidLine_tertiary.length === undefined
      ) {
        solidLine_tertiary = this.setSolidLineData(
          response_tertiary,
          1,
          'tertiary',
        )
      } else if (
        types_tertiary.secondLineType === 'solid' &&
        solidLine_tertiary.length !== undefined
      ) {
        solidLineSecond_tertiary = this.setSecondSolidLineData(
          response_tertiary,
          1,
          'tertiary',
        )
      }
      if (types_tertiary.secondLineType === 'dotted') {
        dottedLine_tertiary = this.setDottedLineData(
          response_tertiary,
          1,
          'tertiary',
        )
      }
      //---------THIRD LINE-----------
      if (types_tertiary.thirdLineType === 'solid') {
        solidLineSecond_tertiary = this.setSecondSolidLineData(
          response_tertiary,
          2,
          'tertiary',
        )
      }
      if (types_tertiary.thirdLineType === 'dotted') {
        dottedLine_tertiary = this.setDottedLineData(
          response_tertiary,
          2,
          'tertiary',
        )
      }

      //----------------Primary----------------
      response
        ? this.locationPoints(locations, 'primary')
        : this.locationPoints(null, 'primary')
      solidLine
        ? this.solidLine(solidLine, 'primary')
        : this.solidLine(null, 'primary')
      dottedLine
        ? this.dottedLine(dottedLine, 'primary')
        : this.dottedLine(null, 'primary')
      solidLineSecond
        ? this.solidLineSecond(solidLineSecond, 'primary')
        : this.solidLineSecond(null, 'primary')
      this.checkInLocations(checkIns_primary, 'primary')
      this.interventionsLocations(interventions, 'primary')
      this.notificationsLocations(notifications, 'primary')
      this.geoFenceLocations(geoFence_primary, 'primary')
      //----------------Secondary----------------
      response_secondary
        ? this.locationPoints(locations_secondary, 'secondary')
        : this.locationPoints(null, 'secondary')
      solidLine_secondary
        ? this.solidLine(solidLine_secondary, 'secondary')
        : this.solidLine(null, 'secondary')
      dottedLine_secondary
        ? this.dottedLine(dottedLine_secondary, 'secondary')
        : this.dottedLine(null, 'secondary')
      solidLineSecond_secondary
        ? this.solidLineSecond(solidLineSecond_secondary, 'secondary')
        : this.solidLineSecond(null, 'secondary')
      checkIns_secondary
        ? this.checkInLocations(checkIns_secondary, 'secondary')
        : this.checkInLocations(null, 'secondary')
      interventions_secondary
        ? this.interventionsLocations(
          interventions_secondary,
          'secondary',
        )
        : this.interventionsLocations(null, 'secondary')

      notifications_secondary
        ? this.notificationsLocations(
          notifications_secondary,
          'secondary',
        )
        : this.notificationsLocations(null, 'secondary')
      geoFence_secondary
        ? this.geoFenceLocations(geoFence_secondary, 'secondary')
        : this.geoFenceLocations(null, 'secondary')
      //----------------Tertiary-----------------
      response_tertiary
        ? this.locationPoints(locations_tertiary, 'tertiary')
        : this.locationPoints(null, 'tertiary')
      solidLine_tertiary
        ? this.solidLine(solidLine_tertiary, 'tertiary')
        : this.solidLine(null, 'tertiary')
      dottedLine_tertiary
        ? this.dottedLine(dottedLine_tertiary, 'tertiary')
        : this.dottedLine(null, 'tertiary')
      solidLineSecond_tertiary
        ? this.solidLineSecond(solidLineSecond_tertiary, 'tertiary')
        : this.solidLineSecond(null, 'tertiary')
      checkIns_tertiary
        ? this.checkInLocations(checkIns_tertiary, 'tertiary')
        : this.checkInLocations(null, 'tertiary')
      interventions_tertiary
        ? this.interventionsLocations(interventions_tertiary, 'tertiary')
        : this.interventionsLocations(null, 'tertiary')

      notifications_tertiary
        ? this.notificationsLocations(notifications_tertiary, 'tertiary')
        : this.notificationsLocations(null, 'tertiary')
      geoFence_tertiary
        ? this.geoFenceLocations(geoFence_tertiary, 'tertiary')
        : this.geoFenceLocations(null, 'tertiary')
    },
    //------------FIND INDEXES FOR SOLID AND DOTTED LINES----------
    findIndexes(data) {
      let lines = data ? data.line : ''
      let lineType = {
        firstLineType: '',
        secondLineType: '',
        thirdLineType: '',
      }
      lineType.firstLineType = lines[0] ? lines[0].type : null
      lineType.secondLineType = lines[1] ? lines[1].type : null
      lineType.thirdLineType = lines[2] ? lines[2].type : null
      return lineType
    },
    //--------SET SOLID LINES DATA------------------------------
    setSolidLineData(response, index, tag) {
      if (!response) {
        return
      }
      let solidLine = response
        ? response.line
          ? response.line[index]
            ? response.line[index].coos
            : ''
          : ''
        : ''
      let color = response
        ? response.line
          ? response.line[index]
            ? response.line[index].color
            : ''
          : ''
        : ''

      if (tag == 'primary') {
        this.solidLineColor_primary = color
      }
      if (tag == 'secondary') {
        this.solidLineColor_secondary = color
      }
      if (tag == 'tertiary') {
        this.solidLineColor_tertiary = color
      }
      return solidLine
    },
    //--------SET SECOND SOLID LINES DATA------------------------
    setSecondSolidLineData(response, index, tag) {
      let solidLineSecond = response
        ? response.line
          ? response.line[index]
            ? response.line[index].coos
            : ''
          : ''
        : ''
      let color = response
        ? response.line
          ? response.line[index]
            ? response.line[index].color
            : ''
          : ''
        : ''

      if (tag == 'primary') {
        this.solidLineSecondColor_primary = color
      }
      if (tag == 'secondary') {
        this.solidLineSecondColor_secondary = color
      }
      if (tag == 'tertiary') {
        this.solidLineSecondColor_tertiary = color
      }
      return solidLineSecond
    },
    //--------SET DOTTED LINES DATA-------------------------------
    setDottedLineData(response, index, tag) {
      let dottedLine = response
        ? response.line
          ? response.line[index]
            ? response.line[index].coos
            : ''
          : ''
        : ''
      let color = response
        ? response.line
          ? response.line[index]
            ? response.line[index].color
            : ''
          : ''
        : ''
      if (tag == 'primary') {
        this.dottedLineColor_primary = color
      }
      if (tag == 'secondary') {
        this.dottedLineColor_secondary = color
      }
      if (tag == 'tertiary') {
        this.dottedLineColor_tertiary = color
      }
      return dottedLine
    },
    //--------CHECK FIRST LINE TYPE------------------------------
    checkFirstLineType(data) {
      let type = data
        ? data.line
          ? data.line[0]
            ? data.line[0].type
            : ''
          : ''
        : ''
      return type
    },
    //--------CHECK SECOND LINE TYPE-------------------------------------
    checkSecondLineType(data) {
      let type = data
        ? data.line
          ? data.line[1]
            ? data.line[1].type
            : ''
          : ''
        : ''
      return type
    },
    //--------CHECK THIRD LINE TYPE-------------------------------------
    checkThirdLineType(data) {
      let type = data
        ? data.line
          ? data.line[2]
            ? data.line[2].type
            : ''
          : ''
        : ''
      return type
    },
    //--------Add CHECKIN LOCTION ON THE MAP----------------------
    checkInLocations(data, line) {
      if (!data) {
        return
      }
      return;
      if (line == 'primary') {
        this.checkIns_primary = data.map((item) => {
          let checkInMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          checkInMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            checkInMarker,
          }
          return newItem
        })
      }
      if (line == 'secondary') {
        this.checkIns_secondary = data.map((item) => {
          let checkInMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          checkInMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            checkInMarker,
          }
          return newItem
        })
      }
      if (line == 'tertiary') {
        this.checkIns_tertiary = data.map((item) => {
          let checkInMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          checkInMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            checkInMarker,
          }
          return newItem
        })
      }
    },
    //--------Add INTERVENTIONS LOCTION ON THE MAP----------------------
    interventionsLocations(data, line) {
      if (!data) {
        return
      }
      return;
      if (line == 'primary') {
        this.interventions = data.map((item) => {
          let interventionMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          interventionMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            interventionMarker,
          }
          return newItem
        })
      }
      // console.log("interventions",   this.interventions = await data.map(item))

      if (line == 'secondary') {
        this.interventions_secondary = data.map((item) => {
          let interventionMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          interventionMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            interventionMarker,
          }
          return newItem
        })
      }
      if (line == 'tertiary') {
        this.interventions_tertiary = data.map((item) => {
          let interventionMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          interventionMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            interventionMarker,
          }
          return newItem
        })
      }
    },

    //--------Add NOTIFICATION LOCTION ON THE MAP----------------------
    notificationsLocations(data, line) {
      if (!data) {
        return
      }
      if (line == 'primary') {
        this.notifications = data.map((item) => {
          let notificationMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          notificationMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            notificationMarker,
          }
          return newItem
        })
      }

      if (line == 'secondary') {
        this.notifications_secondary = data.map((item) => {
          let notificationMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          notificationMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            notificationMarker,
          }
          return newItem
        })
      }
      if (line == 'tertiary') {
        this.notifications_tertiary = data.map((item) => {
          let notificationMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          notificationMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            notificationMarker,
          }
          return newItem
        })
      }
    },
    //--------Add GEOFENCE LOCTION ON THE MAP----------------------
    geoFenceLocations(data, line) {
      if (!data) {
        return
      }
      if (line == 'primary') {
        this.geoFence_primary = data.map((item) => {
          let geoFenceMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          geoFenceMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            geoFenceMarker,
          }
          return newItem
        })
      }
      if (line == 'secondary') {
        this.geoFence_secondary = data.map((item) => {
          let geoFenceMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          geoFenceMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            geoFenceMarker,
          }
          return newItem
        })
      }
      if (line == 'tertiary') {
        this.geoFence_tertiary = data.map((item) => {
          let geoFenceMarker = {}
          item.fixCoordinates = [item.fixCoordinates[1], item.fixCoordinates[0]]
          geoFenceMarker = {
            lat: item.fixCoordinates[0],
            lng: item.fixCoordinates[1],
          }
          let newItem = {
            ...item,
            geoFenceMarker,
          }
          return newItem
        })
      }
    },
    //--------Add LOCTION POINTS ON THE MAP----------------------
    locationPoints(locations, line) {
      if (locations) {
        if (line === 'primary') {
          this.trackMapLocations_primary = locations.map((item) => {
            item.fixCoordinates = [
              item.fixCoordinates[1],
              item.fixCoordinates[0],
            ]
            return item
          })
        }
        if (line === 'secondary') {
          this.trackMapLocations_secondary = locations.map((item) => {
            item.fixCoordinates = [
              item.fixCoordinates[1],
              item.fixCoordinates[0],
            ]
            return item
          })
        }
        if (line === 'tertiary') {
          this.trackMapLocations_tertiary = locations.map((item) => {
            item.fixCoordinates = [
              item.fixCoordinates[1],
              item.fixCoordinates[0],
            ]
            return item
          })
        }
      }
    },
    //--------DRAW SOLID LINES ON THE MAP----------------------
    solidLine(lines, tag) {
      let lat
      let long
      let result
      if (lines) {
        result = lines[0].map((item) => {
          let val = item
          let newItem = String(val).split(',')
          lat = parseFloat(newItem[0])
          long = parseFloat(newItem[1])
          item = [lat, long]
          return item
        })
        if (tag === 'primary') {
          this.trackMapLines_primary = [result]
        }
        if (tag === 'secondary') {
          this.trackMapLines_secondary = [result]
        }
        if (tag === 'tertiary') {
          this.trackMapLines_tertiary = [result]
        }
      }
    },
    //--------DRAW SECOND SOLID LINE ON THE MAP----------------------
    solidLineSecond(lines, tag) {
      let lat
      let long
      let result
      if (lines) {
        result = lines[0].map((item) => {
          let val = item
          let newItem = String(val).split(',')
          lat = parseFloat(newItem[0])
          long = parseFloat(newItem[1])
          item = [lat, long]
          return item
        })
        if (tag == 'primary') {
          this.trackMapSecondSolidLine = [result]
        }
        if (tag == 'secondary') {
          this.trackMapSecondSolidLine_secondary = [result]
        }
        if (tag == 'tertiary') {
          this.trackMapSecondSolidLine_tertiary = [result]
        }
      }
    },
    //--------DRAW DOTTED LINES ON THE MAP----------------------
    dottedLine(lines, tag) {
      let lat
      let long
      let result
      if (lines) {
        result = lines[0].map((item) => {
          let val = item
          let newItem = String(val).split(',')
          lat = parseFloat(newItem[0])
          long = parseFloat(newItem[1])
          item = [lat, long]
          return item
        })
        // this.trackMapDottedLines=[this.trackMapDottedLines]
        if (tag == 'primary') {
          this.trackMapDottedLines = [result]
        }
        if (tag == 'secondary') {
          this.trackMapDottedLines_secondary = [result]
        }
        if (tag == 'tertiary') {
          this.trackMapDottedLines_tertiary = [result]
        }
      }
    },
    //------------------LOCATION DOTS ON THE MAP-------------------
    dotIcon(color) {
      this.geoFenceIcon(color)
      let icon = divIcon({
        className: 'custom-div-icon',
        html: this.getImage(`background-color:${color}`),
      })
      return icon
    },
    //-----------------CHECKIN ICON-------------------
    checkInIcon() {
      return divIcon({
        className: 'checkin-icon ',
        html: `<div  class"custom-markers">
                  <div style="position: absolute; right: -4px; top: -4px; background-color: #89BF40; width: 10px; height: 10px; border-radius: 50%;"></div>
                  <img src="${require('../../../assests/icons/note-icon.svg')}" class="intervention-icon"  alt="icon">
                  <span class="text">CheckIn</span>
                </div>`,
      })
    },
    //-----------------Projected ICON-------------------
    projectedIcon() {
      return divIcon({
        className: 'checkin-icon projected',
        html: `<div  class"custom-markers"><img src="${require('../../../assests/icons/projected_yellow.svg')}" class="intervention-icon"  alt="icon">
            <span class="text">Projected Fix</span></div>`,
      })
    },
    //-----------------Projected ICON-------------------
    problemIcon() {
      return divIcon({
        className: 'checkin-icon problem',
        html: `<div  class"custom-markers"><img src="${require('../../../assests/icons/problem_yellow.svg')}" class="intervention-icon"  alt="icon">
            <span class="text">Problem Group</span></div>`,
      })
    },
    //-----------------INTERVENTION ICON--------------
    interventionIcon() {
      return divIcon({
        className: 'checkin-icon intervention-red',
        html: `<div  class"custom-markers">
                  <div style="position: absolute; right: -4px; top: -4px; background-color: #E93939; width: 10px; height: 10px; border-radius: 50%;"></div>
                  <img src="${require('../../../assests/icons/note-icon.svg')}" class="intervention-icon"  alt="icon">
                  <span class="text">Intervention</span>
                </div>`,
      })


      // return divIcon({
      //   className: '',
      //   html: `<div><img src="${require('../../../assests/icons/location-marker.png')}" style="height:50px;width:50px;" class=""  alt="icon">
      //       </div>`,
      // })
    },

    notificationIcon() {
      return divIcon({
        className: 'checkin-icon intervention-red',
        html: `<div  class"custom-markers"><img src="${require('../../../assests/icons/message_icon.svg')}" class="intervention-icon"  alt="icon">
            <span class="text">Notifications</span></div>`,
      })
    },


    //----------------GEOFENCE ICON---------------------
    geoFenceIcon() {
      const color = this.roundColorData
      // Create a style element
      return divIcon({
        className: 'checkin-icon geofenceDisplay',
        html: `<div class="custom-markers" data-color="${color}">
                 <img src="${require('../../../assests/icons/geofence_icon.png')}" class="intervention-icon" alt="icon">
                 <span class="text">Geofence Breach</span>
               </div>`,
      })
    },
    applyHoverEffect() {
      this.$nextTick(() => {
        document.querySelectorAll('.custom-markers').forEach((marker) => {
          marker.addEventListener('mouseover', function () {
            const color = marker.getAttribute('data-color')
            marker.style.setProperty('--hover-color', this.roundColorData)
          })
        })
      })
    },
    //---------------FIX INFORMATION MARKER--------------
    fixInformationMarkerIcon() {
      console.log("fixInformationMarkerIcon")
      // let fixInfoHtml = document.getElementById('fixInfo')
      // fixInfoHtml = fixInfoHtml.innerHTML
      // return divIcon({
      //   className: 'FixInfoDisplay',
      //   html: fixInfoHtml,
      // })
    },
    img() {
      return iconImg
    },
    //--------------OPEN GeofenceBreach DETAILS WIDGET--------------------
    async openGeofenceBreachDetails(location, line) {
      this.openedGeoFence = location.id
      if (line === 'primary') {
        this.openWidget = 'GeofenceBreach'
      }
      if (line === 'secondary') {
        this.openWidget = 'GeofenceBreach_secondary'
      }
      if (line === 'tertiary') {
        this.openWidget = 'GeofenceBreach_tertiary'
      }
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/geofenceBreach/${location.id}`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        this.geofenceBreachData = response;
        this.$store.dispatch('trackMap/setGeofenceBreachData', response);
      } catch (error) {
        console.error("FAILED GEOFENCE BREACH REQUEST", error)
      }
      //await this.$store.dispatch('trackMap/getGeoFenceData', location.id)
    },
    //-------------OPEN INTERVENTION DETAILS WIDGET------------------
    async openInterventionDetails(location, line) {
      this.openedIntervention = location.id
      if (line === 'primary') {
        this.openWidget = 'intervention'
      }
      if (line === 'secondary') {
        this.openWidget = 'intervention_secondary'
      }
      if (line === 'tertiary') {
        this.openWidget = 'intervention_tertiary'
      }
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/marshalNote/${location.id}`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        if (response.type === 'intervention') {
          this.$store.dispatch('trackMap/setInterventionsData', response);
        } else if (response.type === 'check-in') {
          this.$store.dispatch('trackMap/setCheckInData', response);
        }
      } catch (error) {
        console.error("FAILED CHECKIN REQUEST", error)
      }
      // await this.$store.dispatch('trackMap/getMarshalNoteById', location.id)
    },

    //-------------OPEN NOTIFICATION DETAILS WIDGET------------------
    async openNotificationDetails(location, line) {
      this.openedNotification = location.id
      if (line === 'primary') {
        this.openWidget = 'notification'
      }
      if (line === 'secondary') {
        this.openWidget = 'notification_secondary'
      }
      if (line === 'tertiary') {
        this.openWidget = 'notification_tertiary'
      }
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/message/${location.id}`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        this.$store.dispatch('trackMap/setMessageData', response);
      } catch (error) {
        console.error("FAILED NOTIFICATION REQUEST", error)
      }
      // await this.$store.dispatch('trackMap/getMessageById', location.id)
    },

    //-------------OPEN CHECKIN DETAILS-----------------
    async openCheckInDetails(location, line) {
      this.openedCheckIn = location.id
      if (line === 'primary') {
        this.openWidget = 'checkin'
      }
      if (line === 'secondary') {
        this.openWidget = 'checkin_secondary'
      }
      if (line === 'tertiary') {
        this.openWidget = 'checkin_tertiary'
      }
      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/marshalNote/${location.id}`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        if (response.type === 'intervention') {
          this.$store.dispatch('trackMap/setInterventionsData', response);
        } else if (response.type === 'check-in') {
          this.$store.dispatch('trackMap/setCheckInData', response);
        }
      } catch (error) {
        console.error("FAILED CHECKIN REQUEST", error)
      }
       // await this.$store.dispatch('trackMap/getMarshalNoteById', location.id)
    },
    //--------------OPEN FIXInformation DETAILS WIDGET---------------
    async openFixInformationDetails(location, line) {
      this.isLoading = true
      let fixId = location.fix
      let roundId
      if (line === 'primary') {
        roundId = this.trackMapDataPrimary.id
      } else if (line === 'secondary') {
        roundId = this.trackMapDataSecondary.id
      } else if (line === 'tertiary') {
        roundId = this.trackMapDataTertiary.id
      }

      try {
        const response = await this.$axios.$get(
          `${this.getHost}/shared/fixes/${roundId}/${fixId}`,
          {
            headers: { UserToken: `${this.getToken}` },
          }
        )
        console.log("debug-response", response, location)
        this.fixInfoData = response;
        this.fixInfoData['location'] = location;
        //this.$store.dispatch('trackMap/setFixInformation', response);

        this.openWidget = 'FixInformation'
        this.fixInfoCoordinates(location.fixCoordinates)
      } catch (error) {
        console.error("FAILED REQUEST! FIX INFO", error)
      }

      //this.$forceUpdate()
      this.isLoading = false
    },
    //------------BATTERY COLORS-----------------
    customColorMethod(percentage) {
      if (percentage < 30) {
        return '#909399'
      } else if (percentage < 70) {
        return '#89BF40'
      } else {
        return '#67c23a'
      }
    },
    //------------CLOSE WIDGETS--------------
    closeWidgets() {
      this.openWidget = ''
    },
  },
}
</script>

<style>
.trackmap .leaflet-marker-icon.leaflet-interactive {
  /* margin-left: 0px !important; */
  margin-top: -10px !important;
}

.fixinfo-loader {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.checkin-popup {
  background-color: red !important;
}

.round-events-row {
  color: #f0eded !important;
  padding: 10px 0 0 0;
}

.round-events-row span {
  border: 2px solid #f0eded;
  padding: 5px 7px;
}

/* .custom-div-icon {
  z-index: -2 !important;
} */
#fixInfo {
  display: none;
}

.custom-markers:hover::before {
  content: '';
  position: absolute;
  right: 0;
  border-radius: 50%;
  width: 10px;
  height: 10px;
  background-color: var(--hover-color) !important;
  margin-right: -4px;
  margin-top: -4px;
}

.checkin-icon {
  height: 45px !important;
  width: 50px !important;
  background-color: #353535 !important;
  border: 1px solid white !important;
  border-radius: 5px !important;
  border-bottom-left-radius: 0px !important;
  border-bottom: 0px !important;
  border-left: 0px !important;
  z-index: 1000 !important;
  margin-left: 0px !important;
  margin-top: -38px !important;
}

.trackmap .leaflet-marker-icon.checkin-icon {
  margin-top: -65px !important;
}

.checkin-icon {
  z-index: -1 !important;
}

.custom-div-icon {
  z-index: -2000 !important;
}

.checkin-icon .custom-markers {
  height: -webkit-fill-available !important;
}

.checkin-icon:hover::before {
  content: '';
  position: absolute;
  right: 0;
  border-radius: 50%;
  width: 10px;
  height: 10px;
  background-color: var(--hover-color) !important;
  margin-right: -4px;
  margin-top: -4px;
}
</style>
