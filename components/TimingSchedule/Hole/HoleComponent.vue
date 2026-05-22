<template>
  <div>
    <!-- <div v-if="showTagComponent">
      <TagComponentWay :tagOfHole="tagFromHole" :idOfHole="idFromHole"/>
    </div> -->
<!-- {{ throughHoleValue }} -->
<!-- {{ holeFromDevice }} -->
<!-- {{ sectionNumber }} -->
    <div>
      <!-- Sub-Head Hole -->
      <el-row :gutter="10" class="usermanagement-row time-schedule-row-table">
        <div class="w-100 alignment-subhead-active">
          <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="15">
            <div class="grid-content bg-purple interaction-heading">
              <p class="m-0">
                <span>
                  <img src="~@/assests/icons/timingschedule-hole.svg" alt="" />
                </span>
                Hole {{ throughHoleValue }}</p>
                <!-- Hole {{ latestHoleValue }}</p> -->
              <!-- <p style="color: white;"> {{ throughHoleValue }}</p> -->

            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5">
            <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main">
              <el-breadcrumb separator-class="el-icon-arrow-right ">
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-breadcrumbs">Timing Schedule </el-breadcrumb-item>
                <el-breadcrumb-item :to="{ path: '#' }" class="interaction-inner"> Hole {{ throughHoleValue }}</el-breadcrumb-item>
              </el-breadcrumb>
            </div>
          </el-col>
        </div>
      </el-row>
      <!-- End Sub-Head Hole -->

      <!-- Sub-Head Hole Mobile-->
      <el-row :gutter="10" class="time-schedule-row-mobile">
        <div class="w-100 alignment-subhead-active">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="grid-content bg-purple time-schedule-heading">
              <p class="m-0"> <span>
                  <img src="~@/assests/icons/timingschedule-hole.svg" alt="" />
                </span> Hole {{ throughHoleValue }}</p>

                <span @click="backToTimingScheduleTable" class="d-flex py-1 responsive-back"> <img src="~@/assests/icons/left-arrow.svg" /> Back</span>

            </div>
          </el-col>
        </div>
      </el-row>
      <!-- End Sub-Head Hole Mobile-->

      <!--  Interactions Content -->
      <el-row :gutter="10">
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
          <div class="table-wrapper">
            <div class="header-text-group">
              <span @click="backToTimingScheduleTable" class="d-flex"> <img src="~@/assests/icons/left-arrow.svg" /> Back</span>

              <p class="m-0">Timing Schedule</p>
            </div>
          </div>

          <div class="table-wrapper">
            <div class="report-table h-100">
              <!-- Hole Table Starts -->
              <el-table :data="tagHoles" style="width: 100%" class="max-height-timeschedule" max-height="400px" stripe>
                <el-table-column prop="tag" label="Tag" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'tag' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'tag' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'tag'
                      }"
                    />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">
                      <div class="row-tag-style" @click="showTagComponentForHole(scope.row.round, scope.row.tag)">
                        {{ scope.row.tag }}
                      </div>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column prop="schedule" label="Schedule" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'schedule' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'schedule' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'schedule'
                      }"
                    />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">{{ scope.row.schedule }}</span>
                  </template>
                </el-table-column>

                <el-table-column prop="actual" label="Complete" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'actual' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'actual' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'actual'
                      }"
                    />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">{{ scope.row.actual }}</span>
                  </template>
                </el-table-column>

                <el-table-column prop="pace" label="Pace" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;">{{ scope.column.label }} </span>
                    <img  @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'pace' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'pace' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'pace'
                      }"
                    />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">{{ scope.row.pace }}</span>
                  </template>
                </el-table-column>

                <el-table-column prop="gapTime" label="Positional Gap" width="75px" :sort-orders="['ascending', 'descending']">
                  <template slot="header" slot-scope="scope">
                    <span @click="handleSortChange(scope.column)" class="table-header-span" style="cursor: pointer;"> {{ scope.column.label }} </span>
                    <img @click="handleSortChange(scope.column)" ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                      :class="{
                        'rotate-arrow-accending': isRotateClassApply == 'gapTime' && sortData.order == 'ascending',
                        'rotate-arrow-decending': isRotateClassApply == 'gapTime' && sortData.order == 'descending',
                        'arrow-inactive': isRotateClassApply != 'gapTime'
                      }"
                    />
                  </template>

                  <template slot-scope="scope">
                    <span class="tag-style">
                      <div>
                        {{ scope.row.gapTime == null ? '-' : scope.row.gapTime }}
                      </div>
                    </span>
                  </template>
                </el-table-column>

                <el-table-column v-if="shouldShowLastFixColumn" class-name="last-column" prop="last_fix" label="" width="300px" :align="'right'">
                  <template slot-scope="scope">
                    <span class="tag-style-link">
                      <div @click="showTagComponentForHole(scope.row.round, scope.row.tag)">
                        <p class="view-link-tag" >View Group</p>
                      </div>
                    </span>
                  </template>
                </el-table-column>
              </el-table>

              <!-- Hole Table Ends -->
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
  <!-- End Interactions Content -->
