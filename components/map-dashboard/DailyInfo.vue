<template>
  <div>
    <!-- Daily Info Widget Start -->
    <div id="dailyInfo" class="daily-info-widget bar-main widget-container" style="background-color: #222222 !important" :style="{ height: styleObject + 'px', 'margin-top': 10 + 'px !important' }">
      <div class="settings-round-left border-daily d-flex justify-content-between">
        <p>DAILY INFO </p>
        <img src="~@/assests/icons/arrow-map-dashboard.svg" class="gap-arrow-widgets-goal" :class="{ maparrow: collapse }" @click=";(collapse = !collapse), $emit('resetPosition', 'dailyInfoId')" />
      </div>
      <div v-if="!collapse" class="card-body">
        <el-row :gutter="10" class="hole-daily">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0">
            <div class="grid-content bg-purple start-info info-time">
              <p>Round Time: </p>
            </div>
          </el-col>
          <div :class="{ 'time-hole': true, 'daily-info': true, 'w-75': goalTime <= dailyAverage, 'w-100': goalTime > dailyAverage }">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current current-color-hole">
                  <div class="color-bar-hole-blue"></div>
                  <p class="p-0 m-0"
                    >{{ goalTime }}<br />
                    <span> Goal time</span></p
                  >
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
        <el-row :gutter="10" class="hole-daily mt-1">
          <div :class="{ 'time-hole': true, 'daily-info': true, 'w-75': dailyAverage <= goalTime, 'w-100': dailyAverage > goalTime }" :style="{ border: '1px solid ' + widgetDailyInfo.color, 'border-radius': '4px' }">
            <el-col :xs="24" :sm="17" :md="17" :lg="15" :xl="15" class="settings-round-information-row daily-average-left">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current current-color-hole">
                  <div class="color-bar-hole" :style="{ backgroundColor: widgetDailyInfo.color }"></div>
                  <p class="daily-average p-0 m-0"
                    >{{ dailyAverage }} <br />
                    <span> Daily Average</span></p
                  >
                </div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="7" :md="7" :lg="9" :xl="9" class="settings-round-information-row daily-average-right">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current current-color-hole">
                  <p class="p-0 m-0 watch-halfway-round"
                    >{{ paceInfo ? paceInfo : 'NA' }}<br />
                    <span></span
                  ></p>
                </div>
              </div>
            </el-col>
          </div>
        </el-row>

        <el-row :gutter="10" class="hole-daily mt-2">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="p-0">
            <div class="grid-content bg-purple start-info info-time">
              <p>Groups </p>
            </div>
          </el-col>
          <div class="time-hole daily-info">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current current-color-hole">
                  <div class="color-bar-hole-blue"></div>
                  <p class="p-0 m-0"
                    >{{ inPlay }} <br />
                    <span> In Play</span></p
                  >
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
        <el-row :gutter="10" class="hole-daily mt-1">
          <div class="time-hole daily-info w-75">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current current-color-hole">
                  <div class="color-bar-hole-orange"></div>
                  <p class="p-0 m-0"
                    >{{ onPace }} <br />
                    <span> On Pace</span></p
                  >
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
      </div>
    </div>
    <!--  Daily Info Widget  Ends -->
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
export default {
  mounted() {
    this.getWidgetDailyInfo()
  },
  created() {
    this.intervalId = setInterval(() => {
      this.getWidgetDailyInfo()
    }, 30000)
  },
  beforeDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  },
  watch: {
    getMapWidgets: {
      immediate: true,
      deep: true,
      handler(newValue, oldValue) {
        this.getWidgetDailyInfo()
      },
    },
  },
  computed: {
    ...mapGetters('mapDashboard', ['getMapWidgets']),
    styleObject: {
      get() {
        let data = this.collapse ? 40 : 315
        return data
      },
    },
    goalTime() {
      return this.widgetDailyInfo ? this.widgetDailyInfo.goalTime : 'NA'
    },
    dailyAverage() {
      return this.widgetDailyInfo ? this.widgetDailyInfo.dailyAverage : 'NA'
    },
    inPlay() {
      return this.widgetDailyInfo ? this.widgetDailyInfo.inPlay : 'NA'
    },
    onPace() {
      return this.widgetDailyInfo ? this.widgetDailyInfo.onPace : 'NA'
    },
    paceInfo() {
      return this.widgetDailyInfo ? this.widgetDailyInfo.paceInfo : 'NA'
    },
  },

  data() {
    return {
      seen: this.getMapWidgets,
      collapse: false,
      widgetDailyInfo: '',
      intervalId: null,
    }
  },
  methods: {
    ...mapActions('tagSideBar', ['index']),
    //-------------------GET WIDGET GOALS---------------------
    async getWidgetDailyInfo() {
      const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/widgetDailyInfo`, '')
      this.widgetDailyInfo = res
      this.$emit('data-updated', this.widgetDailyInfo)
    },
  },
  watch: {
    widgetDailyInfo: {
      handler() {
        this.$nextTick(() => {
          let clonedElement = document.querySelector('#dailyInfoId-cloned')
          if (clonedElement) clonedElement.getElementsByClassName('card-body')[0].innerHTML = document.querySelector('#dailyInfoId').getElementsByClassName('card-body')[0].innerHTML
        })
      },
      immediate: true,
    },
  },
}
</script>

<style>
.maparrow {
  transform: rotate(-180deg);
  transition: all 0.3s ease-in-out;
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
  background: rgb(8 8 8 / 89%); /* overlay color */
  z-index: 100000; /* make sure the overlay is on top */
}
.center-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
.daily-info-green {
  background-color: #89bf40;
}

.current-color-hole .color-bar-hole {
  width: 3px;
  height: 40px !important;
  border-radius: 10px;
  background-color: #e93939;
}
.current-color-hole .color-bar-hole-blue {
  width: 3px;
  height: 40px !important;
  border-radius: 10px;
  background-color: #0090d0;
}
.current-color-hole .color-bar-hole-orange {
  width: 3px;
  height: 40px !important;
  border-radius: 10px;
  background-color: #ff9933;
}

.current-color-hole .red-bar {
  width: 3px;
  height: 40px !important;
  border-radius: 10px;
  background-color: #e93939;
}

.current-color-hole .green-bar {
  width: 3px;
  height: 40px !important;
  border-radius: 10px;
  background-color: green;
}
.timeline-current > .watch-halfway-round{
  font-family: "Barlow Condensed";
    font-style: normal;
    font-weight: 500;
    font-size: 15px !important;
    line-height: 90%;
    margin-left: 5px !important;
    color: #ffffff;
    width: 100%;
    text-align: center;
}
</style>
