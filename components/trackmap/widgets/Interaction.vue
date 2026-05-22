<template>
  <div class="fix-info">
    <!-- Interaction Widget Start -->
    <div class="intevaction-widget bar-main widget-container" v-show="interaction">
      <div class="settings-round-left">
        <p>Interaction </p>
        <img src="~@/assests/icons/close.svg" @click="interaction = !interaction" :class="{ maparrow: collapse }" class="gap-arrow-widgets" />
      </div>
      <template v-if="!collapse">
        <el-row :gutter="10" class="row-hole">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple start-info info-time"></div>
          </el-col>
        </el-row>
        <el-row :gutter="10" class="row-hole mt-1">
          <div class="time-hole fix-info">
            <el-col :xs="24" :sm="6" :md="6" :lg="6" :xl="6" class="">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center">
                <div class="timeline-current">
                  <div class="round-main-boxes">
                    <div class="round-number-boxes">
                      <div class="round-box main-round-box-tag" :class="{ 'circle-tag': !isCart }" :style="`background:${roundColor} !important;`">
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
            <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                  <p class="p-0 m-0"
                    >{{ pace }}<br />
                    <span> {{ paceStatus }}</span></p
                  >
                </div>
              </div>
            </el-col>
            <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8" class="settings-round-information-row daily-average-left">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <!-- <img  class="daily-info-img" src="~@/assests/icons/on-pace-tooltip.svg" alt=""> -->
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

        <el-row :gutter="24" class="row-hole">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple start-info info-time">
              <p>Information </p>
            </div>
          </el-col>
          <div class="time">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <p class="p-0 m-0 marshal-name">
                    <img class="" src="~@/assests/icons/watch.svg" alt="" />
                    <span class="ms-2"> {{ Time }} </span>
                    <br /><br />{{ Marshal }}:<br />
                    <small> {{ Note }} </small>
                  </p>
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
        <el-row :gutter="10" class="row-hole mt-5">
          <div class="button-information-device text-end">
            <div class="d-flex progress-bar-device">
              <el-progress :percentage="batteryPercentage" :color="customColor(batteryPercentage)"></el-progress>
              <img src="~@/assests/icons/battery-icon.svg" alt="" />
            </div>
            <div class="text-center line-round-infor"> <img src="~@/assests/icons/line-round-info.svg" alt="" /></div>
          </div>
        </el-row>
      </template>
      <!-- <div class="bottom-cone"></div> -->
      <div class="bottom-cone-fixInfo"></div>
    </div>
    <!--  Interaction Widget  Ends -->
  </div>
</template>

<script>
import '../../../assests/css/trackmap.css'
import { mapGetters } from 'vuex'
export default {
  mounted() {},
  computed: {
    ...mapGetters('trackMap', ['getInterventionsData']),
    tag() {
      return this.getInterventionsData ? (this.getInterventionsData.round ? this.getInterventionsData.round.tag : 'NA') : 'NA'
    },
    pace() {
      return this.getInterventionsData ? (this.getInterventionsData.round ? this.getInterventionsData.round.pace : 'NA') : 'NA'
    },
    paceStatus() {
      return this.getInterventionsData ? (this.getInterventionsData.round ? this.getInterventionsData.round.paceStatus : 'NA') : 'NA'
    },
    isCart() {
      return this.getInterventionsData ? this.getInterventionsData.isCart : 'NA'
    },
    isApp() {
      return this.getInterventionsData ? this.getInterventionsData.isApp : 'NA'
    },
    isProjected() {
      return this.getInterventionsData ? this.getInterventionsData.isProjected : 'NA'
    },
    isProblem() {
      return this.getInterventionsData ? this.getInterventionsData.isProblem : 'NA'
    },
    roundColor() {
      return this.getInterventionsData ? (this.getInterventionsData.round ? this.getInterventionsData.round.color : 'NA') : 'NA'
    },
    playTime() {
      return this.getInterventionsData ? (this.getInterventionsData.round ? this.getInterventionsData.round.playTime : 'NA') : 'NA'
    },
    Time() {
      return this.getInterventionsData ? (this.getInterventionsData.time ? this.getInterventionsData.time : 'NA') : 'NA'
    },
    Marshal() {
      return this.getInterventionsData ? (this.getInterventionsData.marshal ? this.getInterventionsData.marshal : 'NA') : 'NA'
    },
    Note() {
      return this.getInterventionsData ? (this.getInterventionsData.note ? this.getInterventionsData.note : 'NA') : 'NA'
    },
    hole() {
      return this.getInterventionsData ? (this.getInterventionsData.section ? this.getInterventionsData.section : 'NA') : 'NA'
    },
    batteryPercentage() {
      return this.getInterventionsData ? (this.getInterventionsData.batteryPercentage ? this.getInterventionsData.batteryPercentage : 'NA') : 'NA'
    },
  },
  data() {
    return {
      collapse: false,
      interaction: true,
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

<style></style>
