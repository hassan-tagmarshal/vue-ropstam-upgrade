<template>
  <div class="player-times-manual" @dragover.stop>
    <!-- Players Teetime Manual Popover  Start -->
    <template v-if="seen == false">
      <div class="highlighted-players-teetime-manual-widget p-0" id="hide"></div>
    </template>
    <!-- Players Teetime Manual Popover  Ends -->

    <!-- Player Times Manual Start -->
    <div class="sidebar-module-main bar-main">
      <div class="players-round-left">
        <!-- {{ getTeetimesByCurrentDate }} -->
        <p>Players & Teetimes</p>
      </div>
      <div class="round-time-main">
        <div class="round-time-main">
          <div @click="increment()" class="round-add-number mt-2">
            <img src="~@/assests/icons/plus.svg" alt="" />
          </div>
          <el-row :gutter="10" class="settings-players-information-row">
            <el-col :xs="24" :sm="24" :md="10" :lg="8" :xl="8">
              <div class="grid-content bg-purple start-info players-time">
                <p class="player-time-wrap"> {{ getTeeTimeByDate[this.counter] ? getTeeTimeByDate[this.counter].time :
                  'No'
                  }}<span>Teetime</span> </p>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="12" :lg="16" :xl="16">
              <!-- <div class="player-scroll-show grid-content bg-purple start-info players-details">
                <p>
                  {{ playerName(0) }}
                </p>
                <p>
                  {{ playerName(1) }}
                </p>
                <p>
                  {{ playerName(2) }}
                </p>
                <p>
                  {{ playerName(3) }}
                </p>
                <template v-for="item in playerDataFields()">
                  <div class="text-white" style="font-size: 12px">&nbsp;&nbsp;{{ dataFieldKeyVal( item.value) }}</div>
                </template>
                <template v-for="item in caddiesData()">
                  <div class="text-white" style="font-size: 12px">&nbsp;&nbsp;{{item.caddie }}</div>
                </template>
                <p></p>
              </div> -->
              <div class="player-scroll-show grid-content bg-purple start-info players-details">
                <template v-if="getTeeTimeByDate[this.counter]">
                  <p>{{ playerName(0) }}</p>
                  <p>{{ playerName(1) }}</p>
                  <p>{{ playerName(2) }}</p>
                  <p>{{ playerName(3) }}</p>

                  <template v-for="item in playerDataFields()">
                    <div class="text-white" style="font-size: 12px" :key="item">
                      &nbsp;&nbsp;{{ dataFieldKeyVal(item.value) }}
                    </div>
                  </template>

                  <template v-for="item in caddiesData()">
                    <div class="text-white" style="font-size: 12px" :key="item">
                      &nbsp;&nbsp;{{ item.caddie }}
                    </div>
                  </template>
                </template>

                <template v-else>
                  <p class="no-teetimes-item">No teetimes</p>
                </template>
              </div>
            </el-col>
          </el-row>
          <div @click="decrement()" class="round-minus-number">
            <img src="~@/assests/icons/minus.svg" alt="" />
          </div>
        </div>
        <div class="text-center line-player-img">
          <img src="~@/assests/icons/line-player-times.svg" class="img-fluid" alt="" />
        </div>
        <div class="players-values">
          <el-button @click="assignTeetimeToActiveRound()" type="success" class="edit-player"><img
              src="~@/assests/icons/edit.svg" alt="" />
            Assign Tag
          </el-button>
        </div>
      </div>
      <!-- Player Times Manual Ends -->
    </div>
  </div>
</template>

<script>
import '../../../assests/css/sidebar-module.css'
import { reactive } from 'vue'
import { mapGetters, mapMutations } from 'vuex'
import { checkVisibility } from '@/utils/helpers'

