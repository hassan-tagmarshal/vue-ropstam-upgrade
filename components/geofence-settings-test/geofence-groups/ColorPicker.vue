<template>
  <div class="color-picker-main">
    <!-- Element UI Color Picker -->
    <el-color-picker v-model="pickedColor" @change="onColorChange" class="geofence-color-picker" :popper-class="'geofence-color-picker'" :disabled="disabled"  ref="colorPicker" >
      <!-- Custom color boxes -->
      <template v-slot:btns>
        <div class="custom-color-boxes">
          <div v-for="combination in colorCombinations" :key="combination" ref="colorPicker" class="color-box" :style="{ backgroundColor: combination }" @click="selectColorCombination(combination)"></div>
        </div>
      </template>
    </el-color-picker>
  </div>
</template>

<script>
export default {
  props: {
    selectedColor: {
      type: String,
      default: 'yellow',
    },
    disabled: { 
      type: Boolean,
      default: false,
    },
  },
  watch: {
    selectedColor: {
      handler(newVal, oldVal) {
        console.log(newVal)
        this.pickedColor = newVal
      },
    },
  },
  data() {
    return {
      pickedColor: '#BC2ECB', // Default color
      colorCombinations: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'], // Your predefined color combinations
    }
  },
  mounted() {
    this.pickedColor = this.selectedColor
    const colorPickerComponent = this.$refs.colorPicker
    const okButton = colorPickerComponent.$el.querySelector('.geofence-color-picker .el-button--default')
    if (okButton) {
      okButton.textContent = 'OK'
    }
  },

  methods: {
    selectColorCombination(combination) {
      alert('selectColorCombination')
      if (!this.disabled) { 
        this.pickedColor = combination
        // this.$refs.colorPicker.hide()
      }
    },
    onColorChange(color) {
      this.$emit('onColorChange', color)
    },
  },
}
</script>

<style scoped>
.custom-color-boxes {
  display: flex;
  flex-wrap: wrap;
  max-width: 220px;
}

.color-box {
  width: 30px;
  height: 30px;
  margin: 4px;
  cursor: pointer;
}
/* Hide the Clear button */
v::deep .el-color-dropdown__btns .el-button--mini {
  display: none !important;
}

.geofence-color-picker .el-color-picker__btn.confirm {
  /* Your custom styles for OK button */
}
</style>
