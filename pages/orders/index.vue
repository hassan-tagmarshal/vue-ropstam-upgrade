<template>
  <div class="interaction-main">
    <el-container class="container-main-interactions">
      <el-header>
        <HeaderTee @sideBarToggle="isShow = !isShow" />
      </el-header>
      <Transition duration="100" name="bounce">
        <SideBar v-if="isShow" />
      </Transition>
      <el-main class="interaction-main-head">
        <div>
          <div v-if="showTimingSchedule">
            <!-- Sub-Head Time Schedule -->
            <el-row
              :gutter="10"
              class="usermanagement-row time-schedule-row-table"
            >
              <div class="w-100 alignment-subhead-active">
                <div class="grid-content bg-purple interaction-heading">
                  <p class="m-0">F&B Orders</p>
                </div>

                <div
                  class="d-flex align-items-center"
                  style="justify-content: end; gap: 5px"
                >
                  <div
                    class="grid-content bg-purple-light usermanagement-breadcrumbs-main time-schedule-breadcrumbs pe-5"
                  >
                    <el-breadcrumb separator-class="el-icon-arrow-right ">
                      <el-breadcrumb-item
                        :to="{ path: 'menu-orders' }"
                        class="interaction-breadcrumbs"
                        >F&B
                      </el-breadcrumb-item>
                      <el-breadcrumb-item
                        :to="{ path: 'menu-orders' }"
                        class="interaction-inner"
                      >
                        Orders</el-breadcrumb-item
                      >
                    </el-breadcrumb>
                  </div>

                  <div
                    class="grid-content bg-purple-light"
                    style="width: 50%; cursor: pointer"
                  >
                    <div class="demo-input-suffix">
                      <Calendar @report-data="handleReportData" />
                    </div>
                  </div>
                </div>
              </div>
            </el-row>
            <!-- End Sub-Head Time Schedule -->

            <!--  Time Schedule Content -->
            <el-row :gutter="10" class="h-100">
              <el-col
                :xs="24"
                :sm="24"
                :md="24"
                :lg="24"
                :xl="24"
                class="h-100"
              >
                <div class="table-wrapper time-schedule-wrap order-status">
                  <div class="kitchen header-text">
                    <p style="font-weight: 700">Orders</p>
                    <!-- <p style="color: white;"> {{ 
                                            selectedDate }}</p> -->
                    <div
                      class="d-flex"
                      style="
                        justify-content: center;
                        align-items: baseline;
                        gap: 5px;
                      "
                    >
                      <p>Show Complete</p>
                      <label class="switch me-3">
                        <input
                          id="checkbox"
                          @click="toggleComplete"
                          type="checkbox"
                          style="visibility: hidden"
                          v-model="showComplete"
                        />
                        <span class="slider round text-center">
                          <span
                            class="switch-button-tee-on"
                            style="font-size: xx-small"
                            >Show</span
                          >
                          <span
                            class="switch-button-tee-off"
                            style="font-size: xx-small"
                            >Hide</span
                          >
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                <div class="table-wrapper">
                  <div>
                    <el-table
                      element-loading-background="rgba(0, 0, 0, 0.8)"
                      v-loading="loading"
                      :data="allOrders"
                      style="width: 100%"
                      class="max-height-timeschedule pb-3 px-2"
                      max-height="400px"
                      stripe
                    >
                      <!-- Columns definition -->
                      <el-table-column
                        prop="tag"
                        label="Tag#"
                        width="90px"
                        sortable
                        :sort-orders="['ascending', 'descending']"
                        class="tag-fixed-column text-center"
                      >
                        <template slot="header" slot-scope="scope">
                          <span
                            >{{ scope.column.label }}
                            <img
                              ref="rowRef"
                              style="margin-right: 20px !important"
                              class="margin-left-arrow"
                              src="~@/assests/icons/arrow-interactions.svg"
                              alt=""
                              :class="[
                                isRotateClassApply == 'isActive'
                                  ? 'rotate-arrow-accending'
                                  : 'rotate-arrow-decending',
                              ]"
                            />
                          </span>
                        </template>
                        <template slot-scope="scope" style="margin-left: 10px">
                          <span class="tag-style-orders">
                            <div
                              class="row-tag-style-orders"
                              :style="{
                                backgroundColor: scope.row.tag.color,
                                color: 'white',
                                width: '23.438px',
                                height: '24px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                border: '1px solid white',
                              }"
                            >
                              {{ scope.row.tag.number }}
                            </div>
                          </span>
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="date"
                        sortable
                        label="Order Date & Time"
                        width="170px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot="header" slot-scope="scope">
                          <span
                            >{{ scope.column.label }}
                            <img
                              ref="rowRef"
                              style="margin-right: 20px !important"
                              class="margin-left-arrow"
                              src="~@/assests/icons/arrow-interactions.svg"
                              alt=""
                              :class="[
                                isRotateClassApply == 'isActive'
                                  ? 'rotate-arrow-accending'
                                  : 'rotate-arrow-decending',
                              ]"
                            />
                          </span>
                        </template>
                        <template slot-scope="scope">
                          <span class="tag-style-orders">{{ scope.row.date }}</span>
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="items"
                        sortable
                        label="Items"
                        width="210px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot="header" slot-scope="scope">
                          <span
                            >{{ scope.column.label }}
                            <img
                              ref="rowRef"
                              style="margin-right: 20px !important"
                              class="margin-left-arrow"
                              src="~@/assests/icons/arrow-interactions.svg"
                              alt=""
                              :class="[
                                isRotateClassApply == 'isActive'
                                  ? 'rotate-arrow-accending'
                                  : 'rotate-arrow-decending',
                              ]"
                            />
                          </span>
                        </template>
                        <template slot-scope="scope">
                          <ul
                            class="tag-style-orders"
                            style="
                              margin: 0px !important ;
                              padding-left: 1.7rem;
                            "
                            v-for="item in scope.row.items"
                            :key="item"
                          >
                            <li>
                              <span
                                style="margin-left: 0px !important"
                              >
                                {{ item }}
                              </span>
                            </li>
                          </ul>
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="specialInstructions"
                        sortable
                        label="Special Instructions"
                        width="200px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot="header" slot-scope="scope">
                          <span
                            >{{ scope.column.label }}
                            <img
                              ref="rowRef"
                              style="margin-right: 20px !important"
                              class="margin-left-arrow"
                              src="~@/assests/icons/arrow-interactions.svg"
                              alt=""
                              :class="[
                                isRotateClassApply == 'isActive'
                                  ? 'rotate-arrow-accending'
                                  : 'rotate-arrow-decending',
                              ]"
                            />
                          </span>
                        </template>
                        <template slot-scope="scope">
                          <span class="tag-style-orders">{{
                            scope.row.specialInstructions
                          }}</span>
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="players"
                        sortable
                        label="Players"
                        width="170px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot-scope="scope">
                          <ul
                            class="tag-style-orders"
                            style="margin: 0px !important; padding-left: 1.7rem"
                            v-for="player in scope.row.players"
                            :key="player"
                          >
                            <li>
                              <span
                                style="margin-left: 0px !important"
                              >
                                {{ player }}
                              </span>
                            </li>
                          </ul>
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="section"
                        sortable
                        label="Tag Current Hole"
                        width="140px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot-scope="scope">
                          <span class="tag-style-orders">{{ scope.row.section }}</span>
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="itemsCount"
                        sortable
                        label="Items"
                        width="60px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot-scope="scope">
                          <span class="tag-style-orders">{{
                            scope.row.itemsCount
                          }}</span>
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="total"
                        sortable
                        label="Total"
                        width="90px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot-scope="scope">
                          <span class="tag-style-orders">{{ scope.row.total }}</span> 
                        </template>
                      </el-table-column>

                      <el-table-column
                        prop="complete"
                        sortable
                        label="Action"
                        width="150px"
                        :sort-orders="['ascending', 'descending']"
                      >
                        <template slot-scope="scope">
                          <span
                            class="tag-style-orders"
                            style="cursor: pointer"
                            @click="
                              toggleOrderStatus(
                                scope.row.id,
                                scope.row.complete
                              )
                            "
                          >
                            <p
                              v-if="scope.row.complete"
                              style="
                                color: #89bf40;
                                margin: 0px;
                                padding-left: 10px;
                              "
                            >
                              Mark Incomplete
                            </p>
                            <p v-else style="color: gray; padding-left: 10px">
                              <el-button
                                size="mini"
                                type="success"
                                icon="el-icon-check"
                                circle
                                style="font-size: 12px"
                              ></el-button>
                              Mark Complete
                            </p>
                          </span>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      class="history-table"
                      layout="prev, pager, next"
                      :total="paginationData.totalRecords"
                      @current-change="handlePaginationChange"
                    >
                    </el-pagination>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import HeaderTee from "../../components/header/HeaderTee.vue";
