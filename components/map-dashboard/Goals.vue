<template>
  <div>
    <!-- Goals Widget Start -->
    <div id="goals" class="goals-widget bar-main widget-container" :style="{ height: styleObject + 'px' }">
      <div class="settings-round-left border-goals d-flex justify-content-between">
        <p>GOALS </p>
        <!-- <p style="color: whitesmoke;">{{ widgetGoals.roundsOnPace.color}}</p>  -->
        <img src="~@/assests/icons/arrow-map-dashboard.svg" :class="{ maparrow: collapse }" id="arrow-icon" class="gap-arrow-widgets-goal" @click=";(collapse = !collapse), $emit('resetPosition', 'goalId')" />
      </div>
      <div v-if="!collapse" class="card-body">
        <el-row class="hole-goals">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple start-info info-time gap-goals"> <p>Rounds On Pace </p> <p>Problem Groups Addressed</p> </div>
          </el-col>
          <div class="time-hole goals">
            <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="11" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <div class="color-bar" :style="{ backgroundColor: roundsOnPace.color }"></div>
                  <p class="p-0 m-0">{{ roundsOnPace.text }}</p>
                </div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="11" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <div class="color-bar" :style="{ backgroundColor: problemGroups.color }"></div>
                  <p class="p-0 m-0">{{ problemGroups.text }}</p>
                </div>
              </div>
            </el-col>
          </div>
        </el-row>

        <el-row class="hole-goals mt-3">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple start-info info-time gap-goals"> <p>Intervention Success </p> <p class="assignment-task">Assignment</p> </div>
          </el-col>
          <div class="time-hole goals">
            <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="11" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <div class="color-bar" :style="{ backgroundColor: interventionSuccess.color }"></div>
                  <p class="p-0 m-0">{{ interventionSuccess.text }}</p>
                </div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="11" :lg="11" :xl="11" class="settings-round-information-row">
              <div class="grid-content bg-purple d-flex w-100 justify-content-center round-time-watch-halfway">
                <div class="timeline-current">
                  <div class="color-bar" :style="{ backgroundColor: assignment.color }"></div>
                  <p class="p-0 m-0">{{ assignment.text }}</p>
                </div>
              </div>
            </el-col>
          </div>
        </el-row>
      </div>
    </div>
    <!--  Goals Widget Ends -->
  </div>
</template>

<script>
import { mapGetters, mapActions, mapMutations } from 'vuex'
export default {
  mounted() {
    this.getWidgetGoals()
  },
  created() {
    // document.getElementById("goals").addEventListener("click", this.closeWidget, true);
    this.intervalId = setInterval(() => {
      this.getWidgetGoals()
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
        this.getWidgetGoals()
      },
    },
  },
  computed: {
    ...mapGetters('mapDashboard', ['getMapWidgets', 'getCloseWidget']),
    styleObject: {
      get() {
        let data = this.collapse ? 40 : 205
        return data
      },
    },
    assignment: {
      get() {
        return this.widgetGoals ? { text: this.widgetGoals.assignment.text, color: this.widgetGoals.assignment.color } : { text: 'NA' }
      },
    },
    interventionSuccess: {
      get() {
        return this.widgetGoals ? { text: this.widgetGoals.interventionSuccess.text, color: this.widgetGoals.interventionSuccess.color } : { text: 'NA' }
      },
    },
    problemGroups: {
      get() {
        return this.widgetGoals ? { text: this.widgetGoals.problemGroups.text, color: this.widgetGoals.problemGroups.color } : { text: 'NA' }
      },
    },
    roundsOnPace: {
      get() {
        return this.widgetGoals ? { text: this.widgetGoals.roundsOnPace.text, color: this.widgetGoals.roundsOnPace.color } : { text: 'NA' }
      },
    },
  },
  data() {
    return {
      seen: this.getMapWidgets,
      collapse: false,
      widgetGoals: '',
      positions: {
        clientX: undefined,
        clientY: undefined,
        movementX: 0,
        movementY: 0,
      },
      intervalId: null,
    }
  },
  methods: {
    ...mapActions('tagSideBar', ['index']),
    ...mapMutations('tagSideBar', ['setCloseWidget']),

    //-------------------GET WIDGET GOALS---------------------
    async getWidgetGoals() {
      const payload = {
        url: '/dashboard/widgetGoals',
      }
      const response = await this.index(payload)
      this.widgetGoals = response.data
    },
    //-------------------CLOSE GOALS WIDGET---------------------
    closeWidget() {
      // await this.$store.commit('setCloseWidget','goals');
    },
    // resetPosition() {
    //     this.$emit('resetPosition', 'goalId');
    // },
  },
  watch: {
    widgetGoals: {
      handler() {
        this.$nextTick(() => {
          let clonedElement = document.querySelector('#goalId-cloned')
          if (clonedElement) clonedElement.getElementsByClassName('card-body')[0].innerHTML = document.querySelector('#goalId').getElementsByClassName('card-body')[0].innerHTML
        })
      },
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
.gap-goals{
 justify-content: space-between !important;
}
.gap-arrow-widgets-goal:focus {
  display: none;
}
.intervention-green {
  background-color: #89bf40;
}

.assignment-task{
  width: 45% !important;
}

.start-info > p{
  font-size: 8.5px !important;
}
</style>
