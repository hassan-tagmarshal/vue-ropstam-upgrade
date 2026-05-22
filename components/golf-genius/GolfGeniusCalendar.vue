<template>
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
      :picker-options="pickerOptions"
      @click.native="handlePickerOpen"
      @blur.native="handlePickerClose">
    </el-date-picker>
  </div>
</template>

<script>
import { reactive } from 'vue'
import moment from 'moment'
import '../../assests/css/golfgenius.css'

export default {
  mounted() {
    this.setDefultValueAtCloseDatePicker()
  },
  data() {
    const today = moment().format('YYYY-MM-DD');
    return {
      value2: [today, today],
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
      interactionsDates: reactive({
        startDate: '',
        endDate: '',
      }),
    }
  },
  methods: {
    pickDates(value) {
      if (value && value.length === 2) {
        const startDate = moment(value[0]).format('YYYY-MM-DD');
        const endDate = moment(value[1]).format('YYYY-MM-DD');
        this.$emit('dateChanged', { startDate, endDate });
      }
    },
    setDefultValueAtCloseDatePicker(startDate = moment().format('YYYY-MM-DD'), endDate = moment().format('YYYY-MM-DD')) {
      this.$nextTick(() => {
        const calendarRef = this.$refs.calendar;
        if (calendarRef && calendarRef.refInput) {
          calendarRef.refInput[0].value = moment(startDate).format('MMM DD, YYYY');
          calendarRef.refInput[1].value = moment(endDate).format('MMM DD, YYYY');
        }
      });
    },
    defaultDate() {
      return moment().format('MMM DD, YYYY');
    },
    handlePickerOpen() {
      this.$nextTick(() => {
        const isEndButtonExistAlreay = document.querySelector('.div-end-inject-properties')
        if (isEndButtonExistAlreay == null) {
          const selectedNode = document.querySelector('.el-picker-panel')
          const newNode = document.createElement('div')
          newNode.classList.add('div-end-inject-properties')
          newNode.innerHTML = `
            <div class='col-sm-1 col-md-1 col-lg-1 min-width-inject-apply-cancel-button'>
                <span class='div-inject-span div-inject-span-cancel'><span class="div-inject-span-text">Cancel</span></span>
            </div> `
          selectedNode.appendChild(newNode)
          document.getElementsByClassName('div-inject-span-cancel')[0].addEventListener('click', this.cancelDate)
        }
      })
    },
    cancelDate(event) {
      event.stopPropagation()
      this.$refs.calendar.hidePicker()
      if (!this.interactionsDates.startDate && !this.interactionsDates.endDate) {
        this.value2 = [moment()._d, moment()._d]
      } else {
        this.value2 = [moment(this.interactionsDates.startDate)._d, moment(this.interactionsDates.endDate)._d]
        this.setDefultValueAtCloseDatePicker(this.value2[0], this.value2[1])
      }
    },
  },
}
</script>

<style>
.div-end-inject-properties {
  position: relative;
  z-index: 1;
  padding-top: 5px;
  padding-right: 10px;
  padding-bottom: 11px;
  display: flex;
  justify-content: flex-end;
}
.div-inject-span-cancel {
  color: #89bf40;
  background-color: transparent;
  cursor: pointer;
  padding: 0;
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

@media (max-width: 990px) {
  .el-picker-panel__sidebar {
    padding-bottom: 0px;
  }
}

.interaction-datepicker > .el-date-editor > input {
  width: 100%;
  background: #6d6d6d;
  border-radius: 4px;
  border: none;
  width: 100%;
  color: #fff;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  padding-left:0px;
}

.interaction-datepicker > .el-date-editor {
  width: 100%;
  background-color: #6d6d6d !important;
  border-radius: 4px;
  height: 33px;
  border: none;
  display: flex;
  align-items: center;
  align-content: flex-end;
  flex-wrap: nowrap;
  justify-content: center;
}

@media screen and (max-width: 1100px) and (min-width: 992px) {
  .interaction-datepicker > .el-date-editor > input {
    font-size: 12px !important;
    /* padding-left:0px; */
  }
}
</style>