import SideBar from "../../components/main-menu/SideBar.vue";
import WhiteLoaderIcon from "~/components/svgs/WhiteLoaderIcon";

import Calendar from "./calender/index.vue";
// import TagComponent from './Tag/TagComponent.vue'
// import HoleComponent from './Hole/HoleComponent.vue'

export default {
  data() {
    return {
      loading: false,
      isShow: false,
      timingSchedule: "",
      orderInterval: null,
      holeFromDevices: "",
      sectionNumber: "",
      showTagComponent: false,
      showHoleComponent: false,
      showTimingSchedule: true,
      tagId: "",
      tagName: "",
      selectedDate: "",
      selectedThroughHole: "",
      currentPage: 1,
      alwaysOn: true,
      pageSize: 10,
      totalSize: 0,
      customeSelector: "",
      isRotateClassApply: "",

      allOrders: [],
      paginationData: [],
      reportData: {
        startDate: "",
        endDate: "",
      },
      showComplete: false,
      LocalData: true,
      // isComplete: false
    };
  },
  props: {
    reportData: Object,
    searchOption: String,
  },

  components: {
    HeaderTee,
    WhiteLoaderIcon,
    SideBar,
    Calendar,
    // TagComponent,
  },

  mounted() {
    // this.pagintionDropdown()
    this.getOrders();
    this.orderInterval = setInterval(() => { 
      this.getOrders();
    }, 90000);  
    const vm = this;
    window.onload = function () {
      if (performance.navigation.type === 1) {
        console.log("Page reloaded");
        vm.LocalData = false;
        vm.isShow = true;
      }
    };
    if (this.LocalData == false) {
      this.$store.commit("mapDashboard/commitAllowLocalSidebarData", false);
    }
  },

  beforeDestroy() {
    if (this.orderInterval) {
      clearInterval(this.orderInterval);
    }
  },


  computed: {
    shouldShowLastFixColumn() {
      return window.innerWidth > 991; // Change this condition as needed
    },
  },
  methods: {
    // GET ORDERS
    async getOrders(pageNumber = 1, recordsPerPage = 10) {
      this.loading = true;
      let startDate;
      let endDate;
      const showComplete = this.showComplete;

      // Default to current date if startDate or endDate is not provided
      if (
        !this.reportData ||
        !this.reportData.startDate ||
        !this.reportData.endDate
      ) {
        const currentDate = new Date();
        startDate = currentDate.toISOString().split("T")[0];
        endDate = currentDate.toISOString().split("T")[0];
      } else {
        startDate = this.reportData.startDate;
        endDate = this.reportData.endDate;
      }
      try {
        const response = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/orders/${showComplete}?startDate=${startDate}&endDate=${endDate}&page=${pageNumber}&records=${recordsPerPage}`
        );
        this.allOrders = response.data;
        this.paginationData = response;
        this.loading = false;
      } catch (e) {
        console.error(e);
      }
    },

    handleReportData(data) {
      this.reportData = data;
      this.getOrders();
    },
    //   Pagination
    async handlePaginationChange(page) {
      await this.getOrders(page);
    },
    toggleComplete() {
      this.showComplete = !this.showComplete;
      this.getOrders();
    },

    async toggleOrderStatus(id, status) {
      const newStatus = !status; // Toggle the status
      const complete = { complete: newStatus };

      try {
        const response = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/orders/${id}/status`,
          complete
        );

        // Update the status locally to reflect the change
        const orderIndex = this.allOrders.findIndex((order) => order.id === id);
        if (orderIndex > -1) {
          this.$set(this.allOrders[orderIndex], "complete", newStatus);
        }
        this.$vToastify.success(response.message);
        this.getOrders()
      } catch (e) {
        console.error(e);
      }
    },
  },
};
</script>

