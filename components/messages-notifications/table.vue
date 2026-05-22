<template>
  <div class="main-table-message-flow">
    <div class="table-messages-flow">
      <!-- <p style="color: white">{{ searchOption }}</p> -->
      <el-table v-loading="isLoading" element-loading-background="rgba(0, 0, 0, 0.8)" :data="allNotifications"
        :default-sort="{ prop: 'date', order: 'descending' }" class="notifications-table" stripe
        @header-click="handleSortChange">
        <el-table-column prop="classification" label="Classification" width="170px"
          :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header">{{ scope.column.label }} <img ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply == 'classification' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
          <template slot-scope="scope">
            <span class="classification-col">
              <p class="m-0">{{ scope.row.classification }}</p>
              <div class="classification-icons">
                <img class="classification-interaction" :src="getIconUrl(scope.row.icon)" alt="" />
                <img class="ms-2 classification-interaction" :src="getTypeIconUrl(scope.row.classification)" alt="" />
              </div>
            </span>
          </template>
        </el-table-column>

        <el-table-column prop="type" label="Type" width="210px" :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header">{{ scope.column.label }} <img ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply == 'type' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
        </el-table-column>
        <el-table-column prop="tag" label="Tag Number" width="140px" :sort-orders="['ascending', 'descending']" :sort-method="sortTagNumbers"
          sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header">{{ scope.column.label }} <img ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply == 'tag' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
          <template slot-scope="scope">
            <span class="tag-col">
              <div class="notification-tag"
                :class="{ 
                  'notification-tag-red': scope.row.tag < 6, 
                  'notification-tag-green': scope.row.tag >= 6
                }">
                <p>{{ scope.row.tag }}</p>
              </div>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="date" label="Date & Time" width="180px" :sort-orders="['ascending', 'descending']"
          sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header">{{ scope.column.label }} <img ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply == 'date' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
          <template slot-scope="scope">
            <span>
              <div class="notification-date-time">
                <p class="m-0">{{ scope.row.date }}</p>
              </div>
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="text" label="Text" width="280px" class="direct-text"
          :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header">{{ scope.column.label }} <img ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply == 'text' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="Location" width="280px" class="direct-text"
          :sort-orders="['ascending', 'descending']" sortable>
          <template slot="header" slot-scope="scope">
            <span class="alerts-table-header">{{ scope.column.label }} <img ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                :class="[isRotateClassApply == 'location' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
          </template>
        </el-table-column>
        <el-table-column label="Action" width="110" :fixed="isSmallDevice ? 'right' : null" class="fixed-column-history">
          <template slot-scope="scope">
            <p v-if="scope.row.buttons && scope.row.buttons.length > 0" class="mt-3 notification-action">
              <span v-if="scope.row.buttons[0] == 'Reply'">
                <NuxtLink :to="getReplyLink(scope.row)" class="notification-ref" target="_blank">
                {{ scope.row.buttons[0] }}
              </NuxtLink>
              </span>
              <span v-else-if="scope.row.buttons[0] == 'View Orders'">
                <NuxtLink :to="'/orders'" class="notification-ref" target="_blank">
                  {{ scope.row.buttons[0] }}
                </NuxtLink>
              </span>
              <span v-else>
                <NuxtLink :to="'/trackmap/' + scope.row.round" class="notification-ref" target="_blank">
                  {{ scope.row.buttons[0] }}
                </NuxtLink>
              </span>
            </p>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <!-- End Interactions Content -->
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

