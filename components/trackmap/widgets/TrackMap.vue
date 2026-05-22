<template>
  <div>
    <!-- FIX INFORMATION WIDGET -->
    <div ref="fixInfo" id="fixInfo" class="fix-info">
      <div
        class="fix-information-widget bar-main widget-container"
          :style="`
          margin-top: 0px !important;
          position: absolute;
          top:  ${roundEvents && roundEvents.type ? '-295px' : '-252px'};
          margin-left: 5px !important;
          height: ${roundEvents && roundEvents.type ? '280px' : '232px'} !important;
        `">
        <div class="settings-round-left">
          <p>Fix Information</p>
          <img src="~@/assests/icons/close.svg" :class="{ maparrow: collapse }" class="gap-arrow-widgets" />
        </div>
        <div class="fixinfo-loader" v-if="!isLoading">
          <img style="width: 160px; height: 160px;" src="~@/assests/icons/loading-green.svg" alt="" />
        </div>
        <div v-else>
          <template v-if="!collapse">
            <el-row :gutter="10" class="row-hole">
              <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                <div class="grid-content bg-purple start-info info-time"></div>
              </el-col>
            </el-row>
            <el-row :gutter="10" class="row-hole mt-1">
              <div class="time-hole fix-info">
                <el-col :xs="24" :sm="6" :md="6" :lg="6" :xl="6" class="">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center box-fix-check">
                    <div class="timeline-current">
                      <div class="round-main-boxes">
                        <div class="round-number-boxes">
                          <div class="round-box main-round-box-tag-fix" :class="{ 'circle-tag': !isCart }"
                            :style="`background:${roundColor} !important;`">
                            <span>{{ roundTag }}</span>
                          </div>
                        </div>
                        <span v-if="isApp" class="box-img-widgets" style="background-color: #313131 !important;">
                          <img src="@/assests/icons/phone.svg" alt="" />
                        </span>
                        <span v-if="isProjected" class="box-img-widgets" style="background-color: #313131 !important;">
                          <img src="@/assests/icons/projected.svg" alt="" />
                        </span>
                        <span v-if="isProblem" class="box-img-widgets" style="background: #e93939;">
                          <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px;" alt="" />
                        </span>
                      </div>
                    </div>
                  </div>
                </el-col>
                <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8"
                  class="settings-round-information-row intervention-bubble">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                    <div class="timeline-current">
                      <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                      <p class="p-0 m-0">
                        {{ roundPace }}
                        <br />
                        <span>{{ paceStatus }}</span>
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
                        {{ roundPlayTime }}
                        <br />
                        <span>Play Time</span>
                      </p>
                    </div>
                  </div>
                </el-col>
              </div>
            </el-row>

            <el-row :gutter="10" class="row-hole mt-2">
              <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                <div class="grid-content bg-purple start-info info-time-trackmap">
                  <p>Time:</p>
                  <p class="trackmap-fix-location">Location:</p>
                </div>
              </el-col>
              <div class="time-hole daily-info time">
                <el-col :xs="10" :sm="10" :md="10" :lg="10" :xl="10"
                  class="settings-round-information-row intervention-bubble">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                    <div class="timeline-current">
                      <p class="p-0 m-0">
                        <img class="" src="~@/assests/icons/watch.svg" alt="" />
                        <span class="ms-2">{{ roundTime }}</span>
                      </p>
                    </div>
                  </div>
                </el-col>
                <el-col :xs="12" :sm="12" :md="12" :lg="12" :xl="12"
                  class="settings-round-information-row intervention-bubble">
                  <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                    <div class="timeline-current">
                      <p class="p-0 m-0">
                        <img class="" src="~@/assests/icons/locationbarchart.svg" alt="" />
                        <span class="ms-2">{{ section }}</span>
                      </p>
                    </div>
                  </div>
                </el-col>
              </div>
            </el-row>

            <el-row v-if="roundEvents && roundEvents.type" :gutter="10" class="row-hole mt-2">
              <div class="round-events-row">
                {{ roundEvents.type }}
                <span
                  v-for="tag in roundEvents.tags"
                  @click="openTagDetails(tag._id)"
                  :style="`background-color: ${roundEvents.colour};`"
                  :key="tag._id"
                  class="ms-2"
                  id="tag-round-button"
                  :data="tag._id"
                  data-clickable="true"
                >
                  {{ tag.tag }}
                </span>
              </div>
            </el-row>

            <el-row :gutter="10" class="row-hole">
              <div class="text-end">
                <div class="text-center line-round-infor-fixinfo">
                  <!-- <img src="~@/assests/icons/line-round-info.svg" alt=""> -->
                </div>
                <div class="d-flex progress-bar-device">
                  <el-progress :percentage="batteryPercentage"
                    :color="customColorMethod(batteryPercentage)"></el-progress>
                  <img src="~@/assests/icons/battery-icon.svg" alt="" />
                </div>
              </div>
            </el-row>
          </template>
        </div>
        <div class="bottom-cone-fixInfo"></div>
      </div>
      <!--  Fix Information Widget  Ends -->
    </div>

    <PaceDisruptorInfo 
      :isPaceDisruptorLoading="isPaceDisruptorLoading"
      :collapsePaceDisruptor="collapsePaceDisruptor"
    />
    <!-- <div style="height:400px" class="pt-5 mt-4">
      <Message />
    </div> -->

    <l-map class="trackmap" id="trackmap" v-if="isMapLoaded" :options="{
      preferCanvas: true,
      zoom: zoom,
      zoomSnap: zoomSnap,
      maxZoom: maxZoom,
      minZoom: minZoom,
      zoomControl: false,
    }" ref="map" :center="center" :bounds="bounds" @click="onMapClick($event)" @ready="onMapReady" style="
        height: 100%;
        width: 100%;
        position: fixed;
        background-color: #22222230;
      ">
      <l-image-overlay :url="mapUrl" :className="'leaflet-image-map-size'" :bounds="mapBounds" />
      <template v-if="showFlags">
        <l-image-overlay style="background-color: red !important;" :url="flagUrl"
          :className="'leaflet-image-flags-size'" :bounds="flagBounds" />
      </template>

      <!-- Plot the polygons -->
        <div v-if="showGeofences">
        <l-polygon v-for="(geofenceCoordinates, index) in showGeofences" :key="index"
          :lat-lngs="geofenceCoordinates.coordinates" :color="geofenceCoordinates.color"
          :fillColor="geofenceCoordinates.color" :weight="2" :opacity="1.0" />
      </div>
      <l-polygon v-for="(coordinates, index) in sectionCoordinates" :key="index" :lat-lngs="coordinates"
        :color="'#FCD6A4'" :weight="2" :opacity="1.0" />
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

      <template v-if="getRoundId != ''">
        <!-- ///////PRIMARY LINE/////////// -->
        <template v-if="this.getTrackmapSwitch.primary">
          <!-------Location Dots on the map---------->
          <template v-for="(location, index) in getPrimaryLocations">
            <l-marker :key="'primary-' +  index" v-if="location.fixCoordinates[0] != undefined" :lat-lng="location.fixCoordinates"
              :icon="dotIcon(location.locationColor)" @click="openFixInformationDetails(location, 'primary')"
              className="trackmap" />
            <l-marker :key="'primary-projected-' + index" v-if="location.isProjected" :lat-lng="location.fixCoordinates"
              :icon="projectedIcon()" />
            <!-- <l-marker :key="'primary-problem-' + index" v-if="location.isProblem && location.fix !== openedPaceDisruptorId"
              :lat-lng="location.fixCoordinates" :icon="paceDisruptorIcon(location, 'primary')" /> -->
          </template>
          <!-- -----Solid Polyline------------->
          <template v-for="(item, index) in trackMapLines">
            <l-polyline :lat-lngs="item" :key="index" :color="solidLineColor_primary" weight="4"></l-polyline>
          </template>
          <!-- -----Second Solid Polyline------------->
          <template v-for="(item, index) in trackMapSecondSolidLine">
            <l-polyline :lat-lngs="item" :key="index" :color="solidLineSecondColor_primary" weight="4"></l-polyline>
          </template>
          <!-- -----Dotted line------------->
          <template v-for="(item, index) in trackMapDottedLines">
            <l-polyline :lat-lngs="item" :key="index" :color="dottedLineColor_primary" weight="3" dashArray="3,8"
              dashOffset="0" :stroke="true"></l-polyline>
          </template>
          <!-- PRIMARY LINE WIDGETS -->
          <!-------Checkins Breach on the map---------->
          <template v-for="(location, index) in checkIns">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="checkInIcon()"
              @click="openCheckInDetails(location, 'primary')" />
          </template>
          <!-------Interventions on the map---------->
          <template v-for="(location, index) in interventions">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="interventionIcon()"
              @click="openInterventionDetails(location, 'primary')" />
          </template>
          <!-------Pace Disruptors on the map---------->
          <template v-for="(location, index) in paceDisruptors">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="paceDisruptorIcon(location, 'primary')" />
          </template>
          <!-------Notifications on the map---------->

          <template v-for="(location, index) in notifications">
            <l-marker :key="'notification-' + index" :lat-lng="location.fixCoordinates" :icon="notificationIcon()"
              @click="openNotificationDetails(location, 'primary')" />
          </template>

          <!-------GeoFence on the map---------->
          <template v-for="(location, index) in geoFence">
            <l-marker :lat-lng="location.fixCoordinates" :key="index" :icon="geoFenceIcon()"
              @click="openGeofenceBreachDetails(location, 'primary')" />
          </template>
          <!------- GEOFENCE BREACH WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in geoFence">
            <custom-marker :key="index" :marker="location.geoFenceMarker">
              <template v-if="openedGeoFence == location.id">
                <GeofenceBreach v-if="openWidget == 'GeofenceBreach'" />
              </template>
            </custom-marker>
          </template>
          <!------- CHECKIN WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in checkIns">
            <custom-marker :key="index" :marker="location.checkInMarker">
              <template v-if="openedCheckIn == location.id">
                <CheckIn :key="index" :id="index" ref="checkin" v-if="openWidget == 'checkin'" />
              </template>
            </custom-marker>
          </template>


          <!------- Interventions WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in interventions">
            <custom-marker :id="index" :key="index" :marker="location.interventionMarker">
              <template v-if="openedIntervention == location.id">
                <Intervention v-if="openWidget == 'intervention'" />
              </template>
            </custom-marker>
          </template>
          <!------- notifications WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in notifications">
            <custom-marker :id="index" :key="index" :marker="location.notificationMarker">
              <template v-if="openedNotification == location.id">
                <Message v-if="openWidget == 'notification'" />
              </template>
            </custom-marker>
          </template>
          <!------- MESSAGE WIDGET ON THE MAP ---------->
          <!-- <template v-for="(location, index) in notifications">
            <custom-marker :id="index">
              <template v-if="openedIntervention == location.id">
                <Intervention v-if="openWidget == 'message'" />
              </template>
            </custom-marker>
          </template> -->
          <!-- END PRIMARY LINE WIDGETS -->
        </template>
        <!-- ///////END PRIMARY LINE////////////// -->

        <!-- ///////SECONDARY LINE/////////// -->
        <template v-if="this.getTrackmapSwitch.secondary">
          <!-------Secondary Line Location Dots on the map---------->
          <template v-for="(locationSecondary, index) in trackMapLocations_secondary">
            <l-marker :key="index" v-if="locationSecondary.fixCoordinates[0] != undefined" opacity="0.7"
              :lat-lng="locationSecondary.fixCoordinates" :icon="dotIcon(locationSecondary.locationColor)"
              @click="openFixInformationDetails(locationSecondary, 'secondary')" className="trackmap" />
            <l-marker :key="index" v-if="locationSecondary.isProjected" :lat-lng="locationSecondary.fixCoordinates"
              :icon="projectedIcon()" />       
          </template>

          <template v-for="(location, index) in paceDisruptorsSecondary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="paceDisruptorIcon(location, 'secondary')" />
          </template>

          <!-- -----First Solid Polyline Secondary------------->
          <template v-for="(itemData, index) in trackMapLines_secondary">
            <l-polyline :key="index" :lat-lngs="itemData" opacity="0.5" :color="solidLineColor_secondary"
              weight="3"></l-polyline>
          </template>

          <!-- -----Second Solid Polyline Secondary------------->
          <template v-for="(item, index) in trackMapSecondSolidLine_secondary">
            <l-polyline :lat-lngs="item" :key="index" opacity="0.5" :color="solidLineSecondColor_secondary"
              weight="3"></l-polyline>
          </template>

          <!-- -----Dotted line Secondary------------->
          <template v-for="(item, index) in trackMapDottedLines_secondary">
            <l-polyline :lat-lngs="item" :key="index" opacity="0.5" :color="dottedLineColor_secondary" weight="3"
              dashArray="2,8" dashOffset="0" :stroke="true"></l-polyline>
          </template>

          <!-- SECONDARY LINE WIDGETS -->
          <!-------Checkins Breach on the map---------->
          <template v-for="(location, index) in checkIns_secondary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="checkInIcon()"
              @click="openCheckInDetails(location, 'secondary')" />
          </template>
          <!-------Interventions on the map---------->
          <template v-for="(location, index) in interventions_secondary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="interventionIcon()"
              @click="openInterventionDetails(location, 'secondary')" />
          </template>

          <!-------Notifications on the map---------->
          <template v-for="(location, index) in notifications_secondary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="notificationIcon()"
              @click="openNotificationDetails(location, 'secondary')" />
          </template>

          <!-------GeoFence on the map---------->
          <template v-for="(location, index) in geoFence_secondary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="geoFenceIcon()"
              @click="openGeofenceBreachDetails(location, 'secondary')" />
          </template>
          <!------- GEOFENCE BREACH WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in geoFence_secondary">
            <custom-marker :key="index" :marker="location.geoFenceMarker">
              <template v-if="openedGeoFence == location.id">
                <GeofenceBreach v-if="openWidget == 'GeofenceBreach_secondary'" />
              </template>
            </custom-marker>
          </template>
          <!------- CHECKIN WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in checkIns_secondary">
            <custom-marker :key="index" :marker="location.checkInMarker">
              <template v-if="openedCheckIn == location.id">
                <CheckIn ref="checkin_secondary" v-if="openWidget == 'checkin_secondary'" />
              </template>
            </custom-marker>
          </template>
          <!------- INTERVENTION WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in interventions_secondary">
            <custom-marker :key="index" :id="index" :marker="location.interventionMarker">
              <template v-if="openedIntervention == location.id">
                <Intervention v-if="openWidget == 'intervention_secondary'" />
              </template>
            </custom-marker>
          </template>

          <!------- Notification WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in notifications_secondary">
            <custom-marker :key="index" :id="index" :marker="location.notificationMarker">
              <template v-if="openedNotification == location.id">
                <Message v-if="openWidget == 'notification_secondary'" />
              </template>
            </custom-marker>
          </template>
          <!-- END SECONDARY LINE WIDGETS -->
        </template>
        <!-- ///////END SECONDARY LINE////////////// -->

        <!-- ///////TERTIARY LINE/////////// -->
        <template v-if="this.getTrackmapSwitch.tertiary">
          <!-------Tertiary Line Location Dots on the map---------->
          <template v-for="(itemTertiary, index) in trackMapLocations_tertiary">
            <l-marker :key="index" v-if="itemTertiary.fixCoordinates[0] != undefined" opacity="0.7"
              :lat-lng="itemTertiary.fixCoordinates" :icon="dotIcon(itemTertiary.locationColor)"
              @click="openFixInformationDetails(itemTertiary, 'tertiary')" className="trackmap" />
            <l-marker :key="index" v-if="itemTertiary.isProjected" :lat-lng="itemTertiary.fixCoordinates"
              :icon="projectedIcon()" />
          </template>

          <template v-for="(location, index) in paceDisruptorsTertiary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="paceDisruptorIcon(location, 'tertiary')" />
          </template>

          <!-- -----First Solid Polyline------------->
          <template v-for="(itemData, index) in trackMapLines_tertiary">
            <l-polyline :key="index" :lat-lngs="itemData" opacity="0.5" :color="solidLineColor_tertiary"
              weight="3"></l-polyline>
          </template>

          <!-- -----Second Solid Polyline Tertiary------------->
          <template v-for="(item, index) in trackMapSecondSolidLine_tertiary">
            <l-polyline :key="index" :lat-lngs="item" opacity="0.5" :color="solidLineSecondColor_tertiary"
              weight="3"></l-polyline>
          </template>

          <!-- -----Dotted line Tertiary------------->
          <template v-for="(item, index) in trackMapDottedLines_tertiary">
            <l-polyline :lat-lngs="item" :key="index" opacity="0.5" :color="dottedLineColor_tertiary" weight="3"
              dashArray="2,8" dashOffset="0" :stroke="true"></l-polyline>
          </template>

          <!-- Tertiary LINE WIDGETS -->

          <!-------Checkins Breach on the map---------->
          <template v-for="(location, index) in checkIns_tertiary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="checkInIcon()"
              @click="openCheckInDetails(location, 'tertiary')" />
          </template>
          <!-------Interventions on the map---------->
          <template v-for="(location, index) in interventions_tertiary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="interventionIcon()"
              @click="openInterventionDetails(location, 'tertiary')" />
          </template>

          <!-------Notification on the map---------->
          <template v-for="(location, index) in notifications_tertiary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="notificationIcon()"
              @click="openNotificationDetails(location, 'tertiary')" />
          </template>
          <!-------GeoFence on the map---------->
          <template v-for="(location, index) in geoFence_tertiary">
            <l-marker :key="index" :lat-lng="location.fixCoordinates" :icon="geoFenceIcon()"
              @click="openGeofenceBreachDetails(location, 'tertiary')" />
          </template>
          <!------- GEOFENCE BREACH WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in geoFence_tertiary">
            <custom-marker :key="index" :marker="location.geoFenceMarker">
              <template v-if="openedGeoFence == location.id">
                <GeofenceBreach v-if="openWidget == 'GeofenceBreach_tertiary'" />
              </template>
            </custom-marker>
          </template>
          <!------- CHECKIN WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in checkIns_tertiary">
            <custom-marker :key="index" :marker="location.checkInMarker">
              <template v-if="openedCheckIn == location.id">
                <CheckIn ref="checkin_tertiary" v-if="openWidget == 'checkin_tertiary'" />
              </template>
            </custom-marker>
          </template>
          <!------- INTERVENTION WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in interventions_tertiary">
            <custom-marker :key="index" :marker="location.interventionMarker">
              <template v-if="openedIntervention == location.id">
                <Intervention v-if="openWidget == 'intervention_tertiary'" />
              </template>
            </custom-marker>
          </template>

          <!------- Notifications WIDGET ON THE MAP ---------->
          <template v-for="(location, index) in notifications_tertiary">
            <custom-marker :key="index" :marker="location.notificationMarker">
              <template v-if="openedNotification == location.id">
                <Message v-if="openWidget == 'notification_tertiary'" />
              </template>
            </custom-marker>
          </template>
          <!-- END Tertiary LINE WIDGETS -->
        </template>
        <!-- ///////END TERTIARY LINE////////////// -->

        <!------- FIX INFORMATION WIDGET ON THE MAP ---------->
        <template v-if="openWidget == 'FixInformation'">
          <l-marker :lat-lng="fixInformationMarker" :icon="fixInformationMarkerIcon()"></l-marker>
        </template>
        <!------- PACE DISRUPTOR INFORMATION WIDGET ON THE MAP ---------->
        <template v-if="openWidget == 'PaceDisruptorInformation'">
          <l-marker :lat-lng="paceDisruptorInformationMarker" :icon="paceDisruptorInformationMarkerIcon()"></l-marker>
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
import { mapActions, mapMutations, mapGetters } from 'vuex'
import VueToastify from 'vue-toastify'
import '../../../assests/css/trackmap.css'
import iconImg from '../../../assests/icons/geofence_icon.png'
import GeofenceBreach from '../widgets/GeofenceBreach.vue'
import Interaction from '../widgets/Interaction.vue'
import Message from '../widgets/Message.vue'

import Intervention from '../widgets/Intervention.vue'
import CheckIn from '../widgets/Checkin.vue'
import { ref } from 'vue'
import CustomMarker from 'vue-leaflet-custom-marker'
import PaceDisruptorInfo from './PaceDisruptorInfo.vue'

export default {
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
    PaceDisruptorInfo
  },
  data() {
    return {
      isLoading: false,
      openedGeoFence: '',
      openedCheckIn: '',
      openedIntervention: '',
      openedNotification: '',
      openedPaceDisruptorId: '',
      collapse: false,
      fixInformation: true,
      fixInfoCheck: false,
      mainTrackMapResponse: '',
      bounds: '',
      collapsePaceDisruptor: false,
      isPaceDisruptorLoading: false,
      paceDisruptorInformationMarker: {
        lat: '',
        lng: '',
      },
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
      trackMapData: [],
      trackMapLines: [],
      trackMapDottedLines: [],
      trackMapSecondSolidLine: [],
      solidLineColor_primary: '',
      dottedLineColor_primary: '',
      solidLineSecondColor_primary: '',
      checkIns: [],
      interventions: [],
      notifications: [],
      geoFence: [],
      fixInfo: [],
      paceDisruptors: [],
      paceDisruptorsSecondary: [],
      paceDisruptorsTertiary: [],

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
      crs: CRS.Simple, // display on dashboard properly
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
        showSuperintendant: true,
      },
    }
  },
  watch: {
    getAllFlags: {
      deep: true,
      immediate: true,
      handler(newValue, oldValue) {
        this.flagsData = newValue
      },
    },
    getTrackmapSwitch : {
      immediate: true,
      handler() {
        this.openWidget = ''
      }
    },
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
    ...mapGetters("tagSideBar", ["getActiveInactiveRounds"]),
    ...mapGetters("trackMap", ["getInterventionsData", "getTrackmapSwitch", "getGeoFenceData", "getFixInformation"]),
    ...mapGetters('mapDashboard', ['getAllFlags', 'getShowZones','getGeofenceCoordinates']),

    showFlags() {
      if (this.flagsData) {
        return this.flagsData.showFlags
      }
    },

    showGeofences() {
      if (this.getGeofenceCoordinates) {
        return this.getGeofenceCoordinates;
      } else {
        return [];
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
          : ''
        : ''
    },
    roundEvents() {
      return this.getFixInformation
        ? this.getFixInformation.round
          ? this.getFixInformation.events
          : ''
        : ''
    },
    getPrimaryLocations() {
      return this.trackMapData
    },
  },

  async mounted() {
    await this.getNotification()
    await this.getMainTrackMap()
    await this.getMapDetails()
    await this.getTrackmapData()
    await this.applyHoverEffect()
  },
  beforeDestroy() {
    this.fixInfoCheck = true
  },
  methods: {
    ...mapActions('tagSideBar', ['index', 'store']),
    ...mapActions('trackMap', ['setTrackMapData']),
    ...mapMutations('tagSideBar', ['setRoundId']),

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

      const iconElement = e.originalEvent.target.id === 'pace-disruptor-icon'

      if (iconElement) {
        const itemData = JSON.parse(e.originalEvent.target.attributes['data-item']?.value);
        this.handlePaceDisruptorClick(itemData, itemData.line);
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

    async getMapDetails() {
      const payload = {
        url: '/dashboard/getBoundsMapAndFlags',
      }
      const response = await this.index(payload)
      if (response == 500) {
        return
      }
      if (
        response.data != null ||
        response.data != undefined ||
        response.data != ''
      ) {
        this.mapUrl = response.data.map
        this.flagUrl = response.data.flags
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
    formatLatLng(fixCoordinates) {
      let latLng = [fixCoordinates[1], fixCoordinates[0]]
      return latLng
    },
    //-------------OPEN THE TRACMAP SIDEBAR-------------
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

    //---------------GET TRACMAP DATA----------------
    async getTrackmapData() {
      let id = this.getRoundId
      let response
      let response_primary
      let response_secondary
      let response_tertiary
      let locations
      let locations_secondary
      let locations_tertiary
      //------primary----------
      let solidLine
      let dotteddLine
      let solidLineSecond
      let checkIns
      let interventions
      let notifications

      let geoFence
      //------secondary--------
      let solidLine_secondary
      let dotteddLine_secondary
      let solidLineSecond_secondary
      let checkIns_secondary
      let interventions_secondary
      let notifications_secondary
      let geoFence_secondary
      //-------tertiary---------
      let solidLine_tertiary
      let dotteddLine_tertiary
      let solidLineSecond_tertiary
      let checkIns_tertiary
      let interventions_tertiary
      let notifications_tertiary
      let geoFence_tertiary
      let paceDisruptors
      let paceDisruptorsSecondary
      let paceDisruptorsTertiary

      if (!id) {
        return
      }
      let roundID
      roundID = this.getRoundId
      response = this.mainTrackMapResponse
      //----------primary line---------
      // if(this.getTrackmapSwitch.primary){
      response_primary = response ? response[1] : ''
      let types_primary = this.findIndexes(response_primary)
      locations = response_primary ? response_primary.locations : ''
      checkIns = response_primary ? response_primary.checkins : ''
      interventions = response_primary ? response_primary.interventions : ''
      notifications = response_primary ? response_primary.notifications : ''
      paceDisruptors = response_primary ? response_primary.paceDisruprors : '';

      geoFence = response_primary ? response_primary.geofence : ''
      //------------FIRST LINES---------
      if (types_primary.firstLineType == 'solid') {
        solidLine = await this.setSolidLineData(response_primary, 0, 'primary')
      }
      if (types_primary.firstLineType == 'dotted') {
        dotteddLine = await this.setDottedLineData(
          response_primary,
          0,
          'primary',
        )
      }
      //-----------SECOND LINE---------
      if (
        types_primary.secondLineType == 'solid' &&
        solidLine.length == undefined
      ) {
        solidLine = await this.setSolidLineData(response_primary, 1, 'primary')
      } else if (
        types_primary.secondLineType == 'solid' &&
        solidLine.length != undefined
      ) {
        solidLineSecond = await this.setSecondSolidLineData(
          response_primary,
          1,
          'primary',
        )
      }
      if (types_primary.secondLineType == 'dotted') {
        dotteddLine = await this.setDottedLineData(
          response_primary,
          1,
          'primary',
        )
      }
      //-----------THIRD LINE----------
      if (types_primary.thirdLineType == 'solid') {
        solidLineSecond = await this.setSecondSolidLineData(
          response_primary,
          2,
          'primary',
        )
      }
      if (types_primary.thirdLineType == 'dotted') {
        dotteddLine = await this.setDottedLineData(
          response_primary,
          2,
          'primary',
        )
      }
      // }
      //----------secondary line---------
      response_secondary = response ? response[2] : ''
      paceDisruptorsSecondary = response_secondary ? response_secondary.paceDisruprors : '';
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
      if (types_secondary.firstLineType == 'solid') {
        solidLine_secondary = await this.setSolidLineData(
          response_secondary,
          0,
          'secondary',
        )
      }
      if (types_secondary.firstLineType == 'dotted') {
        dotteddLine_secondary = await this.setDottedLineData(
          response_secondary,
          0,
          'secondary',
        )
      }
      //----------SECOND LINE-----------
      if (
        types_secondary.secondLineType == 'solid' &&
        solidLine_secondary.length == undefined
      ) {
        solidLine_secondary = await this.setSolidLineData(
          response_secondary,
          1,
          'secondary',
        )
      } else if (
        types_secondary.secondLineType == 'solid' &&
        solidLine_secondary.length != undefined
      ) {
        solidLineSecond_secondary = await this.setSecondSolidLineData(
          response_secondary,
          1,
          'secondary',
        )
      }
      if (types_secondary.secondLineType == 'dotted') {
        dotteddLine_secondary = await this.setDottedLineData(
          response_secondary,
          1,
          'secondary',
        )
      }
      //---------THIRD LINE-----------
      if (types_secondary.thirdLineType == 'solid') {
        solidLineSecond_secondary = await this.setSecondSolidLineData(
          response_secondary,
          2,
          'secondary',
        )
      }
      if (types_secondary.thirdLineType == 'dotted') {
        dotteddLine_secondary = await this.setDottedLineData(
          response_secondary,
          2,
          'secondary',
        )
      }
      //----------tertiary line---------
      response_tertiary = response ? response[3] : ''
      let types_tertiary = this.findIndexes(response_tertiary)
      locations_tertiary = response_tertiary ? response_tertiary.locations : ''
      checkIns_tertiary = response_tertiary ? response_tertiary.checkins : ''
       paceDisruptorsTertiary = response_tertiary ? response_tertiary.paceDisruprors : '';
      interventions_tertiary = response_tertiary
        ? response_tertiary.interventions
        : ''
      notifications_tertiary = response_tertiary
        ? response_tertiary.notifications
        : ''
      geoFence_tertiary = response_tertiary ? response_tertiary.geofence : ''
      //---------FIRST LINES-----------
      if (types_tertiary.firstLineType == 'solid') {
        solidLine_tertiary = await this.setSolidLineData(
          response_tertiary,
          0,
          'tertiary',
        )
      }
      if (types_tertiary.firstLineType == 'dotted') {
        dotteddLine_tertiary = await this.setDottedLineData(
          response_tertiary,
          0,
          'tertiary',
        )
      }
      //----------SECOND LINE-----------
      if (
        types_tertiary.secondLineType == 'solid' &&
        solidLine_tertiary.length == undefined
      ) {
        solidLine_tertiary = await this.setSolidLineData(
          response_tertiary,
          1,
          'tertiary',
        )
      } else if (
        types_tertiary.secondLineType == 'solid' &&
        solidLine_tertiary.length != undefined
      ) {
        solidLineSecond_tertiary = await this.setSecondSolidLineData(
          response_tertiary,
          1,
          'tertiary',
        )
      }
      if (types_tertiary.secondLineType == 'dotted') {
        dotteddLine_tertiary = await this.setDottedLineData(
          response_tertiary,
          1,
          'tertiary',
        )
      }
      //---------THIRD LINE-----------
      if (types_tertiary.thirdLineType == 'solid') {
        solidLineSecond_tertiary = await this.setSecondSolidLineData(
          response_tertiary,
          2,
          'tertiary',
        )
      }
      if (types_tertiary.thirdLineType == 'dotted') {
        dotteddLine_tertiary = await this.setDottedLineData(
          response_tertiary,
          2,
          'tertiary',
        )
      }

      //----------------Primary----------------
      response
        ? await this.locationPoints(locations, 'primary')
        : await this.locationPoints(null, 'primary')
      solidLine
        ? await this.solidLine(solidLine, 'primary')
        : await this.solidLine(null, 'primary')
      dotteddLine
        ? await this.dottedLine(dotteddLine, 'primary')
        : await this.dottedLine(null, 'primary')
      solidLineSecond
        ? await this.solidLineSecond(solidLineSecond, 'primary')
        : await this.solidLineSecond(null, 'primary')
      checkIns
        ? await this.checkInLocations(checkIns, 'primary')
        : this.checkInLocations(null, 'primary')
      interventions
        ? await this.interventionsLocations(interventions, 'primary')
        : await this.interventionsLocations(null, 'primary')
      notifications
        ? await this.notificationsLocations(notifications, 'primary')
        : await this.notificationsLocations(null, 'primary')
      geoFence
        ? await this.geoFenceLocations(geoFence, 'primary')
        : await this.geoFenceLocations(null, 'primary')
      paceDisruptors
        ? await this.paceDisruptorsLocations(paceDisruptors, 'primary')
        : await this.paceDisruptorsLocations(null, 'primary')
      //----------------Secondary----------------
      response_secondary
        ? await this.locationPoints(locations_secondary, 'secondary')
        : await this.locationPoints(null, 'secondary')
      solidLine_secondary
        ? await this.solidLine(solidLine_secondary, 'secondary')
        : await this.solidLine(null, 'secondary')
      dotteddLine_secondary
        ? await this.dottedLine(dotteddLine_secondary, 'secondary')
        : await this.dottedLine(null, 'secondary')
      solidLineSecond_secondary
        ? await this.solidLineSecond(solidLineSecond_secondary, 'secondary')
        : await this.solidLineSecond(null, 'secondary')
      checkIns_secondary
        ? await this.checkInLocations(checkIns_secondary, 'secondary')
        : this.checkInLocations(null, 'secondary')
      interventions_secondary
        ? await this.interventionsLocations(
          interventions_secondary,
          'secondary',
        )
        : await this.interventionsLocations(null, 'secondary')

      notifications_secondary
        ? await this.notificationsLocations(
          notifications_secondary,
          'secondary',
        )
        : await this.notificationsLocations(null, 'secondary')
      geoFence_secondary
        ? await this.geoFenceLocations(geoFence_secondary, 'secondary')
        : await this.geoFenceLocations(null, 'secondary')
      paceDisruptorsSecondary
        ? await this.paceDisruptorsLocations(paceDisruptorsSecondary, 'secondary')
        : await this.paceDisruptorsLocations(null, 'secondary')
      //----------------Tertiary-----------------
      response_tertiary
        ? await this.locationPoints(locations_tertiary, 'tertiary')
        : await this.locationPoints(null, 'tertiary')
      solidLine_tertiary
        ? await this.solidLine(solidLine_tertiary, 'tertiary')
        : await this.solidLine(null, 'tertiary')
      dotteddLine_tertiary
        ? await this.dottedLine(dotteddLine_tertiary, 'tertiary')
        : await this.dottedLine(null, 'tertiary')
      solidLineSecond_tertiary
        ? await this.solidLineSecond(solidLineSecond_tertiary, 'tertiary')
        : await this.solidLineSecond(null, 'tertiary')
      checkIns_tertiary
        ? await this.checkInLocations(checkIns_tertiary, 'tertiary')
        : this.checkInLocations(null, 'tertiary')
      interventions_tertiary
        ? await this.interventionsLocations(interventions_tertiary, 'tertiary')
        : await this.interventionsLocations(null, 'tertiary')

      notifications_tertiary
        ? await this.notificationsLocations(notifications_tertiary, 'tertiary')
        : await this.notificationsLocations(null, 'tertiary')
      geoFence_tertiary
        ? await this.geoFenceLocations(geoFence_tertiary, 'tertiary')
        : await this.geoFenceLocations(null, 'tertiary')
      paceDisruptorsTertiary
        ? await this.paceDisruptorsLocations(paceDisruptorsTertiary, 'tertiary')
        : await this.paceDisruptorsLocations(null, 'tertiary')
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
      let dotteddLine = response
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
      return dotteddLine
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
    async checkInLocations(data, line) {
      if (!data) {
        return
      }
      if (line == 'primary') {
        this.checkIns = await data.map((item) => {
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
        this.checkIns_secondary = await data.map((item) => {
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
        this.checkIns_tertiary = await data.map((item) => {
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
    async interventionsLocations(data, line) {
      if (!data) {
        return
      }
      if (line == 'primary') {
        this.interventions = await data.map((item) => {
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

      if (line == 'secondary') {
        this.interventions_secondary = await data.map((item) => {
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
        this.interventions_tertiary = await data.map((item) => {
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

    //--------Add PACE DISRUPTOR LOCTION ON THE MAP----------------------
    async paceDisruptorsLocations(data, line) {
      if (!data) return;
      if (line == 'primary') {
        this.paceDisruptors = data.map((item) => {
          // Swap coordinates from [lng, lat] to [lat, lng]
          return {
            ...item,
            fixCoordinates: [item.fixCoordinates[1], item.fixCoordinates[0]]
          };
        });
      }
      if (line == 'secondary') {
        this.paceDisruptorsSecondary = data.map((item) => {
          // Swap coordinates from [lng, lat] to [lat, lng]
          return {
            ...item,
            fixCoordinates: [item.fixCoordinates[1], item.fixCoordinates[0]]
          };
        });
      }
      if (line == 'tertiary') {
        this.paceDisruptorsTertiary = data.map((item) => {
          // Swap coordinates from [lng, lat] to [lat, lng]
          return {
            ...item,
            fixCoordinates: [item.fixCoordinates[1], item.fixCoordinates[0]]
          };
        });
      }
    },
    
    //--------Add NOTIFICATION LOCTION ON THE MAP----------------------
    async notificationsLocations(data, line) {
      if (!data) {
        return
      }
      if (line == 'primary') {
        this.notifications = await data.map((item) => {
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
        this.notifications_secondary = await data.map((item) => {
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
        this.notifications_tertiary = await data.map((item) => {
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
    async geoFenceLocations(data, line) {
      if (!data) {
        return
      }
      if (line == 'primary') {
        this.geoFence = await data.map((item) => {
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
        this.geoFence_secondary = await data.map((item) => {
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
        this.geoFence_tertiary = await data.map((item) => {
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
        if (line == 'primary') {
          this.trackMapData = locations.map((item) => {
            item.fixCoordinates = [
              item.fixCoordinates[1],
              item.fixCoordinates[0],
            ]
            return item
          })
        }
        if (line == 'secondary') {
          this.trackMapLocations_secondary = locations.map((item) => {
            item.fixCoordinates = [
              item.fixCoordinates[1],
              item.fixCoordinates[0],
            ]
            return item
          })
        }
        if (line == 'tertiary') {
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
    //--------DRAW SPOLID LINES ON THE MAP----------------------
    async solidLine(lines, tag) {
      let lat
      let long
      let result
      if (lines) {
        result = await lines[0].map((item) => {
          let val = item
          let newItem = String(val).split(',')
          lat = parseFloat(newItem[0])
          long = parseFloat(newItem[1])
          item = [lat, long]
          return item
        })
        if (tag == 'primary') {
          this.trackMapLines = [result]
        }
        if (tag == 'secondary') {
          this.trackMapLines_secondary = [result]
        }
        if (tag == 'tertiary') {
          this.trackMapLines_tertiary = [result]
        }
      }
    },
    //--------DRAW SECOND SOLID LINE ON THE MAP----------------------
    async solidLineSecond(lines, tag) {
      let lat
      let long
      let result
      if (lines) {
        result = await lines[0].map((item) => {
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
    async dottedLine(lines, tag) {
      let lat
      let long
      let result
      if (lines) {
        result = await lines[0].map((item) => {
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
    paceDisruptorIcon(item, line = 'primary') {
      const itemWithLine = { ...item, line };
      return divIcon({
        className: 'checkin-icon problem',
        html: `<div class"custom-markers" id="pace-disruptor-icon" data-item='${JSON.stringify(itemWithLine)}'>
                <img id="pace-disruptor-icon" data-item='${JSON.stringify(itemWithLine)}' src="${require('../../../assests/icons/problem_yellow.svg')}" class="intervention-icon"  alt="icon">
                <span id="pace-disruptor-icon" data-item='${JSON.stringify(itemWithLine)}' class="text">Pace Disruptor</span>
              </div>`,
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
    // geoFenceIcon() {
    //   return divIcon({
    //     className: 'checkin-icon geofenceDisplay',
    //     html: `<div  class"custom-markers"><img src="${require('../../../assests/icons/geofence_icon.png')}" class="intervention-icon"  alt="icon">
    //         <span class="text">Geofence Breach</span></div>`,
    //   })
    // },

    geoFenceIcon() {
      const color = this.roundColorData
      // if (color === "NA") {
      //   console.error("Color not available");
      //   return;
      // }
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
      let fixInfoHtml = document.getElementById('fixInfo')
      fixInfoHtml = fixInfoHtml.innerHTML
      return divIcon({
        className: 'FixInfoDisplay',
        html: fixInfoHtml,
      })
    },
    img() {
      return iconImg
    },

    //--------------OPEN PACE DISRUPTOR DETAILS WIDGET--------------------
    async handlePaceDisruptorClick(item, line = 'primary'){

      this.isPaceDisruptorLoading = true;
      this.openedPaceDisruptorId = item.fix

      this.$nextTick(() => {
        this.openWidget = 'PaceDisruptorInformation';
        this.paceDisruptorInformationMarker.lat = item.fixCoordinates[0];
        this.paceDisruptorInformationMarker.lng = item.fixCoordinates[1];
      })

      // Get the correct round ID based on which line the pace disruptor is on
      let roundId;
      if (line === 'primary') {
        roundId = this.mainTrackMapResponse[1].id;
      } else if (line === 'secondary') {
        roundId = this.mainTrackMapResponse[2].id;
      } else if (line === 'tertiary') {
        roundId = this.mainTrackMapResponse[3].id;
      }

      const payload = {
        id: item.fix,
        roundId: roundId
      }

      this.$store.dispatch('trackMap/getPaceDisruptorData', payload)
      .catch(error => {
        console.error('Error fetching Pace Disruptor data:', error);
        console.error('Payload sent:', payload);
        this.$vToastify.error('Failed to load pace disruptor data');
        this.openWidget = ''; 
        this.closeWidgets();
      })
      .finally(() => {
        this.isPaceDisruptorLoading = false;
      });

    },

    paceDisruptorInformationMarkerIcon() {
      this.isPaceDisruptorLoading;

      let paceDisruptorHtml = document.getElementById('paceDisruptorInfo')
      paceDisruptorHtml = paceDisruptorHtml.innerHTML
      return divIcon({
        className: 'PaceDisruptorInfoDisplay',
        html: paceDisruptorHtml,
      })
    },
    //--------------OPEN GeofenceBreach DETAILS WIDGET--------------------
    async openGeofenceBreachDetails(location, line) {
      this.openedGeoFence = location.id
      if (line == 'primary') {
        this.openWidget = 'GeofenceBreach'
      }
      if (line == 'secondary') {
        this.openWidget = 'GeofenceBreach_secondary'
      }
      if (line == 'tertiary') {
        this.openWidget = 'GeofenceBreach_tertiary'
      }
      await this.$store.dispatch('trackMap/getGeoFenceData', location.id)
    },
    //-------------OPEN INTERVENTION DETAILS wIDGET------------------
    async openInterventionDetails(location, line) {
      this.openedIntervention = location.id
      if (line == 'primary') {
        this.openWidget = 'intervention'
      }
      if (line == 'secondary') {
        this.openWidget = 'intervention_secondary'
      }
      if (line == 'tertiary') {
        this.openWidget = 'intervention_tertiary'
      }
      await this.$store.dispatch('trackMap/getMarshalNoteById', location.id)
    },

    //-------------OPEN NOTIFICATION DETAILS wIDGET------------------
    async openNotificationDetails(location, line) {
      this.openedNotification = location.id
      if (line == 'primary') {
        this.openWidget = 'notification'
      }
      if (line == 'secondary') {
        this.openWidget = 'notification_secondary'
      }
      if (line == 'tertiary') {
        this.openWidget = 'notification_tertiary'
      }
      await this.$store.dispatch('trackMap/getMessageById', location.id)
    },

    //-------------OPEN CHECKIN DETAILS-----------------
    async openCheckInDetails(location, line) {
      this.openedCheckIn = location.id
      if (line == 'primary') {
        this.openWidget = 'checkin'
      }
      if (line == 'secondary') {
        this.openWidget = 'checkin_secondary'
      }
      if (line == 'tertiary') {
        this.openWidget = 'checkin_tertiary'
      }
      await this.$store.dispatch('trackMap/getMarshalNoteById', location.id)
    },
    //--------------OPEN FIXInformation DETAILS WIDGET---------------
    async openFixInformationDetails(location, line) {
      this.isLoading = true
      let fixID = location.fix
      this.fixID = fixID
      let id
      if (line == 'primary') {
        id = this.mainTrackMapResponse[1].id
      } else if (line == 'secondary') {
        id = this.mainTrackMapResponse[2].id
      } else if (line == 'tertiary') {
        id = this.mainTrackMapResponse[3].id
      }
      let payLoad = {
        id: fixID,
        roundId: id,
      }
      this.openWidget = 'FixInformation'
      await this.fixInfoCoordinates(location.fixCoordinates)
      await this.$store.dispatch('trackMap/getFixInformationData', payLoad)
      this.$forceUpdate()
      this.isLoading = false
    },
    //------------BATTERY COLORS-----------------
    customColorMethod(percentage) {
      return percentage < 30 ? '#909399' : percentage < 70 ? '#89BF40' : '#67c23a';
    },
    //------------CLOSE WIDGETS--------------
    closeWidgets() {
      this.openWidget = ''
      this.collapsePaceDisruptor = false
      this.openedPaceDisruptorId = ''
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

#paceDisruptorInfo {
  display: none;
}

.pace-disruptor-loader {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Ensure proper z-index for pace disruptor display */
.PaceDisruptorInfoDisplay {
  z-index: 1000 !important;
}

</style>
