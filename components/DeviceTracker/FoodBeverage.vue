<template>
  <div class="marshals-main">
    <div class="marshals-card">
      <div class="d-flex">
        <img src="~@/assests/icons/dark-blue-bar.svg" alt="" class="dark-blue-bar" />
        <span class="marshals-icon">
          <img src="~@/assests/icons/food-icon.svg" alt="" />
        </span>
        <div class="marshal-head d-flex justify-content-between w-100">
          <p class="m-0 marshal-heading">Food & Beverage</p>
          <span @click="showAllFood" class="food-show">show all</span>
          <img class="round-img" src="~@/assests/icons/arrow-grey.svg" alt="" @click="toggleFoodVisibility" :class="{ 'rotate-arrow': !isFoodVisible }" />
        </div>
      </div>
      <div class="cell-wrapper pt-2">
        <div class="marshals-count" :class="{ hidden: !isFoodVisible }" v-for="(food, index) in foodsBeveragesDevices" :key="index" :style="{ backgroundColor: marshalsBackgroundColor(index) }">
          <div class="d-flex content-line mt-1">
            <span :class="{ 'grayed-out-circle': !food.isVisible }" class="marshals-sub-icon">
              <img src="~@/assests/icons/food-icon.svg" alt="" v-if="food.isVisible" />
              <img src="~@/assests/icons/food-fill.svg" alt="" v-else />
            </span>
            <div class="marshal-icon-overlay">
              <p :class="{ 'grayed-out-circle': !food.isVisible }" class="marshal-text d-flex justify-content-around">FB{{ food.tag }}</p>
            </div>
            <div class="marshal-count-content d-flex justify-content-between w-100">
              <p :class="{ 'grayed-out-content': !food.isVisible }" class="m-1 marshal-sub-head">F&B {{ food.tag }}</p>
            </div>
            <img v-if="food.isVisible" class="visibility-icon mt-1" src="~@/assests/icons/eye-button.svg" alt="icon missing" @click="toggleVisibility(index)" />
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
    foodsBeverages: {
      type: Object,
      default: null,
    },
  },
  watch: {
    foodsBeverages: {
      handler(newValue, oldValue) {},
    },
  },
  mounted() {},
  computed: {
    ...mapGetters('deviceTracker', ['getSelectedRound']),

    foodsBeveragesDevices() {
      this.foodsBeverages.devices
        ? this.foodsBeverages.devices.map((item, index) => {
            item.isVisible = false
            if (item.id == this.getSelectedRound) {
              this.toggleVisibility(index)
            }
          })
        : ''
      return this.foodsBeverages.devices
    },
    marshalsBackgroundColor() {
      return (index) => (index % 2 === 0 ? '#353535' : '#222222')
    },
  },
  data() {
    return {
      foodData: [
        { name: 'F&B 1', isVisible: false },
        { name: 'F&B 2', isVisible: false },
        { name: 'F&B 3', isVisible: false },
        { name: 'F&B 4', isVisible: false },
      ],
      isFoodVisible: false,
    }
  },

  methods: {
    async toggleVisibility(index) {
      this.foodsBeverages.devices[index].isVisible = !this.foodsBeverages.devices[index].isVisible
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.foodsBeverages, type: 'fb' })
      this.$forceUpdate()
    },
    toggleFoodVisibility() {
      this.isFoodVisible = !this.isFoodVisible
    },
    async showAllFood() {
      this.isFoodVisible = true
      this.foodsBeverages.devices.forEach((food) => {
        food.isVisible = true
      })
      await this.$store.dispatch('deviceTracker/setTrackDevices', { data: this.foodsBeverages, type: 'fb' })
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
}
.rotate-arrow {
  transform: rotate(180deg);
}
.hidden {
  display: none;
}
</style>
