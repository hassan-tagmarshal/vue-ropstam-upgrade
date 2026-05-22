<template>
  <div v-if="editDialogVisible">
    <!-- Edit GoalTime Dialog Box Start -->
    <el-dialog :title="dialogTitle" :visible.sync="editDialogVisible" @close="closeDialog()" width="65%"
      class="add-edit-dialog">
      <div class="goal-info-border">
        <el-row class="align-conditions flex-condition-setting">
          <el-col :xs="24" :sm="10" :md="10" :lg="6" :xl="5" class="me-3">
            <div class="goal-module-main bar-main">
              <div class="players-name-left">
                <p>Name</p>
              </div>
              <span class="description">Please enter a name below</span>
              <el-input type="text" @keyup.native="setGoalNameValidation()" id="goalTimeName" placeholder="Enter name"
                v-model="newGoalTime.name" :class="[goalNameRequired ? ' goal_time_name_required' : '']"
                class="input-field" :maxlength="25"></el-input>
            </div>
          </el-col>
          <div>
            <el-col :xs="24" :sm="12" :md="12" :lg="7" :xl="6">
              <div @click="counterDialogVisible = true">
                <div class="goal-module-main goal-add-found bar-main">
                  <div class="players-name-left">
                    <p>goal Time</p>
                  </div>
                  <el-row :gutter="10" class="goaltime-time d-flex">
                    <div class="grid-content bg-purple" id="goalTime">
                      <div class="goal-initial-control">
                        <span>{{ time.hours.toString().padStart(2, '0') }}</span>
                        <p>Hours</p>
                      </div>
                    </div>

                    <div class="grid-content bg-purple" id="goalTime">
                      <div class="control-start-time"></div>
                      <div class="goal-initial-control">
                        <span>{{ time.minutes.toString().padStart(2, '0') }}</span>
                        <p>Minutes</p>
                      </div>
                    </div>
                  </el-row>
                </div>
              </div>
            </el-col>
            <!-- Goal Time Counter -->
            <el-dialog :visible.sync="counterDialogVisible" append-to-body class="inner_dialog counter-dialog">
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="6">
                <div class="goal-counter-main bar-main"></div>
              </el-col>
              <el-col :xs="24" :sm="24" :md="24" :lg="8" :xl="6" class="move-left-col">
                <div class="goal-module-main-counter bar-main-counter">
                  <div class="goaltime-name-left">
                    <p>goal Time</p>
                  </div>
                  <el-row class="increment-decrement">
                    <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                      <div class="grid-content bg-purple counter-block">
                        <div class="goal-add-number" @click="incrementHours">
                          <img src="~@/assests/icons/plus.svg" alt="" />
                        </div>
                        <div class="goal-number-control" :class="{ focused: isInputFocused }">
                          <input type="text" v-model="time.hours" min="0" max="23" maxlength="2" class="styled-input"
                            @focus="isInputFocused = true" @blur="isInputFocused = false"
                            @keypress="handleHoursInput" />
                          <p>Hours</p>
                        </div>
                        <div class="goal-minus-number" @click="decrementHours">
                          <img src="~@/assests/icons/minus.svg" alt="" />
                        </div>
                      </div>
                    </el-col>
                    <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="8">
                      <div class="grid-content bg-purple">
                        <div class="goal-add-number" @click="incrementMinutes">
                          <img src="~@/assests/icons/plus.svg" alt="" />
                        </div>
                        <div class="goal-number-control-minute" :class="{ focused: isInputFocusedMin }">
                          <input type="text" v-model="time.minutes" min="0" max="59" class="styled-input"
                            @focus="isInputFocusedMin = true" @blur="isInputFocusedMin = false"
                            @input="handleMinutesInput" />
                          <p>Minute</p>
                        </div>
                        <div class="goal-minus-number" @click="decrementMinutes">
                          <img src="~@/assests/icons/minus.svg" alt="" />
                        </div>
                      </div>
                    </el-col>
                  </el-row>
                </div>
              </el-col>
            </el-dialog>
          </div>
          <!-- Goal Time Counter Ends-->
        </el-row>
      </div>
      <!-- Active Time / Days portion -->
      <div class="overflow-auto">
        <el-row class="active-time-days">
          <div class="time-day-head">
            <p>Active Time / Days</p>
          </div>

          <div>
            <div class="time-days-row">
              <div class="time-on mt-1 switch-align-goal">Time On</div>
              <div class="days-on mt-1 w-100 d-flex justify-content-between">
                <div>
                  Days On
                </div>

                <div class="always-on">
                  Always On
                  <el-switch v-model="alwaysOn" class="swith-dialog" active-color="#89BF40" inactive-color="#4A4A4A">
                  </el-switch>
                </div>
              </div>

            </div>
          </div>
          <el-row v-if="!hideNewRow" class="time-days-row-table">
            <el-col @click.native="toggleBorder(index, 0)" :class="{ bordered: selectedTimePicker === index + '0' }"
              :xs="4" :sm="3" :md="3" :lg="3" :xl="3" class="time-on-one">
              <div class="cs-form">
                <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm"
                  v-model="newTimeDateRow.startTime" drop-direction="auto" hide-clear-button auto-scroll="true"
                  placeholder="23:00"></time-picker>
              </div>
            </el-col>
            <span>-</span>
            <el-col @click.native="toggleBorder(index, 1)" :class="{ bordered: selectedTimePicker === index + '1' }"
              :xs="4" :sm="3" :md="3" :lg="3" :xl="3" class="time-on-one">
              <div class="cs-form">
                <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm" v-model="newTimeDateRow.endTime"
                  drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
              </div>
            </el-col>
            <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
              <img src="~@/assests/icons/add-dull.svg" @click="addGoalTime()" alt="Add" class="add-icon" />
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
              <div class="weekdays-container">
                <span class="weekday" :class="[{ selected: newTimeDateRow.days.includes(day) }, { selected: alwaysOn }]"
                  v-for="day in week" :key="day" @click="selectWeekday(day)">
                  {{ dayName(day) }}
                </span>
              </div>
            </el-col>
          </el-row>
          <el-row v-for="(row, index) in newGoalTime.activeTimeDays" :key="index" class="time-days-row-table">
            <el-col @click.native="toggleBorder(index, 0)" :class="{ bordered: selectedTimePicker === index + '0' }"
              :xs="4" :sm="3" :md="3" :lg="3" :xl="3" class="time-on-one">
              <div class="cs-form">
                <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm" v-model="row.startTime"
                  drop-direction="auto" hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
              </div>
            </el-col>
            <span>-</span>
            <el-col @click.native="toggleBorder(index, 1)" :class="{ bordered: selectedTimePicker === index + '1' }"
              :xs="4" :sm="3" :md="3" :lg="3" :xl="3" class="time-on-one">
              <div class="cs-form">
                <time-picker class="custom-scroll" lazy format="HH:mm" v-model="row.endTime" drop-direction="auto"
                  hide-clear-button auto-scroll="true" placeholder="23:00"></time-picker>
              </div>
            </el-col>
            <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
              <img src="~@/assests/icons/delete.svg" @click="deleteGoalTime(index)" alt="Delete"
                class="time-delete-icon" />
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
              <div class="weekdays-container">
                <span class="weekday" :class="{ selected: row.days.includes(day) }" v-for="day in week" :key="day"
                  @click="toggleWeekday(row, day)">
                  {{ dayName(day) }}
                </span>
              </div>
            </el-col>
          </el-row>
        </el-row>
      </div>
      <div class="buttons-div d-flex justify-content-between">
        <div class="d-flex goal-counter-buttons"> </div>
        <div class="d-flex justify-content-end align-items-center goal-counter-buttons">
          <span class="me-4 goaltime-cancel" @click="closeDialog()">Cancel</span>
          <el-button @click="saveChanges()" class="goaltime-save" :disabled="isAdding">
            <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
            Save
          </el-button>
        </div>
      </div>
    </el-dialog>
    <!-- Edit GoalTime Dialog Box End -->
  </div>