<style scoped>
.interaction-heading > p {
  display: flex;
  align-items: center;
}

.interaction-heading > p > span {
  padding-right: 10px;
}

.custom-class {
  color: "#FFF";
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

.tag-style-orders {
  display: flex;
  justify-content: start;
  padding-left: 10px;
  border-left: 0.5px solid #4a4a4a !important;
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
  top: 1px !important;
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
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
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
  font-family: "Roboto";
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
  .max-height-timeschedule,
  ::v-deep .el-table__body-wrapper,
  .table-wrapper {
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}

.order-status {
  background-color: #222;
  padding-inline: 15px;
  padding-top: 10px;
  border-bottom: 1px solid #4a4a4a;
  border-radius: 10px 10px 0px 0px !important;
}

.order-status .header-text {
  display: flex;
  justify-content: space-between;
  color: white;
}

.el-table,
.el-table__expanded-cell {
  border-radius: 0px 0px 10px 10px !important;
}

.kitchen .switch .slider.round {
  border-radius: 34px;
  width: 60px !important;
  height: 28px !important;
}

.kitchen .switch .slider:before {
  position: absolute;
  content: "";
  height: 26px !important;
  width: 26px !important;
  left: 2px;
  bottom: 1.3px;
  background-color: #fff;
  transition: 0.4s;
}

.kitchen .switch input:checked + .slider:before {
  transform: translateX(29px) !important;
}

.kitchen .switch-button-tee-on {
  left: -4px;
}

.kitchen .switch-button-tee-off {
  right: -4px;
  top: -24px;
}

::v-deep .el-loading-mask {
  position: absolute;
  z-index: 2000;
  background-color: rgba(0, 0, 0, 0.8) !important;
  margin: 0;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transition: opacity 0.3s;
}
</style>
