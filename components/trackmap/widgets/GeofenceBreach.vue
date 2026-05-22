<template>
  <div class="">
    <!-- Geofence Breach Widget Start -->
    <div class="geofence-breach-widget bar-main widget-container geofence-breach" v-show="geofenceBreach">
      <div class="settings-round-left"> <p>Geofence Breach </p> <img src="~@/assests/icons/close.svg" @click="geofenceBreach = !geofenceBreach" :class="{ maparrow: collapse }" class="gap-arrow-widgets" /> </div>
      <template v-if="!collapse">
        <el-row :gutter="10" class="row-hole">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple start-info info-time"> </div>
          </el-col>
        </el-row>
        <el-row :gutter="10" class="row-hole mt-1">
          <div class="time-hole fix-info">
            <el-col :xs="24" :sm="6" :md="6" :lg="6" :xl="6" class="">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center box-fix-check">
                <div class="timeline-current">
                  <div class="round-main-boxes">
                    <div class="round-number-boxes">
                      <div class="round-box main-round-box-tag-fix" :class="{ 'circle-tag': !isCart }" :style="`background:${roundColor} !important;`">
                        <span>{{ tag }}</span>
                      </div>
                    </div>
                    <span v-if="isProblem" class="box-img-widgets" style="background: #e93939">
                      <img src="@/assests/icons/problem.svg" style="width: 14px; height: 14px" alt="" />
                    </span>
                    <span v-else-if="isProjected" class="box-img-widgets" style="background-color: #313131 !important">
                      <img src="@/assests/icons/projected.svg" alt="" />
                    </span>
                    <span v-else-if="isApp" class="box-img-widgets" style="background-color: #313131 !important">
                      <img src="@/assests/icons/phone.svg" alt="" />
                    </span>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8" class="settings-round-information-row intervention-bubble">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                  <p class="p-0 m-0"
                    >{{ pace }} <br />
                    <span> {{ paceStatus }}</span></p
                  >
                </div>
              </div>
            </el-col>
            <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8" class="settings-round-information-row intervention-bubble">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                  <p class="p-0 m-0"
                    >{{ playTime }} <br />
                    <span> Play Time</span></p
                  >
                </div>
              </div>
            </el-col>
          </div>
        </el-row>

        <el-row :gutter="10" class="row-hole mt-2">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple start-info info-time fence-breached-box">
              <p class="fence-breached-time" style="width:40% !important">Time: </p>
              <p class="fence-breached-item ">Fence Breached: </p>
            </div>
          </el-col>
          <div class="time-hole daily-info time">
            <el-col :xs="9" :sm="9" :md="9" :lg="9" :xl="9" class="settings-round-information-row intervention-bubble">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <p class="p-0 m-0"
                    ><img class="" src="~@/assests/icons/watch.svg" alt="" /> <span class="ms-2">{{ GeoFenceTime }} </span></p
                  >
                </div>
              </div>
            </el-col>
            <el-col :xs="14" :sm="14" :md="14" :lg="14" :xl="14" class="settings-round-information-row intervention-bubble">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <p class="p-0 m-0"
                    ><img class="" src="~@/assests/icons/geofence.svg" alt="" /> <span class="ms-2">{{ hole }}</span></p
                  >
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
        <el-row :gutter="10" class="row-hole">
          <div class="text-end">
            <div class="text-center line-round-infor-geofence">
              <!-- <img src="~@/assests/icons/line-round-info.svg" alt=""> -->
            </div>
            <div class="d-flex progress-bar-device">
              <el-progress :percentage="batteryPercentage" :color="customColor(batteryPercentage)"></el-progress>
              <img src="~@/assests/icons/battery-icon.svg" alt="" />
            </div>
          </div>
        </el-row>
      </template>
      <!-- <div class="bottom-cone"></div> -->
      <div class="bottom-cone-fixInfo"></div>
    </div>
    <!--  Geofence Breach Widget  Ends -->
  </div>
</template>

<script>
import '../../../assests/css/trackmap.css'
import { mapGetters } from 'vuex'
export default {
  computed: {
    ...mapGetters('trackMap', ['getGeoFenceData']),
    tag() {
      return this.getGeoFenceData ? (this.getGeoFenceData.round ? this.getGeoFenceData.round.tag : 'NA') : 'NA'
    },
    pace() {
      return this.getGeoFenceData ? (this.getGeoFenceData.round ? this.getGeoFenceData.round.pace : 'NA') : 'NA'
    },
    paceStatus() {
      return this.getGeoFenceData ? (this.getGeoFenceData.round ? this.getGeoFenceData.round.paceStatus : 'NA') : 'NA'
    },
    isCart() {
      return this.getGeoFenceData ? this.getGeoFenceData.isCart : 'NA'
    },
    isApp() {
      return this.getGeoFenceData ? this.getGeoFenceData.isApp : 'NA'
    },
    isProjected() {
      return this.getGeoFenceData ? this.getGeoFenceData.isProjected : 'NA'
    },
    isProblem() {
      return this.getGeoFenceData ? this.getGeoFenceData.isProblem : 'NA'
    },
    roundColor() {
      return this.getGeoFenceData ? (this.getGeoFenceData.round ? this.getGeoFenceData.round.color : 'NA') : 'NA'
    },
    playTime() {
      return this.getGeoFenceData ? (this.getGeoFenceData.round ? this.getGeoFenceData.round.playTime : 'NA') : 'NA'
    },
    GeoFenceTime() {
      return this.getGeoFenceData ? (this.getGeoFenceData.time ? this.getGeoFenceData.time : 'NA') : 'NA'
    },
    hole() {
      return this.getGeoFenceData ? (this.getGeoFenceData.geoName ? this.getGeoFenceData.geoName : 'NA') : 'NA'
    },
    batteryPercentage() {
      return this.getGeoFenceData ? (this.getGeoFenceData.batteryPercentage ? this.getGeoFenceData.batteryPercentage : 0) : 0
    },
  },
  data() {
    return {
      collapse: false,
      geofenceBreach: true,
    }
  },
  methods: {
    //------------BATTERY COLORS-----------------
    customColor(percentage) {
      if (percentage < 30) {
        return '#909399'
      } else if (percentage < 70) {
        return '#89BF40'
      } else {
        return '#67c23a'
      }
    },
  },
}
</script>
