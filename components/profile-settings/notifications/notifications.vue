<template>
  <div class="history-table interaction-table profile-setting-table">
    <!-- Profile Settings Table Starts -->
    <el-table :data="tableData" :default-sort="{ prop: 'tag', order: 'descending' }" :row-class-name="tableRowClassName" style="width: 100%; overflow: auto" max-height="550" stripe @sort-change="handleSortChange" :show-header="true">
      <el-table-column prop="date" label="Notifications">
        <el-table-column prop="active" label="Active" fixed="left" width="100px" class="tag-fixed-column text-center" sortable :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span class="d-flex justify-content-between first__cell__property"
              >{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'active' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" />
            </span>
          </template>
          <template slot-scope="scope" class="text-center">
            <label class="switch">
              <input id="checkbox" ref="checkbox" type="checkbox" :checked="scope.row.active" @change="handleSwitchChange(scope.row, $event.target.checked)" />
              <span class="slider round text-center">
                <span class="switch-button-tee" ref="on_span">On</span>
                <span class="switch-button-tee" ref="off_span">Off</span>
              </span>
            </label>
          </template>
        </el-table-column>
        <el-table-column prop="name" sortable label="Name" width="160px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span class="d-flex justify-content-between"
              >{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'name' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            /></span>
          </template>
        </el-table-column>
        <el-table-column prop="alertType" sortable label="Alert Type" width="160px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span class="d-flex justify-content-between"
              >{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'alerttype' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            /></span>
          </template>
          <template prop="alertType" slot-scope="scope" sortable>
            <p v-for="item in scope.row.alertType" class="m-0"> {{ item }} </p>
          </template>
        </el-table-column>
        <el-table-column prop="activeDays" label="Active Time" width="200px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span class="d-flex justify-content-between">{{ scope.column.label }} <img ref="rowRef" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'activetime' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
          <template prop="activeDays" slot-scope="scope" sortable>
            <p v-for="data in scope.row.activeDays" class="m-0"> {{ data.startTime }} - {{ data.endTime }} </p>
          </template>
        </el-table-column>
        <el-table-column prop="activedays" label="Active Days" width="400px" :sort-orders="['ascending', 'descending']" class="text-center">
          <template slot="header" slot-scope="scope">
            <span class="d-flex justify-content-between">{{ scope.column.label }} <img ref="rowRef" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'activedays' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
          <template prop="activeDays" slot-scope="scope" sortable>
            <div v-for="data in scope.row.activeDays" class="d-flex">
              <p v-for="(item, daysIndex) in setWeekDays(data)" class="m-0" :class="{ darkDay: item.status == 'inActive' }">
                {{ item.day }}
                <span v-if="daysIndex != 6 && daysIndex != 7">,</span>
                &nbsp;
              </p>
              <!-- <p v-for="(item, index) in data.days" class="m-0"> {{ item }}<span v-if="index < data.days.length - 1">,</span>&nbsp;</p> -->
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="action" label="Action" width="80px">
          <template slot-scope="scope" class="text-center">
            <span class="text-edit" @click="editNotification(scope.row)">Edit</span>
          </template>
        </el-table-column>
      </el-table-column>
    </el-table>

    <DialogNotification :key="editNotificationData && editNotificationData.notification_id" :editNotificationData="editNotificationData" :isDialogBoxOpen="isDialogBoxOpen" @updateList="updateList" @saveNotification="saveThisNotification()" v-if="notificationDialogVisible" />
    <!-- Profile Settings Ends -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            @size-change="handleSizeChange($event, data)"
            current-page.sync="1"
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
import { ElButton } from 'element-ui'
import DialogNotification from './DialogNotification.vue'
import { ref } from 'vue'
import { cloneDeep } from 'lodash-es'

export default {
  watch: {
    notificationsData: {
      handler(newValue, oldValue) {
        this.handleSizeChange()
      },
    },
  },
  mounted() {
    this.userNotifications()
    this.handleSizeChange()
  },
  data() {
    return {
      editNotificationData: ref(''),
      notificationsData: ref(''),
      page: 1,
      pageSize: 10,
      totalSize: 10,
      customeSelector: '',
      notificationDialogVisible: false,
    }
  },
  computed: {
    handleClose(done) {
      this.$confirm('Are you sure to close this dialog?')
        .then(() => {
          done()
        })
        .catch(() => {})
    },
    //----------PAGINATE TABLE DATA--------------------
    tableData: {
      get() {
        console.log('slice', this.notificationsData)
        let count = this.page * this.pageSize
        let from = count - this.pageSize
        if (this.pageSize > 10) {
          return this.notificationsData.slice(0, this.pageSize)
        } else if (count > 10) {
          return this.notificationsData.slice(from, count)
        } else if (count <= 10) {
          return this.notificationsData.slice(0, count)
        }
      },
      set(data) {
        this.notificationsData = data
      },
    },
  },
  methods: {
    //--------------GET USER NOTIFICATIONS-----------------
    async userNotifications() {
      try {
        this.notificationsData = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/userNotifications`)
        console.log('this', this.notificationsData)
      } catch (err) {}
    },
    //-------------- TOGGLE NOTIFICATION ----------------------
    async toggleNotification(status, notificationId) {
      let id = notificationId
      let data = {
        active: status,
      }
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/toggleNotification/${id}`, data)
      } catch (err) {}
    },
    //------------ DYNAMIC CLASS -------------------------
    tableRowClassName({ row, rowIndex }) {
      if (row.active) {
        return 'active-row-notification'
      } else {
        return 'inactive-row-notification'
      }
    },
    //---------------SET ACTIVE/INACTIVE DAYS--------------------
    setWeekDays(data) {
      let newArr = ['', '', '', '', '', '', '', '']
      let days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
      let selectedDays = data.days
      days.map((item, INDEX) => {
        newArr[INDEX] = { day: item, status: 'inActive' }
      })
      days.map((item, INDEX) => {
        selectedDays.map((item2, INDEX2) => {
          if (item == item2.substr(0, 3).toLowerCase()) {
            newArr[INDEX] = { day: item, status: 'active' }
          }
        })
      })
      return newArr
    },
    //----------------UPDATE THE LIST-------------------
    updateList(data) {
      let updateIndex
      this.notificationsData.filter((item, index) => {
        if (item.notification_id == data.notification_id) {
          updateIndex = index
        }
      })
      this.notificationsData.splice(updateIndex, 1, data)
    },
    handleSwitchChange(row, checked) {
      row.active = checked
      this.toggleNotification(checked, row.notification_id)
    },
    handleCheckActiveToggle(event) {
      if (event.target.checked) {
        event.target.nextElementSibling.children[0].style.visibility = 'visible'
        event.target.nextElementSibling.children[1].style.visibility = 'hidden'
      } else {
        event.target.nextElementSibling.children[0].style.visibility = 'hidden'
        event.target.nextElementSibling.children[1].style.visibility = 'visible'
      }
    },

    handleSortChange(obj) {
      this.isRotateClassApply = obj.order == 'ascending' ? obj.prop : ''
    },
    formatter(row, column) {
      return row.noteTime
    },
    //--------------------isObject or Not ---------------//
    isObject(value) {
      return typeof value === 'object' && value !== null && !Array.isArray(value) && value.hasOwnProperty('message')
    },
    // ------------------Delete History--------------------
    async deleteHistory(index, row) {
      const response = await this.$store.dispatch('interactions/deleteInteractionsHistory', row.id)
      this.isObject(response) && response.message.includes('success') ? this.$vToastify.success('Marshal note was successfully deleted.') : this.$vToastify.error('Something went wrong')
    },

    // -----------------TABLE SIZE AND PAGES HANDLER------------------
    handleCurrentChange(val) {
      this.page = val
      this.totalSize = this.notificationsData ? this.notificationsData.length : 0
    },
    // -----------------TABLE SIZE AND PAGES HANDLER-------------------
    handleSizeChange(val = 10) {
      this.pageSize = val
      this.totalSize = this.notificationsData ? this.notificationsData.length : 0
      this.pagintionDropdown()
    },
    editNotification(data) {
      this.editNotificationData = cloneDeep(data)
      this.showModal()
    },
    showModal() {
      this.notificationDialogVisible = true
    },
    //-----------------SAVE GOALTIME & CLOSE MODAL-------------------
    saveThisNotification() {
      this.notificationDialogVisible = false
      this.editGoalTimeData = ''
    },
    //--------------PAGINATION DROPDOWN------------------
    pagintionDropdown() {
      this.$nextTick(() => {
        if (!this.$refs.customeSelector) {
          return
        }
        this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`
        document.querySelectorAll('.el-select-dropdown__item').forEach((cur) => {
          if (cur.childNodes[0].innerHTML != undefined) {
            cur.childNodes[0].innerHTML = cur.childNodes[0].innerHTML.split('/')[0]
          }
        })
      })
    },
  },
  components: {
    DialogNotification,
  },
}
</script>
<style scoped>
.darkDay {
  color: #4a4a4a !important;
}

::v-deep .active-row-notification .cell {
  color: #fff !important;
}

::v-deep .inactive-row-notification .cell {
  color: #646464 !important;
}

.fixed-column-history .btn {
  background-color: transparent !important;
}

::v-deep .el-table thead.is-group th.el-table__cell {
  background: #222222;
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 700;
  font-size: 14px;

  color: #ffffff;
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

element.style {
  width: 100%;
  max-height: 500px;
}

.el-table,
.el-table__expanded-cell {
  background: #222222;
  box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  border-radius: 10px;
  padding: 0px 5px;
}

.el-table--border {
  border-right: none;
  border-bottom: none;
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

.text-edit {
  cursor: pointer;
  color: #89bf40;
}

.is-group {
  display: none;
}

.interaction-row {
  align-items: start !important;
}

.el-table th.el-table__cell.is-leaf .cell {
  border-left: 0.5px solid #4a4a4a !important;
  /* padding: 10px; */
}

.el-table th.el-table__cell > .cell {
  display: inline-block;
  box-sizing: border-box;
  position: relative;
  vertical-align: middle;
  padding-left: 10px;
  padding-right: 10px;
  width: 100%;
}

:deep(.el-table .cell) {
  padding: 8px 15px !important;
}

:deep(tr.el-table__row:hover) {
  background-color: #4a4a4a !important;
}

.first__cell__property {
  width: 100%;
  /* padding: 8px 16px; */
}

:deep(.el-table th.el-table__cell.is-leaf:first-child .cell) {
  margin-left: 0px !important;
  padding: 8px 18px !important;
  font-size: 14px;
}

:deep(.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell) {
  background-color: unset !important;
}
</style>
