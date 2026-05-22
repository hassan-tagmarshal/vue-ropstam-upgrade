<template>
  <div class="h-100">
    <div v-if="showTimingSchedule" class="h-100">
      <!-- Sub-Head Time Schedule -->
      <el-row :gutter="10" class="usermanagement-row time-schedule-row-table">
        <div class="w-100 alignment-subhead-active">
          <div class="grid-content bg-purple interaction-heading">
            <p class="m-0">
                <span>
                  <img src="~@/assests/icons/timingschedule-menu.svg" alt="" />
                </span>
                Timing Schedule
              </p>
          </div>

          <div class="d-flex align-items-center">
            <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main time-schedule-breadcrumbs pe-5">
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Management </el-breadcrumb-item>
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-inner"> Timing Schedule</el-breadcrumb-item>
              </el-breadcrumb>
            </div>

            <div class="grid-content bg-purple-light">
              <div class="demo-input-suffix">
                <Calendar @date-selected="handleDateSelected" :holdDate="selectedDate"/>
              </div>
            </div>
          </div>
        </div>
      </el-row>
      <!-- End Sub-Head Time Schedule -->

      <!-- Sub-Head Time Schedule Mobile-->
      <el-row :gutter="10" class="time-schedule-row-mobile">
        <div class="w-100 alignment-subhead-active">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple-light switch-mobile">
              <p class="hide-complete m-0 pe-2">Hide Complete</p>
              <el-switch v-model="alwaysOn" class="swith-dialog" active-color="#89BF40" inactive-color="#4A4A4A"> </el-switch>
            </div>
          </el-col>

          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple time-schedule-heading">
              <p class="m-0">
                <span>
                  <img src="~@/assests/icons/timingschedule-menu.svg" alt="" />
                </span>
                Timing Schedule</p>
            </div>
          </el-col>
        </div>
      </el-row>
      <!-- End Sub-Head Time Schedule Mobile-->

      <!--  Time Schedule Content -->
      <el-row :gutter="10" class="h-100">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class=" table-wrapper">
          <div class=" time-schedule-wrap">
            <div class="header-text">
              <p>Timing Schedule</p>
              <!-- <p style="color: white;"> {{ selectedDate }}</p> -->
              <span>
                <p class="hide-complete pe-2 pt-1">Hide Complete</p>
                <el-switch v-model="alwaysOn" class="swith-dialog  pt-2" active-color="#89BF40" inactive-color="#4A4A4A"> </el-switch>
              </span>
            </div>
          </div>

          <div class="">
            <div class="report-table h-100">
              <!-- Time Schedule Table Starts -->

              <el-table
                v-loading="isLoading"
                element-loading-background="rgba(0, 0, 0, 0.8)"
                :data="timingSchedule"
                style="width: 100%"
                class="max-height-timeschedule"
                max-height="400px"
                stripe
              >

                <el-table-column prop="tag" :sort-orders="['ascending', 'descending']"  label="Tag" width="75px" class="tag-fixed-column text-center">
                  <template slot="header" slot-scope="scope">
                    <span class="tag-icon table-header-span" style="cursor: pointer;"
                      >{{ scope.column.label }}
                  </span>
                  </template>
                  <template slot-scope="scope">
                    <span class="tag-style">
                      <div class="row-tag-style" @click="showTag(scope.row.round, scope.row.tag )">
                        {{ scope.row.tag ? scope.row.tag.tag : '' }}
                      </div>
                    </span>
                    <hr
                      v-if="scope.row.divider"
                      style="
                        margin: 5px 0 0 0px !important;
                        border: 1px solid white;
                        width: 100vw;
                        opacity: 1;
                        position: absolute;
                        z-index: 99;
                      "
                    />
                  </template>
                </el-table-column>

                <el-table-column prop="throughHole"  label="Last Hole" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span class="tag-icon table-header-span" style="cursor: pointer; ">{{ scope.column.label }}
                      <!-- <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'throughHole' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'throughHole' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'throughHole'
                      }"
                    /> -->
                       </span>

                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">
                      <div class="row-tag-style" @click="showHole(scope.row.throughHole, scope.row.sectionNumber)">
                        {{ scope.row.throughHole }}
                      </div>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column prop="holeSchedule"  label="Schedule" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span class="table-header-span">{{ scope.column.label }} </span>
                  </template>
                  <template slot-scope="scope">
                    <span class="tag-style">{{ scope.row.holeSchedule }}</span>
                  </template>
                </el-table-column>

                <el-table-column prop="pace"  label="Pace" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span class="table-header-span" >{{ scope.column.label }} </span>
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">{{ scope.row.pace }}</span>
                  </template>
                </el-table-column>

                <el-table-column prop="paceGap"  label="Positional Gap" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span class="table-header-span"> {{ scope.column.label }} </span>
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">
                      <div class="custom-class" :style="scope.row.color ? { backgroundColor: scope.row.color } : {}">
                        {{ scope.row.paceGap == 'null' ? '-' : scope.row.paceGap }}
                      </div>
                    </span>
                  </template>
                </el-table-column>

              </el-table>

              <!-- Time Schedule Table Ends -->
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div v-if="showTagComponent">
      <TagComponent :selectedDate="selectedDate" :deviceId="tagId" :deviceName="tagName" @holeFromDevice="sendHoleFromDevice" @showHoleTable="showHoleTable" @backToMainTable="backToMainTable" />
    </div>
    <div v-if="showHoleComponent">
      <HoleComponent
          :selectedDate="selectedDate"
          :holeFromDevice="holeFromDevices"
          :throughHoleValue="selectedThroughHole"
          :sectionNumber="sectionNumber"
          @showTag="showTagTable"
          @backToMainTable="backToMainTable" />
    </div>
  </div>

  <!-- End Time Schedule Content -->
