<template>
  <div id="gap-monitor-map" class="gap-monitor-map" >
    <div class="el-map-dashboard">
      <div class="el-map-menu-deshboard">
        <p class="m-0 p-0">Gaptime monitor</p>
        <span
          >Show Secondary
          <!-- Auto Assign -->
          <el-switch style="display: block" v-model="switchDashboard" active-color="#89BF40" inactive-color="#4A4A4A"> </el-switch>
          <!-- ./Auto Assign -->
        </span>
        <img src="~@/assests/icons/arrow-map-dashboard.svg" alt="Open Gap Monitor" @click="scrollToBottom(), gaptimeEmit()" :class="{ maparrow: !show }" class="gap-arrow" />
      </div>
    </div>
    <div class="map-dashboard-menu outer" v-if="!show" ref="bottom">
      <GapCards :showSecondary="switchDashboard" :gapMonitorSetupData="setupData" @SideBarOpen="getSideBarData" />
    </div>
  </div>
</template>

<script>
import '../../assests/css/main-menu.css'
import '../../assests/css/map-dashboard.css'
import GapCards from './GapCards.vue'
// import GapCards from './GapCards_backup.vue'
import { mapActions } from 'vuex'

export default {
  components: {
    GapCards,
  },
  props: {
    showGapCards: {
      type: Boolean,
      default: false,
    },
  },
  data: () => ({
    gapMonitorSetupData: '',
    show: false,
    switchDashboard: false,
  }),
  mounted() {
    this.getGapMonitorSetup()
  },
  computed: {
    setupData() {
      return this.gapMonitorSetupData
    },
  },
  watch: {
    showGapCards: {
      handler(newVal) {
        this.show = newVal
      },
      immediate: true,
    },
  },
  methods: {
    ...mapActions('tagSideBar', ['index']),
    scrollToBottom() {
      this.$refs['bottom']?.scrollIntoView({
        behavior: 'smooth',
      })
    },

    getSideBarData(data){
      this.$emit("passSideBarData",data);
    },
    //---------------EMIT ON GAPTIME MONITOR TOGGLE----------
    async gaptimeEmit() {
      this.show = !this.show
      await this.updateGaptimeMonitorState(this.show)
    },
    //---------------GAPTIME MONITOR SETUP-------------------
    async getGapMonitorSetup() {
      const payload = {
        url: '/dashboard/widgetsGaptimeMonitorSetup',
      }
      
      let response1 = await this.index(payload)
      this.gapMonitorSetup = response1;
      this.gapMonitorSetupData = response1
      this.show = this.gapMonitorSetupData ? (this.gapMonitorSetupData.data ? this.gapMonitorSetupData.data.collapsed : '') : ''
    },
    //---------------SHOW/HIDE GAPTIMEMONITOR----------------
    async updateGaptimeMonitorState(status) {
      let data = {
        collapsed: status,
      }
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/updateGaptimeMonitorState`, data)
        await this.getGapMonitorSetup()
      } catch (error) {}
    },
  },
  
}
</script>

<style>
.gap-monitor-map{
  right: 0px !important;
  position: absolute !important;
  bottom: 0px !important;
  z-index: auto !important;
}
.fa-checkbox-marked {
  background: red;
}

.fa-checkbox-blank-outline {
  background: #ffff;
}

.maparrow {
  transform: rotate(-180deg);
  transition: all 0.3s ease-in-out;
}
</style>
