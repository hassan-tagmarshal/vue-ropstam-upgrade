<template>
  <div class="">
    <el-row :gutter="10" class="h-100">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="h-100">
        <div class="table-wrapper time-schedule-wrap order-status">
          <div class="kitchen header-text">
            <p style="font-weight: 700">Modifiers</p>
          </div>
        </div>
      </el-col>
    </el-row>
    <!-- History Table Starts -->
    <div class="table-wrapper time-schedule-wrap">
      <el-table class="goaltime-data-table pb-3" :data="allModifiers" style="width: 100%" max-height="450" stripe
        @sort-change="handleSortChange" :show-header="true" v-loading="this.$store.getters['foodbev/loading']"
        element-loading-background="rgba(0, 0, 0, 0.8)">
        <!-- name -->
        <el-table-column prop="name" sortable label="Name" width="120px" :sort-orders="['ascending', 'descending']"
          class="tag-fixed-column text-center">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" style="margin-right: 20px !important"
              class="margin-left-arrow" :class="[
                isRotateClassApply == 'name'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]" />
          </template>
        </el-table-column>
        <!--  options-->
        <el-table-column label="Options" prop="options" width="150px">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" style="margin-right: 20px !important"
              class="margin-left-arrow" :class="[
                isRotateClassApply == 'name'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]" />
          </template>
          <template slot-scope="scope" prop="options">
            <div class="options-container" style="display: flex; gap: 5px">
              <p v-for="(option, index) in scope.row.options.split(',')" :key="index" class="m-0">
                {{ option }}<span v-if="index < scope.row.options.split(',').length - 1">,</span>
              </p>
            </div>
          </template>
        </el-table-column>
        <!-- choice required -->
        <el-table-column label="Choice Required" sortable prop="choiceRequired" width="80px"
          :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
              isRotateClassApply == 'choiceRequired'
                ? 'rotate-arrow-accending'
                : 'rotate-arrow-decending',
            ]" />
          </template>
          <template prop="choiceRequired" slot-scope="scope" sortable>
            <div class="week-days-container">
              <!-- Checkmark if choiceRequired is true -->
              <p v-if="scope.row.choiceRequired" class="m-0">
                <i class="el-icon-success" style="color: #89bf40; font-size: 18px"></i>
              </p>
              <!-- Empty space if choiceRequired is false -->
              <p v-else class="m-0"></p>
            </div>
          </template>
        </el-table-column>

        <!-- Select multiple options-->
        <el-table-column label="Multiple Options" sortable prop="selectMultiple" width="80px"
          :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
              isRotateClassApply == 'selectMultiple'
                ? 'rotate-arrow-accending'
                : 'rotate-arrow-decending',
            ]" />
          </template>
          <template prop="selectMultiple" slot-scope="scope" sortable>
            <div class="week-days-container">
              <!-- Checkmark if selectMultiple is true -->
              <p v-if="scope.row.selectMultiple" class="m-0">
                <i class="el-icon-success" style="color: #89bf40; font-size: 18px"></i>
              </p>
              <!-- Empty space if selectMultiple is false -->
              <p v-else class="m-0"></p>
            </div>
          </template>
        </el-table-column>

        <!-- action -->
        <el-table-column prop="action" label="Action" width="50px" :sort-orders="['ascending', 'descending', null]">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span class="action-edit" style="color: #89bf40; cursor: pointer"
                @click="openEditDialog(scope.row)">Edit</span>
              <span type="text" size="small" class="delete-interaction-btn" prop="id">
              </span>
              <img src="~@/assests/icons/delete-icon.svg" @click="openDeleteConfirmation(scope.row)" alt="Delete"
                class="delete-icon" />
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <el-pagination ref="customeSelector" class="history-table" layout="prev, pager, next,sizes" :total="totalRecords"
      :page-size="pageSize" :page-sizes="[10, 50, 100, 200, 300, 400]" @size-change="handleSizeChange($event, data)"
      :current-page.sync="currentPage" @current-change="handlePaginationChange">
    </el-pagination>
    <editModifier :dialog-visible="dialogVisible" :edit-modifier-id.sync="editModifierId"
      @cancel-dialog="dialogVisible = false" @modifiers-updated="fetchData" />
    <!--------- DELETE Confirmation Dialog --------->
    <el-dialog class="delete-dialog" title="Delete Modifier" :visible.sync="deleteConfirmation" width="31.5%"
      height="30%">
      <span class="delete-text">Are you sure you want to delete this Modifier?
      </span>
      <span slot="footer" class="dialog-footer">
        <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
          <el-button class="goaltime-delete delete-btn" @click="deleteModifier">
            <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon pe-2" />
            Delete
          </el-button>
          <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { ElButton, ElDialog } from "element-ui";
