<template>
  <!-- Main container for the draggable sidebar module -->
  <div class="draggable-sidebar-module">

    <!-- Draggable container configuration -->
    <Container
      :drag-begin-delay="100"
      @drop="onDrop"
      lock-axis="y"
      behaviour="move"
      orientation="vertical"
      v-if="showDragContainer"
      drag-handle-selector=".column-drag-handle"
      drag-class="opacity-ghost"
      drop-class="opacity-ghost-drop"
    >
      <!-- Iterating through the array to render draggable items -->
      <Draggable v-for="item in arr" :key="item.id" class="m-2">
        <div class="draggable-item">
          <!-- Drag handle for reordering items -->
          <span class="column-drag-handle drag-eye" style="float: left">
            <img src="@/assests/icons/dragger.svg" alt="drag handle" />
          </span>

          <!-- Toggle visibility icon for each item -->
          <span style="float: right" class="drag-eye" @click="toggleEye(item.id)">
            <!-- Show the "eye" icon if the item is visible -->
            <img v-if="item.visible" :src="require('~/assests/icons/eye.svg')" />
            <!-- Show the "eye closed" icon if the item is not visible -->
            <img v-else :src="require('~/assests/icons/eye-closed.svg')" />
          </span>

          <!-- Render widgets based on item name and conditions -->

          <!-- Round Information widget -->
          <RoundInformationWidget
            :round-info-toggle="roundInfoToggle"
            v-if="item.name === 'Round Information'"
          />

          <!-- Bar Chart widget for Hole Times -->
          <BarChart
            :hole-times-toggle="holeTimesToggle"
            v-if="item.name === 'Hole Times'"
          />

          <!-- Player Assistance widget -->
          <PlayerAssistanceWidget
            :player-assistance-toggle="playerAssistanceToggle"
            v-if="item.name === 'Player Assistance'"
          />

          <!-- 2Way Messaging widget -->
          <Send2wayMessagingWidget
            :send2WayToggle="send2WayToggle"
            v-if="item.name === '2Way Messaging'"
          />

          <!-- Conditional rendering for Round Control widgets based on a check -->
          <ControlRoundWidget
            :round-control-toggle="roundControlToggle"
            v-if="item.name === 'Round Control' && getRoundControlCheck"
          />
          <RoundControlWidget
            :round-control-toggle="roundControlToggle"
            v-if="item.name === 'Round Control' && !getRoundControlCheck"
          />

          <!-- Device Information widget -->
          <DeviceInformation
            :device-information-toggle="deviceInformationToggle"
            v-if="item.name === 'Device Information'"
          />

          <!-- Players and Tee Times widgets -->
          <!-- Render based on providerStatus and widget checks -->


          <!-- <PlayerTimesWidget :players-teetimes-toggle="playersTeetimesToggle" v-if="(item.name === 'Players and Teetimes' && getWidgetCheck === 'auto-assigned') || getWidgetCheck === 'manual-assigned'" /> -->
          <!-- <PlayerTimesManualWidget :players-teetimes-toggle="playersTeetimesToggle" v-if="item.name === 'Players and Teetimes' && getWidgetCheck === 'edit'" /> -->

          <!-- Manual Assignment widget for providers -->
          <template v-if="providerStatus">
            <PlayerTimesManualWidget
              :players-teetimes-toggle="playersTeetimesToggle"
              v-if="item.name === 'Players and Teetimes' && getWidgetCheck === 'not-assigned'"
            />
          </template>

          <!-- Tee Time Selection widget for non-providers -->
          <template v-else>
            <PlayerTeetimeSelect
              :players-teetimes-toggle="playersTeetimesToggle"
              v-if="item.name === 'Players and Teetimes' && getWidgetCheck === 'not-assigned'"
            />
          </template>
        </div>
      </Draggable>
    </Container>

    <!-- Save changes button -->
    <div class="text-center save-drag">
      <el-button
        @click="toggleSidebar()"
        type="success"
        class="save-player-changes-drag w-50"
      >
        Done
      </el-button>
    </div>
  </div>
</template>

