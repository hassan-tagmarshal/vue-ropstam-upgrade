<template>
  <div class="history-table interaction-table">
    <!-- Player-Report Table Starts -->
    <div>
      <!-- {{ tableData }} -->
      <p class="player-title-table">Player Report</p>

      <!-- <div class="table-overlay" v-if="isLoading">
        <div class="center-overlay">
          <WhiteLoaderIcon class="" />
        </div>
      </div> -->
      <div class="table-container">

      <el-table 
        v-loading="isLoading"
        element-loading-background="rgba(0, 0, 0, 0.8)" 
        :data="tableData" :default-sort="{ prop: 'tag', order: 'descending' }" style="width: 100%"
       stripe @sort-change="handleSortChange">
        <!-- Before @sort-change the below code was being used -->
        <!-- @header-click="handleSortChange" -->
        <el-table-column prop="name" :fixed="isLaptop ? 'left' : null" sortable="custom" label="First Name" :min-width="110"
          :sort-orders="['descending', 'ascending']" :formatter="formatFirstName">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'name'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="surname" :fixed="isLaptop ? 'left' : null" sortable="custom" label="Last Name" :min-width="150"
          :sort-orders="['descending', 'ascending']" :formatter="formatLastName">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'surname'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="roundsTracked" sortable="custom" label="Rounds Tracked" :min-width="140"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'roundsTracked'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="lastRound" sortable="custom" label="Last Round" :min-width="120"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'lastRound'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="roundTimeAvg" sortable="custom" label="Average Round Time" :min-width="170"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'roundTimeAvg'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="interventions" sortable="custom" label="Interventions" :min-width="125"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'interventions'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="checkIns" sortable="custom" label="Check-Ins" :min-width="105"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'checkIns'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="problemGroups" sortable="custom" label="Problem Groups" :min-width="145"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'problemGroups'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="problemGroupsPerc" sortable="custom" label="problemGroup" :min-width="130"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <div class="percentage-play-main">
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'problemGroupsPerc'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" />
              <div class="percentage-play-slot">
                <span class="top-heading">%Rounds</span>
                <span>{{ scope.column.label }} </span>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="onPaceGroups" sortable="custom" label="On Pace Groups" :min-width="145"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'onPaceGroups'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="onPaceGroupsPerc" sortable="custom" label="On Pace Groups" :min-width="145"
        :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <div class="percentage-play-main">
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'onPaceGroupsPerc'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" />
              <div class="percentage-play-slot">
                <span class="top-heading">%Rounds</span>
                <span>{{ scope.column.label }} </span>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="slowGroups" sortable="custom" label="Slow Groups" :min-width="120"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'slowGroups'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="slowGroupsPerc" sortable="custom" label="Slow Groups" :min-width="120"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <div class="percentage-play-main">
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'slowGroupsPerc'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" />
              <div class="percentage-play-slot">
                <span class="top-heading">%Rounds</span>
                <span>{{ scope.column.label }} </span>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="delayedGroups" sortable="custom" label="Delayed Groups" :min-width="140"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'delayedGroups'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="delayedGroupsPerc" sortable="custom" label="Delayed Groups" :min-width="140"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <div class="percentage-play-main">
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'delayedGroupsPerc'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" />
              <div class="percentage-play-slot">
                <span class="top-heading">%Rounds</span>
                <span>{{ scope.column.label }} </span>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column prop="delayerGroups" sortable="custom" label="Delayer rounds" :min-width="140"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <span class="main-tap">{{ scope.column.label }}
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'delayerGroups'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" /></span>
          </template>
        </el-table-column>

        <el-table-column prop="delayerGroupsPerc" sortable="custom" label=" Delayer rounds" :min-width="140"
          :sort-orders="['descending', 'ascending']">
          <template slot="header" slot-scope="scope">
            <div class="percentage-play-main">
              <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="" :class="[
        isRotateClassApply == 'delayerGroupsPerc'
          ? 'rotate-arrow-decending'
          : 'rotate-arrow-accending',
      ]" />
              <div class="percentage-play-slot">
                <span class="top-heading">%Rounds</span>
                <span>{{ scope.column.label }} </span>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="Delete" :sort-orders="['descending', 'ascending']">
          <template slot-scope="scope">
            <img src="~@/assests/icons/delete-icon.svg" alt="Delete" @click="openDeleteConfirmation(scope.row.id)" class="delete-icon m-0" />
          </template>
        </el-table-column>
        <el-table-column label="View" :fixed="isLaptop ? 'right' : null" width="90" cell-class-name="view-col"
          :sort-orders="['descending', 'ascending']">
          <template slot-scope="scope" >
            <el-button type="text" size="small" class="interaction-round">
              <NuxtLink :to="{
                path: '/player-profile/' + scope.row.id,
                query: {
                  name: scope.row.name || '',
                  surname: scope.row.surname || ''
                }
              }" target="_blank">View</NuxtLink>
            </el-button>
          </template>
        </el-table-column>

        <!-- Define other columns similarly -->
      </el-table>
      </div>
      <el-dialog title="Delete Confirmation" :visible.sync="deleteDialogVisible" width="30%"
        @close="resetDeleteConfirmation" class="delete-box-player">
        <span class="delete-confirm-text">Are you sure you want to delete this Player?</span>
        <span slot="footer" class="dialog-footer">
          <el-button type="success" @click="confirmDelete" class="player-delete-btn">
            <span class="delete-text-wrap">
              <img :src="require('@/assests/icons/delete-icon.svg')" alt="delete Icon" class="player-delete-icon" />
              Delete
            </span>
          </el-button>

          <span class="cancel-btn-wrap" @click="resetDeleteConfirmation">
            Cancel
          </span>
        </span>
      </el-dialog>
    </div>

    <!-- Pagination -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination 
          ref="customeSelector" 
          class="history-table" 
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange" 
          :pager-count="4" 
          v-model="currentPage"
          :page-sizes="[10, 50, 100, 200, 300, 400]" 
          :page-size="pageSize" 
          layout=" prev, pager, next, sizes"
          :total="totalSize">
          </el-pagination>
        </div>
      </el-row>
    </el-col>
  </div>
