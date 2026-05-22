<template>
  <div class="">
    <div class="usermanagement-table tabcontent">
      <!-- <p style="color: white;">{{ allTimezones }}</p> -->

      <el-row
        :gutter="10"
        class="table-header h-100 header-text"
        style="
          margin: 0px;
          color: white;
          height: 100px;
          padding: 5px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <el-col
          :xs="24"
          :sm="24"
          :md="24"
          :lg="24"
          :xl="24"
          class="h-100"
          style="margin: 0px; color: white; height: 100px; padding: 10px"
        >
          <div class="table-wrapper time-schedule-wrap order-status">
            <div class="kitchen">
              <p style="font-weight: 700">Tournament</p>
            </div>
          </div>
        </el-col>
        <el-col v-if="!isTournamentCourse" :xs="8" :sm="6" :md="6" :lg="3" :xl="4" class="padding__none">
          <div class="grid-content bg-purple-light" style="width: 100%">
            <div class="demo-input-suffix">
              <el-button class="user-add" @click="openDialogue()">
                <img
                  :src="require('@/assests/icons/add.svg')"
                  alt="Save Icon"
                  class="save-icon"
                />
                Add New
              </el-button>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-table
        class="pb-4 p-1"
        element-loading-background="rgba(0, 0, 0, 0.8)"
        v-loading="this.$store.getters['holeTimeAdjustment/loading']"
        max-height="450"
        :data="tournaments"
        @sort-change="handleSortChange"
        :show-header="true"
        style="width: 100%"
        stripe
      >
        <!-- Date -->
        <el-table-column
          show-overflow-tooltip
          prop="date"
          label="Date"
          :min-width="90"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>
              {{ scope.column.label }}
              <img
                ref="rowRef"
                style="margin-right: 20px !important"
                class="margin-left-arrow"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                :class="[
                  isRotateClassApply === 'date' && sortOrder === 'asc'
                    ? 'rotate-arrow-accending'
                    : isRotateClassApply === 'date' && sortOrder === 'desc'
                    ? 'rotate-arrow-decending'
                    : 'rotate-arrow-null'
                ]"
              />
            </span>
          </template>
          <template slot-scope="scope" >
            <div class="action-container">
              <span>
                <p>{{ scope.row.date }}</p>
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- Name -->
        <el-table-column
          show-overflow-tooltip
          prop="name"
          sortable
          label="Name"
          :min-width="180"
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>
              {{ scope.column.label }}
              <img
                ref="rowRef"
                style="margin-right: 20px !important"
                class="margin-left-arrow"
                src="~@/assests/icons/arrow-interactions.svg"
                alt=""
                :class="[
                  isRotateClassApply === 'name' && sortOrder === 'asc'
                    ? 'rotate-arrow-accending'
                    : isRotateClassApply === 'name' && sortOrder === 'desc'
                    ? 'rotate-arrow-decending'
                    : 'rotate-arrow-null'
                ]"
              />
            </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span>
                <p>{{ scope.row.name }}</p>
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- Round -->
        <el-table-column
          show-overflow-tooltip
          prop="round"
          label="Round"
          :min-width="120"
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
                  isRotateClassApply === 'round' && sortOrder === 'asc'
                    ? 'rotate-arrow-accending'
                    : isRotateClassApply === 'round' && sortOrder === 'desc'
                    ? 'rotate-arrow-decending'
                    : 'rotate-arrow-null'
                ]"
            /></span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span>
                <p>{{ scope.row.round }}</p>
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- Time Template -->
        <el-table-column
          show-overflow-tooltip
          prop="timeTemplate"
          label="Time Template"
          :min-width="180"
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
                  isRotateClassApply === 'timeTemplate' && sortOrder === 'asc'
                    ? 'rotate-arrow-accending'
                    : isRotateClassApply === 'timeTemplate' && sortOrder === 'desc'
                    ? 'rotate-arrow-decending'
                    : 'rotate-arrow-null'
                ]"
              />
            </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <div class="grid-content time-template-dropdown">
                <el-select
                  v-if="scope.row.isEditable"
                  ref="selectTimeTemplate"
                  @change="updateTimeTemplate(scope.row, $event)"
                  v-model="scope.row.templateName"
                  value-key="id"
                  placeholder="Select"
                >
                  <el-option
                    v-for="timeTemplate in timeTemplates"
                    :key="timeTemplate._id"
                    :label="timeTemplate.name"
                    :value="timeTemplate"
                  >
                  </el-option>
                </el-select>
                <div v-else class="action-container">
                  <span>
                    <p>{{ scope.row.templateName ? scope.row.templateName : '-' }}</p>
                  </span>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>

        <!-- Time Zone -->
        <el-table-column
          show-overflow-tooltip
          prop="timeZone"
          label="Time Zone"
          :min-width="180"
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
                  isRotateClassApply === 'timeZone' && sortOrder === 'asc'
                    ? 'rotate-arrow-accending'
                    : isRotateClassApply === 'timeZone' && sortOrder === 'desc'
                    ? 'rotate-arrow-decending'
                    : 'rotate-arrow-null'
                ]"
              />
            </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <div v-if="(typeof scope.row.timezones !== 'string')" class="grid-content time-template-dropdown">
                <el-select
                  v-if="scope.row.timezones"
                  ref="selectTimeZone"
                  v-model="scope.row.selectedTimezone"
                  placeholder="Select Time Zone"
                  @change="updateTimezone(scope.row, $event)"
                  value-key="name"
                >
                  <el-option
                    v-for="(timezone, index) in scope.row.timezones"
                    :key="index"
                    :label="timezone.name"
                    :value="timezone"
                  />
                </el-select>
              </div>
              <div v-else class="action-container">
                  <span>
                    <p>{{ scope.row.timezones}}</p>
                  </span>
                </div>
            </div>
          </template>
        </el-table-column>

        <!-- Action -->
        <el-table-column
          show-overflow-tooltip
          sortable="custom"
          :min-width="120"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span @click="assignTournament(scope.row.id)" class="text-color"
                >Assign</span
              >
              <span style="margin-left: 6px; cursor: pointer">
                <img src="@/assests/img/delete-svg.svg" @click="setDeleteData(scope.row)" alt="Delete" />
              </span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div v-if="editDialogVisible">
        <!-- Edit GoalTime Dialog Box Start -->
        <el-dialog
          title="Add Tournament"
          :visible.sync="editDialogVisible"
          @close="closeDialog()"
          width="600px"
          class="add-edit-dialog mt-5 pt-2 add-tournament-dialog"
        >
          <div class="add-tournament-border">
            <el-row class="align-conditions flex-condition-setting mb-3">
              <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="me-3">
                <div class="goal-module-main bar-main">
                  <div class="players-name-left">
                    <p>Name</p>
                  </div>
                  <span class="description">Please enter a name below</span>
                  <el-input
                    type="text"
                    @keyup.native="setGoalNameValidation()"
                    id="goalTimeName"
                    placeholder="Start Typing..."
                    v-model="inputValue"
                    class="input-field mb-3"
                    :maxlength="25"
                  ></el-input>
                </div>
              </el-col>
              <!-- Goal Time Counter Ends-->
            </el-row>
            <el-row class="align-conditions flex-condition-setting mb-3">
              <div class="d-flex border-style pb-3">
                <div class="text-style w-25">Date Range :</div>
                <div class="ajdust-inner-padding">
                  <calaneder
                    ref="calendarComponent"
                    @calenderSelectedDates="handleCalendarSelectedDates"
                  />
                </div>
              </div>
            </el-row>
          </div>
          <div class="buttons-div d-flex justify-content-between">
            <div class="d-flex goal-counter-buttons"></div>
            <div
              class="d-flex justify-content-end align-items-center goal-counter-buttons"
            >
              <span class="me-4 goaltime-cancel" @click="closeDialog()"
                >Cancel</span
              >
              <el-button
                @click="saveChanges()"
                class=""
                :disabled="isAdding"
                :class="{ 'btn-disable': isAdding, 'goaltime-save': !isAdding }"
              >
                <img
                  :src="require('@/assests/icons/save-changes.svg')"
                  alt="Save Icon"
                  class="save-icon"
                />
                Save
              </el-button>
            </div>
          </div>
        </el-dialog>
        <!-- Edit GoalTime Dialog Box End -->
      </div>

      <!-- Delete Tournament Dialog -->
      <el-dialog class="delete-dialog" title="Delete Tournament" :visible.sync="deleteConfirmation" width="32%" height="30%">
        <span class="delete-text">Are you sure you want to delete this Tournament?</span>
        <span slot="footer" class="dialog-footer">
          <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
            <el-button @click="confirmDelete(deleteData)" class="goaltime-delete" :disabled="isDeleting">
              <img :src="require('@/assests/icons/delete-icon.svg')" alt="Delete Icon" class="delete-icon" />
              <span>Delete</span>
            </el-button>
            <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
          </div>
        </span>
      </el-dialog>
    </div>

    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block mb-3">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page.sync="currentPage"
            :page-sizes="[10, 50, 100, 150]"
            :page-size="pageSize"
            layout="sizes, prev, pager, next"
            :total="totalRecords"
          >
          </el-pagination>
        </div>
      </el-row>
    </el-col>
  </div>
