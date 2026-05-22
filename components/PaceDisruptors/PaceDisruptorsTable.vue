<template>
  <div class="report-table">    
    <el-table 
      ref="table"
      v-loading="isLoading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :data="formattedPaceDisruptorsData" 
      style="width: 100%" 
      max-height="400px" 
      stripe >
      
      <el-table-column prop="tag" fixed="left" label="Tag" width="60px" sortable :sort-orders="['ascending', 'descending']">        
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
            <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg" 
              alt="" 
              class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'tag' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'tag' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending']" 
            />
          </span>
        </template>
        <template slot-scope="scope">
          <div class="tag-value" v-if="scope.row.tag">{{ scope.row.tag }}</div>
          <span v-else>-</span>
        </template>
      </el-table-column>
      
      <el-table-column prop="location" label="Disruptor Location" width="160px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
            <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg"
              alt="" class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'location' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'location' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending'
              ]" 
            />
          </span>
        </template>
        <template slot-scope="scope">
          <div class="location-value">{{ scope.row.location }}</div>
        </template>
      </el-table-column>

      <el-table-column prop="date" label="Date" width="100px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
          <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg"
              alt="" class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'date' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'date' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending'
              ]" 
            />
          </span>
        </template>
        <template slot-scope="scope">
          <span>{{ formatDate(scope.row.date) }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="hole" label="Start Hole" width="110px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
            <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg"
              alt="" class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'hole' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'hole' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending'
              ]" 
            />
          </span>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.hole }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="teetime" label="Tee Time" width="110px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
            <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg"
              alt="" class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'teetime' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'teetime' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending'
              ]" 
            />
          </span>
        </template>
      </el-table-column>

      <el-table-column prop="endtime" label="End Time" width="110px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.endtime || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="time" label="Time Of Disruptor" width="160px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
            <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg"
              alt="" class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'time' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'time' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending'
              ]" 
            />
          </span>
        </template>
        <template slot-scope="scope">
          <span class="time-value">{{ scope.row.time }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="interventions.timeOfFirst" label="Time Of First Intervention" width="210px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
            <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg"
              alt="" class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'interventions.timeOfFirst' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'interventions.timeOfFirst' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending'
              ]" 
            />
          </span>
        </template>
        <template slot-scope="scope">
          <span class="intervention-time-value">{{ scope.row.interventions?.timeOfFirst || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="interventions.user" label="Username" width="130px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} 
          <img 
              ref="rowRef" 
              src="~@/assests/icons/arrow-interactions.svg"
              alt="" class="margin-left-arrow" 
              :class="[
                isRotateClassApply === 'interventions.user' ? 'active-arrow' : 'inactive-arrow',
                isRotateClassApply === 'interventions.user' && sortColumn.order === 'desc' ? 'rotate-arrow-decending' : 'rotate-arrow-accending'
              ]" 
            />
          </span>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.interventions?.user || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="interventions.text1" label="Intervention 1" width="250px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.interventions?.text1 || '-' }}</span>
        </template>
      </el-table-column>
      
      <el-table-column prop="interventions.text2" label="Intervention 2" width="250px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.interventions?.text2 || '-' }}</span>
        </template>
      </el-table-column>
      
      <el-table-column prop="interventions.text3" label="Intervention 3" width="250px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.interventions?.text3 || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="disruptorAlert" label="Disruptor Alert" width="140px" sortable :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="callSorting(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'disruptorAlert' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.disruptorAlert || '-' }}</span>
        </template>
      </el-table-column>
      
      <el-table-column prop="recovery.time" label="Minutes to Recovery" width="170px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span>{{ scope.row.recovery?.time ?? scope.row.minutesToRecovery ?? '-' }}</span>
        </template>
      </el-table-column>
      
      <el-table-column prop="recovery.location" label="Recovery Location" width="150px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span :title="scope.row.recovery?.location || scope.row.recoveryLocation || '-'">{{ scope.row.recovery?.location || scope.row.recoveryLocation || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="showPlayer1Column" prop="player1" label="Player 1" width="150px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span class="playerNamePacedisruptor" :title="scope.row.players[0]">{{ scope.row.players[0] || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="showPlayer2Column" prop="player2" label="Player 2" width="150px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span class="playerNamePacedisruptor" :title="scope.row.players[1]">{{ scope.row.players[1] || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="showPlayer3Column" prop="player3" label="Player 3" width="150px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span class="playerNamePacedisruptor" :title="scope.row.players[2]">{{ scope.row.players[2] || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="showPlayer4Column" prop="player4" label="Player 4" width="150px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span class="playerNamePacedisruptor" :title="scope.row.players[3]">{{ scope.row.players[3] || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="showPlayer5Column" prop="player5" label="Player 5" width="150px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span class="playerNamePacedisruptor" :title="scope.row.players[4]">{{ scope.row.players[4] || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column  v-if="showPlayer6Column" prop="player6" label="Player 6" width="150px">
        <template slot="header" slot-scope="scope">
          <div class="column-header">
            <span>{{ scope.column.label }}</span>
          </div>
        </template>
        <template slot-scope="scope">
          <span class="playerNamePacedisruptor" :title="scope.row.players[5]">{{ scope.row.players[5] || '-' }}</span>
        </template>
      </el-table-column>

      <el-table-column label="Action" width="90" fixed="right" class="fixed-column-history" :sort-orders="['ascending', 'descending']">
        <template slot-scope="scope">
          <el-button 
            v-if="scope.row.roundId" 
            type="text" 
            size="small" 
            class="interaction-round">
            <NuxtLink :to="'/trackmap/' + scope.row.roundId" target="_blank">View</NuxtLink>
          </el-button>
          <span v-else style="color: #888;">-</span>
        </template>
      </el-table-column>
    </el-table>

    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row" style="margin-top: 15px;">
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
import { format } from 'date-fns'

export default {
  props: {
    reportData: Object,
    searchOption: String,
  },
  watch: {
    reportData: {
      deep: true,
      immediate: true,
      handler(newValue, oldValue) {
        if (newValue && newValue.startDate && newValue.endDate) {
          this.getPaceDisruptorsByDate()
        }
      },
    },
    formattedPaceDisruptorsData: {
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
  },
  computed: {
    paceDisruptorsData() {
      return this.$store.getters['paceDisruptors/getPaceDisruptorsData'] || []
    },
    formattedPaceDisruptorsData() {
      const formatted = this.paceDisruptorsData.map(item => {
        return {
          ...item,
        }
      })
      return formatted
    },

    showPlayer1Column() {
      return this.formattedPaceDisruptorsData?.some(row => row.players?.length > 0);
    },

    showPlayer2Column() {
      return this.formattedPaceDisruptorsData?.some(row => row.players?.length > 1);
    },

    showPlayer3Column() {
      return this.formattedPaceDisruptorsData?.some(row => row.players?.length > 2);
    },

    showPlayer4Column() {
      return this.formattedPaceDisruptorsData?.some(row => row.players?.length > 3);
    },
    showPlayer5Column() {
      return this.formattedPaceDisruptorsData?.some(row => row.players?.length > 4);
    },
    showPlayer6Column() {
      return this.formattedPaceDisruptorsData?.some(row => row.players?.length > 5);
    },
  },
  data() {
    return {
      sortColumn: {
        prop: 'date',
        order: 'desc',
      },
      currentPage: 1,
      pageSize: 10,
      totalSize: 0,
      customeSelector: '',
      dialogVisible: false,
      deleteIndex: null,
      deleteRow: null,
      isRotateClassApply: 'date',
      isLoading: true,
    }
  },
  methods: {
    async callSorting(scope) {
      const property = scope.property;
      
      if (this.sortColumn.prop === property) {
        this.sortColumn.order = this.sortColumn.order === 'asc' ? 'desc' : 'asc';
      } else {
        this.sortColumn.prop = property;
        this.sortColumn.order = 'asc';
      }

      this.isRotateClassApply = property;

      await this.getPaceDisruptorsByDate(this.sortColumn.order);
    },
    //----------------------GET DATA BY DATES----------------------
    async getPaceDisruptorsByDate(sortOrder) {
      let order = ''
      if (this.sortColumn.order === 'ascending' || this.sortColumn.order == 'asc') {
        order = 'asc'
      } else if (this.sortColumn.order === 'descending' || this.sortColumn.order == 'desc') {
        order = 'desc'
      }
      
      let prop = this.sortColumn.prop
      
      if(this.sortColumn.prop) {
        var sorted = prop + '+' + order
      } else {
        sorted = 'date+asc';
      }
      
      if (!this.reportData) return
      
      this.isLoading = true;
      
      const today = new Date().toISOString()
      const formattedDate = today.split('T')[0]
      
      const payload = {
        startDate: this.reportData.startDate || formattedDate,
        endDate: this.reportData.endDate || formattedDate,
        page: this.currentPage,
        records: this.pageSize,
        sort: sorted,
        searchString: this.searchOption
      }
      
      try {
        await this.$store.dispatch('paceDisruptors/fetchPaceDisruptors', payload)
        this.isLoading = false
        this.totalSize = this.$store.getters['paceDisruptors/getTotalRecords']
        this.$emit('pace-disruptors-data', this.paceDisruptorsData)
        this.$emit('sort-change', { sort: sorted, page: this.currentPage, records: this.pageSize })
      } catch (err) {
        console.error('Error fetching pace disruptors:', err)
        this.isLoading = false
      }
    },
    //---------------SEARCH REPORT------------------
    performSearch() {
      this.debouncedSearch()
    },
    debouncedSearch: debounce(function () {
      this.getPaceDisruptorsByDate()
    }, 800),
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.currentPage = newPage
      this.getPaceDisruptorsByDate()
      this.$emit('pagination-change', { page: this.currentPage, records: this.pageSize })
    },
    async handleSortChange(obj) {
      this.isRotateClassApply = obj.order == 'ascending' ? obj.property : ''
      this.sortColumn.prop = obj.property
      this.sortColumn.order = obj.order
      await this.getPaceDisruptorsByDate(obj.order)
    },
    handleSizeChange(newPageSize) {
      this.pageSize = newPageSize
      this.currentPage = 1
      this.pagintionDropdown()
      this.getPaceDisruptorsByDate()
      this.$emit('pagination-change', { page: this.currentPage, records: this.pageSize })
    },
    //--------------PAGINATION DROPDOWN------------------
    pagintionDropdown() {
      this.$nextTick(() => {
        try {
          const selector = this.$refs.customeSelector;
          if (selector && selector.$el) {
            const input = selector.$el.querySelector('input');
            if (input) {
              input.value = `${this.pageSize}`;
            }
          }
          
          document.querySelectorAll('.el-select-dropdown__item').forEach((cur) => {
            if (cur.childNodes[0] && cur.childNodes[0].innerHTML !== undefined) {
              cur.childNodes[0].innerHTML = cur.childNodes[0].innerHTML.split('/')[0];
            }
          });
        } catch (error) {
          console.warn('Error updating pagination dropdown:', error);
        }
      });
    },
    formatDate(dateString) {
      if (!dateString) return '-'
      return format(new Date(dateString), 'yyyy-MM-dd')
    },
    hasInterventionNotes(row) {
      return row.interventions && 
             row.interventions.notes && 
             Array.isArray(row.interventions.notes) && 
             row.interventions.notes.length > 0
    },
    getFirstInterventionNote(row) {
      if (!this.hasInterventionNotes(row)) return '-'
      return row.interventions.notes[0] || '-'
    },
    getAllInterventionNotes(row) {
      if (!this.hasInterventionNotes(row)) return '-'
      return row.interventions.notes.join('\n')
    },
    getAlertStatusType(status) {
      if (!status) return 'info'
      
      switch(status.toLowerCase()) {
        case 'acknowledged':
          return 'success'
        case 'received':
          return 'warning'
        case 'failed':
          return 'danger'
        default:
          return 'info'
      }
    }
  }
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
.playerNamePacedisruptor{
  white-space: nowrap !important;
  cursor: pointer;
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


::v-deep .el-table__row {
  height: 40px;
}

::v-deep .el-table__body td.el-table__cell {
  padding: 8px 0;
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

/* Add this to your <style> section */
.inactive-arrow {
  opacity: 0.1; 
  filter: grayscale(100%);
}

.active-arrow {
  opacity: 1;
  filter: none;
}


/* Maintain standard table styling */

::v-deep .el-table__body-wrapper {
  overflow: auto !important;
  --scrollbar-width: thin;
}

::v-deep .el-table__body-wrapper::-webkit-scrollbar {
  width: 8px !important;
  height: 12px !important;
}

/* Fix for row numbers being hidden by scrollbar */
::v-deep .el-table__row td:first-child {
  padding-left: 8px !important;
}

::v-deep .el-table__body-wrapper::-webkit-scrollbar-track {
  background: #383535;
  border-radius: 4px;
}

::v-deep .el-table__body-wrapper::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}
::v-deep .el-table__body-wrapper::-webkit-scrollbar-thumb:hover {
  background: #383535;
}

::v-deep .el-table__fixed {
  z-index: 3;
}

::v-deep .el-table__fixed-right {
  z-index: 3;
  right: 8px !important; /* Add space for scrollbar */
}


.replay-btn {
  color: #89bf40 !important;
  text-decoration: none;
}

.interaction-round a {
  color: #89bf40 !important;
  text-decoration: none;
}

.time-value {
  display: block;
  text-align: left;
  padding-left: 10px;
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 16px;
  color: #ffffff;
}

.intervention-time-value {
  display: block;
  text-align: left;
  padding-left: 10px;
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 16px;
  color: #ffffff;
  white-space: nowrap;
}

/* New column header styles */
.column-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0 5px;
  white-space: nowrap;
}

.column-header span {
  overflow: hidden;
  text-overflow: ellipsis;
}

.sort-arrow {
  margin-left: 5px;
  flex-shrink: 0;
  min-width: 16px;
  display: inline-block;
}

.tag-header {
  justify-content: flex-start;
  gap: 10px;
}
</style>
