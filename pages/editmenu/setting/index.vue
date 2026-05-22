<template>
  <div class="add-user-block">
    <!-- Active Time / Days portion -->
    <div class="overflow-auto">
      <div class="hours">
        <div class="kitchen-status mt-1 mb-3 w-100 d-flex justify-content-between">
          <div class="time-day-head">
            <p style="padding-left: 0">Kitchen Hours</p>
          </div>
          <div class="kitchen always-on">
            <p style="margin-right: 5px">Kitchen</p>
            <label class="switch me-3">
              <input id="checkbox" type="checkbox" @click="toggleHours()" v-model="kitchenOpen" />
              <span class="slider round text-center">
                <span class="switch-button-tee-on" style="font-size: xx-small">Open</span>
                <span class="switch-button-tee-off" style="font-size: xx-small">Closed</span>
              </span>
            </label>
          </div>
        </div>
        <el-row class="active-time-days">
          <div class="time-day-head">
            <p>Active Time / Days</p>
          </div>
          <div>
            <div class="time-days-row">
              <div class="time-on mb-1 switch-align-goal">Time On</div>
              <div class="days-on mb-1 w-100 d-flex justify-content-between">
                <div>Days On</div>

                <div class="always-on">
                  Always On
                  <el-switch v-model="alwaysOn" class="swith-dialog" active-color="#89BF40" inactive-color="#4A4A4A">
                  </el-switch>
                </div>
              </div>
            </div>
          </div>
          <!-- <el-row class="time-days-row-table"> -->
          <!-- SET TIME -->
          <!-- <el-col
              @click.native="toggleBorder(index, 0)"
              :class="{ bordered: selectedTimePicker === index + '0' }"
              :xs="4"
              :sm="3"
              :md="3"
              :lg="3"
              :xl="3"
              class="time-on-one"
            >
              <div class="cs-form">
                <time-picker
                  class="custom-scroll"
                  ref="timePicker"
                  lazy
                  format="HH:mm"
                  v-model="newTimeDateRow.startTime"
                  drop-direction="auto"
                  hide-clear-button
                  auto-scroll="true"
                  placeholder="23:00"
                ></time-picker>
              </div>
            </el-col> -->
          <!-- <span>-</span>
            <el-col
              @click.native="toggleBorder(index, 1)"
              :class="{ bordered: selectedTimePicker === index + '1' }"
              :xs="4"
              :sm="3"
              :md="3"
              :lg="3"
              :xl="3"
              class="time-on-one"
            >
              <div class="cs-form">
                <time-picker
                  class="custom-scroll"
                  ref="timePicker"
                  lazy
                  format="HH:mm"
                  v-model="newTimeDateRow.endTime"
                  drop-direction="auto"
                  hide-clear-button
                  auto-scroll="true"
                  placeholder="23:00"
                ></time-picker>
              </div>
            </el-col> -->
          <!-- ADD ICON -->
          <!-- <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
              <img
                src="~@/assests/icons/add-dull.svg"
                @click="addGoalTime()"
                alt="Add"
                class="add-icon"
              />
            </el-col> -->
          <!-- WEEK DAYS -->
          <!-- <el-col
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
                  :class="[
                    { selected: newTimeDateRow.days.includes(day) },
                    { selected: alwaysOn },
                  ]"
                  v-for="day in week"
                  :key="day"
                  @click="selectWeekday(day)"
                >
                  {{ dayName(day) }}
                </span>
              </div>
            </el-col> -->
          <!-- </el-row> -->
          <el-row v-for="(row, index) in newGoalTime.activeTimeDays" :key="index" class="time-days-row-table">
            <el-col @click.native="toggleBorder(index, 0)" :class="{ bordered: selectedTimePicker === index + '0' }"
              :xs="4" :sm="3" :md="3" :lg="3" :xl="3" class="time-on-one">
              <div class="cs-form">
                <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm" v-model="row.startTime"
                  drop-direction="auto" hide-clear-button auto-scroll="true"></time-picker>
              </div>
            </el-col>
            <span>-</span>
            <el-col @click.native="toggleBorder(index, 1)" :class="{ bordered: selectedTimePicker === index + '1' }"
              :xs="4" :sm="3" :md="3" :lg="3" :xl="3" class="time-on-one">
              <div class="cs-form">
                <time-picker class="custom-scroll" lazy format="HH:mm" v-model="row.endTime" drop-direction="auto"
                  hide-clear-button auto-scroll="true" ></time-picker>
              </div>
            </el-col>
            <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
              <img v-if="index > 0" src="~@/assests/icons/delete.svg" @click="deleteGoalTime(index)" alt="Delete"
                class="time-delete-icon" />
              <img v-if="index === 0" src="~@/assests/icons/add-dull.svg" @click="addGoalTime(index)" alt="Delete"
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
          <!-- <el-row v-for="(row, index) in kitchHours" :key="index" class="time-days-row-table">
                        <el-col @click.native="toggleBorder(index, 0)"
                            :class="{ bordered: selectedTimePicker === index + '0' }" :xs="4" :sm="3" :md="3" :lg="3"
                            :xl="3" class="time-on-one">
                            <div class="cs-form">
                                <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm"
                                    v-model="row.startTime" drop-direction="auto" hide-clear-button auto-scroll="true"
                                    placeholder="23:00"></time-picker>
                            </div>
                        </el-col>
                        <span>-</span>
                        <el-col @click.native="toggleBorder(index, 1)"
                            :class="{ bordered: selectedTimePicker === index + '1' }" :xs="4" :sm="3" :md="3" :lg="3"
                            :xl="3" class="time-on-one">
                            <div class="cs-form">
                                <time-picker class="custom-scroll" ref="timePicker" lazy format="HH:mm"
                                    v-model="row.endTime" drop-direction="auto" hide-clear-button auto-scroll="true"
                                    placeholder="23:00"></time-picker>
                            </div>
                        </el-col>
                        <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
                            <img src="~@/assests/icons/delete.svg" @click="deleteGoalTime(index)" alt="Delete"
                                class="time-delete-icon" />
                        </el-col>
                        <el-col :xs="24" :sm="24" :md="24" :lg="20" :xl="16" class="active-days">
                            <div class="weekdays-container">
                                <span class="weekday" :class="{ selected: row.days.includes(day) }" v-for="day in week"
                                    :key="day" @click="toggleWeekday(row, day)">
                                    {{ dayName(day) }}
                                </span>
                            </div>
                        </el-col>
                      </el-row> -->
        </el-row>
        <div class="d-flex justify-content-end align-items-center goal-counter-buttons">
          <el-button @click="patchHours()" class="goaltime-save">
            <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
            Save
          </el-button>
        </div>
        <!-- <div
          class="d-flex justify-content-end align-items-center goal-counter-buttons"
        >
          <el-button @click="getKitchenData()" class="goaltime-save">
            <img
              :src="require('@/assests/icons/save-changes.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Get Kitchen Hours
          </el-button>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import TimePicker from "vue2-timepicker";
