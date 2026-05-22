<template>
  <div class="marshals-main">
    <div class="marshals-card">
      <div class="d-flex">
        <img src="~@/assests/icons/green-bar.svg" alt="" class="dark-blue-bar" />
        <span class="player-devices"> 01 </span>
        <div class="marshal-head d-flex justify-content-between w-100">
          <p class="m-0 marshal-heading">Player Devices</p>
          <span @click="showAllMarshals" class="device-show">show all</span>
          <img class="round-img" src="~@/assests/icons/arrow-dull.svg" alt="" @click="toggleMarshalsVisibility" :class="{ 'rotate-arrow': !isDeviceVisible }" />
        </div>
      </div>
      <div class="cell-wrapper pt-2">
        <div class="marshals-count" :class="{ hidden: !isDeviceVisible }" v-for="(device, index) in playerDevices" :key="index" :style="{ backgroundColor: marshalsBackgroundColor(index) }">
          <div class="d-flex content-line mt-1">
            <span :class="{ 'grayed-out-circle': !device.isVisible }" class="device-sub-icon device-count white-content-circle">
              {{ device.tag }}
            </span>
            <div class="marshal-icon-overlay">
              <img src="~@/assests/icons/device-icon.svg" alt="" :class="{ 'grayed-out-content-circle': !device.isVisible }" class="device-text" v-if="device.isVisible" />
              <img src="~@/assests/icons/device-fill.svg" alt="" :class="{ 'grayed-out-content-circle': !device.isVisible }" class="device-text" v-else />
            </div>
            <div class="marshal-count-content d-flex justify-content-between w-100">
              <p :class="{ 'grayed-out-content': !device.isVisible }" class="m-1 marshal-sub-head">Device {{ device.tag }}</p>
            </div>
            <img v-if="device.isVisible" class="visibility-icon mt-1" src="~@/assests/icons/eye-button.svg" alt="icon missing" @click="toggleVisibility(index, device)" />
            <img v-else class="visibility-icon mt-1" src="~@/assests/icons/eye-button-crossed.svg" alt="icon missing" @click="toggleVisibility(index, device)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { cloneDeep } from 'lodash-es'
import { mapGetters, mapMutations } from 'vuex'

export default {
  props: {
    players: {
      type: Object,
      default: null,
    },
  },
  watch: {
    immediate: true,
    deep: true,
    players: {
      handler(newValue, oldValue) {},
    },
  },
  computed: {
    playerDevices() {
  if (this.players.devices) {
    console.log('Devices:', this.players.devices);

    this.players.devices.map((item, index) => {
      item.isVisible = false;
      console.log(`Item ${index} before visibility check:`, item);

      if (item.id == this.getSelectedRound) {
        this.toggleVisibility(index, item);
        console.log(`Item ${index} after visibility toggle:`, item);
      }
    });
  } else {
    console.log('No devices found');
  }

  // If you want to log the sorted devices, uncomment the code below.
  // const sortedDevices = this.players.devices.slice().sort((a, b) => {
  //   const nameA = parseFloat(a.tag);
  //   const nameB = parseFloat(b.tag);
  //   return nameA - nameB;
  // });
  // console.log('Sorted Devices:', sortedDevices);
  
  return this.players.devices;
},
    marshalsBackgroundColor() {
      return (index) => (index % 2 === 0 ? '#353535' : '#222222')
    },
    ...mapGetters('deviceTracker', ['getSelectedRound']),
  },
  data() {
    return {
      isDeviceVisible: false,
    }
  },

  methods: {
    //----------TOGGLE DEVICE-----------------
    async toggleVisibility(index, data) {
      this.players.devices[index].isVisible = !this.players.devices[index].isVisible
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.players, type: 'players' })
      this.$forceUpdate()
    },
    toggleMarshalsVisibility() {
      this.isDeviceVisible = !this.isDeviceVisible
    },
    //----------SHOW ALL DEVICES-----------------
    async showAllMarshals() {
      this.isDeviceVisible = true
      if (!this.players) {
        return
      }
      this.players.devices.forEach((device) => {
        device.isVisible = true
      })
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.players, type: 'players' })
      this.$forceUpdate()
    },
  },
}
</script>

<style scoped>
.grayed-out-content {
  color: #868686;
  /* background-color: #353535; */
  border-color: #868686;
}
.grayed-out-content-circle {
  color: #868686;
  background-color: #353535;
  border-color: #868686;
}
.white-content-circle {
  border: 2px solid white;
}
.grayed-out-circle {
  border: 2px solid #868686;
  color: #868686;
  background-color: #353535;
}
.rotate-arrow {
  transform: rotate(180deg);
}
.hidden {
  display: none;
}
</style>
