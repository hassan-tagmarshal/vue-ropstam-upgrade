<template>
  <div class="fix-info">
    <!-- Intervention Widget Start -->
    <div class="intevaction-widget bar-main widget-container" v-show="interaction">
      <div class="settings-round-left">
        <p>Intervention</p>
        <img
          src="~@/assests/icons/close.svg"
          @click="interaction = !interaction"
          :class="{ maparrow: collapse }"
          class="gap-arrow-widgets"
        />
      </div>
      <template v-if="!collapse">
        <div class="height_intervention">
          <el-row :gutter="10" class="row-hole">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple start-info info-time"></div>
            </el-col>
          </el-row>
          <el-row :gutter="10" class="row-hole mt-1">
            <div class="time-hole fix-info">
              <el-col
                :xs="24"
                :sm="6"
                :md="6"
                :lg="6"
                :xl="6"
                class=""
              >
                <div class="grid-content bg-purple d-flex w-100 justify-content-center box-fix-check">
                  <div class="timeline-current">
                    <div class="round-main-boxes">
                      <div class="round-number-boxes">
                        <div
                          :class="['round-box', 'main-round-box-tag-fix', tagBoxClass]"
                        >
                          <span>{{ tag }}</span>
                        </div>
                      </div>
                      <span
                        v-if="isProblem"
                        class="box-img-widgets"
                        style="background: #e93939"
                      >
                        <img
                          src="@/assests/icons/problem.svg"
                          style="width: 14px; height: 14px"
                          alt=""
                        />
                      </span>
                      <span
                        v-else-if="isProjected"
                        class="box-img-widgets"
                        style="background-color: #313131 !important"
                      >
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span
                        v-else-if="isApp"
                        class="box-img-widgets"
                        style="background-color: #313131 !important"
                      >
                        <img src="@/assests/icons/phone.svg" alt="" />
                      </span>
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                <div
                  class="grid-content bg-purple d-flex w-100 justify-content-center intervention-bubble"
                >
                  <div class="timeline-current">
                    <span
                      class="daily-info-img"
                      :style="`background:${this.roundColor};`"
                    ></span>
                    <p class="p-0 m-0">
                      {{ pace }}<br />
                      <span> {{ paceStatus }}</span>
                    </p>
                  </div>
                </div>
              </el-col>
              <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                <div
                  class="grid-content bg-purple d-flex w-100 justify-content-center intervention-bubble"
                >
                  <div class="timeline-current">
                    <span
                      class="daily-info-img"
                      :style="`background:${this.roundColor};`"
                    ></span>
                    <p class="p-0 m-0">
                      {{ playTime }} <br />
                      <span> Play Time</span>
                    </p>
                  </div>
                </div>
              </el-col>
            </div>
          </el-row>
          <el-row :gutter="24">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple start-info info-time-intervention">
                <p class="margin-left-fence-breached1">Information</p>
              </div>
            </el-col>
            <div class="time">
              <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                <div
                  :class="['grid-content', 'bg-purple', 'w-100', 'round-time-watch-halfway', 'intervention-bubble', 'small-dot', dotBeforeClass]"
                >
                  <el-row>
                    <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                      <div class="intervention-info-text">
                        <p class="p-0 m-0">
                          <img class="" src="~@/assests/icons/watch.svg" alt="" />
                          <span class="ms-2"> {{ Time }} </span>
                        </p>
                      </div>
                    </el-col>
                    <el-col :xs="14" :sm="14" :md="14" :lg="14" :xl="14">
                      <div class="intervention-info-text ms-3">
                        <img
                          class="icon"
                          src="~@/assests/icons/round-information-location.svg"
                          alt="Location Icon"
                        />
                        <span class="ms-2"> {{section}} </span>
                      </div>
                    </el-col>
                  </el-row>
                  <div class="intervention-info-text">
                    <p class="pt-3 pb-1 m-0 marshal-name">{{ Marshal }}:</p>
                    <span> {{ Note }} </span>
                  </div>
                </div>
              </el-col>
            </div>
          </el-row>
          <el-row :gutter="10">
            <div class="text-end line-inter-pad">
              <div class="text-center line-round-infor-intervention">
                <!-- <img src="~@/assets/icons/line-round-info.svg" alt=""> -->
              </div>
              <div class="d-flex progress-bar-device">
                <el-progress
                  :percentage="batteryPercentage"
                  :color="customColor(batteryPercentage)"
                ></el-progress>
                <img src="~@/assests/icons/battery-icon.svg" alt="" />
              </div>
            </div>
          </el-row>
        </div>
      </template>
      <!-- <div class="bottom-cone"></div> -->
      <div class="bottom-cone-fixInfo"></div>
    </div>
    <!--  Intervention Widget  Ends -->
  </div>
