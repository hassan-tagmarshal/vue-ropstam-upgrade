<template>
  <div class="golf-genius-table" style="position: relative">
    <div v-if="isLoading" class="loading-overlay">
      <WhiteLoaderIcon />
    </div>

    <div class="table-wrapper time-schedule-wrap order-status">
      <div class="kitchen header-text">
        <p style="font-weight: 700">Events</p>
        <div
          class="d-flex"
          style="justify-content: center; align-items: baseline; gap: 5px"
        ></div>
      </div>
    </div>

    <div class="table-wrapper">
      <div>
        <el-table
          :data="eventsData"
          style="width: 100%"
          stripe
          @sort-change="handleSortChange"
        >
          <el-table-column
            v-for="field in fields"
            :key="field.key"
            :prop="field.key"
            :label="field.label"
            :width="field.width"
            sortable
            :sort-orders="['ascending', 'descending']"
          >
            <template slot="header" slot-scope="scope">
              <span>
                {{ scope.column.label }}
                <img
                  ref="rowRef"
                  src="~@/assests/icons/arrow-interactions.svg"
                  alt=""
                  class="margin-left-arrow"
                  :class="[
                    isRotateClassApply === field.key
                      ? 'rotate-arrow-accending'
                      : 'rotate-arrow-decending',
                  ]"
                />
              </span>
            </template>
          </el-table-column>

          <el-table-column :fixed="isFixed ? 'right' : false" label="View" width="120">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="small"
                class="interaction-round"
                target="_blank"
              >
                <NuxtLink
                  :to="{
                    path: '/golf-genius-rounds/' + scope.row.id,
                    query: {
                      eventName: scope.row.name,
                    },
                  }"
                  target="_blank"
                  >View Rounds</NuxtLink>
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <el-pagination
      :current-page="currentPage"
      :total="totalRecords"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
      :pager-count="4"
      :page-sizes="[10, 50, 100, 200, 300, 400]"
      layout="prev, pager, next, sizes"
      :page-size="pageSize"
    >
    </el-pagination>
  </div>
</template>

<script>
import WhiteLoaderIcon from "~/components/svgs/WhiteLoaderIcon.vue";

export default {
  components: {
    WhiteLoaderIcon,
  },
  props: {
    eventsData: Array,
    currentPage: {
      type: Number,
      default: 1,
    },
    pageSize: {
      type: Number,
      default: 10,
    },
    totalRecords: {
      type: Number,
      default: 0,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      isRotateClassApply: "",
      fields: [
        { key: "startDate", label: "Start Date", width: "150" },
        { key: "endDate", label: "End Date", width: "150" },
        { key: "name", label: "Event Name", width: "200" },
        { key: "category", label: "Category", width: "250" },
        { key: "season.name", label: "Season", width: "100" },
      ],
      isFixed: window.innerWidth < 1000,
    };
  },
  mounted() {
    window.addEventListener('resize', this.handleResize)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    viewRounds(eventId) {
      this.$emit("view-rounds", eventId);
    },
    handleCurrentChange(newPage) {
      this.$emit("page-changed", newPage);
    },
    handleSortChange({ column, prop, order }) {
      this.isRotateClassApply = order === "ascending" ? prop : "";
      const sortString = order
        ? `${prop} ${order === "ascending" ? "asc" : "desc"}`
        : "";
      this.$emit("sort-changed", sortString);
    },
    handleSizeChange(newSize) {
      this.$emit("page-size-changed", newSize);
    },
    handleResize() {
      this.isFixed = window.innerWidth < 1000
    },
  },
};
</script>

<style scoped>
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
.rotate-arrow-accending {
  transform: rotate(0deg);
}
.rotate-arrow-decending {
  transform: rotate(180deg);
}
.history-table th.el-table_1_column_11.is-leaf.el-table__cell .cell {
  visibility: hidden;
}

.order-status {
  background-color: #222;
  padding-inline: 15px;
  padding-top: 10px;
  border-radius: 10px 10px 0px 0px !important;
}

.order-status .header-text {
  display: flex;
  justify-content: space-between;
  color: white;
}

@media only screen and (max-width: 991px) and (min-width: 350px) {
  .max-height-timeschedule,
  ::v-deep .el-table__body-wrapper,
  .table-wrapper {
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}

.el-table {
  border-radius: 0px !important;
  padding: 0px 7px 0px 7px;
}
</style>