import "vue2-timepicker/dist/VueTimepicker.css";
import { mapGetters } from "vuex";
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
          // Update the first row in activeTimeDays if it exists
          if (this.newGoalTime.activeTimeDays.length > 0) {
            this.initialActiveTimeDays = [...this.newGoalTime.activeTimeDays[0].days];
            this.newGoalTime.activeTimeDays[0].startTime = "00:00";
            this.newGoalTime.activeTimeDays[0].endTime = "23:59";
            this.newGoalTime.activeTimeDays[0].days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
          }
        } else if (newValue == false) {
          // Reset to default times when Always On is turned off
          if (this.newGoalTime.activeTimeDays.length > 0) {
            this.newGoalTime.activeTimeDays[0].startTime = "06:00";
            this.newGoalTime.activeTimeDays[0].endTime = "18:00";
            this.newGoalTime.activeTimeDays[0].days = this.initialActiveTimeDays;
          }
        }
      },
    },
  },
  data() {
    return {
      hideNewRow: false,
      goalNameRequired: ref(""),
      initialActiveTimeDays: [],
      // variable for the input state
      // focusState: "blurred",
      selectedTimePicker: null,
      goalTimeRequired: ref(""),
      GoalTimeSaved: false,
      week: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],

      // timeFormat: "hh:mm a",
      // valueFormat: "HH:mm",
      editDialogVisible: true,
      // counterDialogVisible: false,
      // timePickerButtonText: "OK",
      // isInputFocused: false,
      // isInputFocusedMin: false,
      // initialHours: "00",
      // initialMinutes: "00",
      alwaysOn: false,
      time: {
        minutes: "25",
        hours: "04",
      },

      // timeDateRow: [
      //   {
      //     startTime: "07:00",
      //     endTime: "08:00",
      //     days: ["mon", "tue"],
      //   },
      // ],
      // ALL NEW CREATED DATA IS STORED HERE
      newGoalTime: {
        name: "",
        // goalTime: "",
        activeTimeDays: [],
      },
      // THIS IS THE DEFAULT DATA THAT IS SHOWN WHEN THE NEW GOAL IS ADDED AND THEN IT IS SENT TO THE NEWGOALTIME OBJECT
      newTimeDateRow: {
        startTime: "06:00",
        endTime: "18:00",
        days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      },
      // newTimeDateRow: [],

      // isAdding: false,
      errorMessage: null,
      isTextToggled: false,

      kitchHours: [],
      kitchMessage: "",
      kitchenOpen: false,
    };
  },
  computed: {
    ...mapGetters("foodbev", ["getSetup"]),
    // getSetup() {
    //   return this.$store.getters["foodbev/getKitchOpen"];
    // },
  },
  async mounted() {
    await this.$store.dispatch('foodbev/getSetupData');
    await this.getKitchenData();
    this.kitchenOpen = this.getSetup?.kitchenOpen || false;
  },
  methods: {
    // Hours Toggle
    async toggleHours() {
      const newState = !this.kitchenOpen;
      try {
        const res = await this.$store.dispatch('foodbev/toggleKitchenHours', {
          kitchenOpen: newState
        });
        this.kitchenOpen = newState;
        this.$vToastify.success(res.message);
      } catch (e) {
        console.error(e);
        this.$vToastify.error('Failed to update kitchen status');
        this.kitchenOpen = !newState;
      }
    },

    // API INTEGRATION
    async getKitchenData() {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/kitchenHours`
        );

        // Assuming the response structure is similar to the `timeDateRow` array

        // Map the API response to the desired format
        this.newGoalTime.activeTimeDays = res.map((item) => ({
          startTime: item.startTime,
          endTime: item.endTime,
          days: item.days,
        }));
        
        if (res.length > 0 && res[0].alwaysOn !== undefined) {
          this.alwaysOn = res[0].alwaysOn;
        } else {
          const firstItem = res[0];
          if (firstItem) {
            this.alwaysOn = 
              firstItem.days.length === 7 &&
              firstItem.startTime === "00:00" &&
              firstItem.endTime === "23:59";
          }
        }
      } catch (e) {
        console.error(e);
      }
    },
    async patchHours() {
      const data = this.newGoalTime.activeTimeDays
      try {
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/updateKitchenHours`,
          data
        );
        this.$vToastify.success(res.message);
        await this.getKitchenData();
      } catch (e) {
        console.error(e);
        this.$vToastify.error('Failed to update kitchen hours');
      }
    },

    //------------SELECT/UNSELECT DAYS-----------------
    selectWeekday(day) {
      if (this.newTimeDateRow.days.includes(day)) {
        let index = this.newTimeDateRow.days.indexOf(day);
        this.newTimeDateRow.days.splice(index, 1);
      } else {
        this.newTimeDateRow.days.push(day);
      }
    },

    //---------------ADD GOALTIME------------------------
    addGoalTime() {
      if (this.alwaysOn) {
        this.newTimeDateRow.days = [
          "mon",
          "tue",
          "wed",
          "thu",
          "fri",
          "sat",
          "sun",
        ];
      }
      this.newGoalTime.activeTimeDays.unshift({ ...this.newTimeDateRow });
      // this.newGoalTime.activeTimeDays.push({ ...this.newTimeDateRow })
      this.newTimeDateRow.days = [
        "mon",
        "tue",
        "wed",
        "thu",
        "fri",
        "sat",
        "sun",
      ];
      this.newTimeDateRow.startTime = "06:00";
      this.newTimeDateRow.endTime = "18:00";
      this.errorMessage = null;
    },
    //-------------- DELETE GOAL TIME -------------------
    deleteGoalTime(id) {
      const spliceIndex = this.newGoalTime.activeTimeDays.findIndex(
        (row, index) => index === id
      );
      if (spliceIndex != -1) {
        this.newGoalTime.activeTimeDays.splice(spliceIndex, 1);
      }
    },
    //-------------- TOGGLE GOALTIME DAYS ------------------
    toggleWeekday(row, day) {
      if (row.days.includes(day)) {
        const index = row.days.indexOf(day);
        row.days.splice(index, 1);
      } else {
        row.days.push(day);
      }
    },

    selectAllDays() {
      return;
      if (this.alwaysOn != true) {
        return;
      }
      let days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
      let limit = this.newGoalTime.activeTimeDays.length;
      for (let i = 0; i < limit; i++) {
        this.newGoalTime.activeTimeDays[i].days = days;
      }
    },
    //---------------- SAVE CHANGES AND CLOSE ------------------
    // async saveChanges() {
    //     await this.saveNewGoalTime()
    //     if (this.GoalTimeSaved) {
    //         this.editDialogVisible = false
    //         this.closeDialog()
    //     }
    // },
    async saveChanges() {
      await this.saveNewGoalTime();
    },
    //--------------- CLOSE DIALOG ---------------------
    closeDialog() {
      this.$emit("saveGoalTime");
    },
    //-----------FULL NAME FOR DAY---------------------
    dayName(day) {
      let name;
      if (day == "mon") {
        name = "Monday";
      }
      if (day == "tue") {
        name = "Tuesday";
      }
      if (day == "wed") {
        name = "Wednesday";
      }
      if (day == "thu") {
        name = "Thursday";
      }
      if (day == "fri") {
        name = "Friday";
      }
      if (day == "sat") {
        name = "Saturday";
      }
      if (day == "sun") {
        name = "Sunday";
      }
      return name;
    },
    //----------Toggle Timepicker Border------------
    toggleBorder(index, number) {
      if (this.selectedTimePicker === index + number.toString()) {
        this.selectedTimePicker = null;
      } else {
        this.selectedTimePicker = index + number.toString();
      }
    },
  },
};
</script>
<style scoped>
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