</template>

<script>
import '../../../assests/css/trackmap.css'
import { mapGetters } from 'vuex'

export default {
  computed: {
    ...mapGetters('trackMap', ['getInterventionsData']),
    tag() {
      return this.getInterventionsData
        ? this.getInterventionsData.round
          ? this.getInterventionsData.round.tag
          : 'NA'
        : 'NA'
    },
    pace() {
      return this.getInterventionsData
        ? this.getInterventionsData.round
          ? this.getInterventionsData.round.pace
          : 'NA'
        : 'NA'
    },
    section() {
      return this.getInterventionsData
        ? this.getInterventionsData.section
          ? this.getInterventionsData.section
          : 'NA'
        : 'NA'
    },
    paceStatus() {
      return this.getInterventionsData
        ? this.getInterventionsData.round
          ? this.getInterventionsData.round.paceStatus
          : 'NA'
        : 'NA'
    },
    playTime() {
      return this.getInterventionsData
        ? this.getInterventionsData.round
          ? this.getInterventionsData.round.playTime
          : 'NA'
        : 'NA'
    },
    isCart() {
      return this.getInterventionsData ? this.getInterventionsData.isCart : 'NA'
    },
    isApp() {
      return this.getInterventionsData ? this.getInterventionsData.isApp : 'NA'
    },
    roundColor() {
      return this.getInterventionsData
        ? this.getInterventionsData.round
          ? this.getInterventionsData.round.color
          : ''
        : 'NA'
    },
    dotBeforeClass() {
      return {
        'dot-class': !!this.roundColor // Use a class if roundColor is present
      }
    },

    tagBoxClass() {
      return {
        'box-class': !!this.roundColor // Use a class if roundColor is present
      }
    },
    isProjected() {
      return this.getInterventionsData
        ? this.getInterventionsData.isProjected
        : 'NA'
    },
    isProblem() {
      return this.getInterventionsData
        ? this.getInterventionsData.isProblem
        : 'NA'
    },
    interventionColor() {
      return this.getInterventionsData
        ? this.getInterventionsData.round
          ? this.getInterventionsData.round.color
          : 'NA'
        : 'NA'
    },
    Time() {
      return this.getInterventionsData
        ? this.getInterventionsData.time
          ? this.getInterventionsData.time
          : 'NA'
        : 'NA'
    },
    Marshal() {
      return this.getInterventionsData
        ? this.getInterventionsData.marshal
          ? this.getInterventionsData.marshal
          : 'NA'
        : 'NA'
    },
    Note() {
      return this.getInterventionsData
        ? this.getInterventionsData.note
          ? this.getInterventionsData.note
          : 'NA'
        : 'NA'
    },
    hole() {
      return this.getInterventionsData
        ? this.getInterventionsData.section
          ? this.getInterventionsData.section
          : 'NA'
        : 'NA'
    },
    batteryPercentage() {
      return this.getInterventionsData
        ? this.getInterventionsData.batteryPercentage
          ? this.getInterventionsData.batteryPercentage
          : 0
        : 0
    }
  },
  data() {
    return {
      collapse: false,
      interaction: true
    }
  },
  methods: {
    //------------SET DOT COLORS-----------------
    setDynamicColor() {
      if (this.roundColor) {
        document.documentElement.style.setProperty('--dynamic-color', this.roundColor)
      }
    },

    //------------BATTERY COLORS-----------------
    customColor(percentage) {
      if (percentage < 30) {
        return '#909399'
      } else if (percentage < 70) {
        return '#89BF40'
      } else {
        return '#67C23A'
      }
    }
  },
  watch: {
    roundColor(newColor) {
      this.setDynamicColor()
    }
  },
  mounted() {
    this.setDynamicColor()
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
  background-color: var(--dynamic-color) !important;
}

.box-class {
  background-color: var(--dynamic-color) !important;
}
</style>
