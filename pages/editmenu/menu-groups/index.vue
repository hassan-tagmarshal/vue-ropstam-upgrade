<template>
  <div class="mb-5">
    <el-row class="h-100" style="width: 100% !important">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="h-100">
        <div class="table-wrapper time-schedule-wrap order-status">
          <div class="kitchen header-text">
            <p style="font-weight: 700">Groups</p>
          </div>
        </div>
        <div
          class="table-wrapper time-schedule-wrap order-status pb-4"
          style="border-radius: 0px 0px 10px 10px !important"
        >
          <div class="custom-table max-height-timeschedule">
            <ul>
              <li style="width: 20%" class="custom-tb-heading">Menu Order</li>
              <li style="width: 20%" class="custom-tb-heading">
                Active
                <img
                  :src="
                    sortAscending
                      ? '@/assests/icons/small-dragger-up.svg'
                      : '@/assests/icons/small-dragger-down.svg'
                  "
                  alt=""
                />
              </li>
              <li style="width: 30%" class="custom-tb-heading">Group Name</li>
              <li style="width: 30%" class="custom-tb-heading">Active Time</li>
              <li style="width: 60%" class="custom-tb-heading">Active Days</li>
              <li style="width: 28%" class="custom-tb-heading">Actions</li>
            </ul>
          </div>
          <div class="custom-table-body">
            <Container
              @drop="onDrop"
              drag-handle-selector=".column-drag-handle"
              style="padding-bottom: 0 !important"
              class="scroll-container"
              v-loading="this.$store.getters['foodbev/loading']"
            >
              <Draggable
                class="drag-groups"
                v-for="group in allGroups"
                :key="group.id"
                :class="{
                  'group-active': group.active,
                  'group-inactive': !group.active,
                }"
              >
                <ul>
                  <li style="width: 20%">
                    <div
                      class="column-drag-handle d-flex w-100"
                      style="justify-content: center; align-items: center"
                    >
                      <img src="@/assests/icons/small-dragger.svg" alt="" />
                    </div>
                  </li>
                  <li style="width: 20%">
                    <div
                      class="cell"
                      style="
                        display: flex;
                        justify-content: start;
                        align-items: center;
                      "
                    >
                      <label class="switch">
                        <input
                          id="checkbox"
                          type="checkbox"
                          :checked="group.active"
                          @change="handleToggle(group.id, group.active)"
                        />
                        <span class="slider round text-center">
                          <span class="switch-button-tee-on">On</span>
                          <span class="switch-button-tee-off">Off</span>
                        </span>
                      </label>
                    </div>
                  </li>
                  <li
                    style="width: 30%"
                    :class="{
                      'group-active': group.active,
                      'group-inactive': !group.active,
                    }"
                  >
                    <p style="margin: 0px">
                      {{ group.name }}
                    </p>
                  </li>
                  <li style="width: 30%">
                    <div
                      class="group-timeDay"
                      v-for="(time, index) in group.activeTimeDays"
                      :key="index"
                      :class="{
                        'group-active': group.active,
                        'group-inactive': !group.active,
                      }"
                    >
                      {{ time.startTime }} - {{ time.endTime }}
                    </div>
                  </li>
                  <!-- <li style="width: 60%">
                    <div
                      class="group-timeDay"
                      v-for="(day, index) in group.activeTimeDays"
                      :key="index"
                    >
                      {{ day.days.join(", ") }}
                    </div>

                  </li> -->
                  <li style="width: 60%">
                    <div
                      class="group-timeDay"
                      style="display: flex; flex-direction: column"
                    >
                      <div
                        v-for="(daySet, setIndex) in getActiveDays(
                          group.activeTimeDays
                        )"
                        :key="setIndex"
                      >
                        <span
                          v-for="(item, index) in daySet"
                          :key="index"
                          :style="{ color: item.color }"
                          :class="{
                            'group-active': group.active,
                            'group-inactive': !group.active,
                          }"
                        >
                          {{ item.day }}
                          <span v-if="index !== daySet.length - 1">,</span>
                          &nbsp;
                        </span>
                      </div>
                    </div>
                  </li>

                  <li style="width: 28%">
                    <div class="action-container">
                      <span
                        class="action-edit"
                        style="color: #89bf40; cursor: pointer"
                        @click="openEditDialog(group.id, group.active)"
                        >Edit</span
                      >
                      <span
                        class="action-duplicate"
                        @click="openDuplicateDialog(group.id)"
                        >Duplicate</span
                      >
                      <span
                        type="text"
                        size="small"
                        class="delete-interaction-btn"
                        prop="id"
                      >
                      </span>
                      <img
                        src="~@/assests/icons/delete-icon.svg"
                        @click="openDeleteConfirmation(group.id)"
                        alt="Delete"
                        class="delete-icon"
                      />
                    </div>
                  </li>
                </ul>
              </Draggable>
            </Container>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- <el-pagination
      class="history-table"
      layout="prev, pager, next"
      :total="groupsData.totalRecords"
      @current-change="handlePaginationChange"
    >
    </el-pagination> -->
    <edit-group
      :dialog-visible="dialogVisible"
      :edit-group-id.sync="editGroupId"
      :edit-group-active-status.sync="editGroupActiveStatus"
      @cancel-dialog="dialogVisible = false"
      @group-updated="fetchData()"
    />
    <duplicate-group
      :duplicate-visible="duplicateVisible"
      :edit-group-id.sync="editGroupId"
      @cancel-dialog="duplicateVisible = false"
      @group-duplicated="fetchData()"
    />

    <el-dialog
      class="delete-dialog"
      title="Delete Group"
      :visible.sync="deleteConfirmation"
      width="31.5%"
      height="30%"
    >
      <span class="delete-text"
        >Are you sure you want to delete this Group?
      </span>
      <span slot="footer" class="dialog-footer">
        <div
          class="d-flex justify-content-between align-items-center delete-dialog-buttons"
        >
          <el-button
            class="goaltime-delete"
            :disabled="isDeleting"
            @click="deleteItem"
          >
            <img
              :src="require('@/assests/icons/delete-icon.svg')"
              alt="Save Icon"
              class="save-icon pe-2"
            />
            Delete
          </el-button>
          <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false"
            >Cancel</span
          >
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { ElButton, ElDialog } from "element-ui";
import EditGoalTime from "@/components/VariableGoalTimes/EditGoalTime.vue";
import { Container, Draggable } from "vue-smooth-dnd";
import { applyDrag } from "../../../utils/helpers";
import editGroup from "./editGroup.vue";
import duplicateGroup from "./duplicateGroup.vue";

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
    allGoalTimess: {
      type: Array,
      default: null,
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
  components: {
    EditGoalTime,
    editGroup,
    duplicateGroup,
    Container,
    Draggable,
  },
  data() {
    return {
      // loading: true,
      addDialogVisible: false,
      conflictedVGT: "",
      dialogTitle: "Edit Goal Time",
      conflictedGoalTimes: "",
      deleteData: "",
      isDelete: "",
      weekDays: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      allGoalTimes: "",
      name: "",
      page: 1,
      pageSize: 10,
      totalSize: 10,
      customeSelector: "",
      deleteIndex: null,
      text: "",
      conflictDialog: false,
      dialogVisible: false,
      duplicateVisible: false,
      deleteConfirmation: false,
      deleteIndex: false,
      deleteRow: false,
      scope: {
        value: true,
      },
      isDeleting: false,
      isLoading: true,

      isRotateClassApply: null,

      // Groups
      groupsData: [],
      updatedGroupIds: [],
      editGroupId: "",
      editGroupActiveStatus: "",

      // Sorting
      sortedGroupsData: [], // Sorted data based on active column
      sortAscending: true, // Flag to track sorting order
      sortBy: "", // Column to sort by
    };
  },

  computed: {
    allGroups() {
      return this.$store.getters["foodbev/groupsData"];
    },
    sortedGroups() {
      const sortedGroups = [...this.groupsData];
      sortedGroups.sort((a, b) => {
        if (a.name < b.name) return this.sortAscending ? -1 : 1;
        if (a.name > b.name) return this.sortAscending ? 1 : -1;
        return 0;
      });
      return sortedGroups;
    },
  },
  mounted() {
    this.fetchData();
    // this.$root.$on("group-added", this.fetchData);
  },
  // beforeDestroy() {
  //   this.$root.$off("group-added", this.fetchData); // Remove the listener when the component is destroyed
  // },
  methods: {
    async fetchData() {
      try {
        const res = await this.$store.dispatch("foodbev/getAllGroups");
        this.groupsData = res;
      } catch (error) {
        console.error("Error fetching groups:", error);
      }
    },
    async handleToggle(groupId, currentActiveState) {
      const newActiveState = !currentActiveState;
      try {
        const res = await this.$store.dispatch("foodbev/toggleGroupActive", {
          groupId,
          activeState: newActiveState,
        });
        this.$vToastify.success(res.message);
        await this.fetchData();
      } catch (error) {
        console.error("Error updating status:", error);
        this.$vToastify.error('Failed to update group status');
        await this.fetchData();
      }
    },
    getActiveDays(activeTimeDays) {
      const daysOfWeek = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
      let results = [];

      activeTimeDays.forEach((timeRange) => {
        let activeDays = new Set();
        timeRange.days.forEach((day) => {
          activeDays.add(day.toLowerCase());
        });

        let dayStatusArray = daysOfWeek.map((day) => {
          const capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1);
          const isActive = activeDays.has(day);
          return {
            day: capitalizedDay,
            status: isActive ? "isActive" : "inActive",
            color: isActive ? "white" : "gray",
          };
        });

        results.push(dayStatusArray);
      });

      return results;
    },

    toggleSortOrder() {
      this.sortAscending = !this.sortAscending;
    },
    async onDrop(dropResult) {
      this.groupsData = applyDrag(this.groupsData, dropResult);
      this.updatedGroupIds = this.groupsData.map((group) => group.id);
      await this.dragGroup();
    },
    async dragGroup() {
      try {
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/groups/position`,
          { groupIds: this.updatedGroupIds }
        );
        this.$vToastify.success(res.message);
        this.fetchData();
      } catch (e) {
        console.error(e);
      }
    },
    // DELETE ITEMS

    openDeleteConfirmation(id) {
      this.deleteData = id;
      this.deleteConfirmation = true;
    },
    async deleteItem() {
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/groups/${this.deleteData}`
        );
        this.$vToastify.success(res.message);
        this.deleteConfirmation = false;
        this.fetchData();
      } catch (e) {
        console.error(e);
      }
    },

    openEditDialog(id, status) {
      this.dialogVisible = true; // Show the edit dialog
      this.editGroupId = id; // Pass the row data to the edit dialog
      this.editGroupActiveStatus = status;
      // this.addDialogVisible = true;
    },
    openDuplicateDialog(id) {
      this.duplicateVisible = true; // Show the edit dialog
      this.editGroupId = id; // Pass the row data to the edit dialog
    },

    // SORTING
    sortData(column) {
      if (this.sortBy === column) {
        this.isAscending = !this.isAscending;
      } else {
        this.sortBy = column;
        this.isAscending = true;
      }

      this.sortedGroupsData = this.groupsData.slice().sort((a, b) => {
        const valueA = this.getSortValue(a, column);
        const valueB = this.getSortValue(b, column);

        if (valueA < valueB) return this.isAscending ? -1 : 1;
        if (valueA > valueB) return this.isAscending ? 1 : -1;
        return 0;
      });
    },
    getSortValue(item, column) {
      switch (column) {
        case "active":
          return item.active ? 1 : 0;
        case "name":
          return item.name;
        case "activeTime":
          return item.activeTime;
        case "activeDays":
          return item.activeDays.join(", ");
        default:
          return null;
      }
    },
  },
};
</script>
<style scoped>
.scroll-container {
  min-height: 340px;
  max-height: 340px; /* Set the maximum height */
  overflow-y: auto; /* Enable vertical scrolling */
  padding-right: 10px;
}
/* Custom scrollbar styles */
.scroll-container::-webkit-scrollbar {
  width: 5px;
  cursor: pointer;
}

