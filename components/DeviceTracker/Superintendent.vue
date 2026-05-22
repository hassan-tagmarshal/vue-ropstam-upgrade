<template>
  <div class="marshals-main">
    <div class="marshals-card">
      <div class="d-flex">
        <img src="~@/assests/icons/blue-bar.svg" alt="" class="blue-bar" />
        <span class="marshals-icon">
          <img src="~@/assests/icons/superintendent-icon.svg" alt="" />
        </span>
        <div class="marshal-head d-flex justify-content-between w-100">
          <p class="m-0 marshal-heading">Superintendent</p>
          <span @click="showAllMarshals" class="super-show">show all</span>
          <img class="round-img" src="~@/assests/icons/arrow-dull.svg" alt="" @click="toggleMarshalsVisibility" :class="{ 'rotate-arrow': !isSuperintendentVisible }" />
        </div>
      </div>
      <div class="cell-wrapper pt-2">
        <div class="marshals-count" :class="{ hidden: !isSuperintendentVisible }" v-for="(superintendent, index) in superintendentDevices" :key="index" :style="{ backgroundColor: marshalsBackgroundColor(index) }">
          <div class="d-flex content-line mt-1">
            <span :class="{ 'grayed-out-circle': !superintendent.isVisible }" class="marshals-sub-icon">
              <img src="~@/assests/icons/superintendent-icon.svg" alt="" v-if="superintendent.isVisible" />
              <img src="~@/assests/icons/superintedent-fill.svg" alt="" v-else />
            </span>
            <div class="marshal-icon-overlay">
              <p :class="{ 'grayed-out-circle': !superintendent.isVisible }" class="marshal-text d-flex justify-content-around">S{{ superintendent.tag }}</p>
            </div>
            <div class="marshal-count-content d-flex justify-content-between w-100">
              <p :class="{ 'grayed-out-content': !superintendent.isVisible }" class="m-1 marshal-sub-head">Superintendent {{ superintendent.tag }}</p>
            </div>
            <img v-if="superintendent.isVisible" class="visibility-icon mt-1" src="~@/assests/icons/eye-button.svg" alt="icon missing" @click="toggleVisibility(index)" />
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
  components: {},
  props: {
    superintendents: {
      type: Object,
      default: null,
    },
  },
  watch: {
    superintendents: {
      handler(newValue, oldValue) {},
    },
  },
  mounted() {},
  computed: {
    ...mapGetters('deviceTracker', ['getSelectedRound']),

    superintendentDevices() {
      this.superintendents.devices
        ? this.superintendents.devices.map((item, index) => {
            item.isVisible = false
            if (item.id == this.getSelectedRound) {
              this.toggleVisibility(index)
            }
          })
        : ''
      return this.superintendents.devices
    },
    marshalsBackgroundColor() {
      return (index) => (index % 2 === 0 ? '#353535' : '#222222')
    },
  },
  data() {
    return {
      superintendentData: [
        { name: 'Superintendent 1', isVisible: false },
        { name: 'Superintendent 2', isVisible: false },
        { name: 'Superintendent 3', isVisible: false },
        { name: 'Superintendent 4', isVisible: false },
      ],
      isSuperintendentVisible: false,
    }
  },

  methods: {
    async toggleVisibility(index) {
      this.superintendents.devices[index].isVisible = !this.superintendents.devices[index].isVisible
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.superintendents, type: 'superintendent' })
      this.$forceUpdate()
    },
    toggleMarshalsVisibility() {
      this.isSuperintendentVisible = !this.isSuperintendentVisible
    },
    async showAllMarshals() {
      this.isSuperintendentVisible = true
      this.superintendents.devices.forEach((superintendent) => {
        superintendent.isVisible = true
      })
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.superintendents, type: 'superintendent' })
      this.$forceUpdate()
    },
  },
}
</script>

<style scoped>
.grayed-out-content {
  color: #868686;
}
.grayed-out-circle {
  border: 2px solid #868686;
  color: #868686;
}
.rotate-arrow {
  transform: rotate(180deg);
}
.hidden {
  display: none;
}
</style>