</template>
<script>
import { ref } from 'vue'
import TimePicker from 'vue2-timepicker'
import 'vue2-timepicker/dist/VueTimepicker.css'
export default {
  props: {
    dialogTitle: String,
    visible: Boolean,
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
      hideNewRow: false,
      goalNameRequired: ref(''),
      // variable for the input state
      focusState: 'blurred',
      selectedTimePicker: null,
      goalTimeRequired: ref(''),
      GoalTimeSaved: false,
      week: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
      newGoalTime: {
        name: '',
        goalTime: '',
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
      alwaysOn: false,
      time: {
        minutes: '25',
        hours: '04',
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
  created() { },
  computed: {},

  methods: {
    handleClickOnIcon() {
      this.isDynamicAddLine ? this.$emit('deleteDaysAndTime', this.arrayIndex) : this.$emit('addMoreDaysAndTime')
    },
    //---------------GOALTIME VALIDATION-------------------
    validateGoalTime() {
      let validate
      if (this.newGoalTime.goalTime == '' || this.newGoalTime.goalTime == '00:00') {
        this.goalTimeRequired = true
        validate = false
      }
      if (this.newGoalTime.name == '') {
        this.goalNameRequired = true
        document.getElementById('goalTimeName').focus()
        validate = false
      } else {
        validate = true
      }
      return validate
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
    //---------------SAVE GOAL TIME-------------------
    async saveNewGoalTime() {
      this.newGoalTime.goalTime = this.goalTimeFormat(this.time.hours) + ':' + this.goalTimeFormat(this.time.minutes)
      let validation = await this.validateGoalTime()
      if (validation == false) {
        return
      }
      await this.addGoalTime()
      this.hideNewRow = true
      this.isAdding = true
      try {
        this.$vToastify.removeToast()
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/goaltime/postAddNewGoalTime`, this.newGoalTime)
        this.$vToastify.success('Saved Successfully!')
        this.$emit('saved')
        if (res.message.includes('successfully')) {
          this.$emit('updateGoalTimes', { ...this.newGoalTime, id: res.id, isActive: false })
        }
        this.GoalTimeSaved = true
      } catch (err) {
      } finally {
        this.isAdding = false
      }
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
      this.newGoalTime.activeTimeDays.unshift({ ...this.newTimeDateRow })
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
    //-------------- DELETE ALL VGT's -------------------
    deleteAllVGT() {
      this.newGoalTime.activeTimeDays.splice(0, this.newGoalTime.activeTimeDays.length)
    },
    //-------------- TOGGLE GOALTIME DAYS ------------------
    toggleWeekday(row, day) {
      console.log('rowIndex', row)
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
      await this.saveNewGoalTime()
      if (this.GoalTimeSaved) {
        this.editDialogVisible = false
        this.closeDialog()
      }
    },
    //--------------DISABLE GOALNAME ALERT----------------
    setGoalNameValidation() {
      this.goalNameRequired = false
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

      // Allow numeric characters (0-9) and backspace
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
      // Allow numeric characters (0-9) and backspace (charCode 8)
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
      this.time.hours = this.time.hours.toString().padStart(2, '0')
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
      this.time.hours = this.time.hours.toString().padStart(2, '0')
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
      this.time.minutes = this.time.minutes.toString().padStart(2, '0')
      this.initialMinutes = this.time.minutes
    },
    //--------------- DECREMENT MINS --------------------
    decrementMinutes() {
      if (this.time.minutes > 0) {
        this.time.minutes--
      } else if (this.time.minutes == 0) {
        this.time.minutes = 59
      }
      this.time.minutes = this.time.minutes.toString().padStart(2, '0')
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
    //----------Toggle Timepicker Border------------
    toggleBorder(index, number) {
      if (this.selectedTimePicker === index + number.toString()) {
        this.selectedTimePicker = null
      } else {
        this.selectedTimePicker = index + number.toString()
      }
    },
  },
}
</script>
<style>
.goal_time_name_required .el-input__inner:focus {
  box-shadow: 0 0 0 1px #b92e34 !important;
}

.goal_time_required {
  border: 1px solid #b92e34;
  border-radius: 4px;
}

::v-deep .el-icon-time {
  display: none !important;
}

.bordered {
  border: 1px solid #89bf40 !important;
}

.switch-align-goal {
  width: 365px;
}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
  .switch-align-goal {
    width: 345px !important;
  }
}
</style>