import editModifier from "./editModifier.vue";
import { ref } from "vue";
import { mapActions, mapGetters } from "vuex";
export default {
  components: {
    editModifier,
  },
  data() {
    return {
      loading: true,
      conflictedVGT: "",
      dialogTitle: "Edit Goal Time",
      conflictedGoalTimes: "",
      deleteData: "",
      isDelete: "",
      allGoalTimes: "",
      editGoalTimeData: ref(""),
      name: "",
      page: 1,
      pageSize: 10,
      totalSize: 10,
      text: "",
      conflictDialog: false,
      dialogVisible: false,
      deleteConfirmation: false,
      deleteIndex: false,
      deleteRow: false,
      scope: {
        value: true,
      },
      isDeleting: false,
      isRotateClassApply: null,

      // GET ALL MODIFIERS
      // allModifiers: [],
      editModifierId: "",
      isLoading: true,
      currentPage: 1,
      totalRecords: 0,
    };
  },

  mounted() {
  },
  computed: {
    ...mapGetters("foodbev", ["allModifiers"]),
  },
  created() {
    this.handleSizeChange();
  },
  methods: {
    ...mapActions("foodbev", ["getModifiers"]),

    async fetchData(pageNumber = 1) {
      let data = {
        pageNumber: pageNumber,
        perPageSize: this.pageSize,
      };
      this.currentPage = pageNumber;
      try {
        const response = await this.getModifiers(data);
        this.totalRecords = response.totalRecords;
      } catch (error) {
        console.error("Error fetching modifiers:", error);
      }
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleSizeChange(val = 10) {
      this.pageSize = val;
      this.pagintionDropdown();
      this.fetchData();
    },
    //--------------PAGINATION DROPDOWN------------------
    pagintionDropdown() {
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

    handlePaginationChange(page) {
      this.fetchData(page);
    },
    openDialog(id) {
      this.deleteConfirmation = true;
    },
    openEditDialog(row) {
      this.editModifierId = row.id; // Pass the row data to the edit dialog
      this.dialogVisible = true;
    },

    // DELETE MODIFIER
    openDeleteConfirmation(row) {
      this.deleteData = row.id;
      this.deleteConfirmation = true;
    },
    async deleteModifier() {
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${this.deleteData}`
        );
        this.$vToastify.success(res.message);
        this.deleteConfirmation = false;
        this.fetchData();
      } catch (e) {
        console.error(e);
      }
    },

    //---------------- SORT COLUMNS ----------------------
    handleSortChange(obj) {
      if (obj.order === "ascending" || obj.order === "descending") {
        const sort = `${obj.prop}+${obj.order}`;
        this.fetchData(this.currentPage, sort);
      }
      this.isRotateClassApply = obj.order === "ascending" ? obj.prop : "";
    },
  },
};
</script>
<style scoped>
.delete-btn {
  font-family: "Roboto" !important;
  font-style: normal !important;
  font-weight: 400 !important;
  font-size: 16px !important;
  /* line-height: 140%; */
  text-align: center !important;
  color: #ffffff !important;
  padding: 2px 20px !important;
  display: flex !important;
  align-items: center !important;
  align-content: center !important;
}

.darkDay {
  color: #4a4a4a;
}

.fixed-column-history .btn {
  background-color: transparent !important;
}

::v-deep .inactive-row-notification .cell {
  color: #646464 !important;
}

::v-deep .el-pager li.active {
  background: #4a4a4a;
  border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
  width: 64px;
}

/* .margin-left-arrow {
    margin-left: 8px;
  } */

.rotate-arrow-accending {
  transform: rotate(0deg);
}

.rotate-arrow-decending {
  transform: rotate(180deg);
}

::v-deep .rectangle .el-input__inner {
  background: #4a4a4a;
  padding: 10px 50px 10px 10px;
  gap: 9px;
  width: 220px;
  height: 40px;
  border-radius: 4px;
}

::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 7px;
  /* height: 18px; */
}

/* ::v-deep .swith-dialog .el-switch__core:after {
  height: 14px;
} */

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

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
  top: 1px !important;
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
  width: 50px !important;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
}

/* F&B */
.action-duplicate {
  color: orange;
  margin-left: 10px;
}

.week-days-container {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  text-align: center;
}

.week-days-container p {
  margin-right: 5px;
  width: 100%;
  /* Adjust spacing between days as needed */
}

.el-dialog__body {
  padding: 20px 23px 10px !important;
}

.goaltime-table .action-edit {
  color: #89bf40;
  width: 24px;
  height: 20px;
  font-size: 15px;
  cursor: pointer;
  padding: 0px 0px 0px 0px !important;
}

.goaltime-table .delete-interaction-btn {
  /* padding: 8px !important; */
  width: 10px;
  border-left: 1.5px solid #4a4a4a;
  margin-left: 10px;
  margin-right: 0px;
  cursor: pointer;
}

.delete-icon {
  /* vertical-align: middle; */
  margin-left: 18px;
  /* padding-right: 10px; */
  padding-bottom: 5px;
  cursor: pointer;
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

.kitchen .switch input:checked+.slider:before {
  transform: translateX(29px) !important;
}

.kitchen .switch-button-tee-on {
  left: -4px;
}

.kitchen .switch-button-tee-off {
  right: -4px;
  top: -24px;
}

.el-table,
.el-table__expanded-cell {
  background: #222222;
  box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  border-radius: 0px 0px 10px 10px !important;
  padding: 0px 0px 0px 4px;
}

::v-deep .delete-dialog .el-dialog {
  height: auto;
  width: 500px;
  background-color: #222222;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  border-radius: 8px !important;
}

::v-deep .goaltime-delete {
  background: #353535 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px 12px !important;
}

::v-deep .goaltime-cancel {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  color: #89bf40;
  flex: none;
  order: 0;
  cursor: pointer;
  flex-grow: 0;
}

::v-deep .delete-dialog .el-dialog .el-dialog__header .el-dialog__title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
}

::v-deep .delete-dialog .delete-text {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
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

@media only screen and (max-width: 991px) and (min-width: 350px) {

  ::v-deep .max-height-timeschedule,
  ::v-deep .el-table__body-wrapper,
  ::v-deep .table-wrapper {
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}

::v-deep .el-table th.el-table__cell.is-leaf:first-child .cell {
  margin-left: 0px !important;
  margin-right: 10px !important;
}
</style>
