<template>
  <div class="goaltime-table">
    <el-table
     v-loading="isLoading"
     element-loading-background="rgba(0, 0, 0, 0.8)"
      class="goaltime-data-table"
      :data="tableData"
      :row-class-name="tableRowClassName"
      style="width: 100%"
      max-height="500"
      stripe
      :show-header="true"
    >
      <el-table-column
        prop="isActive"
        label="Active"
        width="90px"
        class="tag-fixed-column text-center"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <div @click="handleSortChange(scope.column)" style="cursor: pointer;" class="d-flex">
            <div
            >{{ scope.column.label }}
          </div>
          <div class="ms-3"><img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[isRotateClassApply == 'isActive' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            /></div>
          </div>
        </template>
        <template slot-scope="scope" class="text-center">
          <label class="switch">
            <input
              id="checkbox"
              :id="scope.row.id"
              :checked="scope.row.active"
              type="checkbox"
              @change="goalTimeToggle(scope.row, 'normal'), selectGoaTime(scope.row)"
            />
            <span class="slider round text-center">
              <span class="switch-button-tee-on" v-if="scope.row.active">On</span>
              <span class="switch-button-tee-off" v-else>Off</span>
            </span>
          </label>
        </template>
      </el-table-column>
      <el-table-column
        prop="title"
        sortable
        label="Name"
        width="140px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span   @click="handleSortChange(scope.column)" style="cursor: pointer;"
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow arrow-img"
              :class="[isRotateClassApply == 'title' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            />
          </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="deviceType"
        sortable
        label="Device Type"
        width="140px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span  @click="handleSortChange(scope.column)" style="cursor: pointer;"
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow arrow-img"
              :class="[isRotateClassApply == 'deviceType' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            />
          </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="type"
        sortable
        label="Advert Type"
        width="140px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span  @click="handleSortChange(scope.column)" style="cursor: pointer;"
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow arrow-img"
              :class="[isRotateClassApply == 'type' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            />
          </span>
        </template>
        <template slot-scope="scope">
          <div style="text-transform: capitalize;">
            {{ scope.row.type }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        prop="sections"
        sortable
        label="Location"
        width="140px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span  @click="handleSortChange(scope.column)" style="cursor: pointer;"
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow arrow-img"
              :class="[isRotateClassApply == 'sections' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            />
          </span>
        </template>
        <template props="sections" slot-scope="scope" sortable>
          <div>
            {{ formatLabel(scope.row) }}
          </div>
        </template>
      </el-table-column>
      <el-table-column
        label="Active Time"
        prop="activeTimeDays"
        width="150px"
        sortable
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span  @click="handleSortChange(scope.column)" style="cursor: pointer;"
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow arrow-img"
              :class="[isRotateClassApply == 'activeTimeDays' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            />
          </span>
        </template>
        <template prop="activeTimeDays" slot-scope="scope" sortable>
          <p v-for="data in scope.row.activeTimeDays" class="m-0">
            {{ data.startTime }} - {{ data.endTime }}
          </p>
        </template>
      </el-table-column>
      <el-table-column
        label="Active Days"
        width="300px"
        prop="activeTimeDays"
        sortable
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span class="active-days"  @click="handleSortChange(scope.column)" style="cursor: pointer;"
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow arrow-img"
              :class="[isRotateClassApply == 'activeTimeDays' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']"
            />
          </span>
        </template>
        <template prop="activeTimeDays" slot-scope="scope" sortable>
          <span
            v-for="data in scope.row.activeTimeDays"
            style="display: flex; flex-direction: row"
          >
            <p
              v-for="(item, daysIndex) in setWeekDays(data)"
              class="m-0"
              :class="{ darkDay: item.status == 'inActive' }"
            >
              {{ item.day }}
              <span v-if="daysIndex != 6 && daysIndex != 7">,</span>
              &nbsp;
            </p>
          </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="action"
        label="Action"
        width="120px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} </span>
        </template>
        <template slot-scope="scope">
          <div class="action-container">
            <span class="action-edit" @click="editGoalTime(scope.row)"
              >Edit</span
            >
            <span
              type="text"
              size="small"
              class="delete-interaction-btn"
              prop="id"
            >
            </span>
            <img
              :src="duplicatedSvg"
              @click="setDeleteDuplicatedData(scope.row)"
              alt="Delete"
              class="delete-icon"
            />
          </div>
        </template>
      </el-table-column>
    </el-table>
    <EditAdvertisement
      @dataUpdated="updateList"
      @closeModal="closeModal()"
      :dialogTitle="dialogTitle"
      @deleteVGT="setDeleteData"
      @saveGoalTime="saveNewGoalTime()"
      @check="updateGoalTimes"
      :editGoalTimeData="editGoalTimeData"
      :LocationOptions="allLocations"
      v-if="editDialogVisible"
    />
    <!--------- DELETE Confirmation Dialog --------->
    <el-dialog
      class="delete-dialog"
      :visible.sync="deleteConfirmation"
      width="32%"
      height="30%"
    >
      <span class="delete-text-modal d-flex justify-content-center mb-2 mt-2"
        >Are you sure you want to delete this Advertisement?</span
      >
      <span slot="footer" class="dialog-footer">
        <div
          class="d-flex justify-content-between align-items-center delete-dialog-buttons"
        >
          <el-button
            @click="confirmDelete()"
            class="goaltime-delete"
            :disabled="isDeleting"
          >
            <img
              :src="require('@/assests/icons/delete-icon.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Delete
          </el-button>
          <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false"
            >Cancel</span
          >
        </div>
      </span>
    </el-dialog>
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="data-table-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            :total="paginationData.totalRecords"
            @size-change="handleSizeChange($event, data)"
            current-page.sync="1"
            :pager-count="4"
            v-model="activeCurrentPage"
            @current-change="handleCurrentChange"
            :page-size="pageSize"
            :page-sizes="[10, 50, 100, 200, 300, 400]"
            layout=" prev, pager, next, sizes"
          >
          </el-pagination>
        </div>
      </el-row>
    </el-col>

    <!--------- CONFLICTING GOAL-TIME Dialog --------->
    <el-dialog class="conflict-dialog" :visible.sync="conflictDialog">
      <span slot="title" class="custom-header">
        <div class="header-content">
          <img
            :src="require('@/assests/icons/warning.svg')"
            alt=" warn Icon"
            class="warn-icon"
          />
          <span class="title-text">Zone Conflict</span>
        </div>
      </span>
      <div class="content">
        <p>
          The selected advertisement cannot be activated because the zone already has an active advertisement assigned. 
          Only one advertisement can be displayed per zone at a time.
        </p>
        <p>
          To proceed, please deactivate the currently active advertisement using the toggle below. Alternatively, 
          you can exit this screen and adjust the zone assignment or activation settings for your selected advertisement.
        </p>
      </div>
      <div class="" v-if="conflictedGoalTimes">
        <div class="el-dialog__title padding__title">Reporting</div>
        <div class="conflict-info-border m-2">
          <el-row
            v-for="(goalTime, index) in conflictedGoalTimes"
            :key="goalTime.id"
            :class="{
              'align-conflict-conditions': true,
              'no-border': index === conflictedGoalTimes.length - 1,
            }"
          >
            <el-col :xs="10" :sm="15" :md="15" :lg="15" :xl="19">
              <div class="grid-content bg-purple user-name">
                {{ goalTime.title }}
              </div>
            </el-col>
            <el-col
              :xs="8"
              :sm="5"
              :md="5"
              :lg="5"
              :xl="3"
              class="edit-user-conflict"
            >
              <span
                @click="editConflicted(goalTime.id)"
                class="me-4 conflict-edit"
                >Edit</span
              >
            </el-col>
            <el-col
              :xs="6"
              :sm="4"
              :md="4"
              :lg="4"
              :xl="2"
              style="text-align: end"
            >
              <label class="switch">
                <input
                  type="checkbox"
                  :id="goalTime.id + 'conflicted'"
                  :checked="goalTime.active"
                  @change="goalTimeToggle(goalTime, 'conflicted')"
                />
                <span class="slider round text-center">
                  <span
                    class="switch-button-tee-on"
                    v-if="goalTime.active"
                    ref="on_span"
                    >On</span
                  >
                  <span class="switch-button-tee-off" v-else ref="off_span"
                    >Off</span
                  >
                </span>
              </label>
            </el-col>
          </el-row>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <div
          class="d-flex justify-content-end align-items-center goal-counter-buttons"
        >
          <span class="me-4 goaltime-cancel" @click="conflictDialog = false"
            >Exit</span
          >
          <el-button @click="saveChanges()" class="goaltime-save">
            <img
              :src="require('@/assests/icons/save-changes.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Save
          </el-button>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import "../../assests/css/variablegoaltimes.css";
import flagPermission from "@/assests/icons/flag-permission.svg";
import permissionTick from "@/assests/icons/permission-tick.svg";
import EditAdvertisement from "./EditAdvertisement.vue";
import duplicatedIcon from "../../assests/img/duplicated-icon.svg";
import { ref } from "vue";
export default {
  components: {
    flagPermission,
    permissionTick,
    EditAdvertisement,
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false,
    },
    searchOption: {
      type: String,
      default: null,
    },
    refreshData: {
      type: Boolean,
      default: null,
    },
    allGoalTimes: {
      type: Array,
      default: null,
    },
    paginationData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      firstSortClick : false,
      advertisementTable: [],
      isDeleting: false,
      isRotateClassApply: "",
      activeCurrentPage: 1,
      duplicatedSvg: duplicatedIcon,
      deleteData: "",
      deleteConfirmation: false,
      editDialogVisible: ref(false),
      conflictedGoalTimes: [],
      conflictDialog: false,
      page: 1,
      pageSize: 10,
      totalSize: 10,
      conflictedVGT: "",
      editGoalTimeData: ref(""),
      sortData: {
        prop: 'active',
        order: 'asc',
      }
    };
  },
  computed: {
    //----------PAGINATE TABLE DATA--------------------
    tableData() {
      return this.allGoalTimes;
    },
  },
  watch: {
    refreshData: {
      handler(newValue, oldValue) {
        if (newValue) {
          this.$emit("reRendered");
        }
      },
    },
    searchOption: {
      handler(newValue, oldValue) {},
    },
  },
  mounted() {
    this.handleSizeChange();
    this.getAllLocationApi();
  },

  methods: {
    handleSortChange(scope) {
      if(this.firstSortClick == false){
        this.sortData.order == 'asc';
        this.isRotateClassApply = this.sortData.order == 'asc' ? scope.property : ''
        this.sortData.prop = scope.property;
        this.$emit("sortData", this.sortData);
        
      }
      if(this.sortData.order == 'asc' && this.firstSortClick == true){
        this.sortData.prop = scope.property
        this.sortData.order = 'desc';
        this.$emit("sortData", this.sortData);
        this.isRotateClassApply = this.sortData.order == 'asc' ? scope.property : ''
      } else if(this.sortData.order == 'desc' && this.firstSortClick == true){
          this.sortData.prop = scope.property
          this.sortData.order = 'asc';
          this.$emit("sortData", this.sortData);
          this.isRotateClassApply = this.sortData.order == 'asc' ? scope.property : ''
      }
      this.firstSortClick = true; 
    },
    formatLabel(label) {
      let array = label.sections;
      let result = array.join(",  ");
      return result;
    },
    handleCurrentChange(newPage) {
      let currentPage = newPage;
      this.page = currentPage;
      this.$emit("callNextRecord", currentPage);
      this.totalSize = this.paginationData.totalRecords;
    },
    closeModal() {
      this.editDialogVisible = false;
    },
    //---------------- UPDATE GOALTIME LIST--------------
    updateGoalTimes(data) {
      this.$emit("reloadTable");
      this.editDialogVisible = false;
    },
    //--------------DELETE CONFIRMATION----------------
    async confirmDelete() {
      this.deleteConfirmation = false;
      this.isDelete = true;
      await this.removeadvertisementById();
      this.editDialogVisible = false;
    },
    //--------------DELETE GOALTIME----------------
    async removeadvertisementById() {
      if (!this.isDelete) {
        return;
      }
      let id = this.deleteData;
      this.isDeleting = true;
      try {
        const courseId = this.$auth.$storage.getLocalStorage("user").course_id;
        this.$vToastify.removeToast();
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/advertisements/${id}/${courseId}`
        );
        this.$vToastify.success("Deleted Successfully!");
        this.isDelete = false;
        this.deleteData = "";
      } catch (err) {
        this.$vToastify.success("Something Went Wrong");
        this.isDelete = false;
      } finally {
        this.isDeleting = false;
      }
      await this.removeGoalTimeFromList(id);
    },
    //--------------REMOVE GOALTIME FROM LIST----------------------
    removeGoalTimeFromList(itemID) {
      let i = this.allGoalTimes.map((item) => item.id).indexOf(itemID);
      this.allGoalTimes.splice(i, 1);
    },
    setDeleteData(row) {
      this.deleteData = row.id;
      this.deleteConfirmation = true;
    },
    async setDeleteDuplicatedData(rowData) {
      let id = rowData.id;
      let checkStatus = rowData.active;
      let payloadData = {
        id: id,
        isActive: checkStatus,
      };
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/advertisements/duplicate/${id}`,
          payloadData
        );
        if (res.message.includes("Successfully duplicated advertisement")) {
          this.$vToastify.success("Successfully Duplicated!");
          this.$emit("callFetchData");
        }
      } catch (error) {
        this.$vToastify.error("Something Went Wrong!");
      }
    },
    async getAllLocationApi() {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/advertisements/sections/`
        );
        this.allLocations = res ?? [];
      } 
      catch (err) {
        console.log("ERRoR", err);
      }
    },
    //------------- ACTIVE/INACTIVE ROW ----------------
    tableRowClassName({ row, rowIndex }) {
      if (row.active) {
        return "active-row-notification";
      } else {
        return "inactive-row-notification";
      }
    },
    async editGoalTime(row) {
      await this.showModal();
      this.editGoalTimeData = row;
    },
    async editConflicted(id) {
      this.conflictDialog = false;
      let row = this.allGoalTimes.filter((item) => item.id == id);
      row = row[0];
      await this.editGoalTime(row);
    },
    //---------------- SHOW EDIT MODAL---------------------
    showModal() {
      this.editDialogVisible = true;
    },
    //---------------SAVE GOALTIME & CLOSE MODAL-------------------
    saveNewGoalTime() {
      this.editDialogVisible = false;
      this.editGoalTimeData = "";
    },
    //---------------SET ACTIVE/INACTIVE DAYS--------------------
    setWeekDays(data) {
      let newArr = ["", "", "", "", "", "", "", ""];
      let days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
      let selectedDays = data.days;
      days.map((item, INDEX) => {
        newArr[INDEX] = { day: item, status: "inActive" };
      });
      days.map((item, INDEX) => {
        selectedDays.map((item2, INDEX2) => {
          if (item == item2) {
            newArr[INDEX] = { day: item, status: "isActive" };
          }
        });
      });
      return newArr;
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleSizeChange(val = 10) {
      this.pageSize = val;
      this.totalSize = this.paginationData.totalRecords;
      this.$emit("setPageData", this.pageSize);
      this.pagintionDropdown();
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
    //----------------SELECT BEFORE SWITCHING----------------
    selectGoaTime(data) {
      this.conflictedVGT = data;
    },
    //---------------UPDATE THE TOGGLED ROW STATUS------------------
    updateToggle(id, status) {
      this.allGoalTimes.map((item) => {
        if (item.id == id) {
          item.active = status;
        }
      });
      return;
    },
    //------------------------CONFLICT RESOLVING---------------------
    async saveChanges() {
      await this.goalTimeToggle(this.conflictedVGT, "resolved");
      this.conflictDialog = false;
    },
    //-------------TOGGLE GOALTIME STATUS-------------------
    async goalTimeToggle(row, type) {
      let id = row.id;
      let check;
      if (type == "normal") {
        check = document.getElementById(id).checked;
      } else if (type == "conflicted") {
        check = document.getElementById(id + "conflicted").checked;
      } else if (type == "resolved") {
        check = true;
      }
      let payLoad = {
        active: check,
      };
      try {
        this.updateToggle(row.id, check);
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/advertisements/${id}/status`,
          payLoad
        );
        document.getElementById(id).checked = check;
        document.getElementById(id + "conflicted").checked = check;
      } catch (err) {
        let errStatus = err.response?.status ?? "";

        if (errStatus === 400) {
          this.conflictedGoalTimes = err.response.data.overlappingAdvertisements ?? [];
          this.conflictDialog = true;
          this.setConflictedGoalTimes();
          document.getElementById(id).checked = false;
          this.updateToggle(id, !check);
        }
      }
    },
    //---------------- SET CONFLICTED GOALTIME--------------------
    async setConflictedGoalTimes() {
      let newData = [];
      this.conflictedGoalTimes.map((item) => {
        newData.push({
          id: item._id,
          title: item.title,
          active: item.active,
        });
      });
      this.conflictedGoalTimes = newData;
    },
  }
};
</script>

<style scoped>
.delete-text-modal{
  font-size: 18px ;
   font-family: "Roboto" ;
    font-style: normal ; 
    font-weight: 400 ;
    font-size: 15px ;
    color: #fff ;
}
/* .delete-main-text{
  font-family: "Roboto";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    color: #fff;
    padding-top: 10px
} */
.rotate-arrow-asc {
  transform: rotate(0deg);
}
.rotate-arrow-dsc {
  transform: rotate(180deg);
}
.goaltime-table >>> .el-dialog__header {
  padding: 0px 23px 10px !important;
}
.darkDay {
  color: #4a4a4a;
}
.fixed-column-history .btn {
  background-color: transparent !important;
}
::v-deep .inactive-row-notification .cell {
  color: #646464 !important ;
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
::v-deep .swith-dialog .el-switch__core:after {
  /* height: 14px; */
}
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
  width: 50px !important;
  height: 25px !important;
}
.switch .slider.round:before {
  border-radius: 50%;
}
.switch-button-tee {
  top: 1px !important;
}
</style>