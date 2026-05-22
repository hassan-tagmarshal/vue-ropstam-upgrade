<template>
  <div class="history-table interaction-table">
    <p class="table-title">Interaction History
    </p>
    <!-- History Table Starts -->
    
    <el-table 
      v-loading="isLoading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :data="displayData ? displayData : []"  :sort-orders="['ascending', 'descending']"  style="width: 100%" max-height="600" stripe>
      <el-table-column prop="tag" label="Tag" fixed="left" width="80px" class="tag-fixed-column text-center"  :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'tag' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope" class="text-center">
          <div class="tag-value">{{ scope.row.tag }}</div>
        </template>
      </el-table-column>

      <el-table-column prop="startTime"  label="Start Time" width="160px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'startTime' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="noteTime"  label="Note Time" width="120px" :formatter="formatter" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'noteTime' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="marshal"  label="Marshal" width="100px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'marshal' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="roundTime"  label="Round Time" width="130px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'roundTime' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="type"  label="Type" width="110px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'type' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="note"  label="Note" width="300px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'note' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="players[0]"  label="Player 1" width="300px" :sort-orders="['ascending', 'descending']"> 
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'note' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
   
           <template slot-scope="scope">
          <div>{{ getSlicedPlayers(scope.row,0) }}</div>
        </template> 
      </el-table-column>
      <el-table-column prop="players[1]"  label="Player 2" width="300px" :sort-orders="['ascending', 'descending']"> 
         <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'note' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope">
          <div>{{ getSlicedPlayers(scope.row,1) }}</div>
        </template>

    
      </el-table-column>
      <el-table-column prop="players[2]"  label="Player 3" width="300px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'note' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope">
          <div>{{ getSlicedPlayers(scope.row,2) }}</div>
        </template>
         </el-table-column>
      <el-table-column prop="players[3]"  label="Player 4" width="300px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'note' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope">
          <div>{{ getSlicedPlayers(scope.row,3) }}</div>
        </template>
         </el-table-column>
      <el-table-column prop="players[4]"  label="Player 5" width="300px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'note' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope">
          <div>{{ getSlicedPlayers(scope.row,4) }}</div>
        </template>
         </el-table-column>
      <el-table-column prop="players[5]"  label="Player 6" width="300px" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span @click="handleSortChange(scope.column)" style="cursor: pointer;">{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'note' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope">
          <div>{{ getSlicedPlayers(scope.row,5) }}</div>
        </template> </el-table-column>
      <el-table-column prop="dataDirectoryFields[0]" label="Custom Field 1"  width="150" :sort-orders="['ascending', 'descending']"> </el-table-column>
      <el-table-column prop="dataDirectoryFields[1]" label="Custom Field 2"  width="150" :sort-orders="['ascending', 'descending']"> </el-table-column>
      <el-table-column prop="dataDirectoryFields[3]" label="Custom Field 3"  width="150" :sort-orders="['ascending', 'descending']"> </el-table-column>
      <el-table-column prop="dataDirectoryFields[4]" label="Custom Field 4"  width="150" :sort-orders="['ascending', 'descending']"> </el-table-column>
      <el-table-column label="Action" width="110" fixed="right" class="fixed-column-history" :sort-orders="['ascending', 'descending']">
        <template slot-scope="scope">
          <el-button type="text" size="small" class="interaction-round"><NuxtLink :to="'/trackmap/' + scope.row.roundId">View Round</NuxtLink> </el-button>
        </template>
      </el-table-column>
      <el-table-column label="" width="60px" fixed="right" class="fixed-column-history" style="border-radius: 10px !important">
        <template slot-scope="scope">
          <span>
            <el-button type="text" class="delete-interaction-btn" size="small" @click="showDeleteConfirmation(scope.$index, scope.row)">
              <ImgSvg :imgSrc="'~@/assests/icons/delete-icon.svg'" :hover-img-src="'~@/assests/icons/delete-icon.svg'" />
              <!-- :src="isMouseHover ? '@/assests/icons/hover-delete-icon.svg': '@/assests/icons/delete-icon.svg'" src="~@/assests/icons/delete-icon.svg" -->
            </el-button>
          </span>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :visible.sync="dialogVisible" width="30%" custom-class="delete-history-dialog">
      <template>
        <div class="dialog-title">
          <img src="~@/assests/icons/delete-icon.svg" class="delete-icon" />
          <span class="title-text-history-tooltip">Are you sure?</span>
        </div>
      </template>
      <span class="text-tooltip-interaction">Deleting this interaction will remove it from the history.</span>
      <template #footer>
        <span class="dialog-footer">
          <el-button class="delete-interaction-tooltip" @click="deleteHistoryConfirmation">
            <img src="~@/assests/icons/delete-icon.svg" class="delete-button-icon" />
            Delete
          </el-button>

          <el-button class="cancel-interaction-tooltip" @click="dialogVisible = false"> Cancel </el-button>
        </span>
      </template>
    </el-dialog>

    <!-- History Table Ends -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            @size-change="handleSizeChange($event, data)"
            :pager-count="4"
            @current-change="handleCurrentChange"
            :current-page.sync="currentPage2"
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
import ImgSvg from './SvgImg.vue'
import { ElButton, ElDialog } from 'element-ui'

export default {
  props: {
    isLoading: {
      type: Boolean,
      default: false,
    },
  },
  mounted() {
    this.tableData = this.interactionsHistoryList
    this.pagintionDropdown()
  },
  computed: {
    interactionsHistoryList() {
      const interactionData = this.$store.getters['interactions/getInteractionsHistoryList'].data ?? []
      let cloneArray = JSON.parse(JSON.stringify(interactionData))
      cloneArray = Array.isArray(cloneArray) ? cloneArray.map((cur) => ({ ...cur, tag: Number(cur.tag) })) : []
      // this.setTotalSize(cloneArray)
      this.totalSize = this.$store.getters['interactions/getInteractionsHistoryList'].records ?? this.totalSize
      return cloneArray
    },
    displayData() {
      if (!this.interactionsHistoryList || this.interactionsHistoryList.length === 0) return []
      return this.interactionsHistoryList
    },
  },
  data() {
    return {
      page: 1,
      pageSize: 10,
      totalSize: 10,
      customeSelector: '',
      dialogVisible: false,
      deleteIndex: null,
      deleteRow: null,
      isRotateClassApply: '',
      sortData: {
        prop: '',
        order: '',
      },
      changeSortValue : true
    }
  },
  methods: {
      getSlicedPlayers(data,index) {
        let names;
        let values = data.players.slice(index, index + 1);
        let check = values[0];
        if(check){
         return names = check.firstname +' ' + check.surname
        }  
  },
    handleSortChange(obj) {
       if(this.sortData.prop != obj.property){
        this.changeSortValue = true;
      }
      this.sortData.prop = obj.property;
      if(this.changeSortValue){
         this.sortData.order = 'ascending'
        this.isRotateClassApply = this.sortData.order == 'ascending' ? obj.property : '';
        this.changeSortValue = false;
      }else{
        this.sortData.order = 'descending'
        this.isRotateClassApply = this.sortData.order == 'ascending' ? obj.property : '';
        this.changeSortValue = true;
      }
      this.$emit("sortingData",this.sortData);
    },
    formatter(row, column) {
      return row.noteTime
    },
    //------------------------isObject or Not ---------------------------------//
    isObject(value) {
      return typeof value === 'object' && value !== null && !Array.isArray(value) && value.hasOwnProperty('message')
    },
    // ------------------------Delete History-----------------------------
    async deleteHistory(index, row) {
      const response = await this.$store.dispatch('interactions/deleteInteractionsHistory', row.id)
      this.isObject(response) && response.message.includes('success') ? this.$vToastify.success('Marshal note was successfully deleted.') : this.$vToastify.error('Something went wrong')
    },

    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(val) {
      this.page = val
      let data = {
        page : this.page
      }
      this.$emit('setData',data);
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleSizeChange(val) {
      this.pageSize = val;
      let data = {
        records : this.pageSize
      }
      this.$emit('setData',data);
      this.pagintionDropdown()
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
    setTotalSize(arrayData) {
      this.totalSize = arrayData;
    },
    showDeleteConfirmation(index, row) {
      this.deleteIndex = index
      this.deleteRow = row
      this.dialogVisible = true
    },
    deleteHistoryConfirmation() {
      const index = this.deleteIndex
      const row = this.deleteRow
      this.dialogVisible = false
      this.deleteHistory(index, row)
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
    ImgSvg,
  },
}
</script>
<style>
::-webkit-scrollbar-corner {
  background: rgba(0,0,0,0);
}
</style>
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
  width: 14px !important;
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
.table-title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  margin: 0px 10px !important;
  padding: 10px 13px;
  border-bottom: 0.5px solid #4A4A4A;
}

/* Vertical Scrollbar */
::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
  width: 8px !important;
  /* height: 3px !important; */
}

/* Move only tbody delete cell (not header cell) so that horizontal scrollbar could be seen */
::v-deep .el-table__row td:last-child {
    right: 8px;
}
</style>
