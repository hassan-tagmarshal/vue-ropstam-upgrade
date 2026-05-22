<template>
  <div class="">
    <div class="usermanagement-table tabcontent">
      <el-table
        class="pb-4"
        v-loading="isLoading"
        element-loading-background="rgba(0, 0, 0, 0.8)"
        :sort-orders="['ascending', 'descending']"
        max-height="450"
        :data="allDays"
        style="width: 100%"
        stripe
        @cell-click="editRow"
      >
        <!-- Date -->
        <el-table-column
          show-overflow-tooltip
          :min-width="150"
          class="tag-fixed-column text-center"
          sortable="custom"
          label="Date"
          style="padding-left: 3px; padding-right: 3px"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div
              class="individual-inputs"
              style="overflow: hidden"
              :class="{ greenBorder: scope.row.switchDateInput, redBorder: scope.row.date === '' && isNameOrDateEmpty }"
            >
              <div
                v-if="scope.row.date === '' || scope.row._id !== undefined"
                @click="changeInput(scope.row, 'date'), scope.row.date === '' ? updateDate(scope.row, todayDate) : null, openPicker(scope.row)"
              >
                <img src="~@/assests/icons/calender.svg" alt="" />
                <span v-if="!scope.row.date">Date</span>
                <span v-else>{{ scope.row.date }}</span>
              </div>
              <div v-else>
                <Calender
                  style="
                    background-color: transparent !important;
                    max-width: 175px;
                    width: 100%;
                  "
                  :holdDate="scope.row.date"
                  @date-selected="updateDate(scope.row, $event)"
                />
              </div>
            </div>
          </template>
        </el-table-column>
        <!-- Name -->
        <el-table-column
          show-overflow-tooltip
          :min-width="150"
          class="tag-fixed-column text-center"
          style=""
          sortable="custom"
          label="Name"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div
              class="individual-inputs"
              :class="{ greenBorder: scope.row.switchNameInput, redBorder: scope.row.name === '' && isNameOrDateEmpty }"
              style="width: 100%"
            >
              <div
                v-if="!scope.row.switchNameInput"
                @click="changeInput(scope.row, 'name')"
              >
                <img
                  v-if="!scope.row.name"
                  src="~@/assests/icons/pen.svg"
                  alt=""
                />
                <span v-if="!scope.row.name">Name</span>
                <span v-if="scope.row.name">{{ scope.row.name }}</span>
              </div>
              <div v-else>
                <el-input
                  v-model="scope.row.name"
                  ref="nameInput"
                  class="name-input"
                  @blur="changeInput(scope.row, 'name', true)"
                ></el-input>
              </div>
            </div>
          </template>
        </el-table-column>

        <!-- Rounds on pace -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          label="Rounds on pace"
          :min-width="150"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span class="goal-slider">
                <el-slider
                  v-model="scope.row.roundsOnPace"
                  :show-tooltip="false"
                  @change="handleSliderChange(scope.row)"
                  :class="getSliderBarColor(scope.row.roundsOnPace)"
                ></el-slider>
              </span>
              <span class="percent-box">
                <p>{{ scope.row.roundsOnPace }}%</p>
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- Interactions per day -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          label="Interactions per day"
          :min-width="150"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container count-area">
              <el-button class="count-btn" @click="decreaseCount(scope.row)">
                <img src="~@/assests/icons/minusMark.svg" alt=""
              /></el-button>
              <span class="percent-box">
                <p>{{ scope.row.interactions }}</p>
              </span>
              <el-button class="count-btn" @click="increaseCount(scope.row)">
                <img src="~@/assests/icons/plusMark.svg" alt=""
              /></el-button>
            </div>
          </template>
        </el-table-column>
        <!-- Intervention Success -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          label="Intervention success"
          :min-width="150"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span class="goal-slider">
                <el-slider
                  v-model="scope.row.interventionSuccess"
                  :show-tooltip="false"
                  @change="handleSliderChange(scope.row)"
                  :class="getSliderBarColor(scope.row.interventionSuccess)"
                ></el-slider>
              </span>
              <span class="percent-box">
                <p>{{ scope.row.interventionSuccess }}%</p>
              </span>
            </div>
          </template>
        </el-table-column>
        <!-- Assignment -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          label="Assignment"
          :min-width="150"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span class="goal-slider">
                <el-slider
                  v-model="scope.row.assignment"
                  :show-tooltip="false"
                  @change="handleSliderChange(scope.row)"
                  :class="getSliderBarColor(scope.row.assignment)"
                ></el-slider>
              </span>
              <span class="percent-box">
                <p>{{ scope.row.assignment }}%</p>
              </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          label="Action"
          :min-width="100"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <img
                :src="require('@/assests/icons/delete-icon.svg')"
                alt="Delete Icon"
                class="save-icon pe-2"
                style="cursor: pointer"
                @click="deleteDay(scope.row)"
              />
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="saason-actions mb-3">
      <span class="me-4 pt-1 default-cancel-btn" @click="cancelBtn"
        >Cancel</span
      >
      <el-button
        class="apply-btn"
        @click="createDays"
        :disabled="isSaveDisabled"
        :class="{ 'disabled-btn': isSaveDisabled }"
      >
        <img
          :src="require('@/assests/icons/checkMark.svg')"
          alt="Save Icon"
          class="save-icon pe-2"
        />
        Apply changes
      </el-button>
    </div>
  </div>
