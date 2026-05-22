<template>
  <div class="goaltime-table tabcontent">
    <p class="table-title">Variable Goal Times</p>
    <!-- History Table Starts -->
    <el-table
      class="goaltime-data-table"
      v-loading="isLoading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :data="allGoalTimes"
      :row-class-name="tableRowClassName"
      style="width: 100%"
      max-height="500"
      stripe
      @sort-change="handleSortChange"
      :show-header="true"
    >
      <el-table-column
        prop="isActive"
        label="Active"
        width="90px"
        class="tag-fixed-column text-center"
        sortable
        :sort-orders="['ascending', 'descending', null]"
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
        <template slot-scope="scope" class="text-center">
          <label class="switch">
            <input
              id="checkbox"
              :id="scope.row.id"
              :checked="scope.row.isActive"
              type="checkbox"
              @change="goalTimeToggle(scope.row, 'normal'), selectGoaTime(scope.row)"
            />
            <span class="slider round text-center">
              <span class="switch-button-tee-on" v-if="scope.row.isActive"
                >On</span
              >
              <span class="switch-button-tee-off" v-else>Off</span>
            </span>
          </label>
        </template>
      </el-table-column>
      <el-table-column
        prop="name"
        sortable
        label="Name"
        width="140px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              class="margin-left-arrow"
              :class="[
                isRotateClassApply == 'name'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
            />
          </span>
        </template>
      </el-table-column>
      <el-table-column
        prop="goalTime"
        sortable
        label="Goal Time"
        width="120px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img
              ref="rowRef"
              class="margin-left-arrow"
              src="~@/assests/icons/arrow-interactions.svg"
              alt=""
              :class="[
                isRotateClassApply == 'goalTime'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]"
            />
          </span>
        </template>
      </el-table-column>
      <el-table-column
        label="Active Time"
        prop="activeTimeDays"
        width="150px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} </span>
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
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span class="active-days">{{ scope.column.label }} </span>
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
        width="100px"
        :sort-orders="['ascending', 'descending', null]"
      >
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} </span>
        </template>
        <template slot-scope="scope">
          <div class="action-container">
            <span class="action-edit" @click="editGoalTime(scope.row)"
              >Edit
            </span>
            <span
              type="text"
              size="small"
              class="delete-interaction-btn"
              prop="id"
            >
            </span>
            <img
              src="~@/assests/icons/delete-icon.svg"
              @click="setDeleteData(scope.row)"
              alt="Delete"
              class="delete-icon"
            />
          </div>
        </template>
      </el-table-column>
    </el-table>
    <EditGoalTime
      @dataUpdated="updateList"
      :dialogTitle="dialogTitle"
      @deleteVGT="setDeleteData"
      @saveGoalTime="saveNewGoalTime()"
      @updated="updateGoalTimes"
      :editGoalTimeData="editGoalTimeData"
      v-if="editDialogVisible"
    />
    <!-- History Table Ends -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="data-table-row">
        <div class="block">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page.sync="currentPage"
            :page-sizes="[10, 50, 100, 150]"
            :page-size="10"
            layout="sizes, prev, pager, next"
            :total="totalRecords"
          >
          </el-pagination>
        </div>
      </el-row>
    </el-col>

    <!--------- DELETE Confirmation Dialog --------->
    <el-dialog
      class="delete-dialog"
      title="Delete Variable Goal Time"
      :visible.sync="deleteConfirmation"
      width="32%"
      height="30%"
    >
      <span class="delete-text"
        >Are you sure you want to delete this Variable Goal time?</span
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

    <!--------- CONFLICTING GOAL-TIME Dialog --------->
    <el-dialog class="conflict-dialog" :visible.sync="conflictDialog">
      <span slot="title" class="custom-header">
        <div class="header-content">
          <img
            :src="require('@/assests/icons/warning.svg')"
            alt=" warn Icon"
            class="warn-icon"
          />
          <span class="title-text">Time Frame Overlap </span>
        </div>
      </span>
      <div class="content">
        <p>
          The desired activation or creation of the Goal Time coincides with the
          time frame of the Goal Time named:
          <span
            v-for="(goalTime, index) in conflictedGoalTimes"
            :key="goalTime.id"
          >
            {{ goalTime.name }}
            <span v-if="index !== conflictedGoalTimes.length - 1">, </span>
          </span>
        </p>
        <p>
          If you want to proceed, kindly deactivate the current goal time using
          the toggle provided below. Alternatively, you can exit this screen and
          make adjustments to the time settings for the Goal Time.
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
                {{ goalTime.name }}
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
                  :checked="goalTime.isActive"
                  @change="goalTimeToggle(goalTime, 'conflicted')"
                />
                <span class="slider round text-center">
                  <span
                    class="switch-button-tee-on"
                    v-if="goalTime.isActive"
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
          <!-- <div v-if="conflictedGoalTimes && conflictedGoalTimes.length > 1" class="conflict-horizontal-line-divider"></div> -->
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
import { ElButton, ElDialog } from "element-ui";
import "../../assests/css/variablegoaltimes.css";
import { debounce } from "lodash";
import flagPermission from "@/assests/icons/flag-permission.svg";
import permissionTick from "@/assests/icons/permission-tick.svg";
import EditGoalTime from "@/components/VariableGoalTimes/EditGoalTime.vue";
import { ref } from "vue";
export default {
  props: {
    searchOption: {
      type: String,
      default: null,
    },
    refreshData: {
      type: Boolean,
      default: null,
    },
    isLoading: {
      type: Boolean,
      default: true,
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
      handler(newValue, oldValue) {
        if (newValue !== oldValue) {
          this.performSearch();
        }
      },
      immediate: true,
    },
  },
  components: {
    flagPermission,
    permissionTick,
    EditGoalTime,
  },
  data() {
    return {
      conflictedVGT: "",
      dialogTitle: "Edit Goal Time",
      conflictedGoalTimes: "",
      deleteData: "",
      isDelete: "",
      weekDays: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      allGoalTimes: [],
      searchString: "",
      editGoalTimeData: ref(""),
      name: "",
      page: 1,

      // totalSize: 10,
      customeSelector: "",
      permissionTick: permissionTick,
      editDialogVisible: ref(false),
      deleteIndex: null,
      text: "",
      flagPermission: flagPermission,
      conflictDialog: false,
      dialogVisible: false,
      deleteConfirmation: false,
      deleteIndex: false,
      deleteRow: false,
      scope: {
        value: true,
      },
      isDeleting: false,
      //Pagination
      totalRecords: null,
      currentPage: 1,
      pageSize: 10,
    };
  },
  mounted() {
    // this.handleSizeChange();
    this.getAllGoalTimes();
  },
  methods: {
    // Getting the variable goal times from store
    async getAllGoalTimes(searchText) {
      let payLoad = {
        searchString: searchText,
        page: this.currentPage,
      };
      try {
        this.loader = true;
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/goaltime/getAllGoalTimes`,
          payLoad
        );

        this.allGoalTimes = res.data;
        this.totalRecords = res.records;
      } catch (err) {
      } finally {
        this.loader = false;
      }
    },
    debouncedSearch: debounce(function () {
      this.getAllGoalTimes(this.searchOption);
    }, 700),
    performSearch() {
      this.debouncedSearch();
    },
    // Pagination
    handleSizeChange(val) {
      this.pageSize = val;
      this.getAllGoalTimes(); // Fetch new data based on the new page size
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getAllGoalTimes(); // Fetch new data based on the new page number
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
    //----------------SELECT BEFORE SWITCHING----------------
    selectGoaTime(data) {
      this.conflictedVGT = data;
    },
    //---------------SAVE GOALTIME & CLOSE MODAL-------------------
    saveNewGoalTime() {
      this.editDialogVisible = false;
      this.editGoalTimeData = "";
    },
    //--------------DELETE CONFIRMATION----------------
    async confirmDelete() {
      this.deleteConfirmation = false;
      this.isDelete = true;
      await this.removeGoalTimeById();
      this.editDialogVisible = false;
    },
    //-------------DELETE RECORD SELECTION--------------
    setDeleteData(row) {
      this.deleteData = row.id;
      this.deleteConfirmation = true;
    },
    //--------------DELETE GOALTIME----------------
    async removeGoalTimeById() {
      if (!this.isDelete) {
        return;
      }
      let id = this.deleteData;
      this.isDeleting = true;
      try {
        this.$vToastify.removeToast();
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/goaltime/postRemoveGoalTimeById/${id}`,
          ""
        );
        this.$vToastify.success("Deleted Successfully!");
        this.isDelete = false;
        this.deleteData = "";
      } catch (err) {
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
        isActive: check,
      };
      try {
        this.updateToggle(row.id, check);
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/goaltime/goalTimeToggle/${id}`,
          payLoad
        );
        document.getElementById(id).checked = check;
        document.getElementById(id + "conflicted").checked = check;
      } catch (err) {
        let errStatus = err.response
          ? err.response.status
            ? err.response.status
            : ""
          : "";
        if (errStatus == 400) {
          this.conflictedGoalTimes = err.response.data
            ? err.response.data.goalTimes
            : "";
          this.conflictDialog = true;
          this.setConflictedGoalTimes();
          document.getElementById(id).checked = false;
          this.updateToggle(id, !check);
        }
      }
    },
    //---------------UPDATE THE LIST--------------------------------
    updateList(data) {
      let updateIndex;
      this.allGoalTimes.filter((item, index) => {
        if (item.id == data.id) {
          updateIndex = index;
        }
      });
      this.allGoalTimes.splice(updateIndex, 1, data);
    },
    //---------------UPDATE THE TOGGLED ROW STATUS------------------
    updateToggle(id, status) {
      this.allGoalTimes.map((item) => {
        if (item.id == id) {
          item.isActive = status;
        }
      });
      return;
    },
    //---------------- SET CONFLICTED GOALTIME--------------------
    async setConflictedGoalTimes() {
      let newData = [];
      await this.conflictedGoalTimes.map((item) => {
        this.allGoalTimes.filter((obj) => {
          if (obj.id == item.id) {
            newData.push(obj);
          }
        });
      });
      this.conflictedGoalTimes = newData;
    },
    //---------------- EDIT GOALTIME--------------------
    async editGoalTime(row) {
      await this.showModal();
      this.editGoalTimeData = row;
    },
    //---------------- EDIT CONFLICTED GOALTIME----------
    async editConflicted(id) {
      let row = this.allGoalTimes.filter((item) => item.id == id);
      row = row[0];
      await this.editGoalTime(row);
    },
    //---------------- UPDATE GOALTIME LIST--------------
    updateGoalTimes(data) {
      let i = this.allGoalTimes.map((item) => item.id).indexOf(data.id);
      this.allGoalTimes.splice(i, 1, data);
    },
    //---------------- SHOW EDIT MODAL---------------------
    showModal() {
      this.editDialogVisible = true;
    },
    //---------------- SORT CLOLUMNS ----------------------
    handleSortChange(obj) {
      this.isRotateClassApply = obj.order == "ascending" ? obj.prop : "";
    },
    //-------------------------DELETE CONFIRMATION-------------------
    showDeleteConfirmation(index, row) {
      this.deleteIndex = index;
      this.deleteRow = row;
      this.dialogVisible = true;
    },
    //------------------------CONFLICT RESOLVING---------------------
    async saveChanges() {
      await this.goalTimeToggle(this.conflictedVGT, "resolved");
      this.conflictDialog = false;
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    // handleCurrentChange(val) {
    //   this.page = val;
    //   this.totalSize = this.allGoalTimes ? this.allGoalTimes.length : 0;
    // },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    // handleSizeChange(val = 10) {
    //   this.pageSize = val;
    //   this.totalSize = this.allGoalTimes ? this.allGoalTimes.length : 0;
    //   this.pagintionDropdown();
    // },
    //--------------PAGINATION DROPDOWN------------------
    // pagintionDropdown() {
    //   this.$nextTick(() => {
    //     this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`;
    //     document
    //       .querySelectorAll(".el-select-dropdown__item")
    //       .forEach((cur) => {
    //         if (cur.childNodes[0].innerHTML != undefined) {
    //           cur.childNodes[0].innerHTML =
    //             cur.childNodes[0].innerHTML.split("/")[0];
    //         }
    //       });
    //   });
    // },
    //------------- ACTIVE/INACTIVE ROW ----------------
    tableRowClassName({ row, rowIndex }) {
      if (row.isActive) {
        return "active-row-notification";
      } else {
        return "inactive-row-notification";
      }
    },
  },
};
</script>
<style scoped>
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
.table-title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  margin: 0px 10px !important;
  padding: 10px 13px;
  border-bottom: 0.5px solid #4a4a4a;
}
::v-deep .el-table__header-wrapper {
  padding: 0 !important;
}
</style>
