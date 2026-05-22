<template>
  <div v-if="dialogVisible">
    <el-dialog ref="dialog" :visible.sync="dialogVisible" @close="emitCloseEvent" width="62%" class="time-active-dialog">
      <!-- Custom header slot -->
      <div slot="title" class="active-time-geofence-header">
        <p>Active Time / Days</p>
        <div class="active-geofenece-switch">
          <div class="switch-fence-flow">
            <p>Active</p>
            <label class="switch">
              <input v-model="alwaysOnFirstSwitch" id="checkbox" type="checkbox" style="visibility: hidden" />
              <span class="slider round text-center">
                <span class="switch-button-tee-on">On</span>
                <span class="switch-button-tee-off">Off</span>
              </span>
            </label>
          </div>
          <div class="div-display-inline-block">
            <span class="padding-icon-left close-icon">
              <img src="~@/assests/icons/close.svg" alt="" @click="emitCloseEvent" />
            </span>
          </div>
        </div>
      </div>
      <div class="overflow-auto">
        <el-row class="active-time-days">
          <el-row>
            <div class="time-days-row">
              <el-col :xs="24" :sm="24" :md="9" :lg="10" :xl="10" class="time-on mt-1">Time On</el-col>
              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="days-on mt-1">Days On</el-col>
              <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="5" class="always-on">
                Always On
                <el-switch v-model="alwaysOn" class="swith-dialog" active-color="#89BF40" inactive-color="#4A4A4A"> </el-switch>
              </el-col>
            </div>
          </el-row>
          <template v-if="newGoalTime.activeTimeDays == null">
            <el-row class="time-days-row-table d">
              <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
                <div class="cs-form disable-text-values">
                  <time-picker close-on-complete lazy format="HH:mm" v-model="newTimeDateRow.startTime" drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
                </div>
              </el-col>
              <span>-</span>
              <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
                <div class="cs-form disable-text-values">
                  <time-picker close-on-complete lazy format="HH:mm" v-model="newTimeDateRow.endTime" drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="12:00"></time-picker>
                </div>
              </el-col>
              <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
                <img src="~@/assests/icons/add-dull.svg" @click="addGoalTime()" alt="Delete" class="add-icon active-add" />
              </el-col>
              <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
                <div class="weekdays-container disable-text-values">
                  <span class="weekday" :class="[{ selected: newTimeDateRow.days.includes(day) }, { selected: alwaysOn }]" v-for="day in week" :key="day" @click="selectWeekday(day)">
                    {{ dayName(day) }}
                  </span>
                </div>
              </el-col>
            </el-row>
          </template>
          <el-row v-for="(row, index) in newGoalTime.activeTimeDays" :key="index" class="time-days-row-table">
            <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
              <div class="cs-form">
                <time-picker close-on-complete lazy format="HH:mm" v-model="row.startTime" drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="12:12"></time-picker>
              </div>
            </el-col>
            <span>-</span>
            <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
              <div class="cs-form">
                <time-picker close-on-complete lazy format="HH:mm" drop-direction="auto" v-model="row.endTime" :hide-disabled-hours="true" :hour-range="secondTimeHourRange" hide-clear-button auto-scroll placeholder="12:00"></time-picker>
              </div>
            </el-col>
            <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
              <img src="~@/assests/icons/add-dull.svg" v-if="index == 0" @click="addGoalTime()" alt="Delete" class="add-icon active-add" />
              <img src="~@/assests/icons/delete.svg" v-else @click="deleteGoalTime(index)" alt="Delete" class="time-delete-icon active-delete" />
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
              <div class="weekdays-container">
                <span class="weekday" :class="{ selected: row.days.includes(day) }" v-for="day in week" :key="day" @click="toggleWeekday(row, day)">
                  {{ dayName(day) }}
                </span>
              </div>
            </el-col>
          </el-row>
        </el-row>
      </div>
      <div class="buttons-div d-flex justify-content-end">
        <div class="d-flex justify-content-end align-items-center goal-counter-button-geofence">
          <span class="me-4 goaltime-cancel" @click="emitCloseEvent">Cancel</span>
          <el-button @click="saveChanges()" class="goaltime-save" :disabled="isAdding">
            <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
            Save
          </el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { ref } from 'vue'