</template>

<script>
import moment from "moment-timezone";
import calaneder from "./addModelCalender.vue";
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      editDialogVisible: false,
      isAdding: true,
      inputValue: "",
      switchDateInput: null,
      isRotateClassApply: "",
      isLoading: true,
      value: "",
      gmttimeZone: [],
      selectedTime: "",
      //For Tournament assignment
      toUpdateTournaments:[],
      ednDate: "",
      startDate: "",
      //Pagination
      totalRecords: 0,
      currentPage: 1,
      pageSize: 10,
      sortColumn: "date",
      sortOrder: "desc",
      isTournamentCourse: true,
      deleteData: '',
      deleteConfirmation: false,
      isDeleting: false,
      isDelete: false,
    };
  },
  computed: {
    ...mapGetters({
      tournamentsData: "holeTimeAdjustment/getTournaments",
    }),
    tournaments() {
      return this.tournamentsData?.map((tournament) => {
        // Check if timezones is an array before using find method
        const isTimezonesArray = Array.isArray(tournament.timezones);
        return {
          ...tournament,
          selectedTimezone: isTimezonesArray && tournament.timezones.length
            ? tournament.timezones.find(tz => tz.isActive)?.name
            : null,
        };
      });
    },
    timeTemplates() {
      return this.$store.getters["holeTimeAdjustment/getTimeTemplates"];
    },
  },
  created() {
    this.generateTimeZoneOptions();
    this.getTournaments();
  },
  mounted() {
    // this.getTournaments();
    this.getTimeTemplates();
  },
  methods: {

    handleCalendarSelectedDates(selectedDates) {
      this.startDate = selectedDates.startDate;
      this.endDate = selectedDates.endDate;
    },
    async saveChanges() {
      if (this.inputValue == "") {
        return this.$vToastify.error("Please give your Tournament a Name");
      }

      try {
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/holetimes/tournaments`,
          {
            name: this.inputValue,
            from: this.startDate,
            to: this.endDate
          }
        );
        this.$vToastify.success("Tournament successfully added");
        this.editDialogVisible = false;
        this.getTournaments()
      } catch (error) {
        console.error(error.response);
        this.$vToastify.warning(`${error.response.data.message || "Failed to save changes"}`);
      }
    },
    setGoalNameValidation() {
      if (this.inputValue.length > 0) {
        this.isAdding = false;
      } else {
        this.isAdding = true;
      }
    },
    closeDialog() {
      this.editDialogVisible = false;
      // Reset form data
      this.inputValue = "";
      this.startDate = "";
      this.endDate = "";
      this.isAdding = true;
    },
    //end
    generateTimeZoneOptions() {
      const timeZones = moment.tz.names();
      this.gmttimeZone = timeZones.map((timeZone) => {
        const offset = moment.tz(timeZone).format("Z");
        const label = `(GMT ${offset}) ${timeZone.replace(/_/g, " ")}`;
        return {
          value: timeZone,
          label: label,
        };
      });
    },
    openDialogue() {
      // Reset form data before opening dialog
      this.inputValue = "";
      this.startDate = "";
      this.endDate = "";
      this.isAdding = true;
      this.editDialogVisible = true;

      // Reset calendar component in the next tick to ensure it's mounted
      this.$nextTick(() => {
        if (this.$refs.calendarComponent) {
          this.$refs.calendarComponent.resetCalendar();
        }
      });
    },

    assigned() {
      this.$vToastify.success(
        "Congratulations, your template has been applied"
      );
    },

    increaseCount(row) {
      if (row.interactions >= 0) {
        row.interactions++;
      }
    },
    decreaseCount(row) {
      if (row.interactions > 0) {
        row.interactions--;
      }
    },

    //---------------- Get Tournaments ----------------------
    async getTournaments() {
      try {
        // Fetch data from the store with current pagination state
        const res = await this.$store.dispatch(
          "holeTimeAdjustment/fetchTournaments",
          {
            pageNumber: this.currentPage,
            recordsPerPage: this.pageSize,
            sortColumn: this.sortColumn,
            sortOrder: this.sortOrder,
          }
        );
        this.isTournamentCourse = res.isTournamentCourse || false;
        this.totalRecords = res.totalRecords || 0;
      } catch (e) {
        console.error(e);
        console.error(error);
        this.$vToastify.error("Failed to load tournaments");
        this.totalRecords = 0;
      }
    },
    async handlePaginationChange(page) {
      await this.getTournaments(page);
    },
    //---------------- SORT CLOLUMNS ----------------------
    async handleSortChange(obj) {
      if (obj.order) {
        this.sortColumn = obj.prop;
        this.sortOrder = obj.order === "ascending" ? "asc" : "desc";
        this.isRotateClassApply = obj.prop;
      } else {
        this.sortColumn = "";
        this.sortOrder = "";
        this.isRotateClassApply = "";
      }
      this.currentPage = 1;
      await this.getTournaments();
    },
    //---------------- Get Tournaments ----------------------
    async getTimeTemplates() {
      try {
        await this.$store.dispatch("holeTimeAdjustment/fetchTimeTemplates");
      } catch (e) {
        console.error(e);
      }
    },

    //---------------- Assigning the tournament ----------------------
    async updateTimeTemplate(selectedTimeTemplate, selectedValue) {
      try {
        const response = await this.$store.dispatch("holeTimeAdjustment/assignTemplateToTournament", {
          id: selectedTimeTemplate.id,
          templateId: selectedValue.id
        });
        this.$vToastify.success(response?.message || "Template assigned to tournament successfully.");

      } catch (error) {
        console.error(error);
        this.$vToastify.error("Failed to assign template to tournament.");
      }

      if (!this.toUpdateTournaments.find(t => t.id === selectedTimeTemplate.id)) {
        this.toUpdateTournaments.push(
          {
            id: selectedTimeTemplate.id,
            templateId: selectedValue.id
          }
        )
      } else {
        const index = this.toUpdateTournaments.findIndex(t => t.id === selectedTimeTemplate.id);
        if (index !== -1) {
          this.toUpdateTournaments[index].templateId = selectedValue.id;
        }
      }

    },
    async updateTimezone(selectedTimezone, selectedValue) {
      try {
        const response = await this.$store.dispatch("holeTimeAdjustment/assignTimezoneToTournament", {
          id: selectedTimezone.id,
          timezone: selectedValue.name
        });

        this.$vToastify.success(response?.message || "Timezone assigned to tournament successfully.");
      } catch (error) {
        this.$vToastify.error("Failed to assign timezone to tournament.");
      }
      if (!this.toUpdateTournaments.find(t => t.id === selectedTimezone.id)) {
        this.toUpdateTournaments.push(
          {
            id: selectedTimezone.id,
            timezone: selectedValue.name
          }
        )
      } else {
        const index = this.toUpdateTournaments.findIndex(t => t.id === selectedTimezone.id);
        if (index !== -1) {
          this.toUpdateTournaments[index].timezone = selectedValue.name;
        }
      }

    },
    async assignTournament(id) {
      try {
        const res = await this.$store.dispatch(
          "holeTimeAdjustment/assignTournament",
          {
            id,
            timezone: this.toUpdateTournaments.find(t => t.id === id)?.timezone || "",
            templateId: this.toUpdateTournaments.find(t => t.id === id)?.templateId || "",
          }
        );
        this.toUpdateTournaments = this.toUpdateTournaments.filter(t => t.id !== id);
        this.$vToastify.success(res.message || "Tournament assigned successfully.");
      } catch (e) {
        console.error(e);
        this.$vToastify.error("Failed to assign tournament.");
      }
    },
    //--------------DELETE CONFIRMATION----------------
    async confirmDelete(id) {
      this.deleteConfirmation = false
      this.isDelete = true
      await this.removeTournamentById(id)
    },
    //-------------DELETE RECORD SELECTION--------------
    setDeleteData(row) {
      this.deleteData = row.id
      this.deleteConfirmation = true
    },
    //--------------DELETE USER----------------
    async removeTournamentById(id) {
      if (!this.isDelete) {
        return
      }
      try {
        this.$vToastify.removeToast()
        const res = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/holetimes/tournaments/${id}`);
        if (res.message) {
          this.$vToastify.success(res.message)
          await this.getTournaments()
        }
      } catch (err) {
         this.$vToastify.error("An error occurred while deleting the tournament.");
      }
      finally {
        this.deleteConfirmation = false
      }
    },
    // Pagination async await prvents user from calling multiple apis if clicking many times
    async handleSizeChange(val) {
      this.pageSize = val;
      this.currentPage = 1;
      await this.getTournaments();
    },
    async handleCurrentChange(val) {
      this.currentPage = val;
      await this.getTournaments(); // Fetch new data based on the new page number
    },
  },
  components: {
    calaneder,
  },
};
</script>

