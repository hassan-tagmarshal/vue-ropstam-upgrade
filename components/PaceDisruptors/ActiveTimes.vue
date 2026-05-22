<template>
  <div class="active-time-paced-group-block">
    <div class="overflow-auto">
      <el-row class="active-time-days">
        <el-row>
          <div class="time-days-row" style="padding-left: 4px; padding-bottom: 10px">
            <el-col :xs="24" :sm="24" :md="9" :lg="10" :xl="10" class="time-on mt-1">Time On</el-col>
            <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12" class="days-on mt-1">Days On</el-col>
            <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="5" class="always-on">
              Always On
              <el-switch
                v-model="alwaysOn"
                class="swith-dialog"
                active-color="#89BF40"
                inactive-color="#4A4A4A"
                @change="handleAlwaysOnChange"
              />
            </el-col>
          </div>
        </el-row>

        <template v-if="activeTimeDays.length > 0">
          <el-row class="time-days-row-table">
            <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
              <div class="cs-form disable-text-values">
                <time-picker
                  close-on-complete lazy format="HH:mm"
                  v-model="activeTimeDays[0].startTime"
                  @input="updateStartTime()"
                  drop-direction="auto" hide-clear-button :auto-scroll="true"
                  placeholder="00:00"
                />
              </div>
            </el-col>
            <span>-</span>
            <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
              <div class="cs-form disable-text-values">
                <time-picker
                  close-on-complete lazy format="HH:mm"
                  v-model="activeTimeDays[0].endTime"
                  @input="updateEndTime()"
                  drop-direction="auto" hide-clear-button :auto-scroll="true"
                  placeholder="23:59"
                />
              </div>
            </el-col>
            <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
              <img
                src="~@/assests/icons/add-dull.svg"
                @click="addGoalTime()"
                alt="Add"
                class="add-icon active-add"
              />
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
              <div class="weekdays-container disable-text-values">
                <span
                  class="weekday"
                  :class="[{ selected: activeTimeDays[0].days.includes(day) }]"
                  v-for="day in week" :key="day"
                  @click="selectWeekday(day)"
                >{{ dayName(day) }}</span>
              </div>
            </el-col>
          </el-row>
        </template>

        <el-row
          v-for="(row, index) in activeTimeDays.slice(1)"
          :key="index"
          class="time-days-row-table"
        >
          <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
            <div class="cs-form">
              <time-picker
                close-on-complete lazy format="HH:mm"
                v-model="row.startTime"
                @input="updateStartTime()"
                drop-direction="auto" hide-clear-button :auto-scroll="true"
                placeholder="06:00"
              />
            </div>
          </el-col>
          <span>-</span>
          <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
            <div class="cs-form">
              <time-picker
                close-on-complete lazy format="HH:mm"
                drop-direction="auto"
                v-model="row.endTime"
                @input="updateEndTime()"
                :hide-disabled-hours="true" hide-clear-button :auto-scroll="true"
                placeholder="18:00"
              />
            </div>
          </el-col>
          <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
            <img
              src="~@/assests/icons/delete.svg"
              @click="deleteGoalTime(index)"
              alt="Delete"
              class="time-delete-icon active-delete"
            />
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
            <div class="weekdays-container">
              <span
                class="weekday"
                :class="{ selected: row.days.includes(day) }"
                v-for="day in week" :key="day"
                @click="toggleWeekday(row, day)"
              >{{ dayName(day) }}</span>
            </div>
          </el-col>
        </el-row>
      </el-row>
    </div>
  </div>
</template>

<script>
import TimePicker from 'vue2-timepicker'
import 'vue2-timepicker/dist/VueTimepicker.css'

const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function isAlwaysOnData(data) {
  if (!data || data.length === 0) return false
  // All rows must have all days selected and span 00:00 - 23:59
  return data.every(row =>
    row.startTime === '00:00' &&
    row.endTime === '23:59' &&
    ALL_DAYS.every(d => row.days.includes(d)) &&
    row.days.length === ALL_DAYS.length
  )
}

export default {
  name: 'ActiveTimes',
  components: { TimePicker },
  props: {
    activeTimePreset: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      week: ALL_DAYS,
      activeTimeDays: [],
      alwaysOn: false,
    }
  },
  watch: {
    activeTimePreset: {
      handler(newValue) {
        this.setPresetActiveTime(newValue)
        this.alwaysOn = isAlwaysOnData(newValue)
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    setPresetActiveTime(data) {
      if (!data || data.length === 0) {
        this.activeTimeDays = [
          {
            startTime: '06:00',
            endTime: '18:00',
            days: [...ALL_DAYS],
          },
        ]
      } else {
        this.activeTimeDays = JSON.parse(JSON.stringify(data))
      }
    },

    handleAlwaysOnChange(newValue) {
      if (newValue === true) {
        // Collapse to a single always-on row; discard any unsaved extra rows
        this.activeTimeDays = [
          {
            startTime: '00:00',
            endTime: '23:59',
            days: [...ALL_DAYS],
          },
        ]
        this.$emit('updateTimeDays', this.activeTimeDays)
      } else {
        // Toggled OFF — revert to whatever the API last returned.
        // Tell the parent to re-fetch; it will push fresh data back via the prop.
        this.$emit('revertToApi')
      }
    },

    updateStartTime() {
      this.$emit('updateTimeDays', this.activeTimeDays)
    },
    updateEndTime() {
      this.$emit('updateTimeDays', this.activeTimeDays)
    },

    selectWeekday(day) {
      if (!this.activeTimeDays[0]) return
      const days = this.activeTimeDays[0].days
      const idx = days.indexOf(day)
      if (idx !== -1) {
        days.splice(idx, 1)
      } else {
        days.push(day)
      }
      this.$emit('updateTimeDays', this.activeTimeDays)
    },

    addGoalTime() {
      this.$emit('addNewActiveTime')
    },

    deleteGoalTime(id) {
      const spliceIndex = id + 1 // because we sliced from index 1 in the loop
      if (spliceIndex > 0 && spliceIndex < this.activeTimeDays.length) {
        this.activeTimeDays.splice(spliceIndex, 1)
      }
      this.$emit('updateTimeDays', this.activeTimeDays)
    },

    toggleWeekday(row, day) {
      const idx = row.days.indexOf(day)
      if (idx !== -1) {
        row.days.splice(idx, 1)
      } else {
        row.days.push(day)
      }
      this.$emit('updateTimeDays', this.activeTimeDays)
    },

    dayName(day) {
      const names = {
        Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday',
        Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday',
      }
      return names[day] || day
    },
  },
}
</script>

<!-- styles unchanged from your original -->
<style scoped>
::v-deep .el-dialog__headerbtn .el-dialog__close {
  display: none !important;
}

.active-geofenece-switch {
  width: auto !important;
}

.active-switch-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.active-label {
  color: white;
  font-size: 14px;
}

/* Custom switch */
.custom-switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

.custom-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #666;
  transition: 0.4s;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
}

.switch-slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
}

.custom-switch input:checked + .switch-slider {
  background-color: #89bf40;
}

.custom-switch input:checked + .switch-slider:before {
  transform: translateX(26px);
}

.switch-text-on,
.switch-text-off {
  font-size: 10px;
  color: white;
  font-weight: bold;
}

.swith-dialog {
  padding-bottom: 0 !important;
}

.active-time-paced-group-block {
  max-width: 100%;
  overflow: auto;
  margin: 5px 0 0 0;
}

@media (max-width: 1200px) {
  .active-time-paced-group-block {
    max-width: 92vw;
  }
}
</style>