</template>

<script>
import { ElButton, ElDialog } from "element-ui";
import Calender from "./Calender.vue";

export default {
  data() {
    return {
      tableData: [],
      individualDay: [],
      isLoading: false,
      isSaveDisabled: true,
      isNameOrDateEmpty: false,
      todayDate: new Date().toISOString().split("T")[0],
    };
  },
  props: {
    IndiDay: {
      type: Array,
      required: true,
    },
  },
  watch: {
    IndiDay: {
      handler: function (newVal) {
        this.tableData = newVal;
        console.log("IndiDay watch", newVal);
      },
      immediate: true,
    },
  },
  components: {
    Calender,
  },
  mounted() {
    this.fetchDays();
  },
  computed: {
    allDays() {
      return [...this.individualDay, ...this.IndiDay];
    },
    // isSaveDisabled() {
    //   return (
    //     this.allDays.length === 0 ||
    //     this.allDays.some((day) => !day.name || !day.date)
    //   );
    // },
  },
  methods: {
    editRow(row, column, cell, event) {
      // Toggle the edit state of the row
      row.isEditing = true;
      this.checkIfAnyRowIsEditing();
    },
    checkIfAnyRowIsEditing() {
      // Check if any row is in editing state
      let isButtonEnabled = this.allDays.some((row) => row.isEditing)

      if (isButtonEnabled) {
        this.isSaveDisabled = false;
      }
    },
    async fetchDays() {
      this.isLoading = true;
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/goalsetting/individual`
        );
        this.individualDay = res.map((item) => ({
          ...item,
          switchNameInput: false,
          isFromAPI: true,
        }));
        this.isLoading = false;
      } catch (e) {
        console.error(e);
      }
    },
    openPicker() {
      setTimeout(() => {
        const pickerInput = this.$el.querySelector('.date-picker-tee input');
        if (pickerInput) pickerInput.click(); 
      }, 400);
    },
    async createDays() {

      let emptyName = this.allDays.some((day) => day.name === "");

      let emptyDate = this.allDays.some((day) => day.date === "");

      if (emptyName || emptyDate) {
        this.isNameOrDateEmpty = true;

        setTimeout(() => {
          this.isNameOrDateEmpty = false;
        }, 3000);
        return
      } 

      this.isNameOrDateEmpty = false;
      

      let allDays;
      if (this.tableData.length > 0) {
        allDays = this.tableData.map(({ switchNameInput, switchDateInput, ...rest }) => rest);
      } else {
        allDays = this.allDays.map(({ switchNameInput, switchDateInput, ...rest }) => rest);
      }
      
      try {
        console.log("All Days for api", allDays);
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/goalsetting/`,
          { goals: allDays }
        );
        this.$vToastify.success(res.message);
        this.fetchDays();
        this.$emit("clear-data");
      } catch (e) {
        console.error(e);
      }
    },
    async deleteDay(row) {
      this.isNameOrDateEmpty = false;
      if (row._id) {
        const id = row._id;
        try {
          const res = await this.$axios.$delete(
            `${this.$auth.$storage.getLocalStorage(
              "baseUrl"
            )}/goalsetting/individual/${id}`
          );
          this.fetchDays();
          this.$vToastify.success(res.message);
        } catch (e) {
          console.error(e);
        }
      } else {
        const index = this.tableData.indexOf(row);
        if (index > -1) {
          this.tableData.splice(index, 1);
        } else {
          const indiIndex = this.individualDay.indexOf(row);
          if (indiIndex > -1) {
            this.individualDay.splice(indiIndex, 1);
          }
        }
      }
    },
    handleSliderChange(row) {
      row.roundsOnPace = parseInt(row.roundsOnPace); // Ensure it's a number
    },
    increaseCount(row) {
      if (row.interactions >= 0) {
        row.interactions++;
      }
    },
    decreaseCount(row) {
      if (row.interactions > 0) {
        row.interactions--;
      }
    },
    getSliderBarColor(value) {
      if (value >= 0 && value <= 33) {
        return "red"; // Red for 0% - 33%
      } else if (value >= 34 && value <= 66) {
        return "orange"; // Orange for 34% - 66%
      } else {
        return "green"; // Green for 67% - 100%
      }
    },
    cancelBtn() {
      this.$router.push("/");
    },
    changeInput(row, field, blur = false) {
      if (field === "name") {
        row.switchNameInput = blur ? false : !row.switchNameInput;
        if (!blur && row.switchNameInput) {
          this.$nextTick(() => {
            this.$refs.nameInput.focus();
          });
        }
      } else if (field === "date") {
        if (!row.isFromAPI) {
          row.switchDateInput = blur ? false : !row.switchDateInput;
        }
       
      }
    },
    updateDate(row, date) {
      // Using Vue.set or this.$set to ensure reactivity
      this.$set(row, 'date', date);
      this.$set(row, 'switchDateInput', false);

      // Update the corresponding item in tableData
      const dayIndex = this.tableData.findIndex(day => day.id === row.id); // Using id is more reliable than date
      if (dayIndex !== -1) {
        this.$set(this.tableData, dayIndex, { ...this.tableData[dayIndex], date });
        console.log("Table Data found", this.tableData, this.IndiDay);
      } else {
        console.log("dayIndex not found")
      }
      

      // If the row is from individualDay array, update that as well
      const individualDayIndex = this.individualDay.findIndex(day => day._id === row._id);
      if (individualDayIndex !== -1) {
        this.$set(this.individualDay, individualDayIndex, { ...this.individualDay[individualDayIndex], date });
        console.log("Individual Day", this.individualDay);
      } else {
        console.log("individualDayIndex not found")
        
      }

    }
  },
};
</script>

