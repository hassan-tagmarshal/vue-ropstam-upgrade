<template>
  <div>
    <div class="body-main-content d-flex align-items-center bottom-right-left-padding-12 padding-top-7 padding-bottom-7">
      <div class="time-item d-flex">
        <div class="time-on-one" :class="{ focusedtime: isInputFocused }">
          <div class="cs-form">
            <el-time-picker
              v-model="selectedTimeSecond"
              class="prefix-icon-select"
              :picker-options="timePickerOptions"
              :format="timeFormat"
              :clearable="false"
              ref="nameSpan"
              :value-format="valueFormat"
              @focus="functiontime"
              placeholder="12:00am"></el-time-picker>
          </div>
          <!-- <el-input type="text" class="time-input" placeholder="12:00pm"  /> -->
        </div>
        <div class="d-flex justify-content-between align-items-center">
          <i class="padding-5 color_dash">-</i>
        </div>

        <div class="time-on-one" :class="{ focusedtime: isInputFocused }">
          <div class="cs-form">
            <el-time-picker
              v-model="selectedTime"
              :picker-options="timePickerOptions"
              :format="timeFormat"
              class="prefix-icon-select"
              :clearable="false"
              ref="nameSpan"
              :value-format="valueFormat"
              @focus="functiontime"
              placeholder="12:00pm"></el-time-picker>
            <!-- <input type="time" id="onclicktest" class="form-control" value="10:05 PM"  @focus="isInputFocused = true" @blur="isInputFocused = false"/> -->
          </div>
          <!-- <el-input type="text" class="time-input" @focus="isInputFocused = true" @blur="isInputFocused = false" placeholder="12:00am" /> -->
        </div>
      </div>
      <div class="add-item d-flex justify-content-start align-items-center">
        <span class="add-item" @click.stop="handleClickOnIcon"><img :src="iconImageSrc" /></span>
      </div>
      <div class="days-item d-flex">
        <span class="monday text-align-center hover-white" :class="[{ selected_day: selectedDays.includes('monday') }, { 'cursor-pointer': isDynamicAddLine }]" @click.stop="addDaysIntoArray('monday')">Monday</span>
        <span class="tuesday text-align-center hover-white" @click.stop="addDaysIntoArray('tuesday')" :class="[{ selected_day: selectedDays.includes('tuesday') }, { 'cursor-pointer': isDynamicAddLine }]">Tuesday</span>
        <span class="wednesday text-align-center hover-white" :class="[{ selected_day: selectedDays.includes('wednesday') }, { 'cursor-pointer': isDynamicAddLine }]" @click.stop="addDaysIntoArray('wednesday')">Wednesday</span>
        <span class="thursday text-align-center hover-white" :class="[{ selected_day: selectedDays.includes('thursday') }, '', { 'cursor-pointer': isDynamicAddLine }]" @click.stop="addDaysIntoArray('thursday')">Thursday</span>
        <span class="friday text-align-center hover-white" :class="[{ selected_day: selectedDays.includes('friday') }, { 'cursor-pointer': isDynamicAddLine }]" @click.stop="addDaysIntoArray('friday')">Friday</span>
        <span class="Saturday text-align-center hover-white" :class="[{ selected_day: selectedDays.includes('saturday') }, { 'cursor-pointer': isDynamicAddLine }]" @click.stop="addDaysIntoArray('saturday')">Saturday</span>
        <span class="sunday text-align-center hover-white" :class="[{ selected_day: selectedDays.includes('sunday') }, { 'cursor-pointer': isDynamicAddLine }]" @click.stop="addDaysIntoArray('sunday')">Sunday</span>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      selectedDays: [],
      isInputFocused: false,
      selectedTime: null,
      selectedTimeSecond: null,
      timeFormat: 'hh:mm a', // Set the format for the dropdown to 12-hour format
      valueFormat: 'HH:mm', // Store the selected time in 24-hour format
      timePickerOptions: {
        selectableRange: '00:00:00-23:59:59', // Optional: Limit the selectable range to 24 hours
      },
    }
  },
  props: {
    arrayIndex: {
      type: Number,
      default: null,
    },
  },
  created() {
    // Set the default time to 12-hour format (e.g., "01:30 PM")
    const defaultTime = new Date()
    const formattedDefaultTime = `${defaultTime.getHours()}:${defaultTime.getMinutes()}`
    this.selectedTime = formattedDefaultTime
  },

  //   mounted(){
  //     this.$nextTick(()=> {      document.querySelector(".el-time-panel__btn.confirm").textContent = "hello"    } // Change the name after 2 seconds
  // ) } ,
  methods: {
    addDaysIntoArray(day) {
      if (this.selectedDays.includes(day)) {
        const index = this.selectedDays.indexOf(day)
        this.selectedDays.splice(index, 1)
      } else {
        this.selectedDays.push(day)
      }
    },
    // toggleDay(day) {
    //   const index = this.selectedDays.indexOf(day);
    //   if (index !== -1) {
    //     // Day is already in the selectedDays array, remove it to deselect
    //     this.selectedDays.splice(index, 1);
    //   } else {
    //     // Day is not in the selectedDays array, add it to select
    //     this.selectedDays.push(day);
    //   }
    // },
    functiontime() {
      this.$nextTick(() => {
        document.querySelector('.el-time-panel__btn.confirm').textContent = 'Save'
      }) // Change the name after 2 seconds
      this.$nextTick(() => {
        document.querySelector('.el-time-panel__btn.cancel').style.display = 'none'
      })
    },
    timepicker() {},
    handleClickOnIcon() {
      console.log('ppp')
      this.isDynamicAddLine ? this.$emit('deleteDaysAndTime', this.arrayIndex) : this.$emit('addMoreDaysAndTime')
    },
  },
  computed: {
    iconImageSrc() {
      return this.arrayIndex == null ? require('@/assests/icons/low-opacity-add.svg') : require('@/assests/icons/delete-icon.svg')
    },
    isDynamicAddLine() {
      return this.arrayIndex != null
    },
    formattedTime() {
      if (!this.selectedTime) return ''
      const [hours, minutes] = this.selectedTime.split(':')
      const parsedHours = parseInt(hours, 10)
      const suffix = parsedHours >= 12 ? 'PM' : 'AM'
      const formattedHours = parsedHours === 0 ? 12 : parsedHours > 12 ? parsedHours - 12 : parsedHours
      return `${formattedHours}:${minutes} ${suffix}`
    },
  },
}
</script>
<style scoped>
.selected_day {
  background: #89bf40;
  border-radius: 50px;
  color: #ffff;
  margin: 0px 2px;
}

.hover-white:hover {
  color: white;
  cursor: pointer;
}

.text-align-center {
  text-align: center;
}

.cursor-pointer {
  cursor: pointer;
}

.body-header div {
  flex: 1;
}

.color_dash {
  color: #a4a4a4;
}
</style>
