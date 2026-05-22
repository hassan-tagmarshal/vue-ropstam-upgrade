<template>
  <!-- Interactions Module Calender Starts -->
  <div class="block interaction-datepicker">
    <el-date-picker
      ref="calendar"
      v-model="value2"
      type="daterange"
      :unlink-panels="true"
      align="left"
      @change="pickDates"
      range-separator="-"
      :clearable="false"
      :start-placeholder="defaultDate()"
      :end-placeholder="defaultDate()"
      format="MMM dd, yyyy"
      :picker-options="pickerOptions"
      @click.native="handlePickerOpen"
      @blur.native="handlePickerClose"
      class="el--date--picker"
      style="background: #6d6d6d !important;"
    />
  </div>
  <!-- Interactions Module Calender Ends -->
</template>

<script>
import { reactive } from "vue";
import moment from "moment";

export default {
  mounted() {
    const today    = moment().toDate();
    const todayStr = this.formatDate(today);
    this.value2 = [today, today];
    this.interactionsDates.startDate         = todayStr;
    this.interactionsDates.endDate           = todayStr;
    this.previousinteractionsDates.startDate = todayStr;
    this.previousinteractionsDates.endDate   = todayStr;
    this.$emit("calenderSelectedDates", { startDate: todayStr, endDate: todayStr });
  },

  beforeDestroy() {
    this._removeInjectedNodes();
  },

  data() {
    return {
      calendar: "",
      value1: "",
      value2: [],
      page: 1,
      records: 10,
      pickerOptions: {},
      interactionsDates: reactive({
        startDate: "",
        endDate: "",
        page: "",
        records: "",
      }),
      previousinteractionsDates: reactive({
        startDate: "",
        endDate: "",
        page: "",
        records: "",
      }),
    };
  },

  methods: {
    _removeInjectedNodes() {
      const oldStart = document.querySelector(".div-start-inject-properties");
      const oldEnd   = document.querySelector(".div-end-inject-properties");
      if (oldStart) oldStart.remove();
      if (oldEnd)   oldEnd.remove();
    },

    resetCalendar() {
      const today    = moment().toDate();
      const todayStr = this.formatDate(today);
      this.value2 = [today, today];
      this.interactionsDates.startDate         = todayStr;
      this.interactionsDates.endDate           = todayStr;
      this.previousinteractionsDates.startDate = todayStr;
      this.previousinteractionsDates.endDate   = todayStr;
      this.$emit("calenderSelectedDates", { startDate: todayStr, endDate: todayStr });
    },

    async pickDates() {
      if (!this.value2 || this.value2.length !== 2) return;

      const start = moment(this.value2[0]);
      const end   = moment(this.value2[1]);

      const s = start.isBefore(end) ? start : end;
      const e = start.isBefore(end) ? end   : start;

      const startDate = this.formatDate(s.toDate());
      const endDate   = this.formatDate(e.toDate());

      this.interactionsDates.startDate         = startDate;
      this.interactionsDates.endDate           = endDate;
      this.previousinteractionsDates.startDate = startDate;
      this.previousinteractionsDates.endDate   = endDate;

      this.setDateIntoDateBoxes({ startDate, endDate });

      this.$emit("calenderSelectedDates", { startDate, endDate });
    },
    //----------------SETTING THE DATE INTO THE CUSTOM DATE BOXES-----------------
    setDateIntoDateBoxes(dates) {
      const endEl = document.getElementById("dev_inject_end_date");
      const startEl = document.getElementById("dev_inject_start_date");

      if (dates.endDate && dates.startDate) {
        if (endEl) endEl.innerText = moment(dates.endDate).format("dddd, MMM D, YYYY");
        if (startEl) startEl.innerText = moment(dates.startDate).format("dddd, MMM D, YYYY");
      } else {
        if (endEl) endEl.innerText = moment().format("dddd, MMM D, YYYY");
        if (startEl) startEl.innerText = moment().format("dddd, MMM D, YYYY");
      }
    },
    //----------------DEFAULT DATE TO DISPLAY ON CALANDER-----------------
    defaultDate() {
      return moment().format("MMM D, YYYY");
    },
    //----------------FORMAT DATE TO SEND TO BACKEND-----------------------
    formatDate(date) {
      if (!date) return "";
      const d = new Date(date);
      const month = d.getMonth() + 1;
      const day = d.getDate();
      return (
        d.getFullYear() +
        "-" + (month > 9 ? "" : "0") + month +
        "-" + (day   > 9 ? "" : "0") + day
      );
    },
    // //----------------TODAYS DATE TO DISPLAY DATA FOR TODAY-----------------
    // todaysDate(){
    //     const date = new Date();
    //     let result = "" + date.getFullYear() + "-" + ((date.getMonth() + 1) > 9 ? '' : '0') +
    //         (date.getMonth() + 1) + "-" + (date.getDate() > 9 ? '' : '0') + date.getDate();
    //     return result;
    // },
    //----------------------GET MONTH NAME FOR CALANDER----------------------
    getMonthName(monthNumber) {
      const date = new Date();
      date.setMonth(monthNumber);
      return date.toLocaleString("en-US", {month: "short"});
    },

    handlePickerClose() {
    },

    setDateApply() {
      if (this.value2 && this.value2.length === 2) {
        const start = moment(this.value2[0]);
        const end   = moment(this.value2[1]);
        const s = start.isBefore(end) ? start : end;
        const e = start.isBefore(end) ? end   : start;
        this.previousinteractionsDates.startDate = this.formatDate(s.toDate());
        this.previousinteractionsDates.endDate   = this.formatDate(e.toDate());
      } else {
        this.previousinteractionsDates.startDate = this.interactionsDates.startDate;
        this.previousinteractionsDates.endDate   = this.interactionsDates.endDate;
      }

      if (this.$refs.calendar) this.$refs.calendar.hidePicker();

      this.$emit("calenderSelectedDates", {
        startDate: this.previousinteractionsDates.startDate,
        endDate:   this.previousinteractionsDates.endDate,
      });
    },

    cancelDate(event) {
      event.stopPropagation();
      if (this.$refs.calendar) this.$refs.calendar.hidePicker();

      if (
        this.previousinteractionsDates.startDate &&
        this.previousinteractionsDates.endDate
      ) {
        this.value2 = [
          moment(this.previousinteractionsDates.startDate).toDate(),
          moment(this.previousinteractionsDates.endDate).toDate(),
        ];
      } else {
        this.value2 = [moment().toDate(), moment().toDate()];
      }
    },

    _forceCorrectMonthOrder() {
      const calendarRef = this.$refs.calendar;
      if (!calendarRef) return;
      const picker = calendarRef.picker;
      if (!picker) return;

      const rawStart  = this.value2 && this.value2[0] ? this.value2[0] : new Date();
      const rawEnd    = this.value2 && this.value2[1] ? this.value2[1] : rawStart;
      const startDate = new Date(rawStart);
      const endDate   = new Date(rawEnd);
      const leftDate  = new Date(startDate.getFullYear(), startDate.getMonth(), 1);

      const sameMonth =
        startDate.getFullYear() === endDate.getFullYear() &&
        startDate.getMonth() === endDate.getMonth();

      const rightDate = sameMonth
        ? new Date(startDate.getFullYear(), startDate.getMonth() + 1, 1)
        : new Date(endDate.getFullYear(), endDate.getMonth(), 1);

      if (picker.leftDate?.getTime() !== leftDate.getTime()) picker.leftDate = leftDate;
      if (picker.rightDate?.getTime() !== rightDate.getTime()) picker.rightDate = rightDate;
    },

    handlePickerOpen() {
      this.$nextTick(() => {
        setTimeout(() => this._forceCorrectMonthOrder(), 0);
      });

      this.$nextTick(() => {
        const selectedNode = document.querySelector(".el-picker-panel");
        if (!selectedNode) return;

        this._removeInjectedNodes();

        const startNode = document.createElement("div");
        startNode.classList.add("div-start-inject-properties");
        startNode.innerHTML = `
          <div class='col-sm-3 col-md-4 col-lg-5'>
            <div class="div-margin-bottom"><span>Start Date:</span></div>
            <span class='div-inject-span'>
              <img src="${require("@/assests/icons/calender.svg")}" alt="">
              &nbsp;&nbsp;<span id="dev_inject_start_date" class="div-inject-span-text"></span>
            </span>
          </div>
          <div class='col-sm-3 col-md-4 col-lg-5'>
            <div class="div-margin-bottom"><span>End Date:</span></div>
            <span class='div-inject-span'>
              <img src="${require("@/assests/icons/calender.svg")}" alt="">
              &nbsp;&nbsp;<span id="dev_inject_end_date" class="div-inject-span-text"></span>
            </span>
          </div>`;
        selectedNode.insertBefore(startNode, selectedNode.firstChild);

        this.setDateIntoDateBoxes({
          startDate: this.value2[0] || moment().toDate(),
          endDate:   this.value2[1] || moment().toDate(),
        });

        const endNode = document.createElement("div");
        endNode.classList.add("div-end-inject-properties");
        endNode.innerHTML = `
          <div class='col-sm-1 col-md-1 col-lg-1 min-width-inject-apply-cancel-button'>
            <span class='div-inject-span div-inject-span-cancel'>
              <span class="div-inject-span-text">Cancel</span>
            </span>
          </div>
          <div class='col-sm-1 col-md-1 col-lg-1 min-width-inject-apply-cancel-button'>
            <span class='div-inject-span-apply'>
              <img src="${require("@/assests/icons/tick.svg")}" alt="">
              &nbsp;&nbsp;<span class="div-inject-span-text">Apply</span>
            </span>
          </div>`;
        selectedNode.appendChild(endNode);

        document.getElementsByClassName("div-inject-span-apply")[0]
          .addEventListener("click", this.setDateApply);
        document.getElementsByClassName("div-inject-span-cancel")[0]
          .addEventListener("click", this.cancelDate);
      });
    },
  },
};
</script>
<style>

