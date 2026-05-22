<template>
  <!-- Interactions Module Calender Starts -->
  <div class="block interaction-datepicker">
    <el-date-picker
      ref="calendar"
      v-model="value2"
      type="daterange"
      unlink-panels="true"
      align="left"
      @change="pickDates"
      range-separator="-"
      :clearable="false"
      :start-placeholder="defaultDate()"
      :end-placeholder="defaultDate()"
      format="MMM dd, yyyy"
      time-format="hh:mm"
      :picker-options="pickerOptions"
      @click.native="handlePickerOpen"
      @blur="handlePickerClose">
    </el-date-picker>

    <el-dialog :visible.sync="isdialog" append-to-body class="inner_dialog counter-dialog">
 
    </el-dialog>
  </div>

  <!-- Interactions Module Calender Ends el-date-range-picker__editors-wrap is-right 
  el-date-range-picker__cutom-time-picker-wrap -->
</template>

<script>
import { reactive } from 'vue'
import { todaysDate } from '@/utils/helpers'
import moment from 'moment'
import { cloneDeep } from 'lodash-es'
import TimePicker from 'vue2-timepicker'
import 'vue2-timepicker/dist/VueTimepicker.css'
export default {
  watch: {
    // selectedTimes: {
    //   deep: true,
    //   handler(newVal, oldVal) {
    //     this.deviceDateRange()
    //     this.setDefultValueAtCloseDatePicker(this.interactionsDates.startDate, this.interactionsDates.endDate)
    //   },
    // },
  },
  mounted() {
    this.deviceDateRange()
    this.setDefultValueAtCloseDatePicker()
    this.$nextTick(() => {})
  },
  updated() {
    console.log('okok')
  },
  computed: {
   
    getInteractionsDates() {
      return this.$store.getters['interactions/getInteractionsDates']
    },
  },
  data() {
    return {
      pickerOptions: {
        shortcuts: [
          {
            text: 'Today',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Yesterday',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24)
              picker.$emit('pick', [start, start])
            },
          },
          {
            text: 'Last 7 Days',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 6)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Last 30 Days',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 29)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Last month',
            onClick(picker) {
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
              const end = new Date()
              const start = new Date(end.getFullYear(), end.getMonth(), 1)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: 'Custom Range',
            onClick(picker) {},
          },
        ],
      },
      dateRangeChanged: false,
      isdialog: false,
      calendar: '',
      value1: '',
      value2: [new Date(), new Date()],
      interactionsDates: reactive({
        startDate: '',
        endDate: '',
        startTime: '',
        endTime: '',
      }),
      previousinteractionsDates: reactive({
        startDate: '',
        endDate: '',
      }),
      selectedTimes: reactive({
        startTime: '00:00',
        endTime: '23:59',
      }),
    }
  },

  methods: {
    timePickerHTML() {},
    //--------------------DEFAULT DATE--------------------------
    async deviceDateRange() {
      this.interactionsDates.startDate = this.formatTodaysDate(new Date(), 'from')
      this.interactionsDates.endDate = this.formatTodaysDate(new Date(), 'to')
      await this.$store.dispatch('deviceTracker/setDateRange', cloneDeep(this.interactionsDates))
    },
    //--------------------FILTER DATA BY DATE--------------------------
    async pickDates() {
      this.interactionsDates.startDate = this.formatTodaysDate(this.value2[0], 'from')
      this.interactionsDates.endDate = this.formatTodaysDate(this.value2[1], 'to')
      this.dateRangeChanged = true
      // await this.$store.dispatch('deviceTracker/setDateRange', cloneDeep(this.interactionsDates))
      this.setDateIntoDateBoxes(this.interactionsDates)
      setTimeout(() => {
        this.setDefultValueAtCloseDatePicker(this.interactionsDates.startDate, this.interactionsDates.endDate)
      }, 0)

      !this.value2.hasOwnProperty(2) && this.$refs.calendar.showPicker()
    },
    async handleApplyClick() {
      if (this.dateRangeChanged || this.startTimeChanged || this.endTimeChanged) {
        const selectedStartTime = this.selectedTimes.startTime || '00:00'
        const selectedEndTime = this.selectedTimes.endTime || '23:59'
        const formattedStartDate = this.interactionsDates.startDate.split(' ')[0];
        const formattedEndDate = this.interactionsDates.endDate.split(' ')[0];
        console.log('handleApplyClick', formattedStartDate)
        await this.$store.dispatch('deviceTracker/setDateRange', {

          startDate: formattedStartDate,
          endDate: formattedEndDate,
          startTime: selectedStartTime,
          endTime: selectedEndTime,
        })
        this.dateRangeChanged = false
        this.startTimeChanged = false
        this.endTimeChanged = false
      }
      this.$refs.calendar.hidePicker()
    },
    handleHourSelection(event, isStart) {
      console.log('handleHourSelection', event)
      if (isStart) {
        this.startTimeChanged = true;
      } else {
        this.endTimeChanged = true;
      }
    },
    handleMinuteSelection(event, isStart) {
      if (isStart) {
        this.startTimeChanged = true;
      } else {
        this.endTimeChanged = true;
      }
    },
    setDefultValueAtCloseDatePicker(startDate, endDate) {
      this.$nextTick(() => {
        this.$refs.calendar.refInput[0].value = `${moment(startDate).format('MMM DD, YYYY')} ${this.selectedTimes.startTime}`
        this.$refs.calendar.refInput[1].value = `${moment(endDate).format('MMM DD, YYYY')} ${this.selectedTimes.endTime}`
      })
    },
    //----------------SETTING THE DATE INTO THE CUSTOM DATE BOXES-----------------
    setDateIntoDateBoxes(dates) {
      if (dates.endDate && dates.startDate) {
        // document.getElementById('dev_inject_time').innerText = moment(dates.endDate).format('dddd, MMM D, YYYY')
        document.getElementById('dev_inject_end_date').innerText = moment(dates.endDate).format('dddd, MMM D, YYYY')
        // console.log(document.getElementById('dev_inject_end_date').innerText, '$$$$$$$$$$$$$$$$$$$$$$$$')
        document.getElementById('dev_inject_start_date').innerText = moment(dates.startDate).format('dddd, MMM D, YYYY')
      } else {
        document.getElementById('dev_inject_end_date').innerText = moment().format('dddd, MMM D, YYYY')
        document.getElementById('dev_inject_start_date').innerText = moment().format('dddd, MMM D, YYYY')
      }
    },
    //----------------DEFAULT DATE TO DISPLAY ON CALANDER-----------------
    defaultDate() {
      return moment().format('MMM D, YYYY')
    },
    //----------------FORMAT DATE TO SEND TO BACKEND-----------------------
    formatDate(date) {
      let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
      return result
    },
    //----------------FORMAT TODAY TIME TO SEND TO BACKEND-----------------------
    formatTodaysDate(date, type) {
      let result
      if (type == 'from') {
        result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate() + ' ' + this.selectedTimes.startTime
      } else if (type == 'to') {
        result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate() + ' ' + this.selectedTimes.endTime
      }
      return result
    },
    //----------------------GET MONTH NAME FOR CALANDER----------------------
    getMonthName(monthNumber) {
      const date = new Date()
      date.setMonth(monthNumber)
      return date.toLocaleString('en-US', {
        month: 'short',
      })
    },
    datePickerDialogBox() {},
    setDateApply() {
      this.previousinteractionsDates.startDate = this.interactionsDates.startDate
      this.previousinteractionsDates.endDate = this.interactionsDates.endDate
      this.setDateIntoDateBoxes(this.interactionsDates)
      setTimeout(() => {
        this.setDefultValueAtCloseDatePicker(this.interactionsDates.startDate, this.interactionsDates.endDate)
      }, 0)
      // this.pickDates()
      this.$refs.calendar.hidePicker()
    },
    cancelDate(event) {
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
      const sDate = this.interactionsDates.startDate ? this.interactionsDates.startDate : moment()._d
      const eDate = this.interactionsDates.endDate ? this.interactionsDates.endDate : moment()._d
      this.setDefultValueAtCloseDatePicker(sDate, eDate)
      this.$nextTick(() => {
        const isStartButtonExistAlreay = document.querySelector('.div-start-inject-properties')
        const isEndButtonExistAlreay = document.querySelector('.div-end-inject-properties')
        if (isStartButtonExistAlreay == null) {
          const selectedNode = document.querySelector('.el-picker-panel')
          const newNode = document.createElement('div')
          newNode.classList.add('div-start-inject-properties')
          newNode.innerHTML = `
        <div class='col-sm-3 col-md-4 col-lg-5'>
            <div class="div-margin-bottom"><span>Start Date:</span></div>
            <span class='div-inject-span'> <img  src=${require('@/assests/icons/calender.svg')} alt="">&nbsp;&nbsp;<span id="dev_inject_start_date" class="div-inject-span-text">Thursday, Mar 14, 2022</span></span>
        </div>
        <div class='col-sm-3 col-md-4 col-lg-5'>
            <div class="div-margin-bottom"><span>End Date:</span></div>
            <span class='div-inject-span'><img  src=${require('@/assests/icons/calender.svg')} alt="">&nbsp;&nbsp;<span id="dev_inject_end_date" class="div-inject-span-text">Wednesday, Apr 20, 2022</span></span>
        </div> `
          selectedNode.insertBefore(newNode, selectedNode.firstChild)
          this.setDateIntoDateBoxes(this.interactionsDates)
        }
        if (isEndButtonExistAlreay == null) {
          const selectedNode = document.querySelector('.el-picker-panel')
          const newNode = document.createElement('div')
          newNode.classList.add('div-end-inject-properties')
          newNode.innerHTML = `
       <div class='col-sm-3 col-md-4 col-lg-5'>
        <div class='display_flex start-time-div'>
          <div class='min-width-inject-apply-cancel-button'>
                <span class="time-align">
                 <span class='div-inject-span div-inject-span-cancel time-text'><span id="dev_inject_start_date class="div-inject-span-text "">Start Time:</span></span>
                 <div class="cutom-time-picker-box start-custom-time">00:00</div>
                </span>
        <div class="cutom-time-picker start-custom-time-div">
        <div class="flex-items">
        <ul class="hours" id="start-hours-list">
          </ul>
  <ul class="minutes" id="start-minutes-list"></ul>
 </div>
</div>
</div>
</div>
  </div>
        <div class='display_flex end-time-div'>
         <div class=' min-width-inject-apply-cancel-button'>
            <span class="time-align">
              <span class='div-inject-span div-inject-span-cancel time-text'>
                <span id="dev_inject_start_date class="div-inject-span-text "">End Time:</span></span>
              <div class="cutom-time-picker-box end-custom-time">23:59</div>
            </span>
            <div class="cutom-time-picker end-custom-time-div" style="display: none;">
        <div class="flex-items">
        <ul class="hours" id="end-hours-list"> </ul>
  <ul class="minutes" id="end-minutes-list"></ul>
 </div>
</div>
         </div>
        </div>
      <div class='display_flex'>
         <div class='min-width-inject-apply-cancel-button'>
            <span class='div-inject-span div-inject-span-cancel'><span id="dev_inject_start_date class="div-inject-span-text"">Cancel</span></span>
         </div>
         <div class=' min-width-inject-apply-cancel-button'>
            <span class='div-inject-span-apply'><img src=${require('@/assests/icons/tick.svg')}  alt="">&nbsp;&nbsp;<span id="" class="div-inject-span-text">Apply</span></span>
         </div>
        </div>`
          selectedNode.appendChild(newNode)
          const selectedHoursEle = document.getElementsByClassName('hours')
          const selectedMinutesElement = document.getElementsByClassName('minutes')
          this.createHours(selectedHoursEle)
          this.createMinutes(selectedMinutesElement)
          document.getElementsByClassName('div-inject-span-apply')[0].addEventListener('click',  this.handleApplyClick)
          document.getElementsByClassName('div-inject-span-cancel')[0].addEventListener('click', this.cancelDate)
          document.getElementsByClassName('start-custom-time')[0].addEventListener('click', (event) => {
            
            event.stopPropagation()
            const isBlockStyle = document.getElementsByClassName('start-custom-time-div')[0].style.display
            document.getElementsByClassName('start-custom-time-div')[0].style.display = isBlockStyle == 'block' ? 'none' : 'block'
            document.getElementsByClassName('end-custom-time-div')[0].style.display = 'none'
          })
          document.getElementsByClassName('end-custom-time')[0].addEventListener('click', (event) => {
            event.stopPropagation()
            const isBlockStyle = document.getElementsByClassName('end-custom-time-div')[0].style.display
            document.getElementsByClassName('end-custom-time-div')[0].style.display = isBlockStyle == 'block' ? 'none' : 'block'
            document.getElementsByClassName('start-custom-time-div')[0].style.display = 'none'
          })
          const startHoursList = document.getElementById('start-hours-list')
          const startMinutesList = document.getElementById('start-minutes-list')
          const endHoursList = document.getElementById('end-hours-list')
          const endMinutesList = document.getElementById('end-minutes-list')

          startHoursList.addEventListener('click', (event) => {
            
            event.stopPropagation()
            if (event.target.tagName === 'LI') {
              const startTime = document.getElementsByClassName('start-custom-time')[0].innerHTML.split(':')
              startTime[0] = event.target.textContent
              this.checkAndMakeActiveClass(selectedHoursEle[0].getElementsByTagName('li'), startTime[0])
              document.getElementsByClassName('start-custom-time')[0].innerHTML = `${startTime[0]}:${startTime[1]}`
              this.selectedTimes.startTime = `${startTime[0]}:${startTime[1]}`
              this.handleHourSelection(event, true)
            }
          })

          startMinutesList.addEventListener('click', (event) => {
            event.stopPropagation()
            if (event.target.tagName === 'LI') {
              const startTime = document.getElementsByClassName('start-custom-time')[0].innerHTML.split(':')
              startTime[1] = event.target.textContent
              this.checkAndMakeActiveClass(selectedMinutesElement[0].getElementsByTagName('li'), startTime[1])
              document.getElementsByClassName('start-custom-time')[0].innerHTML = `${startTime[0]}:${startTime[1]}`
              this.selectedTimes.startTime = `${startTime[0]}:${startTime[1]}`
              this.handleMinuteSelection(event, true)
            }
          })

          endHoursList.addEventListener('click', (event) => {
            event.stopPropagation()
            if (event.target.tagName === 'LI') {
              const endTime = document.getElementsByClassName('end-custom-time')[0].innerHTML.split(':')
              endTime[0] = event.target.textContent
              this.checkAndMakeActiveClass(selectedHoursEle[1].getElementsByTagName('li'), endTime[0])
              document.getElementsByClassName('end-custom-time')[0].innerHTML = `${endTime[0]}:${endTime[1]}`
              this.selectedTimes.endTime = `${endTime[0]}:${endTime[1]}`
            }
          })

          endMinutesList.addEventListener('click', (event) => {
            event.stopPropagation()
            if (event.target.tagName === 'LI') {
              const endTime = document.getElementsByClassName('end-custom-time')[0].innerHTML.split(':')
              endTime[1] = event.target.textContent
              this.checkAndMakeActiveClass(selectedMinutesElement[1].getElementsByTagName('li'), endTime[1])
              document.getElementsByClassName('end-custom-time')[0].innerHTML = `${endTime[0]}:${endTime[1]}`
              this.selectedTimes.endTime = `${endTime[0]}:${endTime[1]}`
            }
          })
          document.getElementsByClassName('el-picker-panel')[0].addEventListener('click', () => {
            document.getElementsByClassName('start-custom-time-div')[0].style.display = 'none'
            document.getElementsByClassName('end-custom-time-div')[0].style.display = 'none'
          })
        }
      })
    },
    createHours(selectedElement) {
      selectedElement.forEach((element, index) => {
        for (let i = 0; i < 24; i++) {
          const li = document.createElement('li')
          li.classList.add('flex-items')
          i == 0 && index == 0 && li.classList.add('active-item')
          i == 23 && index == 1 && li.classList.add('active-item')
          li.textContent = i < 10 ? '0' + i : i.toString()
          selectedElement[index].appendChild(li)
        }
      })
    },
    createMinutes(selectedElement) {
      selectedElement.forEach((element, index) => {
        for (let i = 0; i <= 59; i++) {
          const li = document.createElement('li')
          li.classList.add('flex-items')
          i == 0 && index == 0 && li.classList.add('active-item')
          i == 59 && index == 1 && li.classList.add('active-item')
          li.textContent = i < 10 ? '0' + i : i.toString()
          selectedElement[index].appendChild(li)
        }
      })
    },
    checkAndMakeActiveClass(element, selectedNumber) {
      element.forEach((element) => {
        element.classList.remove('active-item')
        element.textContent == selectedNumber && element.classList.add('active-item')
      })
    },
    handlePickerClose() {
      this.setDefultValueAtCloseDatePicker(this.interactionsDates.startDate, this.interactionsDates.endDate)
    },
  },
}
</script>
<style>
.time-align {
  display: flex;
  justify-content: space-between;
  width: 100%;
}
.cutom-time-picker-box {
  font-size: 14px;
  display: flex;
  justify-content: center;
  width: 80px;
  height: 32px;
  border-radius: 4px;
  background-color: #3f3e3e;
}
.start-time-div,
.end-time-div {
  flex: auto;
}
.start-time-div {
  margin-left: 25px;
}
.time-text {
  color: white !important;
}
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
  justify-content: space-between;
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
  width: 70px;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background: #89bf40;
  border-radius: 4px;
  margin-right: 10px;

  cursor: pointer;
}
.div-inject-span-cancel {
  color: #89bf40;
  background-color: transparent;
  cursor: pointer;
  padding: 0;
  margin-right: 20px;
}
.active-item {
  border: solid 1px #89bf40;
}
.flex-items {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0px 3px;
}
.div-margin-bottom {
  margin-bottom: 5px;
}
.min-width-inject-apply-cancel-button {
  min-width: 12%;
  position: relative;
}
.div-inject-span-text {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
}
.el-picker-panel__sidebar + .el-picker-panel__body {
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

@media (max-width: 990x) {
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
.display_flex {
  display: flex;
}

/**timepicker drop down */
.cutom-time-picker {
  display: flex;
  justify-content: flex-start;
  height: 200px; /* Set your desired height */
  flex-direction: column;
  width: max-content;
  padding: 10px;
  position: absolute;
  border-radius: 4px !important;
  background: #353535 !important;
  box-shadow: 0px 4px 8px 0px rgba(0, 0, 0, 0.2) !important;
  border: none !important;
  left: calc(0.390625vw + 70px);
  top: -210px;
}

.cutom-time-picker ul {
  list-style-type: none;
  padding: 0;
  cursor: pointer;
}

.cutom-time-picker li {
  margin: 5px 0;
}

.cutom-time-picker .selected-time {
  margin-top: 20px;
}

.cutom-time-picker .flex-items {
  display: flex;
  width: max-content;
}

.cutom-time-picker .hours {
  height: 180px;
  width: 40px;
  overflow: auto;
  line-height: 21px;
}

.cutom-time-picker .minutes {
  height: 180px;
  width: 40px;
  margin-left: 10px;
  overflow: auto;
  line-height: 21px;
}
.hours::-webkit-scrollbar-track {
  box-shadow: inset 0 0 5px grey;
  border-radius: 10px;
  height: 9px;
}

.minutes::-webkit-scrollbar-track {
  box-shadow: inset 0 0 5px grey;
  border-radius: 10px;
  height: 9px;
}
.hours::-webkit-scrollbar-thumb {
  background: #6d6d6d !important;
  border-radius: 10px;
  height: 9px;
}

.minutes::-webkit-scrollbar-thumb {
  background: #6d6d6d !important;
  border-radius: 10px;
  height: 9px;
}
.hours::-webkit-scrollbar {
  width: 5px !important;
  height: 6px;
}

.minutes::-webkit-scrollbar {
  width: 5px !important;
  height: 6px;
}
.start-custom-time-div {
  display: none;
}
.start-custom-time {
  cursor: pointer;
}
.end-custom-time {
  cursor: pointer;
}
@media screen and (max-width: 1650px) {
  /* .cutom-time-picker {
    left: 6vw;
  } */
}
</style>