<style scoped>
/* Vertical Scrollbar */
::v-deep .el-table--scrollable-y .el-table__body-wrapper::-webkit-scrollbar {
  width: 8px !important;
  /* height: 3px !important; */
}

/* Move only tbody View cell (not header cell) so that horizontal scrollbar could be seen */
::v-deep .el-table .el-table__row td:last-child {
  right: 8px;
}

@media screen and (max-width: 991px) and (min-width: 350px) {
  :deep .delete-dialog .el-dialog {
    width: 80% !important;
  }
}

/* New CSS*/

::v-deep .action-container,
::v-deep .count-area {
  display: flex;
  justify-content: space-around;
}

::v-deep .goal-slider {
  width: 100%;
  min-width: 70px;
  margin-right: 20px;
}

::v-deep .percent-box {
  max-width: 72.857px;
  min-width: 38px;
  width: 100%;
  height: 34px;
  border-radius: 4px;
  background: #494949;
  display: flex;
  justify-content: center;
  align-items: center;
}

::v-deep .percent-box p {
  color: #fff;
  text-align: center;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  margin: 0px;
}

::v-deep .count-area {
  justify-content: space-evenly !important;
  /* gap: 20px; */
  align-items: center;
}

::v-deep .count-btn {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: transparent;
  border: transparent;
}