</template>

<script>
import { debounce } from 'lodash'
import WhiteLoaderIcon from '~/components/svgs/WhiteLoaderIcon'
export default {
  props: {
    reportData: Object,
    searchOption: String,
  },
  components: {
    WhiteLoaderIcon,
  },
  watch: {
    reportData: {
      deep: true,
      handler(newValue, oldValue) {
        // alert('received')
        this.getPlayerReports()
      },
    },
    searchOption: function (newSearchOption) {
      this.performSearch()
    },
  },
  data() {
    return {
      sortColumn: {
        prop: 'name',
        order: 'asc',
      },
      currentPage: 1,
      pageSize: 10,
      totalSize: 0,
      customeSelector: '',
      deleteDialogVisible: false,
      deleteRow: null,
      isLaptop: false,
      isRotateClassApply: "",
      tableData: [],
      isLoading: true,
    };
  },
  mounted() {
    this.checkDeviceWidth();
    window.addEventListener("resize", this.checkDeviceWidth);
    this.getPlayerReports()
    this.pagintionDropdown()// To Remove /pages from the pagination
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.checkDeviceWidth);
  },
  computed: {
  },
  methods: {
    async getPlayerReports() {
      let order = ''
      if (this.sortColumn.order === 'ascending' || this.sortColumn.order == 'asc') {
        order = 'asc'
      } else if (this.sortColumn.order === 'descending' || this.sortColumn.order == 'desc') {
        order = 'desc'
      }
      let prop = this.sortColumn.prop
      let sorted = encodeURIComponent(prop) + ' ' + encodeURIComponent(order)
      try {
        let startDate = "";
        let endDate = "";
        if (this.reportData && this.reportData.startDate && this.reportData.endDate) {
          startDate = this.reportData.startDate;
          endDate = this.reportData.endDate;
        } 
        else {
          // Get the today date
          const today = new Date().toISOString().split("T")[0];
          // Get the date from one month ago
          const oneMonthAgoDate = new Date();
          oneMonthAgoDate.setMonth(oneMonthAgoDate.getMonth() - 1);

          startDate = oneMonthAgoDate.toISOString().split('T')[0];
          endDate = today;
          //  startDate = '2024-01-04';
          // endDate = '2024-01-31';
        }
        this.isLoading = true
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/playerreport/${startDate}/${endDate}`;
        const params = { page: this.currentPage.toString(), records: this.pageSize.toString(), sort: sorted, searchString:this.searchOption };
        const response = await this.$axios.$get(url, { params });
        this.tableData = response.reports;
        this.$emit('setCsvData', this.tableData)
        this.isLoading = false
        // console.log('tableData', this.tableData)
        this.totalSize = response.totalRecords;
      } catch (error) {
        console.error('Error fetching player reports: ', error);
        this.isLoading = false
      }
    },

    openDeleteConfirmation(row) {
      this.deleteRow = row;
      this.deleteDialogVisible = true;
    },
    resetDeleteConfirmation() {
      this.deleteDialogVisible = false;
      this.deleteRow = null;
    },
    async confirmDelete() {
      let id = ''
      id = this.deleteRow
      // alert(id)
      // return
      try {
        await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/players/${id}`)      
        this.$vToastify.success('Player Deleted')
        this.getPlayerReports()
      } catch (error) { 
        this.$vToastify.error('Error Deleting')
      }
      finally{
        this.deleteDialogVisible = false;
      }
    },
    checkDeviceWidth() {
      this.isLaptop = window.innerWidth >= 1024; // Adjust the breakpoint according to your needs
    },
    //---------------SEARCH REPORT------------------
    performSearch() {
      this.debouncedSearch()
    },
    debouncedSearch: debounce(function () {
      this.currentPage = 1
      this.getPlayerReports()
    }, 800),
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.currentPage = newPage
      this.getPlayerReports()
    },
    async handleSortChange(obj) {
      // this.isRotateClassApply = obj.order == 'ascending' ? obj.property : ''
      // this.sortColumn.prop = obj.property
      this.isRotateClassApply = obj.order == 'descending' ? obj.prop : ''
      this.sortColumn.prop = obj.prop
      this.sortColumn.order = obj.order
      await this.getPlayerReports()
    },
    handleSizeChange(newPageSize) {
      this.pageSize = newPageSize
      this.currentPage = 1
      this.pagintionDropdown()
      this.getPlayerReports()
    },
    //--------------PAGINATION DROPDOWN------------------
    pagintionDropdown() {
      this.$nextTick(() => {
        this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`
        document.querySelectorAll('.el-select-dropdown__item').forEach((cur) => {
          if (cur.childNodes[0].innerHTML != undefined) {
            cur.childNodes[0].innerHTML = cur.childNodes[0].innerHTML.split('/')[0]
          }
        })
      })
    },
    formatFirstName(row) {
      const name = row.name;
      return (name && name.trim() !== '') ? name : '-';
    },
    formatLastName(row) {
      const surname = row.surname;
      const displayValue = (surname && surname.trim() !== '') ? surname : '-';
      return (
        <el-tooltip class="item" effect="light" content={displayValue} placement="top">
          <span>{displayValue}</span>
        </el-tooltip>
      );
    }
  },
};
</script>

<style scoped>
.table-container {
    padding-right: 4px;
    max-width: 100%;
    /* overflow-x: auto !important; */
    /* height: 400px !important; */
    border-radius: 4px !important;
}

::v-deep .el-table__body-wrapper.is-scrolling-none {
    overflow: auto !important;
}

.table-container::-webkit-scrollbar {
    width: 5px;
    height: 9px;
}
.table-overlay {
  border-radius: 20px;
  position: absolute;
  top: auto;
  left: 0;
  width: 94%;
  margin-left: 5%;
  height: 65%;
  background: rgb(8 8 8 / 89%); /* overlay color */
  z-index: 5; /* make sure the overlay is on top */
}
.center-overlay {
  position: absolute;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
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

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell {
  border-left: none !important;
  padding: 0px !important;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 500;
  font-size: 14px;
  padding-bottom: 10px !important;
  color: #ffffff;
}

::v-deep .el-table th.el-table__cell .cell {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 500;
}

::v-deep .el-table td.el-table_1_column_18.el-table__cell{
text-align: center !important;
cursor: pointer;
}

::v-deep .el-table th.el-table__cell.is-leaf .cell {
  border-left: 0.5px solid #4a4a4a !important;
  display: flex;
  justify-content: space-between;
  height: 45px !important;
  align-content: center;
  align-items: center;
  padding-bottom: 10px !important;
}

::v-deep .el-table th.el-table__cell.is-leaf .cell span {
  width: 100%;
  display: flex;
  justify-content: space-between;
  /* align-items: center; */
}

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell span img {
  position: absolute;
  top: 14px;
  left: 85px;
}

::v-deep .cell{
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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
  right: -10px !important;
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
  border-bottom: 0.5px solid #4A4A4A;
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
  color: var(--Tag-Green, #89BF40);
  text-align: center;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  margin-left: 20px;
  cursor: pointer;
}

::v-deep .el-table td.el-table__cell{
    text-align: center !important;
}

/* Vertical Scrollbar */
::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
  width: 8px !important;
  /* height: 3px !important; */
}

/* Move only tbody View cell (not header cell) so that horizontal scrollbar could be seen */
::v-deep .el-table .el-table__row td:last-child {
    right: 8px;
}

.delete-icon{
  cursor: pointer !important;
}
</style>
