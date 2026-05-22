<template>
  <div class="h-100">
    <div class="h-100">
      <!-- Sub-Head Tag Number -->
      <el-row :gutter="10" class="usermanagement-row time-schedule-row-table">
        <div class="w-100 alignment-subhead-active">
          <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="15">
            <div class="grid-content bg-purple interaction-heading">
              <p class="m-0">
                <span>
                  <img src="~@/assests/icons/timingschedule-hole.svg" alt="" />
                </span>
                Device {{deviceName}}
              </p>

              <p v-if="devicePlayers">
                <small class="small-text-head ps-5">{{devicePlayers.join(' | ')}} </small>
              </p>

            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5">
            <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main">
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Timing Schedule
                </el-breadcrumb-item>
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-inner"> Device {{deviceName}}</el-breadcrumb-item>
              </el-breadcrumb>
            </div>
          </el-col>
        </div>
      </el-row>
      <!-- End Sub-Head Tag Number -->
      <!-- Sub-Head Tag Number Mobile-->
      <el-row :gutter="10" class="time-schedule-row-mobile" >
        <div class="w-100 alignment-subhead-active">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple time-schedule-heading">
              <p class="m-0">
                <span>
                  <img src="~@/assests/icons/timingschedule-hole.svg" alt="" />
                </span>
                Device {{deviceName}}</p>
                <p v-if="devicePlayers">
                <small class="small-text-head ps-5">{{devicePlayers.join(' | ')}} </small>
              </p>

              <span @click="backToTimingScheduleTable" class="d-flex py-1 responsive-back"> <img src="~@/assests/icons/left-arrow.svg" /> Back</span>

            </div>
          </el-col>
        </div>
      </el-row>
      <!-- End Sub-Head Tag Number Mobile-->

      <!--  Tag Number Content -->
      <el-row :gutter="10" class="h-100">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="h-100">
          <div class="table-wrapper">
            <div class="header-text-group">
              <span @click="backToTimingScheduleTable" class="d-flex"> <img
                  src="~@/assests/icons/left-arrow.svg" /> Back</span>

              <p class="m-0">Timing Schedule</p>
              <!-- <p style="color: white;"> {{ deviceId }}</p> -->
            </div>
          </div>

          <div class="table-wrapper">
            <div class="report-table h-100">
              <!-- Tag Table Starts -->
              <el-table :data="tagDevice" class="max-height-timeschedule" style="width: 100%"
                max-height="400px" stripe>
                <el-table-column prop="hole"  label="Last Hole" width="75px"
                  :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'hole' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'hole' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'hole'
                      }" />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">
                      <div class="row-tag-style" @click="showHoleComponentForTag(scope.row.hole)">
                        {{ scope.row.hole }}
                      </div>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column prop="schedule"  label="Schedule" width="75px"
                  :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'schedule' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'schedule' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'schedule'
                      }" />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">{{ scope.row.schedule }}</span>
                  </template>
                </el-table-column>

                <el-table-column prop="actual"  label="Complete" width="75px"
                  :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'actual' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'actual' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'actual'
                      }" />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">{{ scope.row.actual }}</span>
                  </template>
                </el-table-column>

                <el-table-column prop="pace"  label="Pace" width="75px"
                  :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'pace' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'pace' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'pace'
                      }" />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">
                      <!-- <div class="custom-class" :style="{ 'background-color': scope.row.color + ' !important' }"> -->
                      <div class="custom-class" >
                      {{ scope.row.pace }}
                      </div>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column prop="positionalGap"  label="Positional Gap" width="75px"
                  :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer; white-space: normal;"> {{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'positionalGap' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'positionalGap' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'positionalGap'
                      }" />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">
                      <div class="custom-class" :style="{ 'background-color': scope.row.color + ' !important' }">

                        {{ scope.row.positionalGap == null ? '-' : scope.row.positionalGap }}

                      </div>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column v-if="shouldShowLastFixColumn" class-name="last-column" prop="last_fix" label="" width="300px" :align="'right'">
                  <template slot-scope="scope">
                    <span class="tag-style-link">
                      <div @click="showHoleComponentForTag(scope.row.hole)">
                        <p class="view-link-tag">View Hole</p>
                      </div>
                    </span>
                  </template>
                </el-table-column>
              </el-table>

              <!-- Tag Table Ends -->

            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
  <!-- End Interactions Content -->
</template>

