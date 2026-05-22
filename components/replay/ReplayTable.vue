<template>
  <div class="history-table interaction-table" style="position: relative">
    <div v-if="isLoading" class="loading-overlay">
      <!-- <div class="center-overlay"> -->
      <WhiteLoaderIcon />
      <!-- </div> -->
    </div>
    <el-table
      :data="replayData?.rounds"
      :default-sort="{ prop: 'date', order: 'ascending' }"
      style="width: 100%"
      max-height="500"
      stripe
      @sort-change="handleSortChange"
    >
      <el-table-column
        prop="tag"
        label="Tag"
        fixed="left"
        width="80px"
        class="tag-fixed-column text-center"
        sortable
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[
                isRotateClassApply == 'tag'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
          /></span>
        </template>
        <template slot-scope="scope" class="text-center">
          <div class="tag-value">{{ scope.row.tag }}</div>
        </template>
      </el-table-column>

      <el-table-column
        prop="date"
        sortable
        label="Date"
        width="120px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[
                isRotateClassApply == 'startTime'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
          /></span>
        </template>
      </el-table-column>

      <el-table-column
        prop="time"
        sortable
        label="Time"
        width="120px"
        :formatter="formatter"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[
                isRotateClassApply == 'noteTime'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
          /></span>
        </template>
      </el-table-column>

      <el-table-column
        prop="start"
        sortable
        label="Start Hole"
        width="120px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[
                isRotateClassApply == 'marshal'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
          /></span>
        </template>
      </el-table-column>

      <el-table-column
        prop="id"
        label="Round ID"
        width="220px"
        sortable
        :sort-orders="['ascending', 'descending']"
      >
        <template slot-scope="scope">
          <span class="selectable">{{ scope.row.id }}</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="playTime"
        sortable
        label="Play Time"
        width="110px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[
                isRotateClassApply == 'type'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
          /></span>
        </template>
      </el-table-column>

      <el-table-column
        class="selectable"
        prop="primary"
        label="Primary"
        sortable
        width="220px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot-scope="scope">
          <span class="selectable">{{ scope.row.primary }}</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="incomplete"
        label="Incomplete"
        sortable
        width="150px"
        :sort-orders="['ascending', 'descending']"
        :formatter="booleanFormatter"
      >
      </el-table-column>

      <el-table-column
        prop="reason"
        label="Reason"
        sortable
        width="150"
        :sort-orders="['ascending', 'descending']"
      >
      </el-table-column>

      <el-table-column
        prop="goalTime"
        sortable
        label="Goal Time"
        width="110px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[
                isRotateClassApply == 'note'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
          /></span>
        </template>
      </el-table-column>

      <el-table-column
        prop="isNine"
        label="9 Hole"
        sortable
        width="110px"
        :sort-orders="['ascending', 'descending']"
        :formatter="booleanFormatter"
      >
      </el-table-column>
      <el-table-column
        prop="players[0]"
        sortable
        label="Player 1"
        width="130px"
        :sort-orders="['ascending', 'descending']"
      >
      </el-table-column>
      <el-table-column
        prop="players[1]"
        sortable
        label="Player 2"
        width="130"
        :sort-orders="['ascending', 'descending']"
      >
      </el-table-column>
      <el-table-column
        prop="players[2]"
        sortable
        label="Player 3"
        width="130"
        :sort-orders="['ascending', 'descending']"
      >
      </el-table-column>
      <el-table-column
        prop="players[3]"
        sortable
        label="Player 4"
        width="130"
        :sort-orders="['ascending', 'descending']"
      >
      </el-table-column>
      <el-table-column
        prop="players[4]"
        sortable
        label="Player 5"
        width="130"
        :sort-orders="['ascending', 'descending']"
      >
      </el-table-column>
      <el-table-column
        prop="players[5]"
        sortable
        label="Player 6"
        width="130"
        :sort-orders="['ascending', 'descending']"
      >
      </el-table-column>

      <el-table-column
        label="Action"
        width="110"
        fixed="right"
        class="fixed-column-history"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot-scope="scope">
          <el-button type="text" size="small" class="interaction-round">
            <NuxtLink target="_blank" :to="'/trackmap/' + scope.row.id"
              >View Round</NuxtLink
            >
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog
      :visible.sync="dialogVisible"
      width="30%"
      custom-class="delete-history-dialog"
    >
      <template>
        <div class="dialog-title">
          <img src="~@/assests/icons/delete-icon.svg" class="delete-icon" />
          <span class="title-text-history-tooltip">Are you sure?</span>
        </div>
      </template>
      <span class="text-tooltip-interaction"
        >Deleting this interaction will remove it from the history.</span
      >
      <template #footer>
        <span class="dialog-footer">
          <el-button
            class="delete-interaction-tooltip"
            @click="deleteHistoryConfirmation"
          >
            <img
              src="~@/assests/icons/delete-icon.svg"
              class="delete-button-icon"
            />
            Delete
          </el-button>

          <el-button
            class="cancel-interaction-tooltip"
            @click="dialogVisible = false"
          >
            Cancel
          </el-button>
        </span>
      </template>
    </el-dialog>

    <!-- Replay Table Ends -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page.sync="page"
            :page-sizes="[10, 50, 100, 200, 300, 400]"
            :page-size="records"
            layout="prev, pager, next, sizes"
            :total="replayData?.totalRecords ?? 0"
          >
          </el-pagination>
        </div>
      </el-row>
    </el-col>
  </div>
</template>

<script>
import ImgSvg from "./SvgImg.vue";
import WhiteLoaderIcon from "~/components/svgs/WhiteLoaderIcon";

export default {
  props: {
    startDate: {
      type: String,
      required: true,
    },
    endDate: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      page: 1,
      records: 10,
      isRotateClassApply: "",
      dialogVisible: false,
    };
  },
  mounted() {
    this.getReplayDataByDate();
  },
  watch: {
    startDate(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.getReplayDataByDate();
      }
    },
    endDate(newVal, oldVal) {
      if (newVal !== oldVal) {
        this.getReplayDataByDate();
      }
    },
  },
  computed: {
    replayData() {
      return this.$store.getters["replay/getReplayData"];
    },
    isLoading() {
      return this.$store.getters["replay/getIsLoading"];
    },
  },
  methods: {
    booleanFormatter(row, column, value, index) {
      return value ? "True" : "False";
    },
    handleSizeChange(newSize) {
      this.page = 1;
      this.records = newSize;
      this.getReplayDataByDate();
    },
    handleCurrentChange(newPage) {
      this.page = newPage;
      this.getReplayDataByDate();
    },
    getReplayDataByDate() {
      this.$store.dispatch("replay/getReplayData", {
        startDate: this.startDate,
        endDate: this.endDate,
        page: this.page,
        records: this.records,
      });
    },
  },
  components: {
    ImgSvg,
    WhiteLoaderIcon,
  },
};
</script>
<style scoped>
.selectable {
  user-select: text !important;
}

.el-table .cell .el-table-column {
  user-select: text !important;
}

.el-button,
a {
  user-select: none;
}

.el-table .cell .selectable {
  user-select: text !important;
}

.history-table th.el-table_1_column_11.is-leaf.el-table__cell .cell {
  visibility: visible;
}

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
}
.rotate-arrow-accending {
  transform: rotate(0deg);
}
.rotate-arrow-decending {
  transform: rotate(180deg);
}
.history-table th.el-table_1_column_11.is-leaf.el-table__cell .cell {
  visibility: hidden;
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}
</style>
