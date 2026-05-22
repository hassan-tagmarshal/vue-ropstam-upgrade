<template>
  <div
    ref="paceDisruptorInfo"
    id="paceDisruptorInfo"
    class="pace-disruptor-info"
  >
    <div
      class="pace-disruptor-information-widget bar-main widget-container"
      :style="`
            margin-top: 0px !important;
            position: absolute;
            top: -252px;
            margin-left: 5px !important;
            height: 242px !important;
          `"
    >
      <div class="settings-round-left">
        <p>Pace Disruptors</p>
        <img
          src="~@/assests/icons/close.svg"
          :class="{ maparrow: collapsePaceDisruptor }"
          class="gap-arrow-widgets"
        />
      </div>
      <div class="pace-disruptor-loader" v-if="!isPaceDisruptorLoading">
        <img
          style="width: 160px; height: 160px"
          src="~@/assests/icons/loading-green.svg"
          alt=""
        />
      </div>
      <div v-else>
        <template v-if="!collapsePaceDisruptor">
          <el-row :gutter="10" class="row-hole">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple start-info info-time"></div>
            </el-col>
          </el-row>
          <el-row :gutter="10" class="row-hole mt-1">
            <div class="time-hole pace-disruptor-info">
              <el-col :xs="24" :sm="6" :md="6" :lg="6" :xl="6" class="">
                <div
                  class="grid-content bg-purple d-flex w-100 justify-content-center box-fix-check"
                >
                  <div class="timeline-current">
                    <div class="round-main-boxes">
                      <div class="round-number-boxes">
                        <div
                          class="round-box main-round-box-tag-fix"
                          :class="{ 'circle-tag': !paceDisruptorIsCart }"
                          :style="`background:${paceDisruptorRoundColor} !important;`"
                        >
                          <span>{{ paceDisruptorRoundTag }}</span>
                        </div>
                      </div>
                      <span
                        v-if="paceDisruptorIsProblem"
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
                        v-else-if="paceDisruptorIsProjected"
                        class="box-img-widgets"
                        style="background-color: #313131 !important"
                      >
                        <img src="@/assests/icons/projected.svg" alt="" />
                      </span>
                      <span
                        v-else-if="paceDisruptorIsApp"
                        class="box-img-widgets"
                        style="background-color: #313131 !important"
                      >
                        <img src="@/assests/icons/phone.svg" alt="" />
                      </span>
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col
                :xs="8"
                :sm="8"
                :md="8"
                :lg="8"
                :xl="8"
                class="settings-round-information-row intervention-bubble"
              >
                <div
                  class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway"
                >
                  <div class="timeline-current">
                    <span
                      class="daily-info-img"
                      :style="`background:${paceDisruptorRoundColor};`"
                    ></span>
                    <p class="p-0 m-0">
                      {{ paceDisruptorRoundPace }}
                      <br />
                      <span>{{ paceDisruptorPaceStatus }}</span>
                    </p>
                  </div>
                </div>
              </el-col>
              <el-col
                :xs="8"
                :sm="8"
                :md="8"
                :lg="8"
                :xl="8"
                class="settings-round-information-row intervention-bubble"
              >
                <div
                  class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway"
                >
                  <div class="timeline-current">
                    <span
                      class="daily-info-img"
                      :style="`background:${paceDisruptorRoundColor};`"
                    ></span>
                    <p class="p-0 m-0">
                      {{ paceDisruptorRoundPlayTime }}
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
              <el-col
                :xs="10"
                :sm="10"
                :md="10"
                :lg="10"
                :xl="10"
                class="settings-round-information-row intervention-bubble"
              >
                <div
                  class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway"
                >
                  <div class="timeline-current">
                    <p class="p-0 m-0">
                      <img class="" src="~@/assests/icons/watch.svg" alt="" />
                      <span class="ms-2">{{ paceDisruptorRoundTime }}</span>
                    </p>
                  </div>
                </div>
              </el-col>
              <el-col
                :xs="12"
                :sm="12"
                :md="12"
                :lg="12"
                :xl="12"
                class="settings-round-information-row intervention-bubble"
              >
                <div
                  class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway"
                >
                  <div class="timeline-current">
                    <p class="p-0 m-0">
                      <img
                        class=""
                        src="~@/assests/icons/locationbarchart.svg"
                        alt=""
                      />
                      <span class="ms-2">{{ paceDisruptorSection }}</span>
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
                <el-progress
                  v-if="paceDisruptorBatteryPercentage !== null"
                  :percentage="paceDisruptorBatteryPercentage"
                  :color="customColorMethod(paceDisruptorBatteryPercentage)"
                ></el-progress>
                <span v-else class="text-white" style="margin: auto"
                  >No Battery Info</span
                >
                <img src="~@/assests/icons/battery-icon.svg" alt="" />
              </div>
            </div>
          </el-row>
        </template>
      </div>
      <div class="bottom-cone-fixInfo"></div>
    </div>
    <!--  Pace Disruptor Information Widget  Ends -->
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "PaceDisruptorInfo",
  props: {
    isPaceDisruptorLoading: {
      type: Boolean,
      required: true,
    },
    collapsePaceDisruptor: {
      type: Boolean,
      required: true,
    },
  },
  data() {
    return {
      // paceDisruptorData: null,
    };
  },
  computed: {
    ...mapGetters("trackMap", ["getPaceDisruptorInformation"]),

    paceDisruptorInfohassan() {
      return this.getPaceDisruptorInformation
    },

    paceDisruptorRoundTag() {
      return this.getPaceDisruptorInformation?.round?.tag
        ? this.getPaceDisruptorInformation.round.tag
        : ''
    },
    paceDisruptorRoundPace() {
      return this.getPaceDisruptorInformation?.round?.pace
        ? this.getPaceDisruptorInformation.round.pace
        : ''
    },
    paceDisruptorPaceStatus() {
      return this.getPaceDisruptorInformation?.round?.paceStatus
        ? this.getPaceDisruptorInformation.round.paceStatus
        : 'NA'
    },
    paceDisruptorRoundColor() {
      return this.getPaceDisruptorInformation?.round?.color
        ? this.getPaceDisruptorInformation.round.color
        : 'NA'
    },
    paceDisruptorIsApp() {
      return this.getPaceDisruptorInformation ? this.getPaceDisruptorInformation.isApp : false
    },
    paceDisruptorIsProjected() {
      return this.getPaceDisruptorInformation ? this.getPaceDisruptorInformation.isProjected : false
    },
    paceDisruptorIsProblem() {
      return this.getPaceDisruptorInformation ? this.getPaceDisruptorInformation.isProblem : false
    },
    paceDisruptorIsCart() {
      return this.getPaceDisruptorInformation ? this.getPaceDisruptorInformation.isCart : false
    },
    paceDisruptorRoundPlayTime() {
      return this.getPaceDisruptorInformation?.round?.playTime
          ? this.getPaceDisruptorInformation.round.playTime
          : ''
    },
    paceDisruptorRoundTime() {
      return this.getPaceDisruptorInformation?.time
        ? this.getPaceDisruptorInformation.time
        : ''
    },
    paceDisruptorSection() {
      return this.getPaceDisruptorInformation?.section
        ? this.getPaceDisruptorInformation.section
        : ''
    },
    paceDisruptorBatteryPercentage() {
      return this.getPaceDisruptorInformation?.batteryPercentage
        ? this.getPaceDisruptorInformation.batteryPercentage
        : null
    },
  },
};
</script>

<style scoped>
#paceDisruptorInfo {
  display: none;
}

.pace-disruptor-loader {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Ensure proper z-index for pace disruptor display */
.PaceDisruptorInfoDisplay {
  z-index: 1000 !important;
}

/* Override any specific styles if needed */
.pace-disruptor-info .round-events-row {
  color: #f0eded !important;
  padding: 10px 0 0 0;
}

.pace-disruptor-info .round-events-row span {
  border: 2px solid #f0eded;
  padding: 5px 7px;
}

.pace-disruptor-information-widget {
  position: absolute;
  z-index: 1000000000000000000000000;
  background: #222222 !important;
  border: 0.01em solid white;
  border-radius: 10px;
  border-bottom-left-radius: 0px;
  display: flex;
  width: 320px;
  height: 235px;
  flex-direction: column;
  justify-content: unset;
  padding: 10px !important;
}
</style>