.scroll-container::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.scroll-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 5px;
}

.scroll-container::-webkit-scrollbar-thumb:hover {
  background: #555;
}
.group-active {
  color: white;
}

.group-inactive {
  color: #4a4a4a !important;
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
  top: -20px !important;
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

/* F&B */
.action-duplicate {
  color: orange;
  margin-left: 10px;
  cursor: pointer;
}

.week-days-container {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.week-days-container p {
  margin-right: 5px;
  /* Adjust spacing between days as needed */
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
  padding: 10px 4px !important;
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

/* CUSTOM TABLE */
.custom-tb-heading {
  color: #fff;

  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: bold;
  line-height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
/* .custom-table,
.custom-table-body {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
} */
.custom-table ul,
.custom-table-body ul {
  /* border: 1px solid white; */
  /* height: 50px; */
  padding: 8px 17px;
}
.custom-table ul {
  display: flex;
  justify-content: space-between;
}
.custom-table ul li {
  border-right: 1px solid #4d4d4d;
}
.custom-table ul li:nth-child(6) {
  border-right: none !important;
}
.custom-table ul li,
.custom-table-body ul li {
  list-style: none;
  /* width: calc(100% / 5); */
  margin-inline: 5px;
}

.custom-table-body ul {
  display: flex;
  align-items: center;

  margin: 0px;
}
.drag-groups {
  border-radius: 5px;
  font-size: 14px !important;
}
.custom-table-body .drag-groups:nth-child(odd ) {
  background-color: #353535;
}
.custom-table-body .drag-groups:hover {
  /* background-color: #525252; */
  background-color: #464646;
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

.group-timeDay {
  display: flex;
  flex-direction: column;
}
::v-deep .goaltime-delete > span {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  /* line-height: 140%; */
  text-align: center;
  color: #ffffff;
  padding: 2px 20px !important;
  display: flex;
  align-items: center;
  align-content: center;
}
</style>
