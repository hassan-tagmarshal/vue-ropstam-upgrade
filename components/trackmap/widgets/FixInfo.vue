<template>
  <div class="fix-info">
    <div
      class="fix-information-widget bar-main widget-container"
      :style="`
          margin-top: 0px !important;
          position: absolute;
          top:  -252px;
          margin-left: 5px !important;
          height: 232px !important;
        `">
      <div class="settings-round-left">
        <p>Fix Information</p>
        <img src="~@/assests/icons/close.svg" class="gap-arrow-widgets" />
      </div>
      <div class="fixinfo-loader" v-if="isLoading">
        <img style="width: 160px; height: 160px;" src="~@/assests/icons/loading-green.svg" alt="" />
      </div>
      <div v-else>
        <template>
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
                      <span class="ms-2">{{ time }}</span>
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
  </div>
</template>

<script>
export default {
  name: "FixInfo",
  props: {
    fixInformation: {
      type: Object,
      required: true,
      default: () => {
        return {
          isApp: false,
          isCart: false,
          isProblem: false,
          isProjected: false,
          time: 'NA',
          section: 'NA',
          round: {
            tag: 'NA',
            pace: 'NA',
            paceStatus: 'NA',
            playTime: 'NA',
            time: 'NA',
            type: 'NA',
            message: 'NA',
            color: 'NA',
          }
        }
      }
    },
  },
  computed: {
    isProblem() {
      return this.fixInformation.isProblem
    },
    isProjected() {
      return this.fixInformation.isProjected
    },
    isApp() {
      return this.fixInformation.isApp
    },
    isCart() {
      return this.fixInformation.isCart
    },
    roundColor() {
      return this.fixInformation.round.color
    },
    roundTag() {
      return this.fixInformation.round.tag
    },
    roundPace() {
      return this.fixInformation.round.pace
    },
    section() {
      return this.fixInformation.section
    },
    paceStatus() {
      return this.fixInformation ? (this.fixInformation.round ? this.fixInformation.round.paceStatus : 'NA') : 'NA'
    },
    roundPlayTime() {
      return this.fixInformation.round.playTime
    },
    time() {
      return this.fixInformation.time
    },
    type() {
      return this.fixInformation.type || 'Fix Information'
    },
    message() {
      return this.fixInformation ? (this.fixInformation.message ? this.fixInformation.message : 'NA') : 'NA'
    },
    hole() {
      return this.fixInformation ? (this.fixInformation.section ? this.fixInformation.section : 'NA') : 'NA'
    },
    batteryPercentage() {
      if (this.fixInformation && this.fixInformation.batteryPercentage) {
        return this.fixInformation.batteryPercentage;
      } else {
        return '0';
      }
    }
  },
  data() {
    return {
      isLoading: false,
    }
  },
  methods: {
    openTagDetails(tagId) {
      this.$emit("openTagDetails", tagId)
    },
    customColorMethod(percentage) {
      return percentage < 30 ? "#909399" : percentage < 70 ? "#89BF40" : "#67c23a"
    }
  },
  watch: {},
  mounted() {
    /*this.$nextTick(() => {
      this.$refs.fixInfo.style.top = `${this.$refs.fixInfo.offsetHeight + 20}px`
    })*/
  }
}
</script>

<style scoped>

</style>