.disclaimer-label {
  border-radius: 10px;
  background: #353535;
  padding: 15px;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.15);
}

.disclaimer-label p {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-transform: capitalize;
}

::v-deep .disclaimer-label .el-textarea__inner {
  border-radius: 4px;
  background: #3f3e3e !important;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

::v-deep .disclaimer-label .el-input__inner {
  border-radius: 4px !important;
  background: #3f3e3e !important;
}

.active-switch {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: end;
  position: relative;
  top: -38px;
  right: 60px;
}

.switch-title {
  font-weight: 700;
  font-size: 16px;
  color: #ffffff;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  /* height: 25px; */
  margin-top: 0px !important;
  margin-bottom: 0px !important;
  color: #ffff;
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
  top: 1px !important;
  position: relative !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  top: -23px !important;
  position: relative !important;
  padding: 4px 4px 4px 27px !important;
}

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
}

.hours {
  background-color: #222;
  border-radius: 10px;
  padding: 1rem;
  max-width: 900px !important;
}

.kitchen-status {
  display: flex;
  color: white;
  justify-content: center;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  /* height: 25px; */
  margin-top: 0px !important;
  margin-bottom: 0px !important;
  color: #ffff;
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

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch-button-tee {
  top: 1px !important;
}

.active-switch {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: end;
  position: relative;
  top: -35px;
  right: 60px;
}

.switch-title {
  font-weight: 700;
  font-size: 16px;
  color: #ffffff;
}

.kitchen .switch .slider.round {
  border-radius: 34px;
  width: 66px !important;
  height: 28px !important;
}

.kitchen .switch .slider:before {
  position: absolute;
  content: "";
  height: 28px !important;
  width: 28px !important;
  left: 2px;
  bottom: 1.3px;
  background-color: #fff;
  transition: 0.4s;
}

.kitchen .switch input:checked+.slider:before {
  transform: translateX(34px) !important;
}

.kitchen .switch-button-tee-on {
  left: -8px;
}

.kitchen .switch-button-tee-off {
  right: -5px;
}

/* --------------------------------------------- */
/* --------------------------------------------- */
/* --------------------------------------------- */
.time-day-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.time-day-head>p {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  margin: 0px 0px 0px 6px !important;
  padding: 5px 10px 10px;
  text-transform: capitalize;
  color: #ffffff;
}

.always-on {
  /* padding-left: 125px; */
  text-align: -webkit-right;
  display: flex;
  justify-content: flex-end;
  margin-top: 4px;
}

.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  /* height: 25px; */
  margin-top: 0px !important;
  margin-bottom: 0px !important;
  color: rgba(255, 255, 255, 1);
}

