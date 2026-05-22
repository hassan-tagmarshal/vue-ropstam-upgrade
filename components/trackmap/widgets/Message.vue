<template>
  <div class="fix-info">
    <!-- Intervention Widget Start -->
    <div class="intevaction-widget bar-main widget-container" v-show="interaction">
      <div class="settings-round-left">
        <p>{{ type }}</p>
        <img src="~@/assests/icons/close.svg" @click="interaction = !interaction" :class="{ maparrow: collapse }"
          class="gap-arrow-widgets" />
      </div>
      <!-- Intervention Data - Collapsed View Check -->
      <template v-if="!collapse">

        <div class="height_intervention">
          <!-- Grid for Round and Info -->
          <el-row :gutter="10" class="row-hole">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple start-info info-time"></div>
            </el-col>
          </el-row>

          <!-- Round Data and Play Time Display -->
          <el-row :gutter="10" class="row-hole mt-1">
            <div class="time-hole fix-info">
              <el-col :xs="24" :sm="6" :md="6" :lg="6" :xl="6">
                <div class="grid-content bg-purple d-flex w-100 justify-content-center box-fix-check">
                  <div class="timeline-current">
                    <div class="round-main-boxes">
                      <div class="round-number-boxes">
                        <div :class="['round-box', 'main-round-box-tag-fix', tagBoxClass]" :style="`background:${roundColor} !important;`">
                          <span>{{ tag }}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                <div class="grid-content bg-purple d-flex w-100 justify-content-center intervention-bubble">
                  <div class="timeline-current">
                    <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                    <p class="p-0 m-0">
                      {{ pace }}<br />
                      <span> {{ paceStatus }}</span>
                    </p>
                  </div>
                </div>
              </el-col>
              <el-col :xs="8" :sm="8" :md="8" :lg="8" :xl="8">
                <div class="grid-content bg-purple d-flex w-100 justify-content-center intervention-bubble">
                  <div class="timeline-current">
                    <span class="daily-info-img" :style="`background:${roundColor};`"></span>
                    <p class="p-0 m-0">
                      {{ playTime }} <br />
                      <span> Play Time</span>
                    </p>
                  </div>
                </div>
              </el-col>
            </div>
          </el-row>
          <!-- Information Section -->
          <el-row :gutter="24">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple start-info info-time-intervention">
                <p class="margin-left-fence-breached1">Information</p>
              </div>
            </el-col>
            <div class="time">
              <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
                <div
                  :class="['grid-content', 'bg-purple', 'w-100', 'round-time-watch-halfway', 'intervention-bubble', 'small-dot', dotBeforeClass]">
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
                        <img class="icon" src="~@/assests/icons/round-information-location.svg" alt="Location Icon" />
                        <span class="ms-2"> {{ section }} </span>
                      </div>
                    </el-col>
                  </el-row>
                  <div class="intervention-info-text">
                    <p class="pt-3 pb-1 m-0 marshal-name">{{ type }}</p>
                    <span> {{ message }} </span>
                  </div>
                </div>
              </el-col>
            </div>
          </el-row>
          <!-- Battery Status and Progress Bar -->
          <el-row :gutter="10">
            <div class="text-end line-inter-pad">
              <div class="text-center line-round-infor-intervention">
              </div>
              <div class="d-flex progress-bar-device">
                <el-progress :percentage="batteryPercentage" :color="customColor(batteryPercentage)"></el-progress>
                <img src="~@/assests/icons/battery-icon.svg" alt="" />
              </div>
            </div>
          </el-row>
        </div>
      </template>
      <!-- Bottom Cone Decoration -->
      <div class="bottom-cone-fixInfo"></div>
    </div>
    <!--  Intervention Widget Ends -->
  </div>
</template>

<script>
import '../../../assests/css/trackmap.css'
import { mapGetters } from 'vuex'

export default {
  //-------------COMPUTED PROPERTIES--------------
  computed: {
    ...mapGetters('trackMap', ['getMessageData']),
    tag() {
      return this.getMessageData[0]?.round?.tag ? this.getMessageData[0].round.tag : 'NA'
    },
    pace() {
      return this.getMessageData[0]?.round?.pace ? this.getMessageData[0].round.pace : 'NA'
    },
    section() {
      return this.getMessageData[0]?.section ? this.getMessageData[0].section : 'NA'
    },
    paceStatus() {
      return this.getMessageData[0]?.round?.paceStatus ? this.getMessageData[0].round.paceStatus : 'NA'
    },
    playTime() {
      return this.getMessageData[0]?.round?.playTime ? this.getMessageData[0].round.playTime : 'NA'
    },
    Time() {
      return this.getMessageData[0]?.time ? this.getMessageData[0].time : 'NA'
    },
    type() {
      return this.getMessageData[0]?.type ? this.getMessageData[0].type : 'NA'
    },
    message() {
      return this.getMessageData[0]?.message ? this.getMessageData[0].message : 'NA'
    },
    roundColor() {
      return this.getMessageData[0]?.round?.color ? this.getMessageData[0].round.color : '#89BF40'
    },
    dotBeforeClass() {
      return {
        'dot-class': this.roundColor // Use a class if roundColor is present
      }
    },
    tagBoxClass() {
      return {
        'box-class': this.roundColor // Use a class if roundColor is present
      }
    },
    hole() {
      return this.getMessageData ? (this.getMessageData[0].section ? this.getMessageData[0].section : 'NA') : 'NA'
    },
    batteryPercentage() {
      if (this.getMessageData && Array.isArray(this.getMessageData) && this.getMessageData.length > 0) {
        return this.getMessageData[0].batteryPercentage || '0';
      } else {
        return '0';
      }
    }
  },

  data() {
    return {
      collapse: false,
      interaction: true,
    }
  },

  methods: {
    notification() {
      const test = this.mutateNotification;
      return test;
    },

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
        return '#67C23A'
      }
    },
  },

  //------------MOUNTED LIFECYCLE-----------------
  mounted() {
    this.setDynamicColor();
    this.$store.dispatch('trackMap/getMessageData');
  },

  watch: {
    //------------COLLAPSE WATCHER-----------------
    collapse(newVal, oldVal) {
      this.setDynamicColor();
    }
  }
}
</script>
<style scoped>
.height_intervention{

}
</style>
