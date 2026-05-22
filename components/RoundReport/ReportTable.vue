<template>
  <div class="report-table">    
    <!-- Report Table Starts -->
    <!-- <div class="table-overlay" v-if="isLoading">
      <div class="center-overlay">
        <WhiteLoaderIcon class="" />
      </div>
    </div> -->
    <el-table 
      v-loading="isLoading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :data="formattedRoundReportData" style="width: 100%" max-height="400px" stripe >
      
      <el-table-column prop="tag" label="Tag" sortable :sort-orders="['ascending', 'descending']" width="80px"  class="tag-fixed-column text-center">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'tag' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />

          </div>
          
        </template>
        <template slot-scope="scope">
          <div class="tag-value">{{ scope.row.tag }}</div>
        </template>
      </el-table-column>

      <el-table-column prop="date"  label="Date" width="110px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
          <img  ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'date' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
      </el-table-column>

      <el-table-column prop="start"  label="Start Time" width="120px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope" >
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
          <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'start' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
      </el-table-column>
      <el-table-column prop="end"  label="End Time" width="120px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope" >
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
          <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'start' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
      </el-table-column>
      <el-table-column prop="holeNumber"  label="Tee" width="130px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
          <img  ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'holeNumber' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="isNineHole"  label="9/18 Holes" width="130px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
          <img  ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'isNineHole' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="isPrimary"  label="Primary/Secondary" width="190px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div  @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
          <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'isPrimary' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
      </el-table-column>
      <el-table-column prop="status"  label="Status" width="110px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }}</span>
          <img  ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'status' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
      </el-table-column>
      <el-table-column prop="time"  label="Round Time" width="130px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }} </span>
          <img  ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'time' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
      </el-table-column>
      <!-- Dynamic columns based on data -->
      <el-table-column v-for="column in dynamicColumns" :key="column.prop" :prop="column.prop"  :label="column.label" width="260px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }}</span>
          <img  ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == column.prop ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
      </el-table-column>

      <el-table-column v-for="field in customFields" :key="field" :label="field" :prop="field"  width="260px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <div @click="callSorting(scope.column)" style="cursor: pointer;">
            <span>{{ scope.column.label }}</span>
          <img ref="rowRef"  src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply === field ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
          </div>
          
        </template>
        <template slot-scope="scope">
          <div v-for="(field, index) in scope.row.dataDirectoryFields" :key="index">
            {{ scope.column.label === field.key ? field.value : '' }}
          </div>
        </template>
      </el-table-column>
      <el-table-column label="View" width="90" :sort-orders="['ascending', 'descending']">
        <template slot-scope="scope">
          <el-button type="text" size="small" class="interaction-round"><NuxtLink :to="'/trackmap/' + scope.row.id" target="_blank">View</NuxtLink> </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- Report Table Ends -->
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
import { ElButton, ElDialog } from 'element-ui'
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
        this.getReportByDate()
      },
    },
    formattedRoundReportData: {
      immediate: true,
      handler(newFormattedData, oldFormattedData) {
        this.$emit('formatted-data', newFormattedData)
      },
    },
    searchOption: function (newSearchOption) {
      this.performSearch()
    },
  },
  mounted() {
    this.pagintionDropdown()
    this.getReportByDate()
  },
  computed: {
    roundReportData() {
      return this.reportData ? this.reportData : []
    },
    formattedRoundReportData() {
      return this.roundReportData.map((record) => {
        record.holeNumber = record.holeNumber
        return record
      })
    },
    dynamicColumns() {
      const columnLabels = {}

      const columnsSetPlayers = new Set();
      const columnsSetCaddies = new Set();

      this.roundReportData.forEach((round) => {
        if (round.players) {
          round.players.forEach((player, index) => {
            const prop = `players[${index}].player`
            columnsSetPlayers.add(prop)
            columnLabels[prop] = `Player ${index + 1}`
          })
        }
        if (round.caddies) {
          round.caddies.forEach((caddie, index) => {
            const prop = `caddies[${index}].caddie`
            columnsSetCaddies.add(prop)
            columnLabels[prop] = `Caddie ${index + 1}`
          })
        }
      })

      const columnsSet = new Set([...columnsSetPlayers, ...columnsSetCaddies]);

      // Convert the Set back to an array for rendering, adding labels
      return Array.from(columnsSet).map((prop) => {
        return {
          prop,
          label: columnLabels[prop] || 'Unknown',
        }
      })
    },
    customFields() {
      const customFields = new Set()
      this.roundReportData.forEach((round) => {
        if (round.dataDirectoryFields) {
          round.dataDirectoryFields.forEach((field) => {
            if (field.value) {
              customFields.add(field.key)
            }
          })
        }
      })
      return Array.from(customFields)
    },
  },
  data() {
    return {
      sortColumn: {
        prop: '',
        order: '',
      },
      currentPage: 1,
      pageSize: 10,
      totalSize: 0,
      roundReportData: [],
      customeSelector: '',
      dialogVisible: false,
      deleteIndex: null,
      deleteRow: null,
      isRotateClassApply: '',
      isLoading: true,
    }
  },
  methods: {
   async callSorting(scope){
    if(scope.order == 'descending' || scope.order == '' ){
        this.sortColumn.order = this.sortColumn.order === 'desc' ? 'asc' : 'asc';
        this.isRotateClassApply = this.sortColumn.order == 'asc' ? scope.property : '';
        if(scope.property.includes("player")){
           this.sortColumn.prop = 'date';
        }else{
           this.sortColumn.prop = scope.property;
        }
        await this.getReportByDate('asc');
        this.firstSortClick = false;
    }else{
        this.sortColumn.order = this.sortColumn.order === 'asc' ? 'desc' : 'desc';
        this.isRotateClassApply = this.sortColumn.order == 'asc' ? scope.property : ''
        if(scope.property.includes("player")){
           this.sortColumn.prop = 'date';
        }else{
           this.sortColumn.prop = scope.property;
        }
        await this.getReportByDate('desc');
        this.firstSortClick = true;
    } 
    },
    //----------------------GET DATA BY DATES----------------------
    async getReportByDate(sortOrder) {
      let order = ''
      if (this.sortColumn.order === 'ascending' || this.sortColumn.order == 'asc') {
        order = 'asc'
      } else if (this.sortColumn.order === 'descending' || this.sortColumn.order == 'desc') {
        order = 'desc'
      }
      // Adjust sortColumn.prop 
      let prop = this.sortColumn.prop
      console.log('sort', prop)
      if (prop === 'start') {
        prop = 'startTime'
      } else if (prop === 'isPrimary') {
        prop = 'primary'
      }
      if(this.sortColumn.prop){
        var sorted = prop + '+' + order
      }else{
         sorted = 'date+asc';
      }
      if (!this.reportData) return
      this.isLoading = true;
      const today = new Date().toISOString()
      const formattedDate = today.split('T')[0]
      const queryParams = new URLSearchParams({
        startDate: this.reportData.startDate || formattedDate,
        endDate: this.reportData.endDate || formattedDate,
        page: this.currentPage.toString(),
        records: this.pageSize.toString(),
        sort: sorted,
        searchString: this.searchOption,
      })
      try {
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/roundreport/getRoundReportByDate?${queryParams.toString()}`)

        this.roundReportData = response.rounds
        this.isLoading = false
        this.totalSize = response.total
        this.$emit('round-report-data', this.roundReportData)
      } catch (err) {
        if (err.response && err.response.status === 404) {
          this.roundReportData = []
          this.isLoading = false
        } else {
          console.error('Error:', err.message)
        }
      }
    },
    //---------------SEARCH REPORT------------------
    performSearch() {
      this.debouncedSearch()
    },
    debouncedSearch: debounce(function () {
      this.currentPage = 1
      this.getReportByDate(this.searchOption)
    }, 800),
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.currentPage = newPage
      this.getReportByDate()
    },
    async handleSortChange(obj) {
      this.isRotateClassApply = obj.order == 'ascending' ? obj.property : ''
      this.sortColumn.prop = obj.property
      this.sortColumn.order = obj.order
      await this.getReportByDate(obj.order)
    },
    handleSizeChange(newPageSize) {
      this.pageSize = newPageSize
      this.currentPage = 1
      this.pagintionDropdown()
      this.getReportByDate()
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
    handleClose(done) {
      this.$confirm('Are you sure to close this dialog?')
        .then(() => {
          done()
        })
        .catch(() => {})
    },
  },
  components: {
    WhiteLoaderIcon,
  },
}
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
  z-index: 2; /* make sure the overlay is on top */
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

/* Change the color of the placeholder text */
.el-input__inner::placeholder {
  color: red;
}
.report-table .el-button,
.el-button:hover,
.el-button:focus {
  background-color: #6d6d6d;
  color: #ffffff;

  border: 0px;
  /* border: none !important; */
  font-weight: 400;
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
.fixed-column-history .btn {
  background-color: transparent !important;
}

:v-deep .el-table .el-table_1_column_10 .cell {
  white-space: nowrap !important;
  width: 50px !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  border: 1px solid #000000 !important;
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
/* ::v-deep .el-table__body-wrapper.is-scrolling-none::-webkit-scrollbar {
  width: 4px !important;
} */





::v-deep .el-table__body-wrapper{
  overflow: scroll !important;
}
.table-container::-webkit-scrollbar {
  width: 5px;
  height: 9px;
}
::v-deep .el-table thead.is-group th.el-table__cell {
  background: #222222;
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 700;
  font-size: 16px;

  color: #ffffff;
}
::v-deep .el-table__fixed-right {
  right: 0px !important;
  top: 0px !important;
  margin-bottom: 7px !important;
}

::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
  width: 8px !important;
  height: 12px !important;
 
}
::v-deep .el-table--border th.el-table__cell,
.el-table__fixed-right-patch {
  border-bottom: 0.5px solid #4a4a4a;
  border-right: none;
}
.el-table--border,
.el-table--group {
  border: none;
}
</style>
