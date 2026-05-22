<template>
    <div class="top-div">
        <div class="template-container" >
            <div class="schedule-head">
                <span>Schedule</span>
            </div>
            <div v-if="!calendarView" class="table-container" ref="tableWrapper" @scroll="onScroll()">
                <el-table :data="scheduleData" style="width: 100%" height="500" stripe @sort-change="handleSortChange"
                    close-on-click-modal="true" :modal-append-to-body="true">

                    <el-table-column prop="startDate" sortable label="Start Date" width="21px"
                        :sort-orders="['ascending', 'descending']">
                        <template slot="header" slot-scope="scope">
                            <span>{{ scope.column.label }}
                                <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt=""
                                    class="margin-left-arrow" /></span>
                        </template>
                    </el-table-column>

                    <el-table-column prop="name" sortable label="Name" width="30px"
                        :sort-orders="['ascending', 'descending']">

                        <template slot-scope="scope">
                            <span :class="'dot ' + scope.row.color"></span>
                            <span>{{ scope.row.name }}</span>
                        </template>
                    </el-table-column>

                    <el-table-column label="Action" width="15px">
                        <template v-slot="scope">
                            <div class="schedule-edit" @click="toggleDialog(scope.row)">Edit</div>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div v-else class="w-100">
                <view-only-calendar :scheduleDates="scheduleDates"> </view-only-calendar>
            </div>
            <div class="table-dialogs">
                <el-dialog :visible.sync="dialogVisible" width="30%" @close="dialogVisible = false">
                    <template #title>
                        <div class="temp-title">
                            <span class="dot" :style="{
                                backgroundColor: selectedRow.color,
                                marginRight: '8px'
                            }"></span>
                            <span>{{ selectedRow.name }}</span>
                        </div>
                    </template>
                    <!-- Dialog Content -->
                    <div class="dialog-content">
                        <!-- Name Input -->
                        <div class="date-range-display">
                            <div class="start-box">
                                <div class="start-text">Start</div>
                                <div class="date-day">
                                    <b>{{ editStartDate }}</b>
                                    <span>{{ editStartDay }}</span>
                                </div>
                            </div>
                            <div class="date-day">

                            </div>
                            <div class="end-box">
                                <div class="end-text">End</div>
                                <div class="date-day">
                                    <b>{{editEndDate}}</b>
                                    <span>{{ editEndDay }}</span>
                                </div>

                            </div>
                        </div>
                    </div>
                    <template #footer>
                        <!-- Buttons Section -->
                        <div v-if="!isEditingDates" class="dialog-buttons w-100">
                            <div>
                                <el-button class="cancel-btn" @click="dialogVisible = false">Cancel</el-button>
                            </div>
                            <div class="button-group d-flex">
                                <el-button class="delete-btn" @click="deleteSchedule">Delete</el-button>
                                <el-button class="save-btn" type="primary" @click="editDates">
                                    <i class="el-icon-setting pe-2"></i>Edit
                                </el-button>
                            </div>
                        </div>

                        <!-- FullCalendar Component Section -->
                        <div v-else class="w-100">
                            <CustomDatePicker :selectedRow="selectedRow" :scheduleDates="scheduleDates" @confirmSave="confirmSave"
                                @cancelEdit="addDialogVisible = false; dialogVisible = false" />
                        </div>
                    </template>
                </el-dialog>

                <el-dialog :visible.sync="addDialogVisible" @close="addDialogVisible = false">
                    <template v-if="!isPickingDates" #title>
                        <div class="schedule-title">
                            <span>Select your template</span>
                        </div>
                    </template>

                    <div class="dialog-content-templates" v-if="!isPickingDates">
                        <div class="template-names" v-for="(item, index) in getTemplatesData" :key="index"
                            @click="selectTemplateForSchedule(item)">
                            <span class="dot" :style="{ backgroundColor: item.color }"></span>
                            {{ item.name }}
                        </div>
                    </div>

                    <div v-else>
                        <div class="temp-title">
                            <span class="dot" :style="{
                            backgroundColor: selectedTemplate.color,
                            marginRight: '8px'
                        }"></span>
                            <span>{{ selectedTemplate.name }}</span>
                        </div>
                        <div class="date-range-display">
                            <div class="start-box">
                                <div class="start-text">Start</div>
                                <div class="date-day">
                                    <b>{{ displayStartDate }}</b>
                                    <span>{{ startDay }}</span>
                                </div>

                            </div>
                            <div class="date-day">

                            </div>
                            <div class="end-box">
                                <div class="end-text">End</div>
                                <div class="date-day">
                                    <b>{{ displayEndDate }}</b>
                                    <span>{{ endDay }}</span>
                                </div>
                            </div>
                        </div>
                        <!-- CustomDatePicker for Start/End Date Selection -->
                        <CustomDatePicker :selectedRow="selectedTemplate" :scheduleDates="scheduleDates"
                            :isAdding="!isEditing" @cancelEdit="cancelDatePicker" @confirmSave="confirmSave" @confirmEdit="confirmDatePicker"
                            @updateStartDate="handleStartDate" @updateEndDate="handleEndDate" />
                    </div>

                    <template #footer>
                        <div v-if="!isPickingDates" class="dialog-buttons-schedule w-100">
                            <el-button class="cancel-btn" @click="hideDialog">Cancel</el-button>
                        </div>
                    </template>
                </el-dialog>
            </div>

            <div class="schedule-footer">
                <div v-if="!calendarView" class="calendar-view-icon" @click="openCalendarView">
                    <i class="el-icon-date"></i>
                </div>
                <el-button v-else class="list-view" @click="calendarView = false">List View</el-button>
                <div class="add-template-button" @click="addSchedule">
                    <el-button class="add-button"><i class="el-icon-circle-plus-outline"></i>
                        Add Schedule
                    </el-button>
                </div>
            </div>
        </div>

    </div>
