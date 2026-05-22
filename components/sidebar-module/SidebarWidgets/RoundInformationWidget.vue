<template>
  <div class="sidebar-module-main" @dragover.stop>
    <!-- Round Information Popover  Start -->
    <template v-if="seen == false">
      <div class="highlighted-round-information-widget p-0" id="hide"> </div>
    </template>
    <!-- Round Information Popover  Ends -->

    <!-- Round Information Widget Start -->
    <div class="round-information-widget bar-main widget-container">
      <div class="settings-round-left">
        <p>Round Information</p>
        <!-- {{ barColor }} -->
      </div>
      <el-row>
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0 m-0">
          <div class="grid-content bg-purple start-info">
            <p>Start Info:</p>
          </div>
        </el-col></el-row>
      <el-row :gutter="10" class="rounded m-0">
        <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="p-0 m-0">
          <div class="grid-content bg-purple d-flex round-time-watch settings-round-information-row rounded-1">
            <img src="~@/assests/icons/watch.svg" alt="" />
            <p>{{ startTime }}</p>
          </div>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="p-0 m-0">
          <div class="grid-content bg-purple d-flex round-time-watch settings-round-information-row rounded-1">
            <img src="~@/assests/icons/round-information-location.svg" alt="" />
            <p>Off Hole {{ startHole }}</p>
          </div>
        </el-col>
      </el-row>

      <el-row :gutter="10" class="row-hole">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="grid-content bg-purple start-info info-location">
            <p>Location:</p>
          </div>
        </el-col>
      </el-row>

      <el-row>
        <div class="d-flex justify-content-start">
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-start round-time-watch-halfway">
              <div class="number-teetime-round"
                :style="[{ 'background-color': getPlayerData ? getPlayerData.color : '' }, { 'border-radius': getPlayerData.isCart == false ? '100%' : '' }]">
                {{ getPlayerData && getPlayerData.tag ? getPlayerData.tag : 'NA' }}
              </div>
              <p>
                <b> Hole {{ currentHole }} </b> <br />
                <span>{{ sectionName }}</span>
              </p>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="settings-round-time-info">
            <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
              <div class="time-line-round"><span><img src="~@/assests/icons/line-round-information.svg" alt="" />
                </span>
                <p class="m-0 round-info-text">
                  <span>
                    {{ getRoundInformation.groupAhead ? getRoundInformation.groupAhead.positionalGap : '0' }}
                  </span> &nbsp; {{ getRoundInformation.groupAhead ? getRoundInformation.groupAhead.time : '0' }} mins
                  &nbsp;

                </p>
                <span><img src="~@/assests/icons/line-round-information.svg" alt="" /> </span>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="8" :lg="8" :xl="8" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-start round-time-watch-halfway">
              <div class="number-teetime-round-allow"
                :class="{ 'circle-tag': getRoundInformation.groupAhead && !getRoundInformation.groupAhead.isCart }"
                :style="{ 'background-color': getRoundInformation.groupAhead ? getRoundInformation.groupAhead.color : '' }">
                {{ getRoundInformation.groupAhead ? getRoundInformation.groupAhead.tag : 'No' }}
              </div>
              <p><b>Group</b> <br />
                <span>Ahead</span>
              </p>
            </div>
          </el-col>
        </div>
      </el-row>

      <el-row :gutter="10" class="row-hole">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="d-flex grid-content bg-purple start-info info-time justify-content-between mb-2">
            <div>Time:</div>
            <div class="badge-style" v-if="getRoundInformation.goalTimeName != undefined">{{
              getRoundInformation.goalTimeName }}</div>
          </div>
        </el-col>
        <div class="time-hole">
          <el-col :xs="24" :sm="24" :md="7" :lg="7" :xl="7" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
              <div class="timeline-current">
                <span class="variable-color-stick" :style="{ 'background': barColor }" />
                <p class="p-0 m-0">{{ getRoundInformation.currentTime }} <br />
                  <span> Current</span>
                </p>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="7" :lg="7" :xl="7" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
              <div class="timeline-current">
                <span class="variable-color-stick" :style="{ 'background': barColor }" />
                <p class="p-0 m-0">{{ getRoundInformation.projectedTime }}<br />
                  <span> Projected</span>
                </p>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="7" :lg="7" :xl="7" class="settings-round-information-row">
            <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
              <div class="timeline-current"><img src="~@/assests/icons/round-goal.svg" alt="" />
                <p class="p-0 m-0">{{ getRoundInformation.goalTime }}<br />
                  <span> Goal</span>
                </p>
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
import { mapGetters, mapActions, mapMutations } from 'vuex'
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
    roundInfoData: {
      type: Object,
      default: null,
    },
  },
  watch: {
    playerData: {
      immediate: true,
      deep: true,
      handler(newValue, oldValue) {
        this.updateData()
      },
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
    roundInfoData: {
      handler(newValue, oldValue) {
        this.roundInfo = newValue
      },
    },
  },
  mounted() {
    this.updateData()
    this.seen = checkVisibility(this.getWidgetOrder, 'Round Information')
  },
  computed: {
    ...mapGetters('tagSideBar', ['getRoundId']),
    getWidgetOrder() {
      return this.$store.getters['tagSideBar/getWidgetOrder']
    },
    getRoundInformation() {
      return this.roundInfo
    },
    getPlayerData() {
      return this.$store.getters['tagSideBar/getPlayerData']
    },
    startTime() {
      return this.roundInfo ? this.roundInfo.startTime : 'NA'
    },
    startHole() {
      return this.getRoundInformation ? this.getRoundInformation.startHole : 'NA'
    },
    currentHole() {
      return this.getRoundInformation ? (this.getRoundInformation.currentHole ? this.getRoundInformation.currentHole.number : 'NA') : 'NA'
    },
    sectionName() {
      return this.playerData ? (this.playerData.sectionName ? this.playerData.sectionName.substring(7) : 'NA') : 'NA'
    },
    barColor() {
      if (this.getRoundInformation && this.getRoundInformation.pace && this.getRoundInformation.pace.text === 'On - Pace') {
        return '#89BF40'
      }
      return '#E93939'
    }
  },
  data() {
    return {
      roundInfo: '',
      seen: '',
      isLoading: false,
    }
  },

  methods: {
    ...mapActions('tagSideBar', ['setRoundInformation']),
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
      // await this.getRoundInformationDate();
    },

    //--------------Round Information----------------------
    // async getRoundInformationDate(){
    // let id=this.getRoundId;
    // this.isLoading = true;
    // try{
    //     const res=await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/roundInfoByRoundId/${id}`);
    //     this.roundInfo=res;
    //     this.setRoundInformation(res);
    // }catch(error){
    // }
    // this.isLoading = false;
    // },
    //------------FORMAT TAG-------------------------
    formatLocationTag(tag) {
      return tag.length < 2 ? '0' + tag : tag
    },
  },

  components: { WhiteLoaderIcon, LoaderIcon },
}
</script>

<style scoped>
.variable-color-stick {
  width: 3px;
  height: 40px;
  background: #89BF40;
  border-radius: 4px;
  margin-right: 8px;
}

.circle-tag {
  border-radius: 20px;
}

.widget-container {
  background-blend-mode: overlay;
}

.widget-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgb(8 8 8 / 89%);
  /* overlay color */
  z-index: 3;
  /* make sure the overlay is on top */
}

.center-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
</style>

<style scoped>
.badge-style {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 10px;
  padding: 2px 14px;
  border-radius: 100px;
  background: #0090d0;
  border-radius: 20px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #ffffff;
}

.gapmonitor-fairway,
.number-teetime-round,
.number-teetime-round-allow {
  border: 1px solid #fff;
  font-family: "Barlow Condensed";
  font-style: normal;
  color: #fff;
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
}

.round-info-text {
  display: flex;
  flex-direction: column;
}
</style>