.kitchen .switch .slider.round {
  border-radius: 34px;
  width: 66px !important;
  height: 30px !important;
}

.time-day-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.time-days-row {
  display: flex;
  position: relative;
  color: #a4a4a4;
  /* padding-left: 4px; */
  margin: 0px 15px !important;
  border-bottom: 0.5px solid #6d6d6d;
}

.switch-align-goal[data-v-486c51a8] {
  width: 365px;
}

.time-days-row-table {
  display: flex;
  position: relative;
  /* padding-left: 10px; */
  padding: 10px 0px;
  border-bottom: 0.5px solid #6d6d6d;
  margin: 0px 15px !important;
  align-items: center;
}

.active-time-days {
  /* width: 786px; */
  height: 315px;
  background: #353535;
  border-radius: 10px;
  overflow: auto;
  margin: 0px 1px 0 !important;
  padding-top: 8px;
}

.weekdays-container {
  display: flex;
  align-items: center;
  width: -webkit-fill-available;
  /* justify-content: center; */
  justify-content: space-between;
  height: 100%;
}

.weekday.selected {
  background-color: #89bf40;
}

.weekday {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  font-weight: 400;
  font-size: 14px;
  grid-gap: 10px;
  grid-gap: 10px;
  gap: 10px;
  width: -webkit-max-content;
  width: -moz-max-content;
  width: max-content;
  height: 22px;
  border-radius: 20px;
  cursor: pointer;
  padding: 2px 8px;
  margin-right: 5px;
}

