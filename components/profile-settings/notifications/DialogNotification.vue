<template>
  <div v-if="notificationDialogVisible">
    <el-dialog :visible.sync="notificationDialogVisible" @close="closeDialog()" width="50%" :close-on-click-modal="true" :show-close="false" custom-class="delete-history-dialog">
      <!--- Header Content---->
      <el-row :gutter="10" class="d-flex align-items-center row-notifications">
        <el-col :xs="24" :sm="24" :md="14" :lg="12" :xl="12">
          <div class="title-text">
            <span>SETTINGS FOR</span>
            <div class="title-text-subtitle" :class="[windowInnerWidth < 384 ? 'font_size__16' : '']">{{ notificationName }}</div>
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="10" :lg="12" :xl="12">
          <div class="custome-flex">
            <div class="div-display-inline-block">
              <label class="switch" @click.stop="handleCheckActiveToggle">
                <input ref="checkbox" type="checkbox" v-model="editData.active" :checked="editData.active" />
                <span class="slider round active">
                  <span ref="active_span" class="switch-button-tee active">Active</span>
                </span>
              </label>
            </div>
            <div class="div-display-inline-block">
              <span class="padding-icon-left close-icon" @click.stop="$emit('closeDialogBox'), closeDialog()">
                <img src="~@/assests/icons/close.svg" alt="" />
              </span>
            </div>
          </div>
        </el-col>
      </el-row>
      <!--- Header Content End---->

      <!--- Body Content---->
      <el-row :gutter="10" class="alert-option">
        <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="4" class="left-side-menu">
          <div class="text-font-roboto padding_alert_text text__nowrap___ellipsis">Alert Type</div>
          <div class="d-flex justify-content-between align-items-center" :class="[windowInnerWidth < 800 ? ' align-item-start' : '']">
            <div class="grid-content bg-purple user-name text__nowrap___ellipsis">Dashboard &nbsp; - &nbsp; Sound</div>
            <label class="switch">
              <input id="checkbox" type="checkbox" @change="toggleAlert('Dashboard - Sound')" :checked="checkAlertType('Dashboard - Sound')" />
              <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label>
          </div>
          <div class="d-flex justify-content-between align-items-center margin-top" :class="[windowInnerWidth < 800 ? ' align-item-start' : '']">
            <div class="grid-content bg-purple user-name text__nowrap___ellipsis"> Dashboard &nbsp; - &nbsp; No Sound </div>
            <label class="switch">
              <input id="checkbox" type="checkbox" @change="toggleAlert('Dashboard - No Sound')" :checked="checkAlertType('Dashboard - No Sound')" />
              <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label>
          </div>
          <div class="d-flex justify-content-between align-items-center margin-top" :class="[windowInnerWidth < 800 ? ' align-item-start' : '']">
            <div class="grid-content bg-purple user-name">Text</div>
            <label class="switch">
              <input id="checkbox" type="checkbox" @change="toggleAlert('Text')" :checked="checkAlertType('Text')" />
              <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label>
          </div>
          <div class="d-flex justify-content-between align-items-center margin-top" :class="[windowInnerWidth < 800 ? ' align-item-start' : '']">
            <div class="grid-content bg-purple user-name">Email</div>
            <label class="switch">
              <input id="checkbox" type="checkbox" @change="toggleAlert('Email')" :checked="checkAlertType('Email')" />
              <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label>
          </div>
          <div class="d-flex justify-content-between align-items-center margin-top" :class="[windowInnerWidth < 800 ? ' align-item-start' : '']">
            <div class="grid-content bg-purple user-name">Call</div>
            <label class="switch">
              <input id="checkbox" type="checkbox" @change="toggleAlert('Call')" :checked="checkAlertType('Call')" />
              <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label>
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="18" :lg="18" :xl="20" class="padding-left-40 dialog_box__scroll right-side-menu pe-0">
          <div class="body-content content-profile">
            <div class="body-header d-flex align-items-center top-right-left-padding-12">
              <div class="text-font-roboto">Active Time / Days</div>
            </div>
            <div class="time-day-row notification-profile body-header d-flex justify-content-between">
              <div class="header-item1 d-flex align-items-center">
                <div class="text-font-roboto text-font-14-roboto"> Time On </div>
                <div class="text-font-roboto text-font-14-roboto">Days On</div>
              </div>

              <div class="header-item3 d-flex align-items-center">
                <div class="text-font-roboto text-font-14-roboto right-padding-18"> Always on </div>
                <div>
                  <label class="switch always_on">
                    <input id="checkbox" type="checkbox" v-model="editData.alwaysOn" :checked="editData.alwaysOn" />
                    <span class="slider round always_on"> </span>
                  </label>
                </div>
              </div>
            </div>
            <!-- <div class="custome_border"></div> -->
            <div class="adding_days__height">
              <template v-if="editData.activeDays">
                <div v-for="(data, index) in editData.activeDays" :key="index">
                  <div class="body-main-content d-flex align-items-center bottom-right-left-padding-12 padding-top-7 padding-bottom-7">
                    <div class="time-item d-flex">
                      <div class="time-on-one" @click="toggleBorder(index, 0)" :class="{ bordered: selected === index + '0' }">
                        <div class="cs-form">
                          <time-picker lazy format="HH:mm" v-model="data.startTime" drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
                        </div>
                      </div>
                      <div class="d-flex justify-content-between align-items-center">
                        <i class="padding-5 color_dash">-</i>
                      </div>
                      <div class="time-on-one" @click="toggleBorder(index, 1)" :class="{ bordered: selected === index + '1' }">
                        <div class="cs-form">
                          <time-picker lazy format="HH:mm" v-model="data.endTime" drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
                        </div>
                      </div>
                    </div>
                    <div class="add-item d-flex justify-content-start align-items-center">
                      <span class="add-item" v-if="index > 0" @click.stop="removeActiveDay(index)"><img :src="require('@/assests/icons/delete-icon.svg')" /></span>
                      <span class="add-item" v-if="index === 0" @click="addGoalTime()"><img :src="require('@/assests/icons/add-dull.svg')" /></span>
                    </div>
                    <div class="days-item d-flex">
                      <span v-for="day in week" :key="day" class="monday text-align-center hover-white" :class="[{ selected_day: data.days.includes(day) }, { selected_day: editData.alwaysOn }]" @click="toggleWeekday(data, day)">
                        {{ getDayName(day) }}
                      </span>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </el-col>
      </el-row>

      <!--- Body Content End---->
      <template #footer>
        <span class="dialog-footer">
          <el-button class="cancel-interaction-tooltip border-none" @click="closeDialog()"> Cancel </el-button>
          <el-button class="delete-interaction-tooltip border-none" @click="saveChanges()">
            <img src="~@/assests/icons/save-changes.svg" class="delete-button-icon" />
            Save
          </el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script>