/* .count-btn:hover {
    border-color: 1px solid #89bf40 !important;
  } */

/* ::v-deep .goal-slider .el-slider__bar {
    color: pink;
    background-color: pink;
  } */
::v-deep .goal-slider .el-slider__runway {
  width: 100%;
  height: 3px !important;
  margin: 16px 0;
  background-color: #4a4a4a !important;
  border-radius: 3px;
  position: relative;
  cursor: pointer;
  vertical-align: middle;
}

::v-deep .el-slider__runway .el-slider__button-wrapper {
  height: 30px !important;
  width: 30px !important;
  position: absolute;
  z-index: 0 !important;
  top: -13px !important;
}

::v-deep .goal-slider .el-slider__bar {
  height: 4px;
}

::v-deep .goal-slider .el-slider__button {
  color: #adadad;
  background-color: #adadad;
  border: 2px solid #adadad;
}

::v-deep .red .el-slider__bar {
  background-color: #e93939;
}

::v-deep .orange .el-slider__bar {
  background-color: #ff9933;
}

::v-deep .green .el-slider__bar {
  background-color: #89bf40;
}

::v-deep .saason-actions {
  display: flex;
  justify-content: end;
  margin-top: 1rem;
}

::v-deep .apply-btn {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 32px;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
  padding: 4px 18px !important;
  transition: none !important;
  outline: none;
}

::v-deep .default-cancel-btn {
  color: #adadad;
  cursor: pointer;
}

::v-deep .cell-with-border {
  border-right: 1px solid #dcdfe6 !important;
  /* Adjust the color to match your design */
}

td.el-table_1_column_1.el-table__cell {
  /* border-right: 1px solid #4e4e4e !important; */
  /* padding: 5px 0 !important; */
}

.individual-inputs {
  background-color: #494949;
  color: #ffffff;
  border-radius: 4px;
  /* padding: 4px 12px;
  text-align: center; */
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  height: 34px;
}

.greenBorder {
  border: 1px solid #89bf40 !important;
}

.redBorder {
  border: 1px solid #e93939 !important;
}

::v-deep .vd-wrapper.date-picker-tee {
  background: transparent !important;
}

::v-deep .date-picker-tee {
  background: transparent !important;
}

::v-deep .vd-picker__input input {
  padding: 0px !important;
}

::v-deep .vd-picker__input-icon__wrapper {
  padding-bottom: 5px !important;
}

.name-input {
  width: 100%;
  height: 100%;
  background-color: #494949;
  color: #ffffff;
  border-radius: 4px;
  border: none;
  height: 25px;
}

.name-input:active {
  width: 100%;
  height: 100%;
  background-color: #494949;
  color: #ffffff;
  border-radius: 4px;
  border: none;
}

::v-deep .interaction-main input.el-input__inner {
  border: none;
  border-radius: 4px;
  color: #fff;
  background-color: transparent !important;
}

::v-deep .el-input__inner {
  height: 20px !important;
  width: 100%;
  border-radius: 5px;
  border-style: hidden;
  background-color: transparent !important;
  color: white;
}

::v-deep .el-table__fixed::before {
  background-color: none !important;
}

::v-deep .disabled-btn {
  background-color: gray !important;
}

/* ::v-deep .seasonGoalSetting .el-table .cell {
  padding-left: 3px !important;
  padding-right: 3px !important;
} */
::v-deep .el-table .el-table__row td:last-child {
  right: 0px !important;
}
</style>