</template>

<script>
import TagComponentWay from '../Tag/TagComponent.vue'
export default {
  props: {
    throughHoleValue: {
      type: String,
      required: true,
    },
    holeFromDevice: {
      type: String,
      required: true,
    },
    sectionNumber: {
      type: String,
      required: true,
    },
    selectedDate: {
      type: String,
      required: true,
    }
  },
  watch: {
    throughHoleValue: {
      immediate: true,
      handler(newValue){
      this.latestHoleValue = newValue
      this.getHoles() // <-- No arguments needed
      }
    },
    holeFromDevice: {
      immediate: true,
      handler(newValue){
      this.latestHoleValue = newValue
      this.getHoles() // <-- No arguments needed
      }
    },
  },
  created() {
    this.intervalId = setInterval(() => {
      this.getHoles()
    }, 30000)
  },
  beforeDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  },
  mounted() {
    // this.getHoles(this.latestHoleValue, this.selectedDate)
  },
  computed: {
    shouldShowLastFixColumn() {
      return window.innerWidth > 991; // Change this condition as needed
    },
  },
  data() {
    return {
      tagHoles: '',
      latestHoleValue: '',
      currentPage: 1,
      alwaysOn: false,
      showTagComponent: false,
      tagFromHole: '',
      idFromHole: '',
      pageSize: 10,
      showDiv: 'first',
      totalSize: 0,
      customeSelector: '',
      isRotateClassApply: 'tag',
      sortData : {
        prop: "tag",
        order: "ascending"
      },
      intervalId: null,
      sortValue : 'tag asc',
    }
  },
  methods: {
    backToTimingScheduleTable() {
      this.$emit('backToMainTable')
    },
    showTagComponentForHole(id,tag) {
      this.tagFromHole = tag
      this.idFromHole = id
      this.showTagComponent = true
      this.$emit('showTag',{tag,id})
    },
    async getHoles() {
      // Create params object
      let params = {}
      if (this.sortValue) {
        params.sort = this.sortValue
      }

      try {
        const dateToUse = this.selectedDate || new Date().toISOString().split('T')[0]
        // Pass params to the $get request
        const response = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/timingschedule/hole/${this.sectionNumber}/${dateToUse}`, { params });
        this.tagHoles = response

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
      this.getHoles();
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
    TagComponentWay,
  },
}
</script>
<style scoped>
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

.arrow-inactive {
  opacity: 0.3;
}
.alignment-subhead-active {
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

.interaction-heading > p {
  display: flex;
  align-items: center;
}
.interaction-heading > p > span {
 padding-right: 10px;
}
.last-fix {
  color: #89bf40;
}
.usermanagement-breadcrumbs-main {
  display: flex;
  justify-content: flex-end;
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
  margin-right: 5px;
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

::v-deep .el-table th.el-table__cell.is-leaf .cell {
  border-right: 0px solid #4a4a4a !important;
}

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
.responsive-back{
  font-family: Roboto;
    font-size: 14px;
    font-weight: 400;
    line-height: 40px;
    letter-spacing: 0em;
    text-align: center;
    color: #fff;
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
    width: 0px !important;;
  }

  .table-header-span {
    font-size: 12px;
    word-break: keep-all;
  }
}

</style>
