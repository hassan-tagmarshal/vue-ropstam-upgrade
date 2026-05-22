<template>
  <div class="main-table-message-flow">
    <div class="table-messages-flow">
      <!-- Table with loading state, default sort, and various columns -->
      <el-table v-loading="isLoading" element-loading-background="rgba(0, 0, 0, 0.8)" :data="tableData"
        :default-sort="{ prop: 'tag', order: 'ascending' }" class="notifications-table" stripe max-height="550"
        :row-style="{ height: '54px' }" :cell-style="{ padding: '8px 0' }" :header-row-style="{ height: '48px' }"
        :header-cell-style="{ padding: '8px 0' }">

        <!-- Tag Column -->
        <el-table-column prop="tag" show-overflow-tooltip label="Tag" fixed="left" width="100px"
          :sort-orders="['ascending', 'descending']" sortable>

          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('tag')">
              {{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'tag' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']"
                :key="isRotateClassApply" />
            </span>
          </template>


          <template slot-scope="scope">
            <div class="tag-col">
              <!-- Tag with dynamic background color -->
              <div :class="scope.row.tag.isCart ? 'notification-tag-square' : 'notification-tag-circle'"
                :style="{ backgroundColor: scope.row.tag.color }">
                <p class="m-0">{{ scope.row.tag.number }}</p>
              </div>
            </div>
          </template>
        </el-table-column>

        <!-- Date Column -->
        <el-table-column prop="date" show-overflow-tooltip label="Date" width="180px"
          :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('date')">
              {{ scope.column.label }}
              <!-- Arrow for sorting indication -->
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'date' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']" />
            </span>
          </template>
          <template slot-scope="scope">
            <span>
              <!-- Date display -->
              <div class="notification-date-time">
                <p class="m-0">{{ scope.row.date }}</p>
              </div>
            </span>
          </template>
        </el-table-column>

        <!-- Tee Column -->
        <el-table-column prop="tee" show-overflow-tooltip label="Tee" width="100px"
          :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('tee')">
              {{ scope.column.label }}
              <!-- Arrow for sorting indication -->
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'tee' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']" />
            </span>
          </template>
        </el-table-column>

        <!-- Halfway Rating Column -->
        <el-table-column prop="halfway.rating" show-overflow-tooltip label="Halfway Rating" width="170px"
          :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('halfway.rating')">
              {{ scope.column.label }}
              <!-- Arrow for sorting indication -->
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'halfway.rating' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']" />
            </span>
          </template>
          <template slot-scope="scope">
            <span class="classification-col">
              <!-- Star rating component -->
              <star-rating  v-if="scope.row.halfway.rating !== null" :rating="scope.row.halfway.rating" :star-size="20"
                :show-rating="shouldShowRating(scope.row.halfway.rating)" :animate="true" :read-only="true"
                active-color="#FFD700"></star-rating>
            </span>
          </template>
        </el-table-column>

        <!-- Halfway Comment Column -->
        <el-table-column prop="halfway.comment" show-overflow-tooltip label="Halfway Comment" width="200px"
          class="direct-text" :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('halfway.comment')">
              {{ scope.column.label }}
              <!-- Arrow for sorting indication -->
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'halfway.comment' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']" />
            </span>
          </template>
        </el-table-column>

        <!-- End Round Rating Column -->
        <el-table-column prop="roundEnd.rating" show-overflow-tooltip label="End Round Rating" width="170px"
          :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('roundEnd.rating')">
              {{ scope.column.label }}
              <!-- Arrow for sorting indication -->
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'roundEnd.rating' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']" />
            </span>
          </template>
          <template slot-scope="scope">
            <span class="classification-col">
              <!-- Star rating component -->
              <star-rating v-if="scope.row.roundEnd.rating !== null" :rating="scope.row.roundEnd.rating" :star-size="20"
                :show-rating="shouldShowRating(scope.row.roundEnd.rating)" :animate="true" :read-only="true"
                active-color="#FFD700"></star-rating>
            </span>
          </template>
        </el-table-column>

        <!-- End Round Comment Column -->
        <el-table-column prop="roundEnd.comment" show-overflow-tooltip label="End Round Comment" width="200px"
          class="direct-text" :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('roundEnd.comment')">
              {{ scope.column.label }}
              <!-- Arrow for sorting indication -->
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'roundEnd.comment' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']" />
            </span>
          </template>
        </el-table-column>

        <!-- Waiver Signed Column -->
        <el-table-column prop="waiverSigned" show-overflow-tooltip label="Waiver Signed" width="130px"
          class="direct-text" :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass('waiverSigned')">
              {{ scope.column.label }}
              <!-- Arrow for sorting indication -->
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply === 'waiverSigned' ? 'rotate-arrow-ascending' : 'rotate-arrow-descending']" />
            </span>
          </template>
        </el-table-column>

        <!-- Dynamically generate table columns -->
        <el-table-column v-for="field in entryFields" :key="field.key" :prop="`dataEntryFields.${field.key}`"
          :label="field.label" show-overflow-tooltip width="130px" :sortable="['ascending', 'descending']" :class="entry-fields">

          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header" @click="toggleClass(field.key)">
              {{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="isRotateClassApply === field.key ? 'rotate-arrow-ascending' : 'rotate-arrow-descending'" />
            </span>
          </template>

          <template slot-scope="scope">
            <span>
              <!-- Date display -->
              <div class="data-entry-fields">
                <p class="m-0">{{ scope.row.dataEntryFields[field.key] }}</p>
              </div>
            </span>
          </template>

        </el-table-column>

        <!-- Action Column -->
        <el-table-column label="Action" width="110">
          <template slot-scope="scope">
            <span>
              <!-- Link to another page -->
              <NuxtLink :to="'/trackmap/' + scope.row.id" class="notification-ref" target="_blank">
                {{ scope.row.buttons || 'View' }}
              </NuxtLink>
            </span>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- Pagination -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">

          <el-pagination ref="customeSelector" class="history-table" layout="prev, pager, next,sizes"
            :total="totalRecords" :page-size="pageSize" :page-sizes="[10, 50, 100, 200, 300, 400]"
            @size-change="handleSizeChange($event, data)" :current-page.sync="currentPage"
            @current-change="handlePaginationChange">
          </el-pagination>

        </div>
      </el-row>
    </el-col>
  </div>
</template>

<script>
import StarRating from 'vue-star-rating';
import { mapGetters } from 'vuex'

export default {
  data() {
    return {
      currentPage: 1,
      pageSize: 10,
      isRotateClassApply: '',
      sortOrder: 'asc date', // Default sort order
      sorting: ''

    }
  },
  computed: {
    // Map getters from Vuex store
    ...mapGetters('playerExperience', ['tableData', 'fromDate', 'toDate', 'totalRecords', 'entryFields', 'isLoading']),

    dataEntryFields() {
      return [
        { label: 'Full Name', key: 'name' },
        { label: 'Contact Number', key: 'number' },
        { label: 'Email Address', key: 'EmailAddress' },

        // Add more fields as necessary or fetch from Vuex if needed
      ];
    }
  },
  watch: {
    pageSize(newVal) {
      this.$emit('update:pageSize', newVal);
    }
  },
  methods: {
    shouldShowRating(rating) {
      return rating !== null;
    },
    toggleClass(column) {
      if (this.isRotateClassApply === column) {
        this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
      } else {
        this.isRotateClassApply = column;
        this.sortOrder = 'asc';
      }
      const sortableColumns = ['tag', 'date', 'tee'];
      const sortParam = `${column} ${this.sortOrder}`;
      this.sorting = sortParam;
      if (!sortableColumns.includes(column)) {
        this.$vToastify.warning(`Column "${column}" is not sortable.`);
        return;
      }
      this.updateTableRecord(this.currentPage, this.pageSize);
    },
    async updateTableRecord(page = this.currentPage, pageSize = this.pageSize) {
      if (!this.fromDate || !this.toDate) {
        return;
      }
      await this.$store.dispatch('playerExperience/fetchTABLEDATA', {
        records: pageSize,
        page: page,
        from: this.fromDate,
        to: this.toDate,
        sort:this.sorting
      });
    },
    // Handle table size change
    handleSizeChange(val = 10) {
      this.pageSize = val;
      this.pagintionDropdown();
      this.updateTableRecord();
    },
    // Handle pagination dropdown update
    pagintionDropdown() {
      this.$nextTick(() => {
        this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`;
        document
          .querySelectorAll(".el-select-dropdown__item")
          .forEach((cur) => {
            if (cur.childNodes[0].innerHTML != undefined) {
              cur.childNodes[0].innerHTML =
                cur.childNodes[0].innerHTML.split("/")[0];
            }
          });
      });
    },
    // Handle pagination change
    handlePaginationChange(page) {
      this.updateTableRecord(page);
    },
  },
  components: {
    StarRating,
  },
}
</script>

<style scoped>
.notifications-table th.el-table__cell.is-leaf:first-child .cell {
  font-size: 14px !important;
}

::v-deep .vue-star-rating-rating-text {
  padding-top: 5px !important;
}

::v-deep .descending .margin-left-arrow {
  transform: rotate(180deg) !important;
}

::v-deep .el-table__fixed,
::v-deep .el-table__fixed-right {
  position: absolute !important;
  top: 0 !important;
  height: auto !important;
  box-shadow: none;
}

::v-deep .el-table__fixed-body-wrapper {
  position: absolute !important;
  top: 48px !important;
  bottom: 0 !important;
  overflow-y: hidden !important;
}

::v-deep .el-table__body-wrapper {
  position: relative !important;
  overflow-x: auto !important;
  overflow-y: auto !important;
}

::v-deep .el-table__row,
::v-deep .el-table__fixed .el-table__row {
  height: 54px !important;
  line-height: 54px !important;
}

::v-deep .el-table__fixed::before,
::v-deep .el-table__fixed-right::before {
  display: none;
}

::v-deep .el-table__fixed-header-wrapper {
  z-index: 2;
}

::v-deep .el-table--scrollable-x .el-table__body-wrapper {
  margin-bottom: 0 !important;
}

::v-deep .el-table__fixed {
  transform: translateZ(0);
  -webkit-transform: translateZ(0);
}

/* ::v-deep .el-table {
  border-bottom: 1px solid #EBEEF5;
} */

::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
  height: 8px;
  display: block;
}

::v-deep .el-table--scrollable-y .el-table__body-wrapper::-webkit-scrollbar {
  width: 12px;
  display: block;
}

::v-deep .el-table__body-wrapper::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::v-deep .el-table__body-wrapper::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 6px;
}

.notification-ref {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  text-decoration: none;
  color: #89bf40;
  background-color: transparent !important;
}

.notification-tag-square {
  background-color: rgb(137, 191, 64);
  color: white;
  width: 23.438px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid white;
}

.notification-tag-circle {
  background-color: rgb(137, 191, 64);
  color: white;
  width: 23.438px;
  height: 24px;
  display: flex;
  border-radius: 10px;
  justify-content: center;
  align-items: center;
  border: 1px solid white;
}

::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
  width: 4px !important;
}

::v-deep .is-scrolling-none::-webkit-scrollbar {
  width: 4px !important;
}
.alerts-table-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding-right: 0px;
  text-transform: math-auto;
  align-items: center;
  visibility: visible !important;
}

.margin-left-arrow {
  width: 10px !important;
  height: 23px !important;
}

::v-deep .table-messages-flow .el-table__cell .cell {
  text-overflow: ellipsis;
  overflow: hidden;
  cursor: pointer;
  text-align: initial;
  height: auto;
  white-space: nowrap;
}

::v-deep .el-pager li.active {
  background: #6D6D6D;
  border-radius: 5px;
}

::v-deep .el-table__body-wrapper {
  overflow-x: auto !important;
  overflow-y: auto !important;
}

::v-deep .el-table--scrollable-x .el-table__body-wrapper {
  overflow-x: auto !important;
}

.data-entry-fields{
    text-transform: lowercase !important;
}
</style>