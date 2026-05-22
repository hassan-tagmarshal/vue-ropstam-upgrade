<template>
  <div class="device-information-widget" @dragover.stop>
    <!-- Device Information Popover  Start -->
    <template v-if="seen == false">
      <div class="highlighted-device-information-widget p-0" id="hide"> </div>
    </template>
    <!-- Device Information Popover  Ends -->
    <div class="sidebar-module-main bar-main">
      <!-- Device Information Widget Start -->
      <div class="players-round-left">
        <p>Device Information</p>
      </div>
      <div class="text-center line-round-infor"><img src="~@/assests/icons/line-round-info.svg" alt="" /></div>
      <el-row :gutter="10" class="row-control-round">
        <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="players-control-info">
          <div class="grid-content bg-purple device-round-information">
            <p>
              Last Fix: <span> {{ deviceInfo ? deviceInfo.lastFix : '' }}</span>
            </p>
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="players-control-info">
          <div class="grid-content bg-purple text-end">
            <el-button @click="openDeviceTracker()" type="info" class="device-information-button"
              ><img src="~@/assests/icons/fixes.svg" width="16" height="16" alt="" />
              &nbsp; View Fixes
            </el-button>
          </div>
        </el-col>
      </el-row>
      <div class="button-information-device text-end">
        <div class="d-flex progress-bar-device">
          <el-progress :percentage="batteryPercentage" :color="customColorMethod"></el-progress>
          <img src="~@/assests/icons/battery-icon.svg" alt="" />
        </div>
        <div class="text-center line-round-infor"> <img src="~@/assests/icons/line-round-info.svg" alt="" /></div>
        <!--  Device Information Widget Ends -->
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import '../../../assests/css/sidebar-module.css'
import { mapGetters } from 'vuex'
import { checkVisibility } from '@/utils/helpers'

export default {
  props: {
    deviceData: {
      type: Object,
      default: null,
    },
    deviceInformationToggle: {
      type: Boolean,
      default: true,
    },
    playerData: {
      type: Object,
      default: null,
    },
  },
  watch: {
    playerData: {
      immediate: true,
      deep: true,
      handler(newValue, oldValue) {
        this.updateData(newValue)
      },
    },
    deviceInformationToggle: {
      handler(newValue, oldValue) {
        this.seen = newValue
      },
    },
    getWidgetOrder: {
      handler(newValue, oldValue) {
        this.seen = checkVisibility(newValue, 'Device Information')
      },
    },
    deviceData: {
      handler(newValue, oldValue) {
        this.getDeviceInfo()
      },
    },
  },
  async mounted() {
    this.seen = checkVisibility(this.getWidgetOrder, 'Device Information')
    await this.getDeviceInfo()
  },
  computed: {
    ...mapGetters('tagSideBar', ['getWidgetOrder']),
    batteryPercentage() {
      return this.deviceInfo ? (this.deviceInfo.battery ? this.deviceInfo.battery.replace('%', '') : '') : ''
    },
  },
  data() {
    return {
      deviceId: '',
      deviceInfo: ref([]),
      seen: true,
    }
  },
  methods: {
    async updateData(newData) {
      await this.getDeviceInfo()
    },
    //----------OPEN DEVICE TRACKER---------------
    openDeviceTracker() {
      this.$store.dispatch('deviceTracker/setOpenDeviceTracker', true)
    },
    //----------BATTERY COLOR---------------------
    customColorMethod(percentage) {
      if (percentage < 30) {
        return '#909399'
      } else if (percentage < 70) {
        return '#89BF40'
      } else {
        return '#67c23a'
      }
    },
    //-------------GET DEVICE INFO------------------
    async getDeviceInfo() {
      this.deviceInfo = this.deviceData
    },
  },
  components: {},
}
</script>
