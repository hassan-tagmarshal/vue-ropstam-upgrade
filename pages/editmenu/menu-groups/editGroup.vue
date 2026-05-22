<template>
  <div>
    <!-- Edit GoalTime Dialog Box Start -->
    <el-dialog
      :visible.sync="dialogVisible"
      @close="closeDialog"
      width="65%"
      class="new-dialog"
    >
      <div
        class="d-flex"
        style="
          justify-content: space-between;
          margin-top: -43px;
          align-items: baseline;
          margin-bottom: 1rem;
        "
      >
        <div class="ms-2">
          <p class="switch-title">Edit group</p>
        </div>
        <div class="switch-portion me-5" v-if="!loadingGreen">
          <p class="switch-title">Active</p>
          <label class="switch">
            <input
              id="checkbox"
              v-model="active"
              type="checkbox"
              style="visibility: hidden"
            />
            <span class="slider round text-center">
              <span class="switch-button-tee-on">On</span>
              <span class="switch-button-tee-off" style="top: -4px !important"
                >Off</span
              >
            </span>
          </label>
        </div>
      </div>
      <div class="green-loader" v-if="loadingGreen">
        <img
          style="width: 80px; height: 80px"
          src="~@/assests/icons/loading-green.svg"
          alt=""
        />
      </div>
      <div v-else>
        <div class="goal-info-border" style="margin-right: 0px">
          <el-row class="align-conditions flex-condition-setting">
            <el-col class="me-3">
              <div
                class="goal-module-main bar-main"
                style="width: 100%; background-color: #353535"
              >
                <div class="players-name-left">
                  <p>Name</p>
                </div>
                <span class="description">Please enter a name below</span>
                <el-input
                  type="text"
                  @keyup.native="setGoalNameValidation()"
                  id="goalTimeName"
                  placeholder="Enter name"
                  v-model="groupName"
                  :class="[goalNameRequired ? ' goal_time_name_required' : '']"
                  class="input-field"
                  style="width: 100%"
                ></el-input>
              </div>
            </el-col>
          </el-row>
        </div>
        <!-- Active Time / Days portion -->
        <div class="overflow-auto">
          <el-row class="active-time-days">
            <div class="time-day-head">
              <p>Active Time / Days</p>
            </div>

            <div class="">
              <div class="time-days-row">
                <div class="time-on mb-2 switch-align-goal">Time On</div>
                <div class="days-on mb-2 w-100 d-flex justify-content-between">
                  <div>Days On</div>

                  <div class="always-on">
                    Always On
                    <el-switch
                      v-model="alwaysOn"
                      class="swith-dialog"
                      active-color="#89BF40"
                      inactive-color="#4A4A4A"
                    >
                    </el-switch>
                  </div>
                </div>
              </div>
            </div>
            <!-- Main Table Rows here //// First Default Row  -->
            <el-row class="time-days-row-table">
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
              </el-col>
              <span>-</span> -->
              <!-- <el-col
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
              <!-- ADD NEW GOAL ICON-->
              <!-- <el-col
                :xs="4"
                :sm="2"
                :md="2"
                :lg="2"
                :xl="2"
                class="text-center"
              >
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
            </el-row>

            <!--------------------------------END-------------------------------->
            <!-- ADD NEW GOALTIMES HERE -->
            <el-row
              v-for="(row, index) in newGoalTime.activeTimeDays"
              :key="index"
              class="time-days-row-table"
            >
              <el-col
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
                    v-model="row.startTime"
                    drop-direction="auto"
                    hide-clear-button
                    auto-scroll="true"
                    placeholder="23:00"
                  ></time-picker>
                </div>
              </el-col>
              <span>-</span>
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
                    lazy
                    format="HH:mm"
                    v-model="row.endTime"
                    drop-direction="auto"
                    hide-clear-button
                    auto-scroll="true"
                    placeholder="23:00"
                  ></time-picker>
                </div>
              </el-col>
              <el-col
                :xs="4"
                :sm="2"
                :md="2"
                :lg="2"
                :xl="2"
                class="text-center"
              >
                <img
                  v-if="index > 0"
                  src="~@/assests/icons/delete.svg"
                  @click="deleteGoalTime(index)"
                  alt="Delete"
                  class="time-delete-icon"
                />
                <img
                  v-if="index === 0"
                  src="~@/assests/icons/add-dull.svg"
                  @click="addGoalTime(index)"
                  alt="Delete"
                  class="time-delete-icon"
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

        <div class="buttons-div d-flex justify-content-between mt-3">
          <el-button
            @click="deleteItem"
            class="item-delete-dialogue"
          >
            <img
              :src="require('@/assests/icons/save-changes.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Delete
          </el-button>
          <div
            class="d-flex justify-content-end align-items-center goal-counter-buttons"
          >
            <span class="me-4 goaltime-cancel" @click="closeDialog()"
              >Cancel</span
            >
            <el-button @click="updateGroupData()" class="user-add-dialogue">
              <img
                :src="require('@/assests/icons/save-changes.svg')"
                alt="Save Icon"
                class="save-icon"
              />
              Save
            </el-button>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- Cancel Dialog Box Start -->
    <el-dialog
      class="delete-dialog"
      title="Please Note"
      :visible.sync="showCancelUserDialog"
      width="30%"
    >
      <span class="delete-text"
        >Are you sure you want to discard any changes?</span
      >
      <span slot="footer" class="dialog-footer">
        <span class="me-4 goaltime-cancel" @click="discardDialogs"
          >Discard</span
        >
        <el-button
          class="user-add-dialogue"
          @click="showCancelUserDialog = false"
        >
          <img
            :src="require('@/assests/icons/save-changes.svg')"
            alt="Save Icon"
            class="save-icon"
          />
          Continue Editing
        </el-button>
      </span>
    </el-dialog>
    <!-- Cancel Dialog Box End -->
    <!-- Edit GoalTime Dialog Box End -->

    <el-dialog
      class="delete-dialog"
      title="Please Note"
      :visible.sync="showNoNameDialog"
      width="30%"
      @close="closeValidationDialogs"
    >
      <span>Please give your group a name before Saving</span>
      <div slot="footer" class="dialog-footer">
        <el-button class="user-add-dialogue" @click="closeValidationDialogs"
          >Got It</el-button
        >
      </div>
    </el-dialog>
    <!-- No Active Time Validation Dialog -->
    <el-dialog
      class="delete-dialog"
      title="Please Note"
      :visible.sync="showNoTimeDialog"
      width="30%"
      @close="closeValidationDialogs"
    >
      <span>Please Assign your group an active time</span>
      <div slot="footer" class="dialog-footer">
        <el-button class="user-add-dialogue" @click="closeValidationDialogs"
          >Got It</el-button
        >
        <el-button class="user-add-dialogue" @click="handleExitWithoutGroup"
          >Exit without Assigning Time</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { ref } from "vue";
