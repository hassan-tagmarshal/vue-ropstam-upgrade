<template>
  <div class="marshals-main">
    <div class="marshals-card">
      <div class="d-flex">
        <img src="~@/assests/icons/yellow-bar.svg" alt="" class="yellow-bar" />
        <span class="marshals-icon">
          <img src="~@/assests/icons/marshals-icon.svg" alt="" />
        </span>
        <div class="marshal-head d-flex justify-content-between w-100">
          <p class="m-0 marshal-heading heading">Marshals</p>
          <span @click="showAllMarshals" class="marshal-show">show all</span>
          <img class="round-img" src="~@/assests/icons/arrow-dull.svg" alt="" @click="toggleMarshalsVisibility" :class="{ 'rotate-arrow': !isMarshalsVisible }" />
        </div>
      </div>
      <div class="cell-wrapper pt-2">
        <div class="marshals-count" :class="{ hidden: !isMarshalsVisible }" v-for="(marshal, index) in marshalDevices" :key="index" :style="{ backgroundColor: marshalsBackgroundColor(index) }">
          <div class="d-flex content-line mt-1">
            <span :class="{ 'grayed-out-circle': !marshal.isVisible }" class="marshals-sub-icon" style="padd">
              <img src="~@/assests/icons/marshal-icon-small.svg" alt="" v-if="marshal.isVisible" />
              <img src="~@/assests/icons/marshal-fill.svg" alt="" v-else />
            </span>
            <div class="marshal-icon-overlay">
              <p :class="{ 'grayed-out-circle': !marshal.isVisible }" class="marshal-text d-flex justify-content-around">M{{ marshal.tag }}</p>
            </div>
            <div class="marshal-count-content d-flex justify-content-between w-100">
              <p :class="{ 'grayed-out-content': !marshal.isVisible }" class="m-1 marshal-sub-head">Marshal {{ marshal.tag }}</p>
            </div>
            <img v-if="marshal.isVisible" class="visibility-icon mt-1" src="~@/assests/icons/eye-button.svg" alt="icon missing" @click="toggleVisibility(index)" />
            <img v-else class="visibility-icon mt-1" src="~@/assests/icons/eye-button-crossed.svg" alt="icon missing" @click="toggleVisibility(index)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  props: {
    marshals: {
      type: Object,
      default: null,
    },
  },
  watch: {
    marshals: {
      handler(newValue, oldValue) {},
    },
  },
  mounted() {},
  computed: {
    ...mapGetters('deviceTracker', ['getSelectedRound']),

    marshalDevices() {
      this.marshals.devices
        ? this.marshals.devices.map((item, index) => {
            item.isVisible = false
            if (item.id == this.getSelectedRound) {
              this.toggleVisibility(index)
            }
          })
        : ''
      return this.marshals.devices
    },
    marshalsBackgroundColor() {
      return (index) => (index % 2 === 0 ? '#353535' : '#222222')
    },
  },
  data() {
    return {
      isMarshalsVisible: false,
    }
  },

  methods: {
    async toggleVisibility(index) {
      this.marshals.devices[index].isVisible = !this.marshals.devices[index].isVisible
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.marshals, type: 'marshals' })
      this.$forceUpdate()
    },
    toggleMarshalsVisibility() {
      this.isMarshalsVisible = !this.isMarshalsVisible
    },
    async showAllMarshals() {
      this.isMarshalsVisible = true
      if (!this.marshals) {
        return
      }
      this.marshals.devices.forEach((marshal) => {
        marshal.isVisible = true
      })
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.marshals, type: 'marshals' })
      this.$forceUpdate()
    },
  },

  components: {},
}
</script>

<style scoped>
.grayed-out-content {
  color: #868686;
}
.grayed-out-circle {
  border: 2px solid #868686;
  color: #868686;
  background: #353535;
}
.rotate-arrow {
  transform: rotate(180deg);
}
.hidden {
  display: none;
}
</style>