import TimePicker from 'vue2-timepicker'
import 'vue2-timepicker/dist/VueTimepicker.css'
import { mapGetters } from 'vuex'
export default {
  props: {
    dialogVisible: Boolean,
    groupId: {
      default: null,
    },
    activeTimePreset: {
      type: Object,
      default: null,
    },
  },
  components: {
    TimePicker,
  },
  watch: {
    alwaysOn: {
      handler(newValue, oldValue) {
        if (newValue == true) {
          this.selectAllDays()
          this.newTimeDateRow.startTime = '00:00'
          this.newTimeDateRow.endTime = '23:59'
        } else if (newValue == false) {
          this.newTimeDateRow.startTime = '06:00'
          this.newTimeDateRow.endTime = '18:00'
        }
      },
    },
  },
  data() {
    return {
      hideNewRow: true,
      goalTimeRequired: ref(''),
      GoalTimeSaved: false,
      week: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
      newGoalTime: {
        activeTimeDays: [],
      },
      timeFormat: 'hh:mm a',
      valueFormat: 'HH:mm',
      editDialogVisible: true,
      counterDialogVisible: false,
      timePickerButtonText: 'OK',
      isInputFocused: false,
      isInputFocusedMin: false,
      initialHours: '00',
      initialMinutes: '00',
      alwaysOnFirstSwitch: true,
      alwaysOn: false,
      time: {
        minutes: '00',
        hours: '00',
      },
      timeDateRow: [
        {
          startTime: '',
          endTime: '',
          days: [],
        },
      ],
      newTimeDateRow: {
        startTime: '06:00',
        endTime: '18:00',
        days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
      },
      isAdding: false,
      errorMessage: null,
    }
  },
  computed: {
    timePickerOptions() {
      if (!this.newTimeDateRow.startTime) {
        return {
          selectableRange: '00:00:00-23:59:59',
        }
      }
      const startTime = this.newTimeDateRow.startTime.split(':')
      const startHour = parseInt(startTime[0])
      const startMinute = parseInt(startTime[1])
      const startInSeconds = startHour * 3600 + startMinute * 60
      return {
        selectableRange: `${this.secondsToTime(startInSeconds)}-23:59:59`,
      }
    },
  },
  mounted() {
    this.getActiveTImeAndDays(this.groupId)
    this.setPresetActiveTime(this.activeTimePreset)
  },
  methods: {
    emitCloseEvent() {
      this.$emit('close-dialog')
    },
    handleClickOnIcon() {
      this.isDynamicAddLine ? this.$emit('deleteDaysAndTime', this.arrayIndex) : this.$emit('addMoreDaysAndTime')
    },
    //-------------SET PRESET ACTIVE TIME/DAYS------------
    setPresetActiveTime(data) {
      this.newGoalTime.activeTimeDays = data
    },
    //-------------GET ACTIVE TIME/DAYS-------------------
    async getActiveTImeAndDays(id) {
      if (id == 1) {
        return
      }
      try {
        this.newGoalTime.activeTimeDays = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/timeDays/` + id + ``)
      } catch (err) {}
    },
    //-------------FORMAT GOALTIME-------------------
    goalTimeFormat(time) {
      let newTime
      if (time.toString().length < 2) {
        newTime = '0' + time
      } else if (time.toString().length == 2) {
        newTime = time
      }
      return newTime
    },
    //-------------TIME-PICKER VALIDATION-------------------
    secondsToTime(seconds) {
      const hours = Math.floor(seconds / 3600)
      const minutes = Math.floor((seconds % 3600) / 60)
      return `${this.padNumber(hours)}:${this.padNumber(minutes)}:00`
    },
    padNumber(number) {
      return number.toString().padStart(2, '0')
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
      if (this.alwaysOn) {
        this.newTimeDateRow.days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
      }
      if (this.newGoalTime.activeTimeDays != null) {
        this.newGoalTime.activeTimeDays.unshift({ ...this.newTimeDateRow })
      } else {
        this.newGoalTime.activeTimeDays = [{ ...this.newTimeDateRow }]
      }
      this.newTimeDateRow.days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
      this.newTimeDateRow.startTime = '06:00'
      this.newTimeDateRow.endTime = '18:00'
      this.errorMessage = null
    },
    //-------------- DELETE GOAL TIME -------------------
    deleteGoalTime(id) {
      const spliceIndex = this.newGoalTime.activeTimeDays.findIndex((row, index) => index === id)
      if (spliceIndex != -1) {
        this.newGoalTime.activeTimeDays.splice(spliceIndex, 1)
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
    //------------ FORMAT START/END TIME--------------------
    formatTime(time) {
      let newTime
      if (time.length == 1) {
        newTime = '0' + time + ':' + '00'
      }
      if (time.length == 2) {
        newTime = time + ':' + '00'
      }
      return newTime
    },
    selectAllDays() {
      return
      if (this.alwaysOn != true) {
        return
      }
      let days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
      let limit = this.newGoalTime.activeTimeDays.length
      for (let i = 0; i < limit; i++) {
        this.newGoalTime.activeTimeDays[i].days = days
      }
    },
    //---------------- SAVE CHANGES AND CLOSE ------------------
    async saveChanges() {
      const isFirstRowAdded = this.newGoalTime.activeTimeDays && this.newGoalTime.activeTimeDays.length > 0
      if (!isFirstRowAdded) {
        this.newGoalTime.activeTimeDays = [this.newTimeDateRow]
      }
      console.log('Active days',this.newGoalTime);
      this.$emit('close-dialog')
      this.$emit('saveAtiveTimeDays', this.newGoalTime)
    },

    //--------------DISABLE GOALTIME ALERT----------------
    setGoalTimeValidation() {
      this.goalTimeRequired = false
    },
    //--------------- CLOSE DIALOG ---------------------
    closeDialog() {
      this.$emit('saveGoalTime')
    },
    setTimePickerButtonText(text) {
      this.timePickerButtonText = text
    },
    functiontime() {
      this.$nextTick(() => {
        document.querySelector('.el-time-panel__btn.confirm').textContent = 'Save'
      })
      this.$nextTick(() => {
        document.querySelector('.el-time-panel__btn.cancel').style.display = 'none'
      })
    },
    //---------------- INPUT LIMITS CONTROLLER --------------------
    handleHoursInput(event) {
      const input = this.time.hours.replace(/[^0-9]/g, '')
      const hours = parseInt(input, 10)
      if (!/^\d+$/.test(event.key) && event.key !== 'Backspace') {
        event.preventDefault()
      }
      if (isNaN(hours) || hours < 0) {
        this.time.hours = ''
      } else if (hours === 0) {
        this.time.hours = '0'
      } else if (hours < 10) {
        this.time.hours = hours.toString().replace(/^0+/, '')
      } else if (hours > 23) {
        this.time.hours = '23'
      }
      this.time.hours = this.time.hours.slice(0, 2)
    },
    handleMinutesInput(event) {
      const charCode = event.charCode
      if ((charCode < 48 || charCode > 57) && charCode !== 8) {
        event.preventDefault()
      }
      const input = this.time.minutes.replace(/[^0-9]/g, '')
      const minutes = parseInt(input, 10)
      if (isNaN(minutes) || minutes < 0) {
        this.time.minutes = ''
      } else if (minutes === 0) {
        this.time.minutes = '0'
      } else if (minutes < 10) {
        this.time.minutes = minutes.toString().replace(/^0+/, '')
      } else if (minutes >= 60) {
        this.time.minutes = '59'
      } else {
        this.time.minutes = minutes.toString().slice(0, 2)
      }
    },
    //--------------- INCREMENT HOURS --------------------
    incrementHours() {
      if (this.time.hours < 23) {
        this.time.hours++
      } else if (this.time.hours == 23) {
        this.time.hours = 0
      }
      this.initialHours = this.time.hours
      this.setGoalTimeValidation()
    },
    //--------------- DECREMENT HOURS --------------------
    decrementHours() {
      if (this.time.hours > 0) {
        this.time.hours--
      } else if (this.time.hours == 0) {
        this.time.hours = 23
      }
      this.initialHours = this.time.hours
      this.setGoalTimeValidation()
    },
    //--------------- INCREMENT MINS --------------------
    incrementMinutes() {
      if (this.time.minutes < 59) {
        this.time.minutes++
      } else if (this.time.minutes == 59) {
        this.time.minutes = 0
      }
      this.initialMinutes = this.time.minutes
    },
    //--------------- DECREMENT MINS --------------------
    decrementMinutes() {
      if (this.time.minutes > 0) {
        this.time.minutes--
      } else if (this.time.minutes == 0) {
        this.time.minutes = 59
      }
      this.initialMinutes = this.time.minutes
    },
    //-----------FULL NAME FOR DAY---------------------
    dayName(day) {
      let name
      if (day == 'mon') {
        name = 'Monday'
      }
      if (day == 'tue') {
        name = 'Tuesday'
      }
      if (day == 'wed') {
        name = 'Wednesday'
      }
      if (day == 'thu') {
        name = 'Thursday'
      }
      if (day == 'fri') {
        name = 'Friday'
      }
      if (day == 'sat') {
        name = 'Saturday'
      }
      if (day == 'sun') {
        name = 'Sunday'
      }
      return name
    },
  },
}
</script>

<style scoped>
::v-deep .el-dialog__headerbtn .el-dialog__close {
  display: none !important;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  height: 25px;
  color: #ffff;
}
.goal-counter-button-geofence {
  padding: 20px 0px !important;
}
.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.switch-button-tee-on {
  top: 6px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  top: -7px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}

.switch input:checked + .slider {
  background-color: #89bf40;
}

.switch input:checked + .slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: '';
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 50px;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
}
</style>
