<template>
  <div v-if="editDialogVisible">
    <!-- Edit GoalTime Dialog Box Start -->
    <el-dialog :title="dialogTitle" :visible.sync="editDialogVisible" @close="closeDialog()" width="70%"
      class="add-edit-dialog">
      <div class="goal-info-border">
        <el-row class="align-conditions flex-condition-setting">
          <el-col :xs="24" :sm="10" :md="10" :lg="6" :xl="5" class="me-3">
            <div class="goal-module-main bar-main">
              <div class="players-name-left">
                <p>Name</p>
              </div>
              <span class="description">Please enter a name below</span>
              <el-input type="text" placeholder="Enter name" v-model="newGoalTime.name" class="input-field"
                :maxlength="25"></el-input>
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
                    <div class="grid-content bg-purple">
                      <div class="goal-initial-control">
                        <span>{{
                          time.hours.toString().padStart(2, "0")
                        }}</span>
                        <p>Hours</p>
                      </div>
                    </div>

                    <div class="grid-content bg-purple">
                      <div class="control-start-time"></div>
                      <div class="goal-initial-control">
                        <span>{{
                          time.minutes.toString().padStart(2, "0")
                        }}</span>
                        <p>Minutes</p>
                      </div>
                    </div>
                  </el-row>
                </div>
              </div>
            </el-col>
            <!-- Goal Time Counter -->
            <el-dialog :visible.sync="counterDialogVisible" append-to-body class="inner_dialog">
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
                            @focus="isInputFocused = true" @blur="isInputFocused = false" @input="handleHoursInput" />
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
      <!-- {{ editData }} -->
      <div class="overflow-auto">
        <el-row class="active-time-days">
          <div class="time-day-head">
            <p>Active Time / Days</p>
          </div>

          <el-row>
            <div class="time-days-row">
              <el-col class="time-on mt-1">Time On</el-col>
              <el-col class="days-on mt-1">Days On</el-col>
              <el-col class="always-on">
                Always On
                <el-switch v-model="alwaysOn" class="swith-dialog" active-color="#89BF40" inactive-color="#4A4A4A">
                </el-switch>
              </el-col>
            </div>

            <!-- <div class="horizontal-line"></div> -->
          </el-row>
          <template v-if="editData.activeTimeDays">
            <el-row v-for="(row, index) in editData.activeTimeDays" :key="index" class="time-days-row-table">
              <el-col @click.native="toggleBorder(index, 0)" :class="{ bordered: selectedTimePicker === index + '0' }"
                :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="time-on-one">
                <div class="cs-form">
                  <time-picker lazy format="HH:mm" v-model="row.startTime" drop-direction="auto" hide-clear-button
                    auto-scroll="true" placeholder="23:00"></time-picker>
                </div>
              </el-col>
              <span>-</span>
              <el-col @click.native="toggleBorder(index, 1)" :class="{ bordered: selectedTimePicker === index + '1' }"
                :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="time-on-one">
                <div class="cs-form">
                  <time-picker lazy format="HH:mm" v-model="row.endTime" drop-direction="auto" hide-clear-button
                    auto-scroll="true" placeholder="23:00"></time-picker>
                </div>
              </el-col>
              <el-col :xs="4" :sm="2" :md="2" :lg="2" :xl="2" class="text-center">
                <img v-if="index > 0" src="~@/assests/icons/delete.svg" @click="deleteGoalTime(index)" alt="Delete"
                  class="time-delete-icon" />
                <img v-if="index === 0" src="~@/assests/icons/add-dull.svg" @click="addGoalTime()" alt="Add"
                  class="add-icon" />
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
          </template>
        </el-row>
      </div>

      <div class="buttons-div d-flex justify-content-between">
        <div class="d-flex goal-counter-buttons">
          <el-button class="goaltime-delete" @click="deleteAllVGT()">
            <img :src="require('@/assests/icons/delete-select.svg')" alt="Save Icon" class="goaltime-delete-icon" />
            Delete
          </el-button>
        </div>
        <div class="d-flex justify-content-end align-items-center goal-counter-buttons">
          <span class="me-4 goaltime-cancel" @click="closeDialog()">Cancel</span>
          <el-button @click="saveChanges()" class="goaltime-save" :disabled="isSaving">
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
import TimePicker from "vue2-timepicker";
import "vue2-timepicker/dist/VueTimepicker.css";
import { cloneDeep } from "lodash-es";

