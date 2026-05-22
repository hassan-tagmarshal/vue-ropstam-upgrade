<template>
  <div class="history-table common-table">
    <!-- Player-Report Table Starts -->
    <div>
      <!-- {{ commonDaysWithHighestValue }} -->
      <el-table :data="commonDaysWithHighestValue" :default-sort="{ prop: 'tag', order: 'descending' }" style="width: 100%"
        max-height="500" stripe @sort-change="handleSortChange">

        <el-table-column prop="day" sortable label="Day" width="110px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
        isRotateClassApply == 'days'
          ? 'rotate-arrow-accending'
          : 'rotate-arrow-decending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="highestValue" sortable label="Rounds Recorded" width="130px"
          :sort-orders="['ascending', 'descending']">

          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
        isRotateClassApply == 'highestValue'
          ? 'rotate-arrow-accending'
          : 'rotate-arrow-decending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="onPace.value" sortable label="On Pace" width="100px"
          :sort-orders="['ascending', 'descending']">

          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
        isRotateClassApply == 'onPace'
          ? 'rotate-arrow-accending'
          : 'rotate-arrow-decending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="onPace.percentage" sortable label="% On Pace" width="110px"
          :sort-orders="['ascending', 'descending']">

          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
        isRotateClassApply == 'onPace.percentage'
          ? 'rotate-arrow-accending'
          : 'rotate-arrow-decending',
      ]" /></span>
          </template>
        </el-table-column>

        <!-- <el-table-column prop="problem.value" sortable label="Problem" width="100px"
          :sort-orders="['ascending', 'descending']">

          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
        isRotateClassApply == 'problem'
          ? 'rotate-arrow-accending'
          : 'rotate-arrow-decending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="problem.percentage" sortable label="% Problem" width="120px"
          :sort-orders="['ascending', 'descending']">

          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
        isRotateClassApply == 'problemPercentage'
          ? 'rotate-arrow-accending'
          : 'rotate-arrow-decending',
      ]" /></span>
          </template>
        </el-table-column> -->

        <!-- Define other columns similarly -->
      </el-table>
    </div>
  </div>
</template>

<script>
export default {
  props: ['commonDays'],
  data() {
    return {
      page: 1,
      pageSize: 10,
      totalSize: 10,
      customeSelector: "",
      deleteDialogVisible: false,
      deleteRow: null,
      isRotateClassApply: "",
     
    };
  },

  computed: {
    commonDaysWithHighestValue() {
      return this.commonDays.map(item => {
        const values = [item.onPace.value, item.slow.value, item.problem.value, item.delayer.value, item.delayed.value];
        const highestValue = Math.max(...values);
        return { ...item, highestValue };
      });
    }
  },
  methods: {
    handleSortChange(obj) {
      this.isRotateClassApply = obj.order == "ascending" ? obj.prop : "";
    },
    // handleSizeChange(val) {
    //   this.pageSize = val;
    // },
    // handleCurrentChange(val) {
    //   this.page = val;
    // },
  },
  components: {},
};
</script>

<style scoped>
.fixed-column-history .btn {
  background-color: transparent !important;
}

::v-deep .el-pager li.active {
  background: #4a4a4a;
  border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
  width: 64px;
}

.margin-left-arrow {
  margin-left: 8px;
  width: 14px;
}

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell {
  border-left: none !important;
  padding: 0px !important;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 700;
  /* padding-bottom: 10px !important; */
  color: #ffffff;
}

::v-deep .el-table th.el-table__cell.is-leaf .cell {
  border-left: 0.5px solid #4a4a4a !important;
  display: flex;
  justify-content: space-between;
  height: 45px !important;
  align-content: center;
  align-items: center;
  /* padding-bottom: 10px !important; */
}

::v-deep .el-table th.el-table__cell.is-leaf .cell span {
  width: 100%;
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  /* align-items: center; */
}

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell span img {
  position: absolute;
  top: 20px;
  left: 70px;
}

.el-table,
.el-table__expanded-cell {
  border-radius: 0px !important;
}

.rotate-arrow-accending {
  transform: rotate(0deg);
}

.rotate-arrow-decending {
  transform: rotate(180deg);
}

::v-deep .el-table__fixed-right {
  right: 0px !important;
  bottom: 9px !important;
}

.player-title-table {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  margin: 0px 10px !important;
  padding: 10px 13px;
  border-bottom: 0.5px solid #4a4a4a;
}

.top-heading {
  color: #fff;

  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 300;
}

.percentage-play-main img {
  width: 10px;
  height: 23px;
}

.percentage-play-main {
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  width: 100%;
  justify-content: space-between;
}

.view-option-player .view-player-link {
  color: var(--Tag-Green, #89bf40);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  text-decoration: none;
}

::v-deep .delete-box-player>.el-dialog {
  border-radius: 4px;
  background: #222;
}

::v-deep .delete-box-player>.el-dialog .el-dialog__title {
  color: #fff;
  text-align: center;
  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
}

::v-deep .delete-box-player>.el-dialog .delete-confirm-text {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.player-delete-btn {
  background: var(--Tag-Green, #89bf40);
  width: 110px;
  height: 30px;
  border: none;
}

.player-delete-btn .delete-text-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}

.player-delete-btn .delete-text-wrap img {
  padding-right: 10px;
}

.cancel-btn-wrap {
  color: var(--Tag-Green, #89bf40);
  text-align: center;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  margin-left: 20px;
  cursor: pointer;
}

::v-deep .el-table,
.el-table__expanded-cell {
  box-shadow: none !important;
}

::v-deep .el-table td.el-table__cell div {
  padding: 10px;
  text-align: center;
}
</style>
