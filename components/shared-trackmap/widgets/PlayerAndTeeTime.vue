<template>
  <div class="player-times-widget" @dragover.stop>
    <div class="sidebar-module-main bar-main">
      <div class="players-round-left">
        <p>Players & Teetimes </p> <span v-if="autoAssigned"> auto-assigned <img src="~@/assests/icons/verified.svg" alt="" /> </span>
      </div>

      <el-row :gutter="10" class="settings-players-information-row">
        <el-col :xs="24" :sm="24" :md="10" :lg="8" :xl="8">
          <div class="grid-content bg-purple start-info players-time">
            <p v-if="teeTime">{{ teeTime }} <span>Teetime</span></p>
            <p v-if="!teeTime"><span>Unassigned Teetime</span></p>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12" :lg="16" :xl="16">
          <div class="grid-content bg-purple start-info players-details">
            <template v-if="teeTimeData">
              <p class="players-trackmap" v-for="(item, index) in players" :key="item._id">
                {{ item.firstname + ' ' + item.surname }}
              </p>
            </template>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import '../../../assests/css/sidebar-module.css'

export default {
  name: "PlayerAndTeeTime",
  props: {
    teeTimeData: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {}
  },
  computed: {
    teeTime() {
      return this.teeTimeData?.time
    },
    autoAssigned() {
      return this.teeTimeData?.autoAssigned
    },
    players() {
      return this.teeTimeData && this.teeTimeData.players ? this.teeTimeData.players : []
    },
  },
  methods: {},
  mounted() {
  },
}
</script>

<style scoped>

</style>
