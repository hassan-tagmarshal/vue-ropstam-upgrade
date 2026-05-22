<template>
  <div class="sidebar-module-main" @dragover.stop>
    <!-- Round Information Popover  Start -->
    <template v-if="seen == false">
      <div class="highlighted-round-information-widget p-0" id="hide"> </div>
    </template>
    <!-- Round Information Popover  Ends -->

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
        <el-col v-if="endTime == 'NA' || !endTime" :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0 m-0">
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
            <p>Time:</p> <span v-if="getRoundInformation.goalTimeName != undefined">{{ getRoundInformation.goalTimeName }}</span>
          </div>
        </el-col>
        <div class="time-hole">
          <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="11" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
              <div class="timeline-current">
                <div :style="{
                  height: '43px',
                  width: '3px',
                  backgroundColor: getRoundInformation.currentTime < getRoundInformation.goalTime ? '#89BF40' : '#E93939'
                }"></div>
                <p class="p-0 m-0"
                  >{{ getRoundInformation.currentTime }} <br />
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
                  >{{ getRoundInformation.goalTime }}<br />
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
import { mapGetters, mapMutations } from 'vuex'
import LoaderIcon from '~/components/svgs/LoaderIcon'
import WhiteLoaderIcon from '~/components/svgs/WhiteLoaderIcon'
import { checkVisibility } from '@/utils/helpers'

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
  watch: {
    playerData: {
      immediate: true,
      deep: true,
      handler(newValue, oldValue) {},
    },
    roundInfoToggle: {
      handler(newValue, oldValue) {
        this.seen = newValue
      },
    },
    getWidgetOrder: {
      handler(newValue, oldValue) {
        this.seen = checkVisibility(newValue, 'Round Information')
      },
    },
  },
  mounted() {
    this.updateData()
    this.seen = checkVisibility(this.getWidgetOrder, 'Round Information')
  },
  computed: {
    getRoundId() {
      console.log(this.$route.params.id)
      return this.$route.params.id ? this.$route.params.id : ''
    },
    getWidgetOrder() {
      return this.$store.getters['tagSideBar/getWidgetOrder']
    },
    getRoundInformation() {
      return this.roundInfo

      // return this.$store.getters['tagSideBar/getRoundInformation']
    },
    getPlayerData() {
      return this.$store.getters['tagSideBar/getPlayerData']
    },
    roundDate() {
      return this.getRoundInformation ? this.getRoundInformation.roundDate : ''
    },
    startTime() {
      return this.getRoundInformation ? this.getRoundInformation.startTime : 'NA'
    },
    startHole() {
      return this.getRoundInformation ? this.getRoundInformation.startHole : 'NA'
    },
    endTime() {
      return this.getRoundInformation ? this.getRoundInformation.endTime : 'NA'
    },
    endHole() {
      return this.getRoundInformation ? this.getRoundInformation.endHole : 'NA'
    },
    currentHole() {
      return this.getRoundInformation ? (this.getRoundInformation.currentHole ? this.getRoundInformation.currentHole.number : 'NA') : 'NA'
    },
    sectionName() {
      return this.playerData ? (this.playerData.sectionName ? this.playerData.sectionName.substring(7) : 'NA') : 'NA'
    },
  },
  data() {
    return {
      roundInfo: '',
      seen: '',
      isLoading: false,
    }
  },

  methods: {
    ...mapMutations('tagSideBar', ['setRoundInformation']),
    //------------FORMAT MINUTES----------------------
    formatMinutes(data) {
      let time = data
      let hours = parseInt(time.substring(0, 2))
      hours = parseInt(hours * 60)
      let mins = parseInt(hours) + parseInt(time.substring(3, 5))
      return mins
    },
    //-----------UPDATE DATE-------------------------
    async updateData() {
      // await this.$store.dispatch('tagSideBar/setRoundInformation')
      await this.getRoundInformationDate()
    },

    //--------------Round Information----------------------
    async getRoundInformationDate() {
      let id = this.getRoundId
      this.isLoading = true
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/roundInfoByRoundId/${id}/${true}`)
        this.roundInfo = res
        this.setRoundInformation(res)
      } catch (error) {}
      this.isLoading = false
    },
    //------------FORMAT TAG-------------------------
    formatLocationTag(tag) {
      return tag.length < 2 ? '0' + tag : tag
    },
  },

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