.el-date-range-picker .el-picker-panel__body {
  display: flex !important;
  flex-direction: row !important;
}
.el-date-range-picker__content.is-left {
  order: 1 !important;
  float: left !important;
}
.el-date-range-picker__content.is-right {
  order: 2 !important;
  float: right !important;
}

.div-start-inject-properties {
  position: relative;
  z-index: 1;
  padding-top: 5px;
  padding-right: 10px;
  display: flex;
  width: 79%;
  justify-content: space-around;
}
.div-end-inject-properties {
  position: relative;
  z-index: 1;
  padding-top: 5px;
  padding-right: 10px;
  padding-bottom: 11px;
  display: flex;
  justify-content: flex-end;
}

.div-inject-span {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 4px 12px;
  background: #6d6d6d;
  border-radius: 4px;
}
.div-inject-span-apply {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  background: #89bf40;
  border-radius: 4px;
  margin-right: 10px;

  cursor: pointer;
}
.div-inject-span-cancel {
  color: #89bf40;
  background-color: transparent;
  cursor: pointer;
  padding: 0;
}
.div-margin-bottom {
  margin-bottom: 5px;
}
.min-width-inject-apply-cancel-button {
  min-width: 12%;
}
.div-inject-span-text {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 140%;
}
.el-picker-panel__sidebar + .el-picker-panel__body {
  margin-right: 175px !important;
}
.el-picker-panel__sidebar {
  padding-bottom: 60px;
}

button.el-picker-panel__shortcut {
  width: 161px !important;
  justify-content: center;
}
button.el-picker-panel__shortcut:last-child {
  background: #89bf40;
}

@media (max-width: 990px) {
  .el-picker-panel__sidebar {
    padding-bottom: 0px;
  }
}
@media (max-width: 768px) {
  .div-start-inject-properties {
    display: none;
  }
}
</style>