import TimePicker from "vue2-timepicker";
import "vue2-timepicker/dist/VueTimepicker.css";
export default {
  //   props: {
  //     dialogTitle: String,
  //     visible: Boolean,
  //     rowId: {
  //       type: Number,
  //       required: true,
  //     },
  //   },
  props: ["editGroupId", "dialogVisible", "getAllGroups", "editGroupActiveStatus"],
  components: {
    TimePicker,
  },
  watch: {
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
    editGroupId: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && newValue !== undefined) {
          this.getGroupData(newValue);
        }
      },
    },
    editGroupActiveStatus: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && newValue !== undefined) {
          this.active = newValue;
        }
      },
    },
  },
  data() {
    return {
      showCancelUserDialog: false,
      goalNameRequired: ref(""),
      selectedTimePicker: null,
      goalTimeRequired: ref(""),
      week: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],

      timeFormat: "hh:mm a",
      valueFormat: "HH:mm",
      editDialogVisible: true,
      counterDialogVisible: false,
      isInputFocused: false,
      alwaysOn: false,
      time: {
        minutes: "25",
        hours: "04",
      },
      timeDateRow: [
        {
          startTime: "",
          endTime: "",
          days: [],
        },
      ],
      //PART 1
      newGoalTime: {
        name: "",
        goalTime: "",
        activeTimeDays: [],
      },
      //   PART 2
      newTimeDateRow: {
        startTime: "06:00",
        endTime: "18:00",
        days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      },
      selectedGroup: [],
      groupName: "",
      active: Boolean,
      isAdding: false,
      errorMessage: null,

      // VALIDATION
      showNoNameDialog: false,
      showNoTimeDialog: false,

      // Loader
      loadingGreen: false,
    };
  },
  // created() {
  //   this.getGroupData();
  // },
  methods: {
    //GET SELECTED GROUP DATA.
    async getGroupData() {
      this.loadingGreen = true;
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/groups/${this.editGroupId}`
        );
        if (res) {
          this.groupName = res.name;
          this.active = res.active;
          this.newGoalTime.activeTimeDays = res.activeTimeDays.map((item) => ({
            startTime: item.startTime,
            endTime: item.endTime,
            days: item.days,
          }));
        }
        this.loadingGreen = false;
      } catch (e) {
        console.error(e);
      }
    },
    async updateGroupData() {
      if (!this.groupName) {
        this.showNoNameValidationDialog();
        return;
      }
      if (this.newGoalTime.activeTimeDays.length === 0) {
        this.showNoTimeValidationDialog();
        return;
      }
      const gd = {
        name: this.groupName,
        active: this.active,
        activeTimeDays: this.newGoalTime.activeTimeDays,
      };
      try {
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/groups/${this.editGroupId}`,
          gd
        ); // Send updated data to API endpoint
        this.$emit("group-updated");
        this.$emit("cancel-dialog");
      } catch (e) {
        console.error(e);
      }
    },
    async deleteItem() {
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/groups/${this.editGroupId}`
        );
        this.$emit("group-updated");
        this.$emit("cancel-dialog");
        this.$vToastify.success(res.message);
      } catch (e) {
        console.error(e);
      }
    },

    // OLD CODE
    discardDialogs() {
      this.showCancelUserDialog = false;
      this.dialogVisible = false;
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
      this.resetNewTimeDateRow(); // Reset newTimeDateRow after adding
    },
    resetNewTimeDateRow() {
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
    //--------------DISABLE GOALNAME ALERT----------------
    setGoalNameValidation() {
      this.goalNameRequired = false;
    },
    //--------------DISABLE GOALTIME ALERT----------------
    setGoalTimeValidation() {
      this.goalTimeRequired = false;
    },
    //--------------- CLOSE DIALOG ---------------------
    closeDialog() {
      this.$emit("cancel-dialog");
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
    //VALIDATION
    closeValidationDialogs() {
      this.showNoNameDialog = false;
      this.showNoTimeDialog = false;
    },

    // Method to handle exit without assigning active time
    handleExitWithoutGroup() {
      this.closeValidationDialogs();
      // this.editDialogVisible = false;
      this.$emit("cancel-dialog");
    },

    // Method to set validation for group name
    setGoalNameValidation() {
      this.goalNameRequired = !this.name;
    },

    // Method to set validation for active time
    setGoalTimeValidation() {
      this.goalTimeRequired = this.newGoalTime.activeTimeDays.length === 0;
    },

    // Method to show validation dialog for missing group name
    showNoNameValidationDialog() {
      this.showNoNameDialog = true;
    },

    // Method to show validation dialog for missing active time
    showNoTimeValidationDialog() {
      this.showNoTimeDialog = true;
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

::v-deep .el-dialog {
  /* width: 818px !important; */
  height: auto !important;
  /* height: 590px !important; */
  font-family: "Roboto" !important;
  font-style: normal !important;
  font-weight: 400 !important;
  font-size: 16px !important;
  line-height: 10px !important;
  border-radius: 10px !important;
  margin-top: 10vh !important;
  background-color: #222222 !important;
}

::v-deep .goaltime-table .el-dialog__header {
  padding: 20px 23px 10px;
}

::v-deep .goaltime-table .el-dialog__title {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 10px;
  color: #ffffff;
  /* padding-left: 10px; */
}

::v-deep .el-dialog__body {
  padding: 30px 20px;
  color: #606266;
  font-size: 14px;
  word-break: break-all;
}

::v-deep .goaltime-table .el-dialog__body {
  padding: 20px 12px 10px !important;
}

::v-deep .goal-info-border {
  border-radius: 10px;
  margin-right: 0px !important;
  margin-bottom: 16px;
}

::v-deep .goaltime-table .bar-main {
  background: #353535;
  border-radius: 10px;
  height: 116px;
  box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
}

::v-deep .players-name-left {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

::v-deep .description {
  color: #a4a4a4;
  font-family: Roboto;
  font-size: 10px;
  font-style: normal;
  font-weight: 400;
  line-height: 12px;
}

::v-deep .goal-module-main > .el-input {
  margin-top: 16px;
  padding-left: 8px;
  align-items: center;
  width: 95%;
}

::v-deep .el-input__inner {
  height: 36px;
  width: 100%;
  border-radius: 5px;
  border-style: hidden;
  background-color: #222 !important;
  color: white;
}

::v-deep .goal-module-main > .el-input .el-input__inner {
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

::v-deep .time-day-head > p {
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
}

::v-deep .vue__time-picker .dropdown {
  border-radius: 4px !important;
  background: #353535 !important;
  box-shadow: 0px 4px 8px 0px rgba(0, 0, 0, 0.2) !important;
  border: none !important;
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

.active-switch {
  display: flex;
  grid-gap: 5px;
  gap: 5px;
  align-items: center;
  justify-content: space-between;
  position: relative;
  top: -45px;
  margin-right: 10px;
}

.switch-portion {
  /* width: 165px; */
  display: flex;
  justify-content: center;
  gap: 5px;
  margin-inline-end: 20px;
}

.switch-title {
  font-weight: 700;
  font-size: 16px;
  color: #ffffff;
  padding-top: 7px;
}

/* buttons */

::v-deep .user-add-dialogue {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 37px !important;
  font-weight: 400 !important;
  /* width: 100%; */
  margin-bottom: 5px !important;
  padding: 0px 15px !important;
}

::v-deep .item-delete-dialogue {
  color: #fff !important;
  background: #606266 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 37px !important;
  font-weight: 400 !important;
  margin-bottom: 5px !important;
  padding: 0px 15px !important;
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
  top: 7px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  top: -25px !important;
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
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 50px !important;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
}

::v-deep .time-days-row-table > span {
  display: flex;
  align-items: center;
  text-align: center;
  color: #a4a4a4;
  padding: 6px;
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

::v-deep .interaction-main input.el-input__inner {
  border: none;
  border-radius: 4px;
  color: #fff;
  height: 50px !important;
}
.green-loader {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 30dvh;
}
.days-on {
  margin-left: 50px !important;
}
</style>