<script>
import { Container, Draggable } from 'vue-smooth-dnd'
import { applyDrag, generateItems } from '../../../utils/helpers'
import BarChart from '../../charts/bar-chart.vue'
import RoundInformationWidget from '../SidebarWidgets/RoundInformationWidget.vue'
import PlayerTeetimeSelect from '../SidebarWidgets/PlayerTeetimeSelect.vue'
import PlayerTimesWidget from '../SidebarWidgets/PlayerTimesWidget.vue'
import PlayerAssistanceWidget from '../SidebarWidgets/PlayerAssistanceWidget.vue'
import PremiumRoundWidget from '../SidebarWidgets/PremiumRoundWidget.vue'
import PremiumHoleTimes from '../SidebarWidgets/PremiumHoleTimes.vue'
import RoundControlWidget from '../SidebarWidgets/RoundControlWidget.vue'
import DeviceInformation from '../SidebarWidgets/DeviceInfromationWidget.vue'
import ControlRoundWidget from '../SidebarWidgets/ControlRoundWidget.vue'
import PlayerTimesManualWidget from '../SidebarWidgets/PlayerTimesManualWidget.vue'
import Send2wayMessagingWidget from '../SidebarWidgets/Send2wayMessagingWidget.vue'

import { reactive } from 'vue'
import { mapActions, mapGetters, mapMutations } from 'vuex'