export default {
  mounted() {
    this.seen = checkVisibility(this.getWidgetOrder, 'Players and Teetimes')
    this.caddiesData()
    console.log('Round ID: Select Player Mannual', this.getRoundId); // This will log the value of getRoundId when the component mounts
    console.log("teetime current date:", this.getTeetimesByCurrentDate)
  },
  props: {
    playersTeetimesToggle: {
      type: Boolean,
      default: true,
    },
    playerData: {
      type: Object,
      default: null,
    },
    startTime: {
      type: String,
      default: null,
    },
  },
  watch: {
    playerData: {
      immediate: true,
      deep: true,
      async handler(newValue, oldValue) {
        await this.updateData(newValue)
        await this.setCounterValue(this.getTeetimesByCurrentDate)
      },
    },
    playersTeetimesToggle: {
      handler(newValue, oldValue) {
        this.seen = newValue
      },
    },
    getWidgetOrder: {
      handler(newValue, oldValue) {
        this.seen = checkVisibility(newValue, 'Players and Teetimes')
      },
    },
  },
  computed: {
    ...mapGetters('tagSideBar', ['getRoundId', 'getWidgetOrder', 'getTeetimesByCurrentDate', 'getTeetimesByRoundID']),
    getTeeTimeByDate() {
      this.setCounterValue(this.getTeetimesByCurrentDate)
      return this.getTeetimesByCurrentDate
    },

  },
  data() {
    return {
      seen: '',
      showPlayerTimesManualWidget: '',
      form: {
        date: '',
      },
      counter: 0,
      isShow: false,
      teetimesByCurrentDate: '',
      assignTeetime: reactive({
        teetimeId: '',
        roundId: '',
        // devices: []
      }),
    }
  },
  methods: {
    ...mapMutations('tagSideBar', ['setWidgetCheck']),
    //----------------set the counterValue------------------------
    setCounterValue(TimeArray) {
      if (TimeArray.length && this.startTime) {
        let compareTime
        const startTimeSlice = this.startTime?.slice(0, 4)
        const digit2 = this.startTime?.slice(0, 3)
        const digit3 = this.startTime?.slice(3, 4)
        const digit4 = this.startTime?.slice(4, 5)

        if (digit3 === '0') {
          compareTime = digit4 < '5' ? `${digit2}00` : `${digit2}10`
        } else {
          compareTime = startTimeSlice
        }
        // const counter = TimeArray.findIndex((cur) => cur.time.includes(compareTime))
        // if (counter !== -1) {
        //   this.counter = counter
        // }
      }
    },

    async updateData(newData) { },
    //----------------Assign Teetime To Active Round------------------------
    async assignTeetimeToActiveRound() {
      this.assignTeetime.teetimeId = this.getTeeTimeByDate[this.counter] ? this.getTeeTimeByDate[this.counter].id : null
      this.assignTeetime.roundId = this.getRoundId
      console.log("assignTeetime roundId", this.assignTeetime)
      // this.assignTeetime.devices={'device':this.playerData.deviceId};
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/assignTeetimeToActiveRound`, this.assignTeetime)
        this.teetimesByCurrentDate = res
        this.setWidgetCheck('auto-assigned')
        this.$emit("hidePlayerSelect")
      } catch (err) { }
    },
    //-------------------------Todays Teetimes------------------------
    async todaysTeetimes() {
      let date = new Date()
      let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
      this.form.date = result
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/teetimeByDate`, date)
        this.teetimesByCurrentDate = res
      } catch (error) { }
    },
    //--------------------------Players Names------------------------
    playerName(slot) {
      let players = this.getTeeTimeByDate[this.counter] ? this.getTeeTimeByDate[this.counter].players[slot] : null
      let name = ''
      if (players) {
        name = players.firstname + ' ' + players.surname
      }
      return name
    },
    //--------------------------Players Data Fields------------------------
    playerDataFields() {
      let dataFields = this.getTeeTimeByDate[this.counter] ? this.getTeeTimeByDate[this.counter].dataDirectoryFields : null
      return dataFields
    },
    //--------------------------Caddies Data------------------------
    caddiesData() {
      let caddieData = this.getTeeTimeByDate[this.counter] ? this.getTeeTimeByDate[this.counter].caddies : null
      return caddieData
    },
    //----------Catenate key and Value-------------------
    dataFieldKeyVal(val) {
      let field = ''
      field = val
      return field
    },
    //----------TEETIME ARROW UP-------------------
    increment() {
      if (this.counter < this.getTeeTimeByDate.length - 1) {
        this.counter++
      }
    },
    //----------TEETIME ARROW DOWN-------------------
    decrement() {
      if (this.counter > 0) {
        this.counter--
      }
    },

    ///-------------------------Todays Teetimes------------------------
    // async todaysTeetimes() {
    //   let date = new Date()
    //   let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
    //   this.form.date = result

    //   try {
    //     const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/teetimeByDate`, date)
    //     this.teetimesByCurrentDate = res
    //   } catch (error) {}
    // },
    //--------------------------Players Names------------------------
    playerName(slot) {
      let players = this.getTeeTimeByDate[this.counter] ? this.getTeeTimeByDate[this.counter].players[slot] : null
      let name = ''
      if (players) {
        name = players.firstname + ' ' + players.surname
      }
      return name
    },
    //----------TEETIME ARROW UP-------------------
    increment() {
      if (this.counter < this.getTeeTimeByDate.length - 1) {
        this.counter++
      }
    },
    //----------TEETIME ARROW DOWN-------------------
    decrement() {
      if (this.counter > 0) {
        this.counter--
      }
    },
  },
  components: {},
}
</script>
<style scoped>
.player-scroll-show::-webkit-scrollbar {
  width: 4px !important;
}

.player-time-wrap {
  color: #FFF;
  text-align: center;
  font-family: "Barlow Condensed";
  font-size: 32px !important;
  font-style: normal;
  font-weight: 400;
}

.player-time-wrap>span {
  color: #FFF;
  text-align: center;
  font-family: Roboto;
  font-size: 12px !important;
  font-style: normal;
  font-weight: 400;
}
.no-teetimes-item{
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #FFF;
  text-align: center;
  font-family: "Barlow Condensed";
  font-size: 16px !important;
  font-style: normal;
  font-weight: 400;
  padding: 0px !important;
}
</style>