<style scoped>
.btn-disable {
  background: #494949 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 12px 27px !important;
  color: #fff;
}
.btn-disable .save-icon {
  padding-bottom: 3px;
  padding-right: 4px;
}
::v-deep .link-btn {
  position: relative;
}
::v-deep .link-btn::after {
  content: "";
  position: absolute;
  top: 3px;
  right: -7px;
  bottom: 0;
  width: 1px;
  height: 16px;
  background-color: #494949;
}
.text-color {
  color: #89bf40 !important;
  cursor: pointer !important;
  text-decoration: none !important;
}
.ajdust-inner-padding {
  padding: 0px 0px 0px 5px;
}
.bar-main {
  background: #353535 !important;
}
.border-style {
  background: #353535;
  border-radius: 10px;
  /* margin: 0px 0px 0px 0px !important; */
  padding: 20px 18px !important;
  box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
}
.text-style {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  margin: 0px 0px 0px 3px !important;
  padding: 5px 5px 10px;
  text-transform: capitalize;
  color: #ffffff;
}
.add-tournament-border {
  border-radius: 10px;
  margin-bottom: 16px;
  margin-top: 22px;
}
::v-deep .el-dialog__title {
  color: #fff !important;
}
::v-deep .action-container,
::v-deep .count-area {
  display: flex;
  justify-content: space-around;
}
::v-deep .goal-slider {
  width: 100%;
  min-width: 70px;
  margin-right: 20px;
}
::v-deep .percent-box {
  max-width: 72.857px;
  width: 100%;
  height: 34px;
  border-radius: 4px;
  background: #494949;
  display: flex;
  justify-content: center;
  align-items: center;
}
::v-deep .percent-box p {
  color: #fff;
  text-align: center;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  margin: 0px;
}
::v-deep .goal-slider .el-slider__runway {
  width: 100%;
  height: 3px !important;
  margin: 16px 0;
  background-color: #4a4a4a !important;
  border-radius: 3px;
  position: relative;
  cursor: pointer;
  vertical-align: middle;
}
::v-deep .el-slider__runway .el-slider__button-wrapper {
  height: 30px !important;
  width: 30px !important;
  position: absolute;
  z-index: 0 !important;
  top: -13px !important;
}
::v-deep .count-area {
  justify-content: center !important;
  gap: 20px;
  align-items: center;
}
::v-deep .count-btn {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: transparent;
  border: transparent;
}
/* .count-btn:hover {
    border-color: 1px solid #89bf40 !important;
  } */

