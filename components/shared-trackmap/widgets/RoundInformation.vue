<template>
  <div class="sidebar-module-main" @dragover.stop>

    <!-- Round Information Widget Start -->
    <div class="round-information-widget bar-main widget-container">
      <div class="settings-round-left d-flex justify-content-between">
        <p>Round Information</p>
        <small class="text-white pt-1">{{ roundDate }}</small>
      </div>
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0 m-0">
          <div class="grid-content bg-purple start-info pb-1">
            <p>Start Info:</p>
          </div>
        </el-col></el-row
      >
      <el-row :gutter="10" class="rounded m-0">
        <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="p-0 m-0">
          <div class="grid-content bg-purple d-flex round-time-watch settings-round-information-row rounded-1">
            <img src="~@/assests/icons/watch.svg" alt="" />
            <p>{{ startTime }}</p>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="p-0 m-0">
          <div class="grid-content bg-purple d-flex round-time-watch settings-round-information-row rounded-1">
            <img src="~@/assests/icons/flag-trackmap.svg" alt="" />
            <p>Off Hole {{ startHole }}</p>
          </div>
        </el-col>
      </el-row>

      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0 m-0">
          <div class="grid-content bg-purple start-info pb-1">
            <p>End Info:</p>
          </div>
        </el-col></el-row
      >
      <el-row :gutter="10" class="rounded m-0">
        <el-col v-if="!endTime" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0 m-0">
          <div class="grid-content bg-purple d-flex justify-content-center round-time-watch settings-round-information-row rounded-1">
            <p class="mt-1 mb-1">Round is not complete</p>
          </div>
        </el-col>
        <template v-else>
          <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="p-0 m-0">
            <div class="grid-content bg-purple d-flex round-time-watch settings-round-information-row rounded-1">
              <img src="~@/assests/icons/watch.svg" alt="" />
              <p>{{ endTime }}</p>
            </div>
          </el-col>

          <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="p-0 m-0">
            <div class="grid-content bg-purple d-flex round-time-watch settings-round-information-row rounded-1">
              <img src="~@/assests/icons/flag-trackmap.svg" alt="" />
              <p>Off Hole {{ endHole }}</p>
            </div>
          </el-col>
        </template>
      </el-row>

      <el-row :gutter="10" class="row-hole-trackmap">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="grid-content bg-purple start-info info-time justify-content-between pb-1">
            <p>Time:</p> <span>{{ goalTimeName }}</span>
          </div>
        </el-col>
        <div class="time-hole">
          <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="11" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
              <div class="timeline-current">
                <div :style="{
                  height: '43px',
                  width: '3px',
                  backgroundColor: goalTimeColor
                }"></div>
                <p class="p-0 m-0"
                >{{ currentTime }} <br />
                  <span> Round Time</span></p
                >
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="11" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
              <div class="timeline-current"
              ><img src="~@/assests/icons/round-goal.svg" alt="" />
                <p class="p-0 m-0"
                >{{ goalTime }}<br />
                  <span> Goal</span></p
                >
              </div>
            </div>
          </el-col>
        </div>
      </el-row>

      <div class="widget-overlay" v-if="isLoading">
        <div class="center-overlay">
          <WhiteLoaderIcon class="" />
        </div>
      </div>
    </div>
    <!--  Round Information Widget  Ends -->
  </div>
</template>

<script>
import '../../../assests/css/sidebar-module.css'
import LoaderIcon from '~/components/svgs/LoaderIcon'
import WhiteLoaderIcon from '~/components/svgs/WhiteLoaderIcon'

export default {
  props: {
    roundInfoToggle: {
      type: Boolean,
      default: true,
    },
    playerData: {
      type: Object,
      default: null,
    },
  },
  watch: {},
  mounted() {},
  computed: {
    getRoundId() {
      return this.$route.params.id ? this.$route.params.id : ''
    },
    getWidgetOrder() {
      return this.$store.getters['tagSideBar/getWidgetOrder']
    },
    getRoundInformation() {
      return this.roundInfo
    },
    getPlayerData() {
      return this.$store.getters['tagSideBar/getPlayerData']
    },
    roundDate() {
      return this.playerData.roundDate
    },
    startTime() {
      return this.playerData.startTime
    },
    startHole() {
      return this.playerData ? this.playerData.startHole : 'NA'
    },
    endTime() {
      return this.playerData.endTime
    },
    endHole() {
      return this.playerData ? this.playerData.endHole : 'NA'
    },
    currentHole() {
      return this.playerData ? (this.playerData.currentHole ? this.playerData.currentHole.number : 'NA') : 'NA'
    },
    sectionName() {
      return this.playerData ? (this.playerData.sectionName ? this.playerData.sectionName.substring(7) : 'NA') : 'NA'
    },
    goalTimeName() {
      return this.playerData.goalTimeName
    },
    goalTime() {
      return this.playerData.goalTime
    },
    goalTimeColor() {
      return this.playerData.currentTime < this.playerData.goalTime ? '#89BF40' : '#E93939'
    },
    currentTime() {
      return this.playerData.currentTime
    },
  },
  data() {
    return {
      roundInfo: '',
      isLoading: false,
    }
  },
  methods: {},
  components: { WhiteLoaderIcon, LoaderIcon },
}
</script>

<style>
.widget-container {
  background-blend-mode: overlay;
}
.widget-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgb(8 8 8 / 89%); /* overlay color */
  z-index: 4 !important; /* make sure the overlay is on top */
}
.center-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>