export default {
  props: {
    dialogTitle: String,
    visible: Boolean,
    editGoalTimeData: {
      type: Object,
      default: null,
    },
  },
  components: {
    TimePicker,
  },
  watch: {
    editGoalTimeData: {
      handler(newValue, oldValue) {
        if (newValue != null || newValue != "") {
          let newData = cloneDeep(newValue);
          this.setEditData(newData);
        }
      },
    },
    alwaysOn: {
      handler(newValue, oldValue) {
        if (newValue == true) {
          this.selectAllDays();
          this.newTimeDateRow.startTime = "00:00";
          this.newTimeDateRow.endTime = "23:59";
        } else if (newValue == false) {
          this.newTimeDateRow.startTime = "06:00";
          this.newTimeDateRow.endTime = "18:00";
        }
      },
    },
  },
  data() {
    return {
      hideNewRow: false,
      week: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      newGoalTime: {
        name: "",
        goalTime: "",
        activeTimeDays: [],
      },
      selectedTimePicker: null,
      timeFormat: "hh:mm a",
      valueFormat: "HH:mm",
      editData: "",
      editDialogVisible: true,
      counterDialogVisible: false,
      isInputFocused: false,
      isInputFocusedMin: false,
      initialHours: "00",
      initialMinutes: "00",
      alwaysOn: false,
      time: {
        minutes: "00",
        hours: "00",
      },
      timeDateRow: [
        {
          startTime: "",
          endTime: "",
          days: [],
        },
      ],
      newTimeDateRow: {
        startTime: "06:00",
        endTime: "18:00",
        days: [],
      },
      isSaving: false,
    };
  },
  computed: {},
  methods: {
    //---------------GOALTIME VALIDATION---------------
    validateGoalTime() {
      if (this.newGoalTime.goalTime == "" || this.newGoalTime.name == "") {
        return false;
      } else {
        return true;
      }
    },
    //-------------FORMAT GOALTIME-------------------
    goalTimeFormat(time) {
      let newTime;
      if (time.toString().length < 2) {
        newTime = "0" + time;
      } else if (time.toString().length == 2) {
        newTime = time;
      }
      return newTime;
    },
    //---------------UPDATE GOALTIME-----------------
    async updateGoalTime() {
      this.hideNewRow = true;
      this.newGoalTime.id = this.editData ? this.editData.id : "";
      this.newGoalTime.goalTime =
        this.goalTimeFormat(this.time.hours) +
        ":" +
        this.goalTimeFormat(this.time.minutes);
      this.newGoalTime.activeTimeDays = this.editData
        ? this.editData.activeTimeDays
        : "";
      let id = this.editData ? this.editData.id : "";
      let validation = await this.validateGoalTime();
      if (validation == false) {
        return;
      }
      let notificationId;
      // await this.addGoalTime()
      this.hideNewRow = true;
      this.isSaving = true;
      try {
        this.$vToastify.removeToast();
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/goaltime/postUpdateGoalTime/${id}`,
          this.newGoalTime
        );
        notificationId = this.$vToastify.success("Updated Successfully!");
        this.$emit("updated", this.newGoalTime);
      } catch (err) {
      } finally {
        this.isSaving = false;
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
    setEditData(data) {
      this.time.hours = data.goalTime.substr(0, 2);
      this.time.minutes = data.goalTime.substr(3, 4);
      this.editData = data;
      this.newGoalTime.isActive = data.isActive;
      this.newGoalTime.name = data.name;
      this.newGoalTime.goalTime = data.goalTime;
      this.initialHours = data.goalTime.substr(0, 2);
      this.initialMinutes = data.goalTime.substr(3, 4);
    },
    //---------------ADD GOALTIME------------------------
    addGoalTime() {
      if (
        this.newTimeDateRow.startTime == "" ||
        this.newTimeDateRow.endTime == ""
      ) {
        return;
      }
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
      this.editData.activeTimeDays.unshift({ ...this.newTimeDateRow });

      this.newTimeDateRow.days = [];
    },
    //-------------- DELETE GOAL TIME -------------------
    deleteGoalTime(id) {
      const spliceIndex = this.editData.activeTimeDays.findIndex(
        (row, index) => index === id
      );
      if (spliceIndex != -1) {
        this.editData.activeTimeDays.splice(spliceIndex, 1);
      }
    },
    //-------------- DELETE ALL VGT's -------------------
    deleteAllVGT() {
      this.$emit("deleteVGT", this.editGoalTimeData);
      // this.editData.activeTimeDays.splice(0, this.editData.activeTimeDays.length)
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
    //------------ FORMAT START/END TIME--------------------
    formatTime(time) {
      let newTime;
      if (time.length == 1) {
        newTime = "0" + time + ":" + "00";
      }
      if (time.length == 2) {
        newTime = time + ":" + "00";
      }
      return newTime;
    },
    selectAllDays() {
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
    async saveChanges() {
      await this.updateGoalTime();
      this.editDialogVisible = false;
      this.closeDialog();
      this.$emit("dataUpdated", this.newGoalTime);
    },
    functiontime() {
      this.$nextTick(() => {
        document.querySelector(".el-time-panel__btn.confirm").textContent =
          "Save";
      });
      this.$nextTick(() => {
        document.querySelector(".el-time-panel__btn.cancel").style.display =
          "none";
      });
    },
    //--------------- CLOSE DIALOG ---------------------
    closeDialog() {
      this.$emit("saveGoalTime");
    },
    //---------------- INPUT LIMITS CONTROLLER --------------------
    handleHoursInput() {
      if (this.time.hours > 23) {
        this.time.hours = 23;
      } else if (this.time.hours < 0) {
        this.time.hours = 0;
      }
    },
    handleMinutesInput(event) {
      const charCode = event.charCode;
      if ((charCode < 48 || charCode > 57) && charCode !== 8) {
        event.preventDefault();
      }
      const input = this.time.minutes.replace(/[^0-9]/g, "");
      const minutes = parseInt(input, 10);
      if (isNaN(minutes) || minutes < 0) {
        this.time.minutes = "";
      } else if (minutes === 0) {
        this.time.minutes = "0";
      } else if (minutes < 10) {
        this.time.minutes = minutes.toString().replace(/^0+/, "");
      } else if (minutes >= 60) {
        this.time.minutes = "59";
      } else {
        this.time.minutes = minutes.toString().slice(0, 2);
      }
    },
    //--------------- INCREMENT HOURS --------------------
    incrementHours() {
      if (this.time.hours < 23) {
        this.time.hours++;
      } else if (this.time.hours == 23) {
        this.time.hours = 0;
      }
      this.time.hours = this.time.hours.toString().padStart(2, "0");
      this.initialHours = this.time.hours;
    },
    //--------------- DECREMENT HOURS --------------------
    decrementHours() {
      if (this.time.hours > 0) {
        this.time.hours--;
      } else if (this.time.hours == 0) {
        this.time.hours = 23;
      }
      this.time.hours = this.time.hours.toString().padStart(2, "0");
      this.initialHours = this.time.hours;
    },
    //--------------- INCREMENT MINS --------------------
    incrementMinutes() {
      if (this.time.minutes < 59) {
        this.time.minutes++;
      } else if (this.time.minutes == 59) {
        this.time.minutes = 0;
      }
      this.time.minutes = this.time.minutes.toString().padStart(2, "0");
      this.initialMinutes = this.time.minutes;
    },
    //--------------- DECREMENT MINS --------------------
    decrementMinutes() {
      if (this.time.minutes > 0) {
        this.time.minutes--;
      } else if (this.time.minutes == 0) {
        this.time.minutes = 59;
      }
      this.time.minutes = this.time.minutes.toString().padStart(2, "0");
      this.initialMinutes = this.time.minutes;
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
::v-deep .el-icon-time {
  display: none !important;
}

.bordered {
  border: 1px solid #89bf40 !important;
}
</style>
