<template>
  <div class="active-time-geofence-group-block">
    <div
      slot="title"
      class="active-time-geofence-header"
      style="margin: 20px 5px"
    >
      <p>Active Time / Days</p>
    </div>
    <div class="overflow-auto">
      <el-row class="active-time-days">
        <el-row>
          <div
            class="time-days-row"
            style="padding-left: 4px; padding-bottom: 10px"
          >
            <el-col
              :xs="24"
              :sm="24"
              :md="9"
              :lg="10"
              :xl="10"
              class="time-on mt-1"
              >Time On</el-col
            >
            <el-col
              :xs="24"
              :sm="24"
              :md="12"
              :lg="12"
              :xl="12"
              class="days-on mt-1"
              >Days On</el-col
            >
            <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="5" class="always-on">
              Always On
              <el-switch
                v-model="alwaysOn"
                class="swith-dialog"
                active-color="#89BF40"
                inactive-color="#4A4A4A"
              >
              </el-switch>
            </el-col>
          </div>
        </el-row>
        <template>
          <el-row class="time-days-row-table d">
            <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
              <div class="cs-form disable-text-values">
                <time-picker
                  close-on-complete
                  lazy
                  format="HH:mm"
                  v-model="activeTimeDays[0].startTime"
                  drop-direction="auto"
                  hide-clear-button
                  :auto-scroll="true"
                  placeholder="23:00"
                ></time-picker>
              </div>
            </el-col>
            <span>-</span>
            <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
              <div class="cs-form disable-text-values">
                <time-picker
                  close-on-complete
                  lazy
                  format="HH:mm"
                  v-model="activeTimeDays[0].endTime"
                  drop-direction="auto"
                  hide-clear-button
                  :auto-scroll="true"
                  placeholder="12:00"
                ></time-picker>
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
            <el-col
              :xs="24"
              :sm="24"
              :md="24"
              :lg="20"
              :xl="16"
              class="active-days"
            >
              <div class="weekdays-container disable-text-values">
                <span
                  class="weekday"
                  :class="[
                    { selected: activeTimeDays[0].days.includes(day) },
                  ]"
                  v-for="day in week"
                  :key="day"
                  @click="selectWeekday(day)"
                >
                  {{ dayName(day) }}
                </span>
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
                close-on-complete
                lazy
                format="HH:mm"
                v-model="row.startTime"
                @input="updateStartTime()"
                drop-direction="auto"
                hide-clear-button
                :auto-scroll="true"
                placeholder="12:12"
              ></time-picker>
            </div>
          </el-col>
          <span>-</span>
          <el-col :xs="4" :sm="4" :md="3" :lg="3" :xl="2" class="time-on-one">
            <div class="cs-form">
              <time-picker
                close-on-complete
                lazy
                format="HH:mm"
                drop-direction="auto"
                v-model="row.endTime"
                @input="updateEndTime()"
                :hide-disabled-hours="true"
                hide-clear-button
                :auto-scroll="true"
                placeholder="12:00"
              ></time-picker>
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
          <el-col
            :xs="24"
            :sm="24"
            :md="24"
            :lg="20"
            :xl="16"
            class="active-days"
          >
            <div class="weekdays-container">
              <span
                class="weekday"
                :class="{ selected: row.days.includes(day) }"
                v-for="day in week"
                :key="day"
                @click="toggleWeekday(row, day)"
              >
                {{ dayName(day) }}
              </span>
            </div>
          </el-col>
        </el-row>
      </el-row>
    </div>
  </div>
</template>

<script>
import TimePicker from "vue2-timepicker";
import "vue2-timepicker/dist/VueTimepicker.css";
import LoaderIcon from "@/components/svgs/LoaderIcon.vue";

export default {
  props: {
    activeTimePreset: {
      type: Array,
      default: () => [],
    },
  },
  components: {
    TimePicker,
    LoaderIcon,
  },
  data() {
    return {
      week: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      activeTimeDays: [],
      alwaysOn: false,
    };
  },
  watch: {
    alwaysOn: {
      handler(newValue) {
        let days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
        this.activeTimeDays[0].days = days;
        if (newValue === true) {
          localStorage.setItem("alwaysOnGeofenceAdd", true);
          this.activeTimeDays[0].startTime = "00:00";
          this.activeTimeDays[0].endTime = "23:59";
        } else if (newValue === false) {
          localStorage.setItem("alwaysOnGeofenceAdd", false);
          this.activeTimeDays[0].startTime = "06:00";
          this.activeTimeDays[0].endTime = "18:00";
        }
      },
    },
    activeTimePreset: {
      handler(newValue) {
        if (newValue) {
          this.setPresetActiveTime(newValue);
        }
      },
      immediate: true,
      deep: true,
    },
  },
  mounted() {
    const alwaysOn = localStorage.getItem("alwaysOnGeofenceAdd");
    if (alwaysOn === "true") {
      this.alwaysOn = true;
    } else {
      this.alwaysOn = false;
    }
    this.setPresetActiveTime(this.activeTimePreset);
  },
  methods: {
    setPresetActiveTime(data) {
      if (data.length === 0) {
        data.push({
          startTime: this.alwaysOn ? "00:00" : "06:00",
          endTime: this.alwaysOn ? "23:59" : "18:00",
          days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
        });
      }
      this.activeTimeDays = data;
    },
    updateStartTime() {
      this.$emit("updateTimeDays", this.activeTimeDays);
    },
    updateEndTime() {
      this.$emit("updateTimeDays", this.activeTimeDays);
    },
    selectWeekday(day) {
      if (this.activeTimeDays[0]?.days.includes(day)) {
        let index = this.activeTimeDays[0]?.days.indexOf(day);
        this.activeTimeDays[0]?.days.splice(index, 1);
      } else {
        this.activeTimeDays[0]?.days.push(day);
      }
    },

    addGoalTime() {
      this.$emit("AddNewActiveTime", this.alwaysOn);
    },

    deleteGoalTime(id) {
      id += 1
      const spliceIndex = this.activeTimeDays.findIndex(
        (row, index) => index === id
      );
      if (spliceIndex != -1) {
        this.activeTimeDays.splice(spliceIndex, 1);
      }
      this.$emit("updateTimeDays", this.activeTimeDays);
    },

    toggleWeekday(row, day) {
      if (row.days.includes(day)) {
        const index = row.days.indexOf(day);
        row.days.splice(index, 1);
      } else {
        row.days.push(day);
      }
      this.$emit("updateTimeDays", this.activeTimeDays);
    },

    dayName(day) {
      const dayNames = {
        mon: "Monday",
        tue: "Tuesday",
        wed: "Wednesday",
        thu: "Thursday",
        fri: "Friday",
        sat: "Saturday",
        sun: "Sunday",
      };
      return dayNames[day] || day;
    },
  },
};
</script>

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

.active-time-geofence-group-block {
  max-width: 100%;
  overflow: auto;
  border-top: 1px solid #555;
  margin: 5px 0 0 0;
}

@media (max-width: 1200px) {
  .active-time-geofence-group-block {
    max-width: 92vw;
  }
}
</style>