/* calendar */

::v-deep .vue__time-picker {
  display: inline-block;
  position: relative;
  font-size: 1em;
  font-family: sans-serif;
  vertical-align: middle;
  width: auto !important;
  text-align: center !important;
}

::v-deep .vue__time-picker input.display-time {
  width: 90px !important;
  text-align: center;
}

::v-deep .vue__time-picker input.display-time,
::v-deep .vue__time-picker input.display-time:focus-visible {
  width: 100px !important;
  height: 30px !important;
  background: #3f3e3e !important;
  border-radius: 4px;
  color: #fff !important;
  padding: 0px;
  border: none !important;
  outline: -webkit-focus-ring-color auto 0px !important;
  margin-top: 0px !important;
  text-align: center !important;
}

::v-deep .time-on-one {
  width: auto;
  height: 32px;
  background: #3f3e3e;
  border-radius: 4px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #929292;
  /* padding-left: 14px; */
}

::v-deep .goaltime-table .delete-dialog .el-dialog {
  height: auto;
  width: 500px;
  background-color: #222222;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  border-radius: 8px !important;
}

::v-deep .goaltime-delete {
  background: #353535 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px 4px !important;
}

::v-deep .goaltime-cancel {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  color: #89bf40;
  flex: none;
  order: 0;
  cursor: pointer;
  flex-grow: 0;
}

.vue__time-picker .dropdown {
  border-radius: 4px !important;
  background: #353535 !important;
  box-shadow: 0px 4px 8px 0px rgba(0, 0, 0, 0.2) !important;
  border: none !important;
}

.vue__time-picker .dropdown {
  height: 12em;
}

::v-deep .delete-dialog .el-dialog .el-dialog__header .el-dialog__title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
}

::v-deep .delete-dialog .delete-text {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
}

::v-deep .el-input__inner {
  height: 36px;
  width: 100%;
  border-radius: 5px;
  border-style: hidden;
  background-color: #222 !important;
  color: white;
}