import { ElDialog } from 'element-ui'
import TimePicker from 'vue2-timepicker'
import 'vue2-timepicker/dist/VueTimepicker.css'
import { ref } from 'vue'
import AddingDaysAndTimes from './AddingDaysAndTimes.vue'
import { dayName } from '../../../utils/helpers'
import { cloneDeep } from 'lodash-es'

export default {
  created() {
    const defaultTime = new Date()
    const formattedDefaultTime = `${defaultTime.getHours()}:${defaultTime.getMinutes()}`
    this.selectedTime = formattedDefaultTime
  },
  mounted() {
    this.initFromProps()

    const _this = this
    window.addEventListener('resize', (e) => {
      _this.handleWindowSize(e)
    })
  },
  watch: {
    editNotificationData: {
      handler() {
        this.initFromProps()
      },
    },
    alwaysOnSwitch: {
      handler(newValue, oldValue) {
        if (this.isInitializingFromProps) {
          return
        }

        let days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        this.newTimeDateRow.days = days

        const selectedIdxRaw = typeof this.selected === 'string' ? this.selected.slice(0, -1) : null
        const selectedIdx = Number.isInteger(Number(selectedIdxRaw)) ? Number(selectedIdxRaw) : 0

        if (newValue == true) {
          this.preAlwaysOnActiveDays = cloneDeep(this.editData?.activeDays || [])

          this.newTimeDateRow.startTime = '00:00'
          this.newTimeDateRow.endTime = '23:59'
          const row = this.editData?.activeDays?.[selectedIdx]
          if (row) {
            row.startTime = '00:00'
            row.endTime = '23:59'
            row.days = [...days]
          }
        } else if (newValue == false) {
          if (this.preAlwaysOnActiveDays) {
            const restoredRow = this.preAlwaysOnActiveDays?.[selectedIdx]
            if (restoredRow && this.editData?.activeDays?.[selectedIdx]) {
              this.editData.activeDays.splice(selectedIdx, 1, cloneDeep(restoredRow))

              this.newTimeDateRow.startTime = restoredRow.startTime
              this.newTimeDateRow.endTime = restoredRow.endTime
              this.newTimeDateRow.days = cloneDeep(restoredRow.days)
            }

            this.preAlwaysOnActiveDays = null
          }
        }
      },
    },
  },
  props: {
    editNotificationData: {
      type: Object,
      default: null,
    },
    isDialogBoxOpen: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      editData: '',
      originalData: '',
      preAlwaysOnActiveDays: null,
      isInitializingFromProps: false,
      notificationDialogVisible: true,
      dialogVisible: false,
      counterArr: [],
      windowInnerWidth: ref(window.innerWidth),
      firstSelectedTime: '00:00',
      secondSelectedTime: '00:00',
      disabledHours: [],
      selected: null,
      selectedDays: [],
      isInputFocused: false,
      selectedTime: null,
      selectedTimeSecond: null,
      timeFormat: 'hh:mm a',
      valueFormat: 'HH:mm',
      newTimeDateRow: {
        startTime: '06:00',
        endTime: '18:00',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      },
    }
  },
  computed: {
    alwaysOnSwitch() {
      return this.editData.alwaysOn
    },
    secondTimeHourRange() {
      const [selectedHour, period] = this.firstSelectedTime.split(':')
      let startHour = parseInt(selectedHour)
      if (period === 'PM') {
        startHour += 12
      }

      return [[startHour, 23]]
    },
    activeDays() {
      return this.editData ? this.editData.activeDays : ''
    },
    alertType() {
      return this.editData ? this.editData.alertType : ''
    },
    notificationName() {
      return this.editData ? this.editData.name : ''
    },
  },
  methods: {
    initFromProps() {
      this.isInitializingFromProps = true
      this.editData = cloneDeep(this.editNotificationData)
      this.originalData = cloneDeep(this.editNotificationData)
      this.preAlwaysOnActiveDays = null
      this.selected = null

      if (this.editData && this.editData.alertType) {
        const hasDashboardSound = this.editData.alertType.includes('Dashboard - Sound')
        const hasDashboardNoSound = this.editData.alertType.includes('Dashboard - No Sound')

        if (hasDashboardSound && hasDashboardNoSound) {
          const noSoundIndex = this.editData.alertType.indexOf('Dashboard - No Sound')
          if (noSoundIndex !== -1) {
            this.editData.alertType.splice(noSoundIndex, 1)
          }
        }
      }

      const firstRow = this.editData?.activeDays?.[0]
      const derivedAlwaysOn = Boolean(
        firstRow &&
          firstRow.startTime === '00:00' &&
          firstRow.endTime === '23:59' &&
          Array.isArray(firstRow.days) &&
          firstRow.days.length === 7
      )

      if (this.editData && typeof this.editData.alwaysOn !== 'boolean') {
        this.editData.alwaysOn = derivedAlwaysOn
      } else if (this.editData?.alwaysOn === true && derivedAlwaysOn === false) {
        this.editData.alwaysOn = false
      }

      if (this.editData?.activeDays?.length) {
        this.newTimeDateRow.startTime = this.editData.activeDays[0].startTime
        this.newTimeDateRow.endTime = this.editData.activeDays[0].endTime
        this.newTimeDateRow.days = cloneDeep(this.editData.activeDays[0].days)
      }

      this.$nextTick(() => {
        this.isInitializingFromProps = false
      })
    },
    //-------------- UPDATE NOTIFICATION ----------------------

    toggleBorder(index, number) {
      if (this.selected === index + number.toString()) {
        this.selected = null
      } else {
        this.selected = index + number.toString()
      }
    },

    timeToMinutes(time) {
      if (!time) return null

      if (time instanceof Date) {
        return time.getHours() * 60 + time.getMinutes()
      }

      if (typeof time === 'object') {
        const hours = Number(time.HH ?? time.hh ?? time.hours ?? time.hour)
        const minutes = Number(time.mm ?? time.minutes ?? time.minute)
        if (!Number.isNaN(hours) && !Number.isNaN(minutes)) {
          return hours * 60 + minutes
        }
        return null
      }

      if (typeof time !== 'string') return null
      const normalized = time.trim()
      const parts = normalized.split(':')
      if (parts.length < 2) return null
      const hours = Number(parts[0])
      const minutes = Number(parts[1])
      if (Number.isNaN(hours) || Number.isNaN(minutes)) return null
      return hours * 60 + minutes
    },
    dayToIndex(day) {
      if (!day || typeof day !== 'string') return null
      const normalized = day.trim().toLowerCase().slice(0, 3)
      const map = {
        mon: 0,
        tue: 1,
        wed: 2,
        thu: 3,
        fri: 4,
        sat: 5,
        sun: 6,
      }
      return Object.prototype.hasOwnProperty.call(map, normalized) ? map[normalized] : null
    },
    getTimeRangeValidationMessage() {
      const rows = this.editData?.activeDays
      if (!Array.isArray(rows) || rows.length === 0) return null

      const intervalsByDay = new Map()
      for (let i = 0; i < 7; i++) intervalsByDay.set(i, [])

      const allDays = this.week
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i]
        const start = this.timeToMinutes(row?.startTime)
        const end = this.timeToMinutes(row?.endTime)
        if (start === null || end === null) continue

        if (start === end) {
          return 'Start time and end time cannot be the same.'
        }

        if (start > end) {
          return 'Start time must be before end time.'
        }

        const selectedDays = this.editData?.alwaysOn ? allDays : row?.days
        if (!Array.isArray(selectedDays) || selectedDays.length === 0) continue

        for (let d = 0; d < selectedDays.length; d++) {
          const dayIdx = this.dayToIndex(selectedDays[d])
          if (dayIdx === null) continue

          intervalsByDay.get(dayIdx).push([start, end])
        }
      }

      for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
        const intervals = intervalsByDay.get(dayIdx)
        if (!intervals || intervals.length <= 1) continue

        intervals.sort((a, b) => a[0] - b[0])
        let prevEnd = intervals[0][1]
        for (let i = 1; i < intervals.length; i++) {
          const [curStart, curEnd] = intervals[i]
          if (curStart <= prevEnd) {
            return 'Notification time ranges overlap.'
          }
          prevEnd = Math.max(prevEnd, curEnd)
        }
      }

      return null
    },
    hasInvalidTimeRanges() {
      return Boolean(this.getTimeRangeValidationMessage())
    },
    async updateNotification() {
      let id = this.editData.notification_id
      let data = {
        alertType: this.editData.alertType,
        activeDays: this.editData.activeDays,
        active: this.editData.active,
        alwaysOn: this.editData.alwaysOn,
      }
      // return
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postUpdateUserNotifications/${id}`, data)
        this.$vToastify.success('Updated Successfully!')
        return true
      } catch (err) {
        const status = err?.response?.status
        const message = err?.response?.data?.message
        if (status === 400) {
          this.$vToastify.warning(message || 'Invalid notification time ranges.')
        } else {
          this.$vToastify.error(message || 'Failed to update notification settings')
        }
        return false
      }
    },
    //-------------- TOGGLE GOALTIME DAYS ------------------
    toggleWeekday(row, day) {
      if (row.days.includes(day)) {
        const index = row.days.indexOf(day)
        row.days.splice(index, 1)
      } else {
        row.days.push(day)
      }
    },
    //-------------TIME-PICKER VALIDATION-------------------
    getStartTimePickerOptions(endTime) {
      if (!endTime) {
        return {
          selectableRange: '00:00:00-23:59:59',
        }
      }
      const endTimeParts = endTime.split(':')
      const endHour = parseInt(endTimeParts[0])
      const endMinute = parseInt(endTimeParts[1])
      const endInSeconds = endHour * 3600 + endMinute * 60
      return {
        selectableRange: `00:00:00-${this.secondsToTime(endInSeconds)}`,
      }
    },
    secondsToTime(seconds) {
      const hours = Math.floor(seconds / 3600)
      const minutes = Math.floor((seconds % 3600) / 60)
      return `${this.padNumber(hours)}:${this.padNumber(minutes)}:00`
    },
    padNumber(number) {
      return number.toString().padStart(2, '0')
    },
    //---------------TOGGLE ALERT TYPE-----------------
    toggleAlert(name) {
      let check = false
      let alertTypeLength = this.alertType.length
      
      for (let i = 0; i < alertTypeLength; i++) {
        if (this.alertType[i] == name) {
          this.editData.alertType.splice(i, 1)
          check = true
          break
        }
      }
      
      if (!check) {
        if (name === 'Dashboard - Sound') {
          const noSoundIndex = this.editData.alertType.indexOf('Dashboard - No Sound')
          if (noSoundIndex !== -1) {
            this.editData.alertType.splice(noSoundIndex, 1)
          }
        } else if (name === 'Dashboard - No Sound') {
          const soundIndex = this.editData.alertType.indexOf('Dashboard - Sound')
          if (soundIndex !== -1) {
            this.editData.alertType.splice(soundIndex, 1)
          }
        }
        
        this.editData.alertType.push(name)
      }
    },
    //-----------FULL NAME FOR DAY---------------------
    getDayName(day) {
      return dayName(day)
    },
    //-----------CHECK ALERT TYPE-----------------------
    checkAlertType(name) {
      let alertTypeLength = this.alertType.length
      for (let i = 0; i < alertTypeLength; i++) {
        if (this.alertType[i] == name) {
          return true
        }
      }
    },
    //-----------REMOVE ACTIVE DAY-------------------
    removeActiveDay(INDEX) {
      this.editData.activeDays.splice(INDEX, 1)
    },
    //------------SELECT/UNSELECT DAYS-----------------
    selectWeekday(day) {
      if (this.newTimeDateRow.days.includes(day)) {
        let index = this.newTimeDateRow.days.indexOf(day)
        this.newTimeDateRow.days.splice(index, 1)
      } else {
        this.newTimeDateRow.days.push(day)
      }
    },
    //---------------ADD GOALTIME------------------------
    addGoalTime() {
      if (this.editData.alwaysOn) {
        this.newTimeDateRow.days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      }
      this.editData.activeDays.unshift({ ...this.newTimeDateRow })
      this.newTimeDateRow.startTime = '06:00'
      this.newTimeDateRow.endTime = '18:00'
      this.newTimeDateRow.days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    handleCheckActiveToggle() {
      this.$refs.active_span.innerHTML = this.$refs.checkbox.checked ? 'Active' : ''
    },
    addMoreDaysAndTimeField() {
      let con = this.counterArr.length
      this.counterArr.push(con)
    },
    deleteDaysAndTimeFromField(index) {
      // if (index != null) this.counterArr.splice(index, 1)
    },
    handleWindowSize(event) {
      this.windowInnerWidth = window.innerWidth
    },
    //---------------- SAVE CHANGES AND CLOSE ------------------
    async saveChanges() {
      if (this.editData && this.editData.alertType) {
        const hasDashboardSound = this.editData.alertType.includes('Dashboard - Sound')
        const hasDashboardNoSound = this.editData.alertType.includes('Dashboard - No Sound')
        
        if (hasDashboardSound && hasDashboardNoSound) {
          const noSoundIndex = this.editData.alertType.indexOf('Dashboard - No Sound')
          if (noSoundIndex !== -1) {
            this.editData.alertType.splice(noSoundIndex, 1)
          }
        }
      }

      const validationMessage = this.getTimeRangeValidationMessage()
      if (validationMessage) {
        this.$vToastify.warning(validationMessage)
        return
      }
      
      const didUpdate = await this.updateNotification()
      if (!didUpdate) {
        return
      }
      this.notificationDialogVisible = false
      this.closeDialog()
      this.$emit('updateList', this.editData)
    },
    //--------------- CANCEL EDIT ---------------------
    closeDialog() {
      this.$emit('saveNotification')
    },
  },
  components: {
    AddingDaysAndTimes,
    TimePicker,
  },
}
</script>

<style scoped>
::v-deep .switch .slider.round {
  width: 50px;
}

::v-deep .switch .slider.round.active {
  width: 61px;
}

::v-deep .switch input:checked + .slider:before {
  transform: translateX(40px) !important;
}
.disable-text-values {
  pointer-events: none !important;
}

.disable-values .time-item {
  cursor: not-allowed !important;
}
.disable-values .days-item {
  cursor: not-allowed !important;
}
::v-deep .user-name {
  font-weight: 400;
  font-size: 14px;
  padding-right: 10px;
}
.bordered {
  border: 1px solid #89bf40; /* Add your desired border style here */
}
.prefix-icon-select:hover {
  outline: 2px solid #89bf40;
  cursor: pointer;
  border-radius: 4px !important;
}

.switch .slider.round {
  height: 24px !important;
}

.always_on .slider.round {
  width: 40px !important;
}

::v-deep .always_on input:checked + .slider[data-v-bf2150d2]:before {
  -webkit-transform: translateX(14px) !important;
  -ms-transform: translateX(14px) !important;
  transform: translateX(14px) !important;
}

.switch .slider:before {
  height: 20px;
  width: 20px;
  bottom: 2px;
}

.left-side-menu .switch input:checked + .slider:before {
  -webkit-transform: translateX(23px) !important;
  -ms-transform: translateX(23px) !important;
  transform: translateX(23px) !important;
}

.header-item3 {
  margin-bottom: 5px !important;
}
.right-side-menu .switch input:checked + .slider:before {
  -webkit-transform: translateX(14px) !important;
  -ms-transform: translateX(14px) !important;
  transform: translateX(14px) !important;
}

.switch input:checked + .active.slider:before {
  -webkit-transform: translateX(35px) !important;
  -ms-transform: translateX(35px) !important;
  transform: translateX(35px) !important;
}

.switch-button-tee {
  top: 1px !important;
  font-size: 10px !important;
  padding: 1px !important;
}

.switch-button-tee.active {
  padding-left: 5px !important;
}

.switch.always_on {
  height: 25px;
}

.custome_border {
  height: 0.5px;
  border-bottom: 0.5px solid #6d6d6d;
  margin-left: 12px;
  margin-right: 12px;
}

.switch {
  height: 20px;
}

.div_basis {
  flex-basis: 168px;
}

.margin-bottom {
  margin-bottom: 10px;
}

.border-none {
  border: none !important;
}

.adding_days__height {
  height: 320px;
  overflow: hidden;
  overflow-y: auto;
}
.select-list ::-webkit-scrollbar {
  width: 6px !important;
  height: 9px;
}

:deep(.delete-history-dialog) {
  height: auto !important;
  width: unset !important;
  max-width: 80% !important;
}

.font_size__16 {
  font-size: 16px;
}

.selected_day {
  background: #89bf40;
  border-radius: 50px;
  color: #ffff;
  padding: 0px 10px !important;
  margin: 2px 2px;
}

.hover-white {
  color: white;
}

.hover-white:hover {
  cursor: pointer;
}

.text-align-center {
  text-align: center;
}
</style>