<script>
import HoleComponent from '../Hole/HoleComponent.vue'
export default {
  props: {
    deviceId: {
      type: String,
      required: true,
    },
    deviceName: {
      type: String,
      required: true,
    },
    selectedDate: {
      type: String,
      required: true,
    },
  },
  mounted() {
    // alert('device')
    this.roundView()
    // this.pagintionDropdown()
  },
  computed: {
    shouldShowLastFixColumn() {
      return window.innerWidth > 991;
    },
  },
  created() {
    this.intervalId = setInterval(() => {
      this.roundView()
    }, 30000)
  },
  beforeDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  },
  data() {
    return {
      tagDevice: [],
      currentPage: 1,
      alwaysOn: false,
      showHoleComponent: false,
      intervalId: null,
      selectedTag: null,
      pageSize: 10,
      totalSize: 0,
      customeSelector: '',
      isRotateClassApply: 'hole',
      selectedThroughHole: '',
      devicePlayers: [],
      sortData: {
        prop: "hole",
        order: "ascending"
      },
      sortValue: 'hole asc',
      sectionNumber: '',
    }
  },
  methods: {
    backToTimingScheduleTable() {
      this.$emit('backToMainTable')
    },
    showHoleComponentForTag(holeNumber) {
      this.showHoleComponent = true
      this.selectedThroughHole = holeNumber
      const sectionNumber = this.tagDevice.filter(item => item.hole === holeNumber)[0]?.sec || '';
      this.$emit('holeFromDevice', { holeNumber, sectionNumber })
      this.$emit('showHoleTable', true)
    },
    async roundView() {
      this.devicePlayers = []

      let params = {}
      if (this.sortValue) {
        params.sort = this.sortValue
      }

      try {
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/timingschedule/round/${this.deviceId}`, { params })
        this.tagDevice = response.holeData
        this.devicePlayers = response.players
      } catch (error) {
        console.error('API Error:', error)
      }
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.currentPage = newPage
      this.getReportByDate()
    },
    handleSortChange(obj) {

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

      this.roundView();
    },
    // handleSizeChange(newPageSize) {
    //   this.pageSize = newPageSize
    //   this.currentPage = 1
    //   this.pagintionDropdown()
    //   this.getReportByDate()
    // },
    //--------------PAGINATION DROPDOWN------------------
    // pagintionDropdown() {
    //   this.$nextTick(() => {
    //     this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`
    //     document.querySelectorAll('.el-select-dropdown__item').forEach((cur) => {
    //       if (cur.childNodes[0].innerHTML != undefined) {
    //         cur.childNodes[0].innerHTML = cur.childNodes[0].innerHTML.split('/')[0]
    //       }
    //     })
    //   })
    // },
    handleClose(done) {
      this.$confirm('Are you sure to close this dialog?')
        .then(() => {
          done()
        })
        .catch(() => { })
    },
  },
  components: {
    HoleComponent,
  },
}
</script>
<style scoped>
.arrow-inactive {
  opacity: 0.3;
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

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell {
  width: 85% !important;
  border: none !important;
}
.alignment-subhead-active{
  display: flex;
    align-items: center;
}
.group-tag-line {
  color: #fff;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  padding-left: 25px;
}
.responsive-back{
  font-family: Roboto;
    font-size: 14px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: 0em;
    text-align: center;
    color: #fff;
}

.interaction-heading .player-subhead{
  color: var(--Tag-Light-Gray, #ADADAD);
text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
-webkit-text-stroke-width: 1;
-webkit-text-stroke-color: #000;
font-family: "Barlow Condensed";
font-size: 16px;
font-style: normal;
font-weight: 600;
line-height: 12px; /* 75% */
text-transform: uppercase;
}
.interaction-heading>p {
  display: flex;
  align-items: center;
}
.interaction-heading>p > span {
  padding-right: 10px;
}

.usermanagement-breadcrumbs-main{
  display: flex;
  justify-content: flex-end;
}
.last-fix {
  color: #89bf40;
}

.tag-style {
  display: flex;
  justify-content: center;
}

.tag-style-link {
  display: flex;
  justify-content: end;
}

:deep.el-table_1_column_8 {
  display: flex;
  justify-content: center;
}

::v-deep .el-table .el-table__row .cell {
  padding: 0px !important;
}

.tag-icon {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-right: 20px;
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

/* ::v-deep .el-table th.el-table__cell.is-leaf .cell {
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

.small-text-head {
  color: #FFF;
  text-overflow: ellipsis;
  white-space: normal;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;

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

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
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

@media only screen and (max-width: 991px) and (min-width: 350px) {
  .max-height-timeschedule, ::v-deep .el-table__body-wrapper, .table-wrapper{
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}

@media (max-width: 991px) {
  .margin-left-arrow {
    display: none;
  }

  ::v-deep .last-column {
    display: none;
    width: 0px !important;
  }

  .table-header-span {
    font-size: 12px;
    word-break: keep-all;
  }
}


</style>