</template>

<script>
import Calendar from './Calendar.vue'
import TagComponent from './Tag/TagComponent.vue'
import HoleComponent from './Hole/HoleComponent.vue'

export default {
  prop:{

  },
  mounted() {
    // this.pagintionDropdown()
    this.getTimingSchedule()
  },
  created() {
    this.intervalId = setInterval(() => {
      this.getTimingSchedule()
    }, 30000)
  },
  beforeDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  },
  data() {
    return {
      timingSchedule: '',
      holeFromDevices: '',
      sectionNumber: '',
      showTagComponent: false,
      showHoleComponent: false,
      showTimingSchedule: true,
      tagId: '',
      tagName: '',
      selectedDate: '',
      selectedThroughHole: '',
      currentPage: 1,
      alwaysOn: false,
      pageSize: 10,
      totalSize: 0,
      customeSelector: '',
      isRotateClassApply: '',
      isLoading: true,
      sortData : {
        prop: "",
        order: ""
      },
      sortValue : 'startTime asc',
      intervalId: null,
    }
  },
  watch: {
    alwaysOn: 'getTimingSchedule',
    selectedDate: 'getTimingSchedule',
  },
  methods: {
    tableRowClassName({row, rowIndex}) {
      if (row.divider === true) {
        return 'row-divider-line';
      }
      return '';
    },
    handleSortChange(obj){
      console.log("Sorting Object:", obj);

      let newProp = obj.property;

      if (this.sortData.prop === newProp) {
        if (this.sortData.order === 'ascending') {
          this.sortData.order = 'descending';
        } else {
          this.sortData.order = 'ascending';
        }
      } else {
        this.sortData.prop = newProp;
        this.sortData.order = 'ascending';
      }

      this.isRotateClassApply = this.sortData.prop;

      var order = "";
      if (this.sortData.order === "ascending") {
        order = "asc";
      } else if (this.sortData.order === "descending") {
        order = "desc";
      }
      let prop = this.sortData.prop;
      let sorted = encodeURIComponent(prop) + " " + encodeURIComponent(order);
      this.sortValue = sorted;
      this.getTimingSchedule();

    },
    showTag(id, name) {
      this.showTagComponent = true
      this.showTimingSchedule = false
      this.showHoleComponent = false
      this.tagId = id
      this.tagName = name.tag
      // alert(this.tagId)
    },
    showTagTable(obj) {

      if (this.showTagComponent == false) {
         this.tagName = obj.tag
         this.tagId = obj.id
        this.showTagComponent = true
        this.showHoleComponent = false
      }
    },
    showHoleTable() {
      if (this.showHoleComponent === false) {
        this.showTagComponent = false
        this.showHoleComponent = true
      }
    },
    sendHoleFromDevice(data){
      this.holeFromDevices = data.holeNumber
      this.sectionNumber = data.sectionNumber
    },
    backToMainTable() {
      this.showTimingSchedule = true
      this.showHoleComponent = false
      this.showTagComponent = false
    },
    showHole(throughHoleValue, sectionNumber) {
      this.sectionNumber = sectionNumber
      this.showTagComponent = false
      this.showTimingSchedule = false
      this.showHoleComponent = true
      this.selectedThroughHole = throughHoleValue
    },
   handleDateSelected(selectedDate) {
      this.selectedDate = selectedDate
    },
    async getTimingSchedule() {
      let params = {
        sort : this.sortValue
      }
    try {
      this.isLoading = true
      const dateToUse = this.selectedDate ? this.selectedDate : new Date().toISOString().split('T')[0]
      const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/timingschedule/schedules/${dateToUse}/${this.alwaysOn}`,{params})

      const dividerInterval = Math.floor(response.length / 4) || 1; // Ensure at least 1 to avoid division by zero
      this.timingSchedule = response.map((item, index) => {
        if ((index + 1) % dividerInterval === 0) {
          return { ...item, divider: true };
        }
        return item;
      });
      this.isLoading = false

    } catch (error) {
      console.error('API Error:', error)
    }
    },

    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.currentPage = newPage
      this.getReportByDate()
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
    Calendar,
    TagComponent,
    HoleComponent,
  },
}
</script>
<style scoped>

.arrow-inactive {
  opacity: 0.3;
}
.interaction-heading > p {
  display: flex;
  align-items: center;
}
.interaction-heading > p > span {
  padding-right: 10px;
}
.custom-class {
  color: '#FFF';
  text-align: center;
  font-family: Roboto;
  padding: 0px 10px;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  border-radius: 20px;
}
:deep.select-value-assignment .el-input__inner {
  border-radius: 5px;
  padding-top: 6px;
  background-color: #4a4a4a !important;
}

:deep.select-value-assignment .el-icon-arrow-up {
  margin-top: 2px;
}

.last-fix {
  color: #89bf40;
}

.tag-style {
  display: flex;
  justify-content: center;
}

:deep.el-table_1_column_8 {
  display: flex;
  justify-content: center;
}

:deep .vd-picker__input {
  padding: 0px 8px !important;
}

::v-deep .el-table .el-table__row .cell {
  padding: 0px !important;
}

.tag-icon {
  width: 100%;
  display: flex;
  justify-content: space-between;
  /* margin-right: 5px; */
}
.el-table td.el-table__cell div {
  display: flex;
  justify-content: space-between;
}

.report-table .el-button[data-v-71c563cd],
.el-button[data-v-71c563cd]:hover,
.el-button[data-v-71c563cd]:focus {
  background-color: #4a4a4a;
  color: #ffffff80;
}

.report-table .el-button {
  background-color: #4a4a4a;
}

.el-dropdown-menu {
  width: 200px;
  background-color: #4a4a4a;
  border: none;
}

.el-dropdown-menu__item {
  color: white;
}

.el-dropdown-menu__item:focus,
.el-dropdown-menu__item:not(.is-disabled):hover {
  background-color: #6d6d6d;
  color: white;
}

:deep.el-dropdown-menu .popper__arrow {
  display: none !important;
}

::v-deep .el-table .divider-row td {
  border-bottom: 2px solid white !important;
  /* Optional: add a little extra padding to emphasize the break */
  padding-bottom: 10px !important;
}

/* Ensures the stripe effect doesn't hide your white line */
::v-deep .el-table--stripe .el-table__body tr.divider-row td {
  border-bottom: 2px solid white !important;
}

.el-dropdown-selfdefine {
  width: 200px;
  padding-top: 8px !important;
  padding-bottom: 8px !important;
  background-color: #4a4a4a;
}

::v-deep .el-textarea__inner {
  border-radius: 4px;
  background: #4a4a4a;
  color: #fff;
  border: none !important;
}
/*
::v-deep .el-table th.el-table__cell.is-leaf .cell {
  border-right: 0.5px solid #4a4a4a !important;
} */

::v-deep .el-textarea__inner:focus {
  border: 1px solid#89bf40 !important;
}

.disable-save-button {
  border-radius: 4px;
  background: #6d6d6d !important;
}

.disable-save-button:hover {
  border-radius: 4px;
  background: #6d6d6d !important;
}

.hidden-toggle-fence {
  display: none !important;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  height: 25px;
  color: #ffff;
}

.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.switch-button-tee-on {
  top: -1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}

.switch input:checked + .slider {
  background-color: #89bf40;
}

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell {
  width: 85% !important;
  border: none !important;
}

.switch input:checked + .slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: '';
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 50px;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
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

::v-deep .el-table__body-wrapper.is-scrolling-none::-webkit-scrollbar {
  width: 4px !important;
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
  right: 4px !important;
  top: 0px !important;
  margin-bottom: 7px !important;
}

::v-deep .el-table--scrollable-x .el-table__body-wrapper::-webkit-scrollbar {
  width: 4px !important;
  height: 6px !important;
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

@media (max-width: 991px) {
  .margin-left-arrow {
    display: none;
  }
  .table-header-span {
    font-size: 12px;
    word-break: keep-all;
  }
}

@media only screen and (max-width: 991px) and (min-width: 350px) {
  .max-height-timeschedule, ::v-deep .el-table__body-wrapper, .table-wrapper{
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}
</style>
