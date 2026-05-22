<template>
  <!-- Interactions Module Calender Starts -->
  <div class="block interaction-datepicker">
    <el-date-picker
      ref="calendar"
      v-model="value2"
      type="daterange"
      :unlink-panels="true"
      align="left"
      @change="pickDates"
      range-separator="-"
      :clearable="false"
      :start-placeholder="defaultDate()"
      :end-placeholder="defaultDate()"
      format="MMM dd, yyyy"
      :picker-options="pickerOptions"
      @click.native="handlePickerOpen"
      @blur.native="handlePickerClose">
    </el-date-picker>
  </div>
  <!-- Interactions Module Calender Ends -->
</template>

<script>
import { reactive } from 'vue'
import moment from 'moment'
export default {
  mounted() {
    this.emitDefaultDates()
    this.setDefultValueAtCloseDatePicker()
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
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.getMonth();
              picker.$emit('pick', [start, end]);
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
      value2: [],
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
    //--------------------FILTER DATA BY DATE--------------------------
    async pickDates() {
      this.interactionsDates.startDate = this.formatDate(this.value2[0])
      this.interactionsDates.endDate = this.formatDate(this.value2[1])
      this.setDateIntoDateBoxes(this.interactionsDates)
      this.value2.hasOwnProperty(2) ? this.setDefultValueAtCloseDatePicker(this.interactionsDates.startDate, this.interactionsDates.endDate) : this.$refs.calendar.showPicker()
      this.$emit('selected-date', {
        startDate: this.interactionsDates.startDate,
        endDate: this.interactionsDates.endDate
      })
    },
    setDefultValueAtCloseDatePicker(startDate, endDate) {
      this.$nextTick(() => {
        const inputs = this.$refs.calendar?.$el.querySelectorAll('input');
        if (inputs?.length >= 2) {
          inputs[0].value = moment(startDate).format('MMM DD, YYYY');
          inputs[1].value = moment(endDate).format('MMM DD, YYYY');
        }
      })
    },
    //----------------SETTING THE DATE INTO THE CUSTOM DATE BOXES-----------------
    setDateIntoDateBoxes(dates) {
      if (dates.endDate && dates.startDate) {
        document.getElementById('dev_inject_end_date').innerText = moment(dates.endDate).format('dddd, MMM D, YYYY')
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
    emitDefaultDates() {
      const today = moment().format('YYYY-MM-DD')
      this.$emit('default-date', { startDate: today, endDate: today })
    },
    //----------------FORMAT DATE TO SEND TO BACKEND-----------------------
    formatDate(date) {
      let result = '' + date.getFullYear() + '-' + (date.getMonth() + 1 > 9 ? '' : '0') + (date.getMonth() + 1) + '-' + (date.getDate() > 9 ? '' : '0') + date.getDate()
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
    //----------------------GET DATES----------------------
    setDateApply() {
      this.$refs.calendar.hidePicker()
      const payload = {
        startDate: this.interactionsDates.startDate,
        endDate: this.interactionsDates.endDate,
      }
      this.$emit('report-date', payload)
      this.$emit('generate-report', payload)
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

      const waitForPanel = setInterval(() => {
        const panel = document.querySelector('.el-picker-panel');
        if (panel) {
          clearInterval(waitForPanel);
          this.injectCustomButtons(panel);
        }
      }, 100);
    },
    injectCustomButtons() {
      const panel = document.querySelector('.el-picker-panel')
      if (!panel) return

      if (!panel.querySelector('.div-start-inject-properties')) {
        const startDiv = document.createElement('div')
        startDiv.classList.add('div-start-inject-properties')
        startDiv.innerHTML = `
          <div class='col-sm-3 col-md-4 col-lg-5'>
            <div class="div-margin-bottom">
              <span>Start Date:</span>
            </div>
            <span class='div-inject-span'>
              <img  src=${require('@/assests/icons/calender.svg')} alt="">&nbsp;&nbsp;<span id="dev_inject_start_date" class="div-inject-span-text">Thursday, Mar 14, 2022</span>
            </span>
            </div>
            <div class='col-sm-3 col-md-4 col-lg-5'>
              <div class="div-margin-bottom">
                <span>End Date:</span>
              </div>
              <span class='div-inject-span'>
                <img  src=${require('@/assests/icons/calender.svg')} alt=""/>&nbsp;&nbsp;
                <span id="dev_inject_end_date" class="div-inject-span-text">Wednesday, Apr 20, 2022</span>
              </span>
            </div>
          </div>
        `;
        panel.insertBefore(startDiv, panel.firstChild)
      }

      this.setDateIntoDateBoxes(this.interactionsDates)
    }
  },
}
</script>
<style>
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
    display: flex;
    align-items: center; /* ✅ vertically align Cancel and Generate report */
    justify-content: flex-end; /* ✅ push both to the right side of the panel */
    margin-top: 10px;
    width: 100%;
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
</style>
