<template>
  <div class="">
    <div class="usermanagement-table tabcontent">
      <el-table
        class="pb-4"
        v-loading="isLoading"
        element-loading-background="rgba(0, 0, 0, 0.8)"
        :sort-orders="['ascending', 'descending']"
        max-height="450"
        :data="tableData"
        style="width: 100%"
        stripe
      >
        <!-- Week Days -->
        <el-table-column
          show-overflow-tooltip
          :min-width="80"
          class="tag-fixed-column text-center"
          sortable="custom"
          fixed
          prop="day"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
        </el-table-column>

        <!-- Rounds on pace -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          label="Rounds on pace"
          :min-width="160"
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
          :min-width="160"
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

        <!-- Intervention success -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          label="Intervention success"
          :min-width="160"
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
          :min-width="160"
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

        <!-- empty space -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          :min-width="80"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="saason-actions mb-3">
      <span class="me-4 pt-1 default-cancel-btn" @click="cancelBtn">Cancel</span>
      <el-button class="apply-btn" @click="updateWeek">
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
export default {
  data() {
    return {
      tableData: [],
      isLoading: true,
    };
  },
  mounted() {
    this.fetchWeek();
  },
  methods: {
    async fetchWeek() {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/goalsetting/weekly`
        );
        const weekDaysMap = {
          mon: "Monday",
          tue: "Tuesday",
          wed: "Wednesday",
          thu: "Thursday",
          fri: "Friday",
          sat: "Saturday",
          sun: "Sunday",
        };
        this.tableData = Object.keys(res).map((key) => ({
          day: weekDaysMap[key],
          ...res[key],
        }));
        this.isLoading = false;
      } catch (e) {
        console.error(e);
      }
    },
    async updateWeek() {
      try {
        const weekDaysMap = {
          mon: "Monday",
          tue: "Tuesday",
          wed: "Wednesday",
          thu: "Thursday",
          fri: "Friday",
          sat: "Saturday",
          sun: "Sunday",
        };

        const transformedData = this.tableData.reduce((acc, item) => {
          const shortDay = Object.keys(weekDaysMap).find(
            (key) => weekDaysMap[key] === item.day
          );
          if (shortDay) {
            acc[shortDay] = {
              roundsOnPace: item.roundsOnPace,
              assignment: item.assignment,
              interactions: item.interactions,
              interventionSuccess: item.interventionSuccess,
              problemGroups: item.problemGroups || 0,
            };
          }
          return acc;
        }, {});

        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/goalsetting/weekly`,
          transformedData
        );
        this.$vToastify.success(res.message);
        this.fetchWeek();
      } catch (e) {
        console.error(e);
      }
    },
    handleSliderChange(row) {
      row.roundsOnPace = parseInt(row.roundsOnPace);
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
        return "red";
      } else if (value >= 34 && value <= 66) {
        return "orange";
      } else {
        return "green";
      }
    },
    cancelBtn() {
      this.$router.push("/");
    },
  },
};
</script>
<style scoped>
:deep(.el-table--enable-row-transition
    .el-table__body
    td.el-table__cell:first-child
    .cell) {
  text-overflow: ellipsis;
  overflow: hidden;
  width: 255px;
  height: auto;
  white-space: nowrap;
}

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
::v-deep .count-area {
  justify-content: center !important;
  gap: 20px;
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

::v-deep .goal-slider .el-slider__bar {
  height: 4px;
}

::v-deep .goal-slider .el-slider__button {
  color: #adadad;
  background-color: #adadad;
  border: 2px solid #adadad;
}
.el-slider__bar {
  height: 4px !important;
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
  border-right: 1px solid #dcdfe6 !important; /* Adjust the color to match your design */
}
</style>