::v-deep .goal-module-main>.el-input .el-input__inner {
  background: #4a4a4a;
}

::v-deep .goaltime-table .bar-main {
  background: #353535;
  border-radius: 10px;
  height: 116px;
  box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
}

::v-deep .overflow-auto {
  overflow: auto !important;
}

::v-deep .active-time-days {
  /* width: 786px; */
  height: 315px;
  background: #353535;
  border-radius: 10px;
  overflow: auto;
  margin: 0px 1px 0 !important;
  padding-top: 8px;
}

::v-deep .time-day-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

::v-deep .time-day-head>p {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  margin: 0px 0px 0px 6px !important;
  padding: 5px 10px 10px;
  text-transform: capitalize;
  color: #ffffff;
}

::v-deep .time-days-row {
  display: flex;
  position: relative;
  color: #a4a4a4;
  /* padding-left: 4px; */
  margin: 0px 15px !important;
  border-bottom: 0.5px solid #6d6d6d;
}

::v-deep .time-days-row-table {
  display: flex;
  position: relative;
  /* padding-left: 10px; */
  padding: 10px 0px;
  border-bottom: 0.5px solid #6d6d6d;
  margin: 0px 15px !important;
  align-items: center;
}

::v-deep .time-on-one {
  width: auto;
  height: 32px;
  background: #3f3e3e;
  border-radius: 4px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #929292;
  /* padding-left: 14px; */
}

/* modal time/days */
::v-deep .time-on-one {
  width: auto;
  height: 32px;
  background: #3f3e3e;
  border-radius: 4px;
  display: flex;
  align-items: center;
  text-align: center;
  color: #929292;
  /* padding-left: 14px; */
}

::v-deep .weekdays-container {
  display: flex;
  align-items: center;
  width: -webkit-fill-available;
  /* justify-content: center; */
  justify-content: space-between;
  height: 100%;
}

::v-deep .weekday.selected {
  background-color: #89bf40;
}

::v-deep .weekday {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  font-weight: 400;
  font-size: 14px;
  grid-gap: 10px;
  grid-gap: 10px;
  gap: 10px;
  width: -webkit-max-content;
  width: -moz-max-content;
  width: max-content;
  height: 22px;
  border-radius: 20px;
  cursor: pointer;
  padding: 2px 8px;
  margin-right: 5px;
}

.players-name-left p {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 100%;
  text-transform: capitalize;
}

::v-deep .time-days-row-table>span {
  display: flex;
  align-items: center;
  text-align: center;
  color: #a4a4a4;
  padding: 6px;
}

::v-deep .add-icon {
  cursor: pointer !important;
  padding: 0px 10px;
}

/* dropdown */

::v-deep .dropdown ul li {
  color: #fff !important;
  text-align: center;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  margin: 0px 10px;
  /* padding: 7px; */
  font-weight: 400;
}

::v-deep .vue__time-picker-dropdown ul li,
.vue__time-picker .dropdown ul li.active:not(.disabled) {
  color: #fff !important;
  text-align: center;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  /* line-height: 148%; */
  margin: 0px 10px;
}

::v-deep.vue__time-picker-dropdown ul li,
::v-deep .vue__time-picker .dropdown ul li.active {
  border-radius: 4px !important;
  border: 1px solid #89bf40 !important;
  border: 1px solid #89bf40 !important;
  border: 1px solid var(--tag-green, #89bf40) !important;
  background: #4a4a4a !important;
  margin: 0px 10px !important;
  /* padding: 7px; */
}

::v-deep .el-loading-mask {
  position: absolute;
  z-index: 2000;
  background-color: rgba(0, 0, 0, 0.8) !important;
  margin: 0;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transition: opacity 0.3s;
}

::v-deep .goaltime-save {
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px 27px !important;
}

@media only screen and (max-width: 991px) and (min-width: 350px) {

  ::v-deep .max-height-timeschedule,
  ::v-deep .el-table__body-wrapper,
  ::v-deep .table-wrapper {
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}

::v-deep .goal-counter-buttons {
  padding-top: 10px !important;
}

::v-deep .goaltime-save>span {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
  text-align: center;
  color: #ffffff;
}
</style>