</template>
<script>
import CustomDatePicker from './CustomDatePicker.vue';
import ViewOnlyCalendar from './ViewOnlyCalendar.vue';
import { mapGetters, mapMutations } from "vuex";

export default {
    components: {
        CustomDatePicker,
        ViewOnlyCalendar,
    },
    props: {
        newCaddie: Object,
        searchOption: String
    },
    data() {
        return {
            isLoading: false,
            dialogVisible: false,
            addDialogVisible: false,
            selectedRow: {},
            isEditingDates: false,
            calendarView: false,
            page: 1,
            recordsPerPage: 5,
            totalPages: 0,
            scheduleData: [],
            scheduleDates: [],
            selectedTemplate: null,
            isPickingDates: false,
            displayStartDate: '', // Store start date selected
            displayEndDate: '',
            startDay: '',
            endDay: '',
            editStartDate: '',
            editEndDate: '',
            editStartDay: '',
            editEndDay: '',
        }
    },
    mounted() {
        this.getAllSchedules()
    },
    computed: {
    ...mapGetters('pinlocation', ['getTemplatesData']),
    },
    methods: {
        async getAllSchedules() {
            if (this.isLoading || (this.page > this.totalPages && this.totalPages !== 0)) return;

            this.isLoading = true;

            try {
                let res = await this.$axios.$get(
                    `${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations/schedules`
                );

                if (this.totalPages === 0) {
                    this.totalPages = res.pages;
                }

                const extractedData = res.data.map(data => ({
                    id: data.id,
                    startDate: data.startDate,
                    endDate: data.endDate,
                    name: data.template ? data.template.name : null,
                    color: data.template ? data.template.color : null
                }));
                const extractDates = res.data.map(data => ({
                    id: data.id,
                    startDate: data.startDate,
                    endDate: data.endDate,
                    name: data.template ? data.template.name : null,
                    color: data.template ? data.template.color : null
                }))
                this.scheduleDates = [...this.scheduleDates, ...extractDates];
                this.scheduleData = [...this.scheduleData, ...extractedData];
                this.page += 1;  // Increment page correctly after the API call
                await this.$store.dispatch('pinlocation/fetchAllTemplates');
            } catch (error) {
                console.error(error);
            } finally {
                this.isLoading = false;
            }
        },
        onScroll() {
            // alert("onScroll")
            const container = this.$refs.tableWrapper;
            if (container.scrollTop + container.clientHeight >= container.scrollHeight - 10) {
                // this.getAllSchedules();
            }
        },
        toggleDialog(row) {
          this.dialogVisible = true
          this.selectedRow = { ...row }
          const start = this.selectedRow.startDate;
          const end = this.selectedRow.endDate;

          const startDateParts = this.selectedRow.startDate.split("-");
          const endDateParts = this.selectedRow.endDate.split("-");

          const startDateMonthName = this.dateStringToMonth(start);
          const endDateMonthName = this.dateStringToMonth(end);
          const startDateDay = parseInt(startDateParts[2]);
          const endDateDay = parseInt(endDateParts[2]);
          const startFormattedDate = `${startDateDay} ${startDateMonthName}`;
          const endFormattedDate = `${endDateDay} ${endDateMonthName}`;

          this.editStartDate = startFormattedDate
          this.editStartDay = this.dateStringToDay(start);
          this.editEndDate = endFormattedDate
          this.editEndDay = this.dateStringToDay(end);
        },
        dateStringToMonth(dateString) {
          const months = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
          ];
          const parts = dateString.split('-');
          return months[parseInt(parts[1]) - 1];
        },
        dateStringToDay(dateString) {
          const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
          const date = new Date(dateString + "T00:00:00");
          return days[date.getDay()];
        },
        async deleteSchedule() {
            const scheduleId = this.selectedRow.id;
            this.scheduleData = this.scheduleData.filter(row => row.id !== scheduleId);
            this.dialogVisible = false;
            try {
                await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations/schedules/${scheduleId}`)
                this.$vToastify.success('Schedule deleted successfully.');
            } catch (error) {
                console.error('Error deleting schedule:', error);
            }
        },
        editDates() {
            this.isEditingDates = true;
        },
        addSchedule() {
            this.isPickingDates = false;
            this.selectedTemplate = null;
            this.displayStartDate = '';
            this.displayEndDate = '';
            this.addDialogVisible = true;
        },
        selectTemplateForSchedule(item) {
            // Set the selected template and open the date picker
            this.selectedTemplate = item;
            this.isPickingDates = true;
            this.displayStartDate = '';
            this.displayEndDate = '';
        },
        cancelDatePicker() {
            // Reset the date picker view and close the dialog if needed
            this.getAllSchedules()
            this.isPickingDates = false;
            this.selectedTemplate = null;
            this.addDialogVisible = false;
        },
        confirmSave() {

            this.scheduleData = [],
            this.scheduleDates = [],

            this.getAllSchedules()
            // // Create new schedule object with template info and dates
            // const newSchedule = {
            //     id: this.selectedTemplate.id,
            //     startDate: dates?.startDate,
            //     endDate: dates?.endDate,
            //     name: this.selectedTemplate.name,
            //     color: this.selectedTemplate.color
            // };

            // // Append to scheduleData array
            // this.scheduleData.push(newSchedule);

            // // Reset state
            this.isPickingDates = false;
            this.selectedTemplate = null;
            this.addDialogVisible = false;
            this.dialogVisible = false;
        },
        confirmDatePicker(dates) {
            // Handle the confirmed dates and reset state
            this.scheduleDates.push({
                ...this.selectedTemplate,
                startDate: dates.startDate,
                endDate: dates.endDate
            });
            this.isPickingDates = false;
            this.addDialogVisible = false;
        },
        hideDialog() {
            this.addDialogVisible = false;
            this.isPickingDates = false;
            this.selectedTemplate = null;
        },
        openCalendarView() {
            this.calendarView = true
        },
        handleStartDate(date) {
            const formattedDate = new Date(date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long'
            });
            this.displayStartDate = formattedDate;
            this.startDay = new Date(date).toLocaleDateString('en-GB', { weekday: 'long' });
        },
        handleEndDate(date) {
            const formattedDate = new Date(date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long'
            });
            this.displayEndDate = formattedDate;
            this.endDay = new Date(date).toLocaleDateString('en-GB', { weekday: 'long' });
        }

    }
}
</script>

<style scoped>
::v-deep .v-modal {
    position: relative !important;
}

.top-div {
    border-radius: 10px;
    align-items: center;
    justify-content: center;
    height: auto;
    width: 400px;
    margin: 0px 45px;
    background: #222222;
    padding: 10px 10px;
}

::v-deep .table-container .el-table td.el-table__cell div {
    display: flex !important;
    align-items: center !important;

}

::v-deep .table-dialogs .el-dialog__wrapper {
    /* background: #4A4A4A; */
    /* position: relative !important; */
    /* z-index: 1 !important; */
    /* bottom: 330px;
    top: auto; */
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog {
    background: #222222;
    color: #fff;
    width: 350px !important;
    margin-top: 35vh !important;
    border-radius: 10px;
    margin-left: 150px;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .schedule-title {
    padding: 4px 0px;
    border-bottom: #4A4A4A 0.5px solid;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .el-dialog__body {
    padding: 10px 20px;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .el-dialog__body {
    padding: 10px 20px;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .dialog-content {
    color: #fff;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .dialog-content-templates {
    color: #fff;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .template-names {
    padding: 10px 0px;
    border-bottom: #4A4A4A 0.5px solid;
    cursor: pointer;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .el-dialog__footer {
    display: flex;
    padding: 10px 0px;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .dialog-buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
    padding: 0px 10px 0px 10px;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .dialog-buttons-schedule {
    display: flex;
    justify-content: center;
    margin-top: 20px;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .cancel-btn {
    background-color: transparent;
    color: #89BF40;
    border: none;
    cursor: pointer;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .delete-btn {
    background-color: #E93939;
    color: white;
    border: none;
    cursor: pointer;
    padding: 8px 27px;
    border-radius: 4px;
}

::v-deep .table-dialogs .el-dialog__wrapper .el-dialog .save-btn {
    background-color: #89BF40;
    color: white;
    border: none;
    cursor: pointer;
    padding: 8px 27px;
    border-radius: 4px;
}

::v-deep .table-container .el-table_1_column_3 .cell {
    border-left: 0.5px solid #4A4A4A;
    text-align: center;
}

::v-deep .el-table_1_column_3 .cell .schedule-edit {
    color: #89bf40 !important;
    cursor: pointer;
}

.schedule-head {
    color: #fff;
    font-family: Roboto;
    font-size: 16px;
    font-weight: 500;
    padding: 12px 2px;
    border-bottom: #4A4A4A 0.5px solid;
}

.table-container {
    width: 100%;
  border-spacing: 0;
  margin-top: 10px;
    /* background: #222222;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25); */
    border-radius: 0px 0px 10px 10px;
    padding: 0px 5px;
    height: 300px;
    overflow: auto;
}

.table-container .dot {
    height: 8px;
    width: 8px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 8px;
}

.table-container .dot.orange {
    background-color: orange;
}

.table-container .dot.purple {
    background-color: purple;
}

.table-container .dot.blue {
    background-color: blue;
}

.table-container .dot.red {
    background-color: red;
}


.table-dialogs .dot {
    height: 8px;
    width: 8px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 8px;
}

.table-dialogs .dot.orange {
    background-color: orange;
}

.table-dialogs .dot.purple {
    background-color: purple;
}

.table-dialogs .dot.blue {
    background-color: blue;
}

.table-dialogs .dot.red {
    background-color: red;
}

.calendar-view-icon {
    color: #fff;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    border: #fff 0.5px solid;
    display: flex;
    align-items: center;
    justify-content: space-around;
    cursor: pointer;
}

.add-button {
    display: flex;
    background: #89bf40;
    margin-left: 25px;
    color: #fff;
    border: none;

}

::v-deep .add-button span {
    margin: 10px 40px;
}

.schedule-footer {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding-top: 10px;

}

.custom-dialog {
    display: none;
    z-index: 3;
}

.dialog-title {
    padding: 10px;
    border-bottom: #4A4A4A 0.5px solid;
}

.date-range-display {
    display: flex;
    padding: 20px 0px;
    border-bottom: #4A4A4A 0.5px solid;
}

.date-day {
    height: 50px;
    margin-right: 5px;
    padding-top: 2px;
    background: #353535;
    border-radius: 5px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.start-box {
    width: 50%;
}

.end-box {
    width: 50%;
}

.start-text {
    font-family: Roboto;
    display: flex;
    justify-content: space-evenly;
}

.end-text {
    font-family: Roboto;
    display: flex;
    justify-content: space-evenly;
}
.table-container::-webkit-scrollbar {
        width: 4px !important;
        height: 9px !important;
        background: #000000;
}

.list-view {
    background-color: transparent;
    color: #89BF40;
    border: none;
    cursor: pointer;
}

@media (max-width: 768px) {
    .top-div {
        display: flex;
        flex-direction: column;
        /* align-items: center; */
        justify-content: flex-start;
        height: auto;
        width: -webkit-fill-available;
        margin: 5% 0% 0% 0%;
        background: #222222;
        border-radius: 10px;
        padding: 10px 10px;

    }

    .schedule-head {
        color: #fff;
        font-family: Roboto;
        font-size: 16px;
        font-weight: 400;
        font-weight: 500;
        padding: 12px 2px;
        border-bottom: #4A4A4A 0.5px solid;
    }

    .table-container {
        padding-right: 4px;
        max-width: 100%;
        overflow-x: auto !important;
        height: 400px !important;
        border-radius: 4px !important;
    }

    .table-container::-webkit-scrollbar {
        width: 4px !important;
        height: 9px !important;
        background: #000000;
    }
    ::v-deep .table-dialogs .el-dialog__wrapper {
     right: 55px !important;
     left: -110px !important;
    }
    ::v-deep .table-dialogs .el-dialog__wrapper .el-dialog {
        background: #222222;
        color: #fff;
        width: -webkit-fill-available !important;
        margin-top: 30vh !important;
        margin-left: 135px;
        margin-right: 0px;
    }
}
</style>