::v-deep .goal-slider .el-slider__bar {
  height: 4px;
}

::v-deep .goal-slider .el-slider__button {
  color: #adadad;
  background-color: #adadad;
  border: 2px solid #adadad;
}
.el-slider__bar {
  height: 4px !important;
}
::v-deep .red .el-slider__bar {
  background-color: #e93939;
}
::v-deep .orange .el-slider__bar {
  background-color: #ff9933;
}
::v-deep .green .el-slider__bar {
  background-color: #89bf40;
}

::v-deep .saason-actions {
  display: flex;
  justify-content: end;
  margin-top: 1rem;
}
::v-deep .apply-btn {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 32px;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
  padding: 4px 18px !important;
  transition: none !important;
  outline: none;
}

::v-deep .default-cancel-btn {
  color: #adadad;
  cursor: pointer;
}
::v-deep .cell-with-border {
  border-right: 1px solid #dcdfe6 !important; /* Adjust the color to match your design */
}

/* NEW */
p {
  margin: 0 !important;
}
::v-deep .el-input__inner {
  height: 36px;
  width: 100% !important;
  border-radius: 5px;
  border-style: hidden;
  /* background-color: #515151 !important; */
  color: white;
}
::v-deep .time-template-dropdown {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
::v-deep .time-template-dropdown .el-select {
  width: 90%;
}
::v-deep .el-table .el-table__row td:last-child {
  right: 0px !important;
}

::v-deep .greenBorder {
  border: 1px solid #89bf40;
  border-radius: 5px;
}
::v-deep .rotate-arrow-accending {
  transform: rotate(0deg);
}
::v-deep .rotate-arrow-decending {
  transform: rotate(180deg);
}

::v-deep .rotate-arrow-null {
  opacity: 0
}

::v-deep .margin-left-arrow {
  width: 14px !important;
  height: 14px !important;
  object-fit: contain;
}

::v-deep .usermanagement-table .el-table th.el-table__cell.is-leaf .cell span {
  width: 100%;
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%;
}

::v-deep .el-input__inner {
  background-color: #515050 !important;
}

::v-deep .el-pagination .el-pager .number.active {
  background-color: #89bf40 !important; /* Your green color */
  color: white !important;
  border-color: #89bf40 !important;
  border-radius: 50% !important;
}

::v-deep .el-pagination .el-pager .number:hover {
  color: #89bf40 !important;
}
.goaltime-delete {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
:deep .delete-dialog .el-dialog {
    height: auto;
    width: 500px;
    background-color: #222222;
    font-family: "Roboto";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    border-radius: 8px !important;
}
:deep .delete-dialog .el-dialog .el-dialog__header .el-dialog__title {
    color: #FFF;
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 10px;
}
.delete-dialog .delete-text {
    margin-left: 10px;
}
.delete-icon {
  margin: 0;
}
</style>
