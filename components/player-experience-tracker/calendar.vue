<template>
  <!-- Player Experience Module Calendar Starts -->
  <div class="block interaction-datepicker">
    <el-date-picker ref="calendar" v-model="value2" type="daterange" unlink-panels="true" align="left"
      @change="handlePickerChange" range-separator="-" :clearable="false" :start-placeholder="defaultDate()"
      :end-placeholder="defaultDate()" format="MMM dd, yyyy" time-format="hh:mm" :picker-options="pickerOptions"
      @click.native="handlePickerOpen" @blur.native="handlePickerClose">
    </el-date-picker>
  </div>
  <!-- Player Experience Module Calendar Ends -->
</template>

<script>
import { reactive } from 'vue'
import moment from 'moment'

export default {
  mounted() {
    this.deviceDateRange();
    this.emitDefaultDates();
  },
  data() {
    return {
      pickerOptions: {
        // Custom options for the date picker shortcuts
        shortcuts: [
          {
            text: 'Today',
            onClick(picker) {
              // Set the date range to today
              const end = new Date()
              const start = new Date()
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Yesterday',
            onClick(picker) {
              // Set the date range to yesterday
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24)
              picker.$emit('pick', [start, start])
            },
          },
          {
            text: 'Last 7 Days',
            onClick(picker) {
              // Set the date range to the last 7 days
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 6)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Last 30 Days',
            onClick(picker) {
              // Set the date range to the last 30 days
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 29)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Last month',
            onClick(picker) {
              // Set the date range to the last month
              const end = new Date()
              end.setDate(0)
              const start = new Date(end)
              start.setDate(1)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'This month',
            onClick(picker) {
              // Set the date range to the current month
              const end = new Date()
              const start = new Date(end.getFullYear(), end.getMonth(), 1)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Custom Range',
            onClick(picker) {
              // Custom range - functionality not implemented
            },
          },
        ],
        firstDayOfMonth: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
        defaultValue: [
          new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
          new Date()
        ]
      },
      calendar: '',
      value1: '',
      value2: [], // Bound value for the date picker
      interactionsDates: reactive({
        startDate: '',
        endDate: '',
      }),
      previousinteractionsDates: reactive({
        startDate: '',
        endDate: '',
      }),
    }
  },

  methods: {
    handlePickerChange() {
      // Handle date picker value change
      this.$nextTick(() => {
        this.$refs.calendar.pickerVisible = true;
      });
    },

    //--------------------DEFAULT DATE--------------------------
    async deviceDateRange() {
      // Initialize default date range
      this.interactionsDates.startDate = this.formatTodaysDate(new Date(), 'from')
      this.interactionsDates.endDate = this.formatTodaysDate(new Date(), 'to')
    },

    //--------------------FILTER DATA BY DATE--------------------------
    async pickDates() {
      // Update date range based on user selection
      this.interactionsDates.startDate = this.formatTodaysDate(this.value2[0], 'from')
      this.interactionsDates.endDate = this.formatTodaysDate(this.value2[1], 'to')
      this.setDateIntoDateBoxes(this.interactionsDates)
      this.value2.hasOwnProperty(2) ? this.setDefultValueAtCloseDatePicker(this.interactionsDates.startDate, this.interactionsDates.endDate) : this.$refs.calendar.showPicker()
      this.$emit('dateSelected', {
        startDate: this.interactionsDates.startDate,
        endDate: this.interactionsDates.endDate
      });
    },

    setDefultValueAtCloseDatePicker(startDate, endDate) {
      // Set default values for date picker input fields
      this.$nextTick(() => {
        this.$refs.calendar.refInput[0].value = moment(startDate).format('MMM DD, YYYY')
        this.$refs.calendar.refInput[1].value = moment(endDate).format('MMM DD, YYYY')
      })
    },

    //----------------DEFAULT DATE TO DISPLAY ON CALENDAR-----------------
    defaultDate() {
      return moment().format('MMM D, YYYY')
    },
    emitDefaultDates() {
      const today = moment().format('YYYY-MM-DD')
      this.$emit('dateSelected', { startDate: today, endDate: today })
    },
    //----------------SETTING THE DATE INTO THE CUSTOM DATE BOXES-----------------
    setDateIntoDateBoxes(dates) {
      // Update custom date display elements
      if (dates.endDate && dates.startDate) {
        document.getElementById('dev_inject_end_date').innerText = moment(dates.endDate).format('dddd, MMM D, YYYY')
        document.getElementById('dev_inject_start_date').innerText = moment(dates.startDate).format('dddd, MMM D, YYYY')
      } else {
        document.getElementById('dev_inject_end_date').innerText = moment().format('dddd, MMM D, YYYY')
        document.getElementById('dev_inject_start_date').innerText = moment().format('dddd, MMM D, YYYY')
      }
    },

    //----------------FORMAT DATE TO SEND TO BACKEND-----------------------
    formatDate(date) {
      // Format date as 'YYYY-MM-DD'
      let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
      return result
    },

    //----------------FORMAT TODAY DATE TO SEND TO BACKEND-----------------------
    formatTodaysDate(date, type) {
      // Format today's date based on the type ('from' or 'to')
      if (type === 'from') {
        let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
        return result
      } else if (type === 'to') {
        date.setHours(23, 59, 59, 999); // Set the time to the end of the day
      }
      return date.toISOString().split('T')[0]; // Format as 'yyyy-mm-dd'
    },

    //----------------------GET MONTH NAME FOR CALENDAR----------------------
    getMonthName(monthNumber) {
      // Get month name from month number
      const date = new Date()
      date.setMonth(monthNumber)
      return date.toLocaleString('en-US', {
        month: 'short',
      })
    },

    setDateApply() {
      // Apply date range and hide the date picker
      this.previousinteractionsDates.startDate = this.interactionsDates.startDate
      this.previousinteractionsDates.endDate = this.interactionsDates.endDate
      this.$refs.calendar.hidePicker()
    },

    cancelDate(event) {
      // Cancel date selection and reset date picker values
      event.stopPropagation()
      this.$refs.calendar.hidePicker()
      if (this.interactionsDates.startDate == '' && this.interactionsDates.startDate == '' && this.previousinteractionsDates.startDate == '' && this.previousinteractionsDates.endDate) {
        this.value2[0] = moment()._d
        this.value2[1] = moment()._d
        this.value2[2] = ''
      } else if (this.previousinteractionsDates.startDate && this.previousinteractionsDates.endDate) {
        this.value2[0] = moment(this.previousinteractionsDates.startDate)._d
        this.value2[1] = moment(this.previousinteractionsDates.endDate)._d
        this.value2[2] = ''
        this.setDefultValueAtCloseDatePicker(this.value2[0], this.value2[1])
      } else if (!this.previousinteractionsDates.startDate && !this.previousinteractionsDates.endDate) {
        this.value2[0] = moment()._d
        this.value2[1] = moment()._d
        this.value2[2] = ''
      }
    },

    handlePickerOpen() {
      // Handle opening of the date picker
      const sDate = this.interactionsDates.startDate ? this.interactionsDates.startDate : moment()._d
      const eDate = this.interactionsDates.endDate ? this.interactionsDates.endDate : moment()._d
      this.setDefultValueAtCloseDatePicker(sDate, eDate)

      this.$nextTick(() => {
        // Add custom elements if they don't already exist
        const isStartButtonExistAlreay = document.querySelector('.div-start-inject-properties')
        const isEndButtonExistAlreay = document.querySelector('.div-end-inject-properties')
        if (isStartButtonExistAlreay == null) {
          const selectedNode = document.querySelector('.el-picker-panel')
          const newNode = document.createElement('div')
          newNode.classList.add('div-start-inject-properties')
          newNode.innerHTML = `
          <div class='col-sm-3 col-md-4 col-lg-5'>
              <div class="div-margin-bottom"><span>Start Date:</span></div>
              <span class='div-inject-span'> <img src=${require('@/assests/icons/calender.svg')} alt="">&nbsp;&nbsp;<span id="dev_inject_start_date" class="div-inject-span-text">Thursday, Mar 14, 2022</span></span>
          </div>
          <div class='col-sm-3 col-md-4 col-lg-5'>
              <div class="div-margin-bottom"><span>End Date:</span></div>
              <span class='div-inject-span'><img src=${require('@/assests/icons/calender.svg')} alt="">&nbsp;&nbsp;<span id="dev_inject_end_date" class="div-inject-span-text">Wednesday, Apr 20, 2022</span></span>
          </div> `
          selectedNode.insertBefore(newNode, selectedNode.firstChild)
          this.setDateIntoDateBoxes(this.interactionsDates)
        }
        if (isEndButtonExistAlreay == null) {
          const selectedNode = document.querySelector('.el-picker-panel')
          const newNode = document.createElement('div')
          newNode.classList.add('div-end-inject-properties')
          newNode.innerHTML = `
          <div class='col-sm-1  col-md-1 col-lg-1 min-width-inject-apply-cancel-button'>
              <span class='div-inject-span div-inject-span-cancel'><span id="dev_inject_start_date" class="div-inject-span-text">Cancel</span></span>
          </div>
          <div class='col-sm-1  col-md-1 col-lg-1 min-width-inject-apply-cancel-button'>
              <span class='div-inject-span-apply applyButton'><img src=${require('@/assests/icons/tick.svg')} alt="">&nbsp;&nbsp;<span id="applyButton" class="div-inject-span-text">Apply</span></span>
          </div> `
          selectedNode.appendChild(newNode)
          newNode.querySelector('.applyButton').addEventListener('click', () => {
            this.pickDates();
          });
          document.getElementsByClassName('div-inject-span-apply')[0].addEventListener('click', this.setDateApply)
          document.getElementsByClassName('div-inject-span-cancel')[0].addEventListener('click', this.cancelDate)
        }
      })
    },
  },
}
</script>

<style>
/* Style for custom date display and control elements */

.div-start-inject-properties {
  position: relative;
  z-index: 1;
  padding-top: 5px;
  padding-right: 10px;
  display: flex;
  width: 79%;
  justify-content: space-around;
}

.div-end-inject-properties {
  position: relative;
  z-index: 1;
  padding-top: 5px;
  padding-right: 10px;
  padding-bottom: 11px;
  display: flex;
  justify-content: flex-end;
}

.div-inject-span {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 4px 12px;
  background: #6d6d6d;
  border-radius: 4px;
}

.div-inject-span-apply {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background: #89bf40;
  border-radius: 4px;
  margin-right: 0px !important;
  padding: 0px !important;
  cursor: pointer;
  width: auto !important;
}

.div-inject-span-cancel {
  color: #89bf40;
  background-color: transparent;
  cursor: pointer;
  padding: 0;
}

.div-margin-bottom {
  margin-bottom: 5px;
}

.min-width-inject-apply-cancel-button {
  min-width: 12%;
}

.div-inject-span-text {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
}

.el-picker-panel__sidebar+.el-picker-panel__body {
  margin-right: 175px !important;
}

.el-picker-panel__sidebar {
  padding-bottom: 60px;
}

button.el-picker-panel__shortcut {
  width: 161px !important;
  justify-content: center;
}

button.el-picker-panel__shortcut:last-child {
  background: #89bf40;
}

@media (max-width: 990px) {
  .el-picker-panel__sidebar {
    padding-bottom: 0px;
  }
}

@media (max-width: 768px) {
  .div-start-inject-properties {
    display: none;
  }
}

.el-picker-panel__footer {
  display: none;
}

/* Make placeholder text white */
.interaction-datepicker .el-date-editor input::placeholder {
  color: #fff !important;
  opacity: 1;
}

.interaction-datepicker .el-date-editor input::-webkit-input-placeholder {
  color: #fff !important;
  opacity: 1;
}

.interaction-datepicker .el-date-editor input::-moz-placeholder {
  color: #fff !important;
  opacity: 1;
}

.interaction-datepicker .el-date-editor input:-ms-input-placeholder {
  color: #fff !important;
  opacity: 1;
}
</style>