export default {
  props: {
    startDate: String,
    endDate: String,
    exportString: String,
    searchOption: String,
    currentDateOff : Boolean
  },
  watch: {
    notificationsUpdateKey: 'updateNotifications',

    exportString(newExportString, oldExportString) {
      if (newExportString !== oldExportString) {
        console.log('exportString', oldExportString)
        this.updateNotifications(this.startDate, this.endDate, newExportString)
      }
    },

    searchOption: function (newSearchOption) {
      // alert("hello search")
      this.performSearch()
    },
    currentDateOff : function(value){
      this.sortAllow = value;
    }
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
      allNotifications: [],
      dialogVisible: false,
      deleteIndex: null,
      deleteRow: null,
      isRotateClassApply: '',
      isLoading: true,
      isSmallDevice: false,
      sortingDate : {
        startDate : '',
        endDate : ''
      },
      sortAllow : false
    }
  },
  mounted() {
    const today = new Date()
    const formattedDate = today.toISOString().split('T')[0]
    this.startDate = formattedDate
    this.endDate = formattedDate
    if(formattedDate){
      this.sortingDate.startDate = formattedDate;
      this.sortingDate.endDate = formattedDate;
      this.sortAllow = true;
    }
    // this.getAllNotifications(this.startDate, this.endDate)
    this.pagintionDropdown()
    // Check screen size initially
    this.checkScreenSize();

    // Add event listener for window resize
    window.addEventListener("resize", this.checkScreenSize);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.checkScreenSize);
  },
  computed: {
    notificationsUpdateKey() {
      return `${this.startDate || ''}-${this.endDate || ''}-${this.exportString || ''}`
    },
    getTypeIconUrl() {
      return (classification) => {
        if (classification === 'Message') {
          return require('../../assests/icons/message-icon.png')
        } else if (classification === 'Notification') {
          return require('../../assests/icons/notification-icon.svg')
        }
      }
    },
    getIconUrl() {
      return (icon) => {
        if (icon === 'marshal') {
          return require('../../assests/icons/marshal-icon.svg')
        } else if (icon === 'superintendent') {
          return require('../../assests/icons/superintendent-icon.svg')
        } else if (icon === 'fnb') {
          return require('../../assests/icons/food-icon.svg');
        } else if (icon === 'geofence-breach') {
          return require('../../assests/icons/superintendent.svg')
        }
      }
    },
  },

  methods: {
    sortTagNumbers(a, b) {
      // Convert to numbers for proper numeric sorting
      const tagA = parseInt(a.tag) || 0;
      const tagB = parseInt(b.tag) || 0;
      return tagA - tagB;
    },
    getReplyLink(row) {
      let tagNumber = '';
      
      if (row.type && typeof row.type === 'string' && row.type.includes('Tag #')) {
        const tagMatch = row.type.match(/Tag #([\w\d]+)/);
        if (tagMatch && tagMatch[1]) {
          tagNumber = tagMatch[1];
        }
      } else if (row.text && typeof row.text === 'string' && row.text.includes('Tag #')) {
        const tagMatch = row.text.match(/Tag #([\w\d]+)/);
        if (tagMatch && tagMatch[1]) {
          tagNumber = tagMatch[1];
        }
      } else if (row.tag) {
        tagNumber = row.tag;
      }
      
      return {
        path: '/send2waymessage/',
        query: { tag: tagNumber }
      };
    },
    
    async updateNotifications(searchOption) {
      if (this.startDate && this.endDate) {
        await this.getAllNotifications(this.startDate, this.endDate, this.exportString, searchOption)
      }
    },
    checkScreenSize() {
      this.isSmallDevice = window.innerWidth <= 768; // Adjust breakpoint as needed
    },
    //-------------------GET ALL NOTIFICATIONS------------------------
    async getAllNotifications(startDate, endDate, exportString) {

      this.isLoading = true
      const baseUrl = this.$auth.$storage.getLocalStorage('baseUrl');
      const searchString = this.searchOption;
      const sort = this.sortColumn.prop + ' ' + (this.sortColumn.order === 'ascending' ? 'asc' : 'desc');

      let url = `${baseUrl}/usernotification/notifications`;
      const params = new URLSearchParams({
        startDate,
        endDate,
        page: this.currentPage,
        records: this.pageSize,
        searchString,
        sort
      });

      if (exportString) {
        params.append('action', exportString);
      }
      let exportData = {
        Url : url,
        startDate,
        endDate,
        page: this.currentPage,
        records: this.pageSize,
        searchString,
        sort
      }

      url += '?' + params.toString();
      const previousAllNotifications = this.allNotifications ? [...this.allNotifications] : [];

      try {
        const res = await this.$axios.$get(url);
        this.totalSize = res.totalRecords
        if (Object.keys(res).length === 0 && exportString) {
          this.allNotifications = previousAllNotifications;
        } else {
          this.allNotifications = res.notifications;
          // this.$emit('notifications-updated', exportData);
        }
      } catch (err) {
        // Handle error
      }
      finally {
        this.isLoading = false
      }
    },

    //---------------SEARCH ALERTS------------------
    performSearch() {
      this.debouncedSearch()
    },
    debouncedSearch: debounce(function () {
      if(this.sortAllow){
        this.startDate = this.sortingDate.startDate;
        this.endDate = this.sortingDate.endDate;
      }else{
        this.updateNotifications(this.searchOption)
      }

    }, 800),

    async handleSortChange(obj) {
      this.isRotateClassApply = obj.order == 'ascending' ? obj.property : ''
      this.sortColumn.prop = obj.property
      this.sortColumn.order = obj.order
      if(this.sortAllow){
        this.startDate = this.sortingDate.startDate;
        this.endDate = this.sortingDate.endDate;
      }else{
          await this.getAllNotifications(this.startDate, this.endDate);
      }

      // this.sortAllow = false;
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.currentPage = newPage
      this.getAllNotifications(this.startDate, this.endDate)
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleSizeChange(newPageSize) {
      this.pageSize = newPageSize
      this.currentPage = 1
      this.pagintionDropdown()
      this.getAllNotifications(this.startDate, this.endDate)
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
    // -----------------------ON PAGE LOAD SIZE HANDLER-------------------------
    handleTable() {
      // this.pageSize = 10
      // this.totalSize = 50
    },
  },
}
</script>
<style scoped>
.notifications-table th.el-table__cell.is-leaf:first-child .cell {
  font-size: 14px !important;
}

.rotate-arrow-decending {
  transform: rotate(180deg) !important;
}

::v-deep .el-table__fixed-right {
  height: auto !important;
  /* top: 2px !important; */
  bottom: 0px;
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

.alerts-table-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding-right: 0px;
  align-items: center;
}

.margin-left-arrow {
  width: 10px !important;
  height: 23px !important;
}
</style>
