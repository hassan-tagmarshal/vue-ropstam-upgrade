<template>
  <div class="fix-info">
    <!-- Checkin Widget Start -->
    <div class="intevaction-widget bar-main widget-container" v-show="interaction">
      <div class="settings-round-left"> <p>Checkin </p> <img src="~@/assests/icons/close.svg" @click="interaction = !interaction" :class="{ maparrow: collapse }" class="gap-arrow-widgets" /> </div>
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
                    >{{ pace }}<br />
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

        <el-row :gutter="24" class="row-hole">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple start-info info-time-intervention">
              <p class="margin-left-fence-breached1 mb-1">Information </p>
            </div>
          </el-col>
          <div class="time">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" :class="['grid-content', 'bg-purple', 'w-100', 'round-time-watch-halfway', 'intervention-bubble', 'small-dot', dotBeforeClass]">
              <div class="grid-content bg-purple w-100 round-time-watch-halfway">
                <el-row>
                  <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                    <div class="intervention-info-text">
                      <p class="p-0 m-0"
                        ><img class="" src="~@/assests/icons/watch.svg" alt="" />
                        <span class="ms-2"> {{ Time }} </span>
                      </p>
                    </div>
                  </el-col>
                  <el-col :xs="14" :sm="14" :md="14" :lg="14" :xl="14">
                    <div class="intervention-info-text me-2">
                      <img class="icon" src="~@/assests/icons/round-information-location.svg" alt="Location Icon" />
                      <span class="ms-2"> {{section}} </span>
                    </div>
                  </el-col>
                </el-row>
                <div class="intervention-info-text">
                  <p class="pt-1 m-0 marshal-name">{{ Marshal }}:</p>
                  <span> {{ Note }} </span>
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
        <el-row :gutter="10" class="row-hole">
          <div class="text-end">
            <div class="text-center line-round-infor-intervention">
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
    <!--  Checkin  Widget  Ends -->
  </div>
</template>

<script>
import '../../../assests/css/trackmap.css'
import { mapGetters } from 'vuex'
export default {
  computed: {
    ...mapGetters('trackMap', ['getCheckInData']),
    tag() {
      return this.getCheckInData ? (this.getCheckInData.round ? this.getCheckInData.round.tag : 'NA') : 'NA'
    },
    pace() {
      return this.getCheckInData ? (this.getCheckInData.round ? this.getCheckInData.round.pace : 'NA') : 'NA'
    },
    section() {
      return this.getCheckInData ? (this.getCheckInData.section ? this.getCheckInData.section : 'NA') : 'NA'
    },
    paceStatus() {
      return this.getCheckInData ? (this.getCheckInData.round ? this.getCheckInData.round.paceStatus : 'NA') : 'NA'
    },
    isCart() {
      return this.getCheckInData ? this.getCheckInData.isCart : 'NA'
    },
    isApp() {
      return this.getCheckInData ? this.getCheckInData.isApp : 'NA'
    },
    isProjected() {
      return this.getCheckInData ? this.getCheckInData.isProjected : 'NA'
    },
    isProblem() {
      return this.getCheckInData ? this.getCheckInData.isProblem : 'NA'
    },
    roundColor() {
      return this.getCheckInData ? (this.getCheckInData.round ? this.getCheckInData.round.color : 'NA') : 'NA'
    },
    dotBeforeClass() {
      return {
        'dot-class': !!this.roundColor // Use a class if roundColor is present
      }
    },
    playTime() {
      return this.getCheckInData ? (this.getCheckInData.round ? this.getCheckInData.round.playTime : 'NA') : 'NA'
    },
    Time() {
      return this.getCheckInData ? (this.getCheckInData.time ? this.getCheckInData.time : 'NA') : 'NA'
    },
    Marshal() {
      return this.getCheckInData ? (this.getCheckInData.marshal ? this.getCheckInData.marshal : 'NA') : 'NA'
    },
    Note() {
      return this.getCheckInData ? (this.getCheckInData.note ? this.getCheckInData.note : 'NA') : 'NA'
    },
    hole() {
      return this.getCheckInData ? (this.getCheckInData.section ? this.getCheckInData.section : 'NA') : 'NA'
    },
    batteryPercentage() {
      return this.getCheckInData ? (this.getCheckInData.batteryPercentage ? this.getCheckInData.batteryPercentage : 0) : 0
    },
  },
  data() {
    return {
      collapse: false,
      interaction: true,
    }
  },
  watch: {
    roundColor(newColor) {
      this.setDynamicColor()
    }
  },
  methods: {
      //------------SET DOT COLORS-----------------
      setDynamicColor() {
    if (this.roundColor) {
      document.documentElement.style.setProperty('--dynamic-color', this.roundColor);
    }
  },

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

  mounted(){
    this.setDynamicColor();
  }
}
</script>

<style scoped>
.margin-left-fence-breached1 {
  margin-left: 10px !important;
}
.height_intervention {
  height: 100%;
}
.dot-class::before {
  content: '';
    display: block;
    position: absolute;
    top: 5px;
    right: 5px;
    height: 8.38px !important;
    height: 100%;
    background-color: var(--dynamic-color) !important;
}
</style>
