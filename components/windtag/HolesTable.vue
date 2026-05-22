<template>
  <div class="devices-table">
    <!-- Devices Table Starts -->
    <el-table
      v-loading="isLoading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :data="getHoles"
      :default-sort="{ order: 'ascending' }"
      style="width: 100%"
      max-height="400px"
      stripe
    >
      <el-table-column
        prop="hole"
        label="Hole"
        width="120px"
      >
        <template slot="header" slot-scope="scope">
          <div @click="handleSortChange(scope.column)" class="d-flex set-width">
            <div class="">{{ scope.column.label }}</div>
            <div class="">
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getSortClass(scope.column)"
              />
            </div>
          </div>
        </template>

        <template slot-scope="scope">
          <span>{{ scope.row.hole }}</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="last_updated"
        label="Last Updated"
        width="120px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <div @click="handleSortChange(scope.column)" class="d-flex set-width">
            <div class="">{{ scope.column.label }}</div>
            <div class="">
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getSortClass(scope.column)"
              />
            </div>
          </div>
        </template>
        <template slot-scope="scope">
          <div v-if="scope.row.lastUpdated">
            {{ scope.row.lastUpdated }}
          </div>
          <span v-else>-</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="source"
        label="Source"
        width="120px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <div @click="handleSortChange(scope.column)" class="d-flex set-width">
            <div class="">{{ scope.column.label }}</div>
            <div class="">
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getSortClass(scope.column)"
              />
            </div>
          </div>
        </template>
        <template slot-scope="scope">
          <div v-if="scope.row.source">
            {{ scope.row.source }}
          </div>
          <span v-else>-</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="auto_update"
        label="Auto Update"
        width="120px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <div @click="handleSortChange(scope.column)" class="d-flex set-width">
            <div class="">{{ scope.column.label }}</div>
            <div class="">
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getSortClass(scope.column)"
              />
            </div>
          </div>
        </template>
        <template slot-scope="scope">
          <label class="switch">
            <input
              id="checkbox"
              :checked="scope.row.autoUpdate"
              type="checkbox"
            />
            <span class="slider round text-center">
              <span class="switch-button-tee-on">On</span>
              <span class="switch-button-tee-off">Off</span>
            </span>
          </label>
        </template>
      </el-table-column>

      <el-table-column
        prop="assignment"
        label="Assignment"
        width="120px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <div @click="handleSortChange(scope.column)" class="d-flex set-width">
            <div class="">{{ scope.column.label }}</div>
            <div class="">
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getSortClass(scope.column)"
              />
            </div>
          </div>
        </template>
        <template slot-scope="scope">
          <div v-if="scope.row.assignment">
            {{ scope.row.assignment }}
          </div>
          <span v-else> </span>
        </template>
      </el-table-column>

      <el-table-column
        prop="error"
        label="Error"
        width="200px"
        :sort-orders="['ascending', 'descending']"
      >
        <template slot="header" slot-scope="scope">
          <div @click="handleSortChange(scope.column)" class="d-flex set-width">
            <div class="">{{ scope.column.label }}</div>
            <div class="">
              <img
                ref="rowRef"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                class="margin-left-arrow"
                :class="getSortClass(scope.column)"
              />
            </div>
          </div>
        </template>
        <template slot-scope="scope">
          <p :style="{ color: scope.row.error !== '-' ? 'red' : '' }"> {{ scope.row.error }}</p>
        </template>
      </el-table-column>

      <el-table-column
        prop="adjust_pin_location"
        label="Adjust Pin Location"
        width="150px"
        :sort-orders="['ascending', 'descending']"
        :align="'center'"
      >
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} </span>
          <!-- <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'time' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /> -->
        </template>
        <template slot-scope="scope">
          <span class="last-fix">
            <p
              v-if="scope.row.adjustPinLocation && scope.row.adjustPinLocation !== '-'"
              @click="goToPinLocation(scope.row.adjustPinLocation)"
              target="_blank"
              class="green-link"
              >View</p>
            <span v-else>-</span>
          </span>
        </template>
      </el-table-column>

      <el-table-column
        prop="last_fix_location"
        label="Last Fix Location"
        width="150px"
        :sort-orders="['ascending', 'descending']"
        :align="'center'"
      >
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} </span>
          <!-- <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[isRotateClassApply == 'time' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /> -->
        </template>
        <template slot-scope="scope">
          <span class="last-fix">
            <a
              v-if="scope.row.lastFixLocation && scope.row.lastFixLocation !== '-'"
              :href="generateGoogleMapsLink(scope.row.lastFixLocation)"
              target="_blank"
              class="green-link"
              >View</a
            >
            <span v-else>-</span>
          </span>
        </template>
      </el-table-column>
    </el-table>

    <!-- Devices Table Ends -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :pager-count="4"
            v-model="getPage"
            :page-sizes="[10, 50, 100, 200, 300, 400]"
            :page-size="pageSize"
            layout=" prev, pager, next, sizes"
            :total="getTotalRecords"
          >
          </el-pagination>
        </div>
      </el-row>
    </el-col>
  </div>
</template>

<script>
import { ElButton } from "element-ui";
import { debounce } from "lodash";
import { mapMutations, mapGetters } from "vuex";

export default {
  components: {
    ElButton,
  },
  props: {
    searchOption: String,
  },
  data() {
    return {
      pageSize: 50,
      customeSelector: "",
      isRotateClassApply: "",
      sortData: {
        prop: "hole",
        order: "ascending",
      },
      changeSortValue: true,
      sortDefault: "hole asc",
    };
  },
  computed: {
    ...mapGetters("windtag", [
      "getHoles",
      "getPage",
      "getRecords",
      "getSearchString",
      "getSort",
      "getTotalRecords",
      "isLoading",
    ]),

  },
  watch: {
    // Not implemented yet
    searchOption: {
      handler: debounce(function (newSearchOption) {
        this.setSearchString(newSearchOption);
      }, 800),
      immediate: false,
    },
  },
  mounted() {
    this.paginationDropdown();
    this.setPage(1);
    this.setRecords(this.pageSize);
    this.setSort(this.sortDefault);
    this.$store.dispatch("windtag/fetchHoles");
  },
  methods: {
    ...mapMutations("windtag", [
      "setPage",
      "setRecords",
      "setSearchString",
      "setSort",
    ]),

    getSortClass(column) {
      if (this.sortData.prop === column.property) {
        return this.sortData.order === "ascending"
          ? "rotate-arrow-accending"
          : "rotate-arrow-decending";
      }
      return "rotate-arrow-nosort";
    },
    // -----------------------LINK VIEW TO GOOGLE MAPS----------------------
    generateGoogleMapsLink(coordinates) {
      if (coordinates && coordinates.length === 2) {
        const [lat, lng] = coordinates;
        return `https://www.google.com/maps?q=${lng},${lat}`;
      }
      return "#";
    },
    goToPinLocation(id) {
      this.$router.push({ path: "/pinLocations", query: { pinHoleId: id } });
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(newPage) {
      this.setPage(newPage);
      this.$store.dispatch("windtag/fetchHoles");
    },
    handleSortChange(obj) {
      if (this.sortData.prop != obj.property) {
        this.changeSortValue = true;
      }
      this.sortData.prop = obj.property;
      if (this.changeSortValue) {
        this.sortData.order = "ascending";
        this.isRotateClassApply =
          this.sortData.order == "ascending" ? obj.property : "";
        this.changeSortValue = false;
      } else {
        this.sortData.order = "descending";
        this.isRotateClassApply =
          this.sortData.order == "ascending" ? obj.property : "";
        this.changeSortValue = true;
      }
      let order = "";
      if (this.sortData.order === "ascending" || this.sortData.order == "asc") {
        order = "asc";
      } else if (
        this.sortData.order === "descending" ||
        this.sortData.order == "desc"
      ) {
        order = "desc";
      }
      let prop = this.sortData.prop;
      let sorted = encodeURIComponent(prop) + "+" + encodeURIComponent(order);
      this.sortDefault = sorted;
      this.setSort(this.sortDefault);
      this.setPage(1);
      this.$store.dispatch("windtag/fetchHoles");
    },
    handleSizeChange(newPageSize) {
      this.pageSize = newPageSize;
      this.setRecords(newPageSize);
      this.setPage(1);
      this.$store.dispatch("windtag/fetchHoles");
      this.paginationDropdown();
    },
    //--------------PAGINATION DROPDOWN------------------
    paginationDropdown() {
      this.$nextTick(() => {
        this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`;
        document
          .querySelectorAll(".el-select-dropdown__item")
          .forEach((cur) => {
            if (cur.childNodes[0].innerHTML != undefined) {
              cur.childNodes[0].innerHTML =
                cur.childNodes[0].innerHTML.split("/")[0];
            }
          });
      });
    },
  },
};
</script>

<style scoped>
.set-width {
  width: 90%;
  justify-content: space-between;
  cursor: pointer;
}
.green-link {
  color: #89bf40;
  text-decoration: none;
  cursor: pointer;
}

:deep.select-value-assignment .el-input__inner {
  border-radius: 5px;
  padding-top: 6px;
  background-color: #4a4a4a !important;
}

:deep.select-value-assignment .el-icon-arrow-up {
  margin-top: 2px;
}

.last-fix > a {
  color: var(--Tag-Green, #89bf40);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  text-decoration: none;
}

.tag-holes-style {
  display: flex;
  justify-content: center;
}

:deep.el-table_1_column_8 {
  display: flex;
  justify-content: center;
}

::v-deep .el-table_1_column_6 .cell {
  display: flex;
  justify-content: center;
}

.tag-icon {
  width: 85%;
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
  padding: 4px 4px 4px 4px !important;
}

.switch-button-tee-off {
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 4px !important;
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
  content: "";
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

.rotate-arrow-nosort {
  opacity: 0.1;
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

::v-deep .el-table__header-wrapper .cell {
  white-space: nowrap;
}

::v-deep .el-table__body-wrapper .cell {
  display: flex;
  justify-content: center;
}

.el-table--border,
.el-table--group {
  border: none;
}
</style>
