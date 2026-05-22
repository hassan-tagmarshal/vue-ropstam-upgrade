<template>
  <div>
    <!-- Schedule Time Widget Start -->
    <div id="timeSchedule" class="time-schedule-widget bar-main widget-container time-widget-main" style="background-color: #222222 !important; width: 325px" :style="{ height: styleObject + 'px' }">
      <div class="settings-round-left border-time d-flex justify-content-between">
        <p>TIME SCHEDULE </p>
        <img src="~@/assests/icons/arrow-map-dashboard.svg" class="gap-arrow-widgets-goal" :class="{ maparrow: collapse }" @click=";(collapse = !collapse), $emit('resetPosition', 'timeId')" />
      </div>
      <div class="scroll-vertical">
        <table class="table table-striped table-dark card-body" v-if="!collapse">
          <thead class="time-schedule-head">
            <tr>
              <td scope="col" class="tag-hole-dashboard">Tag</td>
              <td scope="col" class="tag-hole-dashboard">Through Hole</td>
              <td scope="col" class="tag-hole-dashboard">Schedule</td>
              <td scope="col" class="tag-hole-dashboard">+/-Schedule</td>
              <td scope="col" class="tag-hole-dashboard">+/-Previous</td>
            </tr>
          </thead>
         <!-- <p style="color: beige;">{{ widgetTimeSchedule }}</p>  -->
          <tbody class="time-schedule-body">
            <tr class="time-schedule-row" v-for="(item, index) in widgetTimeSchedule" :key="index">
              <td class="time-schedule-tags-box">
                <template v-for="tagInfo in item.tags">
                  <template v-if="!tagInfo.isCart">
                    <div class="time-schedule-tag-circle" :style="{ backgroundColor: tagInfo.color }" :key="tagInfo.tag">{{ tagInfo.tag }}</div>
                  </template>
                  <template v-else>
                    <div class="time-schedule-tags" :style="{ backgroundColor: tagInfo.color }" :key="tagInfo.tag">
                      <small>{{ tagInfo.tag }}</small>
                    </div>
                  </template>
                </template>
              </td>
              <td class="hole-time-listing">{{ item.throughHole }}</td>
              <td class="hole-time-listing">{{ item.holeSchedule }}</td>
              <td>
                <div class="time-schedule-circle-box hole-time-listing">
                  {{ item.pace }}
                  <div v-if="!item.paceGap" class="time-schedule-circle" :style="{ backgroundColor: item.color }"></div>
                </div>
              </td>
              <td>
                <div class="time-schedule-circle-box hole-time-listing">
                  {{ item.paceGap }}
                  <div v-if="item.paceGap" class="time-schedule-circle" :style="{ backgroundColor: item.color }"></div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!--  Schedule Time Widget Ends -->
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
export default {
  props: ['id'],
  mounted() {
    // this.handleClone('timeId');
    this.getWidgetTimeSchedule()
  },
  created() {
    this.intervalId = setInterval(() => {
      this.getWidgetTimeSchedule()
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
        this.getWidgetTimeSchedule()
      },
    },
  },
  computed: {
    ...mapGetters('mapDashboard', ['getMapWidgets']),
    styleObject: {
      get() {
        let data = this.collapse ? 37 : 225
        return data
      },
    },
  },
  data() {
    return {
      seen: this.getMapWidgets,
      collapse: false,
      widgetTimeSchedule: '',
      intervalId: null,
    }
  },
  methods: {
    ...mapActions('tagSideBar', ['index']),
    hasNonCartTags(item) {
      return item.tags.some(tag => !tag.isCart);
    },
    //----------------COLLAPSE THE CARD-------------------------
    collapseCard() {
      this.collapse = !this.collapse
    },
    //----------------GET WIDGET TIMESCHEDULE-------------------
    async getWidgetTimeSchedule() {
      const payload = {
        url: '/dashboard/widgetTimeSchedule',
      }
      const response = await this.index(payload)
      this.widgetTimeSchedule = response.data
      // this.$emit('data-updated', this.widgetTimeSchedule)
    },
  },
  watch: {
    widgetTimeSchedule: {
      handler() {
        this.$nextTick(() => {
          let clonedElement = document.querySelector('#timeId-cloned')
          if (clonedElement) clonedElement.getElementsByClassName('card-body')[0].innerHTML = document.querySelector('#timeId').getElementsByClassName('card-body')[0].innerHTML
        })
      },
    },
  },
}
</script>

<style scoped>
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
  background: rgb(8 8 8 / 89%);
  /* overlay color */
  z-index: 100000;
  /* make sure the overlay is on top */
}

.hole-time-listing {
  color: #fff !important;
  text-align: center;
  font-family: Roboto !important;
  font-size: 12px;
  font-style: normal;
  font-weight: 400 !important;
  line-height: 100%;
}

.center-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.tag-hole-dashboard {
  color: #fff;
  padding: 10px 0px !important;
  font-family: Roboto !important;
  font-size: 10px;
  font-style: normal;
  font-weight: 400 !important;
  line-height: 100%;
}

.scroll-vertical {
  overflow-y: scroll;
  /* overflow-x: scroll; */
  height: 175px;
  padding-right: 10px !important;
  max-height: max-content;
}

.scroll-vertical::-webkit-scrollbar {
  width: 5px !important;
  /* height: auto; */
}

.time-widget-main {
  height: 250px;
  width: 350px !important;
  /* overflow: auto !important; */
  position: inherit;
}

/* .testmove {
        display:block;
        position: absolute;
        top: 0;
        height: 150px;
        width: 150px;
        margin: 200px;
        background: #333;
        color: white;
      }
      .modaltitle {
        background: blue;
        display:block;
        width:100%;
        color: white;
      } */
</style>