export default {
  name: 'DragHandle',
  mounted() {
    setTimeout(() => {
      this.showDragContainer = true
    }, 300)
    this.sortWidgets()
    this.$store.dispatch('tagSideBar/setWidgetOrders')
    this.$store.dispatch('tagSideBar/toggleDragableCards', this.toggleCard)
    this.checkWidgetData()
    this.setWidgetOrder()
    console.log("providerStatus:", this.providerStatus);

  },
  computed: {
    ...mapGetters('tagSideBar', ['getMainTagSidebar', 'getWidgetCheck', 'getRoundControlCheck', 'getIsInactiveRound']),
    getWidgetOrder() {
      return this.$store.getters['tagSideBar/getWidgetOrder']
    },
    providerStatus() {
      return this.$store.getters["teetimes/getIfCourseUsingProvider"].status;
    },
  },
  components: {
    Container,
    Draggable,
    BarChart,
    RoundInformationWidget,
    PlayerTeetimeSelect,
    PlayerTimesWidget,
    PlayerAssistanceWidget,
    PremiumRoundWidget,
    PremiumHoleTimes,
    RoundControlWidget,
    DeviceInformation,
    Send2wayMessagingWidget,
    ControlRoundWidget,
    PlayerTimesManualWidget,
  },

  data() {
    return {
      showDragContainer: false,
      arr: '',
      roundInfoToggle: true,
      holeTimesToggle: true,
      playerAssistanceToggle: true,
      playersTeetimesToggle: true,
      send2WayToggle: true,
      roundControlToggle: true,
      deviceInformationToggle: true,
      toggleCard: reactive({
        BarChart: true,
        RoundInformationWidget: true,
        PlayerTeetimeSelect: true,
        PlayerTimesWidget: true,
        PlayerAssistanceWidget: true,
        PremiumRoundWidget: true,
        PremiumHoleTimes: true,
        RoundControlWidget: true,
        DeviceInformation: true,
        ControlRoundWidget: true,
        PlayerTimesManualWidget: true,
      }),
      widgetOrder: [],
      items: generateItems(50, (i) => ({
        id: i,
        type: i,
        data: 'Draggable ' + i,
      })),

      checked: require('../../../assests/icons/eye-closed.svg'),
      unchecked: require('../../../assests/icons/eye.svg'),

      images: [
        {
          message: 'laundry',
          selectedImg: require('../../../assests/icons/eye-closed.svg'),
          val: true,
        },
      ],
    }
  },

  methods: {
    ...mapMutations('tagSideBar', ['setWidgetCheck', 'setMainTagSidebar']),
    ...mapActions('tagSideBar', ['setToggleCardsEye']),
    toggleSidebar() {
      this.$emit('toggleSidebar')
      if (this.getMainTagSidebar == false) {
        this.setMainTagSidebar(null)
      } else {
        this.setMainTagSidebar(false)
      }
    },
    discard() { },
    mouseup() {
      // remove event listener
      window.removeEventListener('mousemove', mousemove)
      window.removeEventListener('mouseup', mouseup)
    },
    //-------------Players And Teetimes Widget Check---------------
    async checkWidgetData() {
      this.isData = this.getTeetimesByRoundID
      this.isProvider = await this.getIfCourseUsingProvider
      console.log("check Is Provider:", this.isProvider)
      console.log("check Is Data:", this.isData)
      if (this.isData) {
        if (this.isData.autoAssigned == false) {
          this.setWidgetCheck('manual-assigned')
        } else if (this.isData.autoAssigned == true) {
          this.setWidgetCheck('auto-assigned')
        } else {
          this.setWidgetCheck('not-assigned')
        }
      } else {
        const currentWidgetCheck = this.getWidgetCheck;
        if (!currentWidgetCheck || currentWidgetCheck === 'not-assigned') {
          this.setWidgetCheck('not-assigned')
        }
      }
    },
    //------------TOOGLE EYE---------------------------------
    async toggleEye(ID) {
      let update_order = this.widgetOrder.map((item) => {
        if (item.id == ID) {
          item.visible = !item.visible
        }
        if (item.name == 'Round Information') {
          this.roundInfoToggle = item.visible
        }
        if (item.name == 'Hole Times') {
          this.holeTimesToggle = item.visible
        }
        if (item.name == 'Player Assistance') {
          this.playerAssistanceToggle = item.visible
        }
        if (item.name == 'Players and Teetimes') {
          this.playersTeetimesToggle = item.visible
        }
        if (item.name == 'Round Control') {
          this.roundControlToggle = item.visible
        }
        if (item.name == '2Way Messaging') {
          this.send2WayToggle = item.visible
        }
        if (item.name == 'Device Information') {
          this.deviceInformationToggle = item.visible
        }
        return item
      })
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/updateWidgetOrder`, update_order)
        this.$store.dispatch('tagSideBar/setWidgetOrders')
      } catch (err) { }
    },
    //----------------ON CARD DROP--------------------------
    async onDrop(dropResult) {



      this.items = applyDrag(this.items, dropResult)
      console.log(dropResult, 'onDrop >>>dropResult');
      let droppedResult = this.arr[dropResult.removedIndex]

      this.arr.splice(dropResult.removedIndex, 1)
      this.arr.splice(dropResult.addedIndex, 0, droppedResult)
      this.arr = this.arr.map((data, index) => {
        return {
          ...data,
          position: index
        }
      })
      // let positionAdded = this.arr[dropResult.addedIndex].position // 0
      // console.log('onDrop>>positionAdded',positionAdded)
      // let positionRemoved = this.arr[dropResult.removedIndex].position // 2
      // console.log('onDrop>>positionRemoved',positionRemoved)
      // this.arr[dropResult.removedIndex].position = positionAdded
      // this.arr[dropResult.addedIndex].position = positionRemoved
      // let temp = this.arr[dropResult.addedIndex]
      // this.arr[dropResult.addedIndex] = this.arr[dropResult.removedIndex]
      // this.arr[dropResult.removedIndex] = temp
      console.log('onDrop>>>this.arr', this.arr)
      this.$forceUpdate()
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/dashboard/updateWidgetOrder`, this.arr)
        await this.$store.dispatch('tagSideBar/setWidgetOrders')
      } catch (err) { }
    },
    //-------------SORT WIDGETS ARRAY---------------------
    sortWidgets() {
      let length = this.getWidgetOrder ? this.getWidgetOrder.length : 6
      this.arr = this.getWidgetOrder ? JSON.parse(JSON.stringify(this.getWidgetOrder)) : []
      let temp
      let i
      let j
      for (i = 0; i < length; i++) {
        for (j = i + 1; j < length; j++) {
          if (this.arr[i].position > this.arr[j].position) {
            temp = this.arr[i]
            this.arr[i] = this.arr[j]
            this.arr[j] = temp
          }
        }
      }
    },
    //---------------SET UPDATE WIDGET FROM GET WIDGET-------------
    setWidgetOrder() {
      this.widgetOrder = this.getWidgetOrder
    },
  },
}
</script>

<style scoped>
.bar-chart-head {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  margin: 0 !important;
  padding-left: 10px;
  color: #ffff;
  /* identical to box height, or 0% */
  text-transform: capitalize;
}

.el-row {
  margin: 0px !important;
}

.save-player-changes-drag {
  padding: 8px 12px !important;
}

.smooth-dnd-container.vertical>.smooth-dnd-draggable-wrapper {
  overflow: unset !important;
}

.smooth-dnd-disable-touch-action * {
  touch-action: auto;
  -ms-touch-action: auto;
}
</style>
