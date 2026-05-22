<template>
    <div class="history-table interaction-table">
        <!-- Player-Report Table Starts -->
        <div>
            <!-- {{ tableData }}  -->
            <p class="player-title-table">Caddie Report</p>
            <!-- <div class="table-overlay" v-if="isLoading">
                <div class="center-overlay">
                <WhiteLoaderIcon class="" />
                </div>
            </div> -->

            <el-table 
            v-loading="isLoading"
            element-loading-background="rgba(0, 0, 0, 0.8)" 
            :data="tableData" :default-sort="{ prop: 'tag', order: 'descending' }" style="width: 100%"
                max-height="500" stripe @sort-change="handleSortChange">
                <el-table-column prop="name" :fixed="isLaptop ? 'left' : null" sortable label="First Name"
                    width="120px" :sort-orders="['ascending', 'descending']">
                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'name'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="surname" :fixed="isLaptop ? 'left' : null" sortable label="Last Name"
                    width="120px" :sort-orders="['ascending', 'descending']" :formatter="formatLastName">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'surname'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="roundsTracked" sortable label="Rounds Tracked" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'roundsTracked'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <!-- <el-table-column prop="lastRound" sortable label="Last Round" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'lastRound'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column> -->

                <el-table-column prop="roundTimeAvg" sortable label="Average Round Time" width="200px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'roundTimeAvg'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>


                <el-table-column prop="problemGroups" sortable label="Problem Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'problemGroups'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="problemGroupsPerc" sortable label="problemGroup" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <div class="percentage-play-main">
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'problemGroupsPerc'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" />
                            <div class="percentage-play-slot">
                                <span class="top-heading">%Rounds</span>
                                <span>{{ scope.column.label }} </span>
                            </div>
                        </div>
                    </template>
                </el-table-column>

                <el-table-column prop="onPaceGroups" sortable label="On Pace Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'onPaceGroups'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="onPaceGroupsPerc" sortable label="On Pace Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <div class="percentage-play-main">
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'onPaceGroupsPerc'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" />
                            <div class="percentage-play-slot">
                                <span class="top-heading">%Rounds</span>
                                <span>{{ scope.column.label }} </span>
                            </div>
                        </div>
                    </template>
                </el-table-column>

                <el-table-column prop="slowGroups" sortable label="Slow Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'slowGroups'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="slowGroupsPerc" sortable label="Slow Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <div class="percentage-play-main">
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'slowGroupsPerc'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" />
                            <div class="percentage-play-slot">
                                <span class="top-heading">%Rounds</span>
                                <span>{{ scope.column.label }} </span>
                            </div>
                        </div>
                    </template>
                </el-table-column>

                <el-table-column prop="delayedGroups" sortable label="Delayed Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'delayedGroups'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="delayedGroupsPerc" sortable label="Delayed Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <div class="percentage-play-main">
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'delayedGroupsPerc'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" />
                            <div class="percentage-play-slot">
                                <span class="top-heading">%Rounds</span>
                                <span>{{ scope.column.label }} </span>
                            </div>
                        </div>
                    </template>
                </el-table-column>


                <el-table-column prop="interventions" sortable label="Interventions" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'interventions'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="checkIns" sortable label="Check-Ins" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'checkIns'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="onPaceGroups" sortable label="On Pace Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'onPaceGroups'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="onPaceGroupsPerc" sortable label="On Pace Groups" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <div class="percentage-play-main">
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'onPaceGroupsPerc'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" />
                            <div class="percentage-play-slot">
                                <span class="top-heading">%Rounds</span>
                                <span>{{ scope.column.label }} </span>
                            </div>
                        </div>
                    </template>
                </el-table-column>


                <el-table-column prop="delayerGroups" sortable label="Delayer rounds" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <span class="main-tap">{{ scope.column.label }}
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'delayerGroups'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="delayerGroupsPerc" sortable label=" Delayer rounds" width="160px"
                    :sort-orders="['ascending', 'descending']">

                    <template slot="header" slot-scope="scope">
                        <div class="percentage-play-main">
                            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                class="margin-left-arrow" :class="[
                isRotateClassApply == 'delayerGroupsPerc'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
            ]" />
                            <div class="percentage-play-slot">
                                <span class="top-heading">%Rounds</span>
                                <span>{{ scope.column.label }} </span>
                            </div>
                        </div>
                    </template>
                </el-table-column>

                <!-- <el-table-column label="Delete" :sort-orders="['ascending', 'descending']">
          <template slot-scope="scope">
            <img src="~@/assests/icons/delete-icon.svg" alt="Delete" @click="openDeleteConfirmation(scope.row)" />
          </template>
        </el-table-column> -->
        <el-table-column label="View" :fixed="isLaptop ? 'right' : null" width="90"
          :sort-orders="['ascending', 'descending']">
          <template slot-scope="scope">
            <el-button type="text" size="small" class="interaction-round">
              <NuxtLink :to="{
                path: '/caddie-profile/' + scope.row.id,
                query: {
                  name: scope.row.name,
                  surname: scope.row.surname
                }
              }" target="_blank">View</NuxtLink>
            </el-button>
          </template>
        </el-table-column>

                <!-- Define other columns similarly -->
            </el-table>


        </div>

        <!-- Pagination -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination ref="customeSelector" class="history-table" @size-change="handleSizeChange"
            @current-change="handleCurrentChange" :pager-count="4" v-model="currentPage"
            :page-sizes="[10, 50, 100, 200, 300, 400]" :page-size="pageSize" layout=" prev, pager, next, sizes"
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
  watch: {
    reportData: {
      deep: true,
      handler(newValue, oldValue) {
        // alert('received')
        this.getCaddieReports()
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

            isLaptop: false,
            isRotateClassApply: "",
            tableData: [],
            isLoading: true,
        };
    },
    mounted() {
        this.checkDeviceWidth();
        window.addEventListener("resize", this.checkDeviceWidth)
        this.getCaddieReports()
        this.pagintionDropdown()// To Remove /pages from the pagination
    },
    beforeDestroy() {
        window.removeEventListener("resize", this.checkDeviceWidth);
    },
    computed: {
        displayData() {
            const start = (this.page - 1) * this.pageSize;
            return this.tableData.slice(start, start + this.pageSize);
        },
    },
    methods: {
        async getCaddieReports() {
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
          endDate = today ;
        //   startDate = '2024-01-04';
        //   endDate = '2024-01-31';
        }
        this.isLoading = true
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/caddie/${startDate}/${endDate}`;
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

        checkDeviceWidth() {
            this.isLaptop = window.innerWidth >= 1024; // Adjust the breakpoint according to your needs
        },

        //---------------SEARCH REPORT------------------
    performSearch() {
      this.debouncedSearch()
    },
    debouncedSearch: debounce(function () {
        this.currentPage = 1
      this.getCaddieReports()
    }, 800),
        // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.currentPage = newPage
      this.getCaddieReports()
    },
    async handleSortChange(obj) {
      this.isRotateClassApply = obj.order == 'ascending' ? obj.property : ''
      this.sortColumn.prop = obj.property
      this.sortColumn.order = obj.order
      await this.getCaddieReports()
    },
    handleSizeChange(newPageSize) {
      this.pageSize = newPageSize
      this.currentPage = 1
      this.pagintionDropdown()
      this.getCaddieReports()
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

    formatLastName(row) {
      return (
        <el-tooltip class="item" effect="light" content={row.surname} placement="top">
          <span>{row.surname}</span>
        </el-tooltip>
      );
    }
    },
    components: {
        WhiteLoaderIcon
    },
};
</script>

<style scoped>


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
    width: 14px;
}

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell {
    border-left: none !important;
    padding: 0px !important;
    font-family: "Roboto";
    font-style: normal;
    font-weight: 500;
    font-size: 14px !important;
    padding-bottom: 10px !important;
    color: #ffffff;
}

::v-deep .el-table th.el-table__cell.is-leaf .cell {
    border-left: 0.5px solid #4a4a4a !important;
    display: flex;
    justify-content: space-between;
    height: 45px !important;
    align-content: center;
    align-items: center;
    padding-bottom: 10px !important;
    font-weight: 500;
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
::v-deep .el-table td.el-table_1_column_18.el-table__cell{
text-align: center !important;
cursor: pointer;
}

::v-deep .el-table td.el-table__cell{
    text-align: center !important;
}
</style>