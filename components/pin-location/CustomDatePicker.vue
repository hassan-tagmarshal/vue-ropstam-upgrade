<template>
  <div class="custom-date-picker">
    <v-date-picker
      v-model="dateRange"
      is-range
      :attributes="allAttributes"
      mode="range"
      is-expanded
      @update:model-value="handleDateChange"
    >
    </v-date-picker>

    <div class="footer-buttons">
      <div class="d-flex">
        <el-button class="cancel-btn" @click="cancelEdit">Cancel</el-button>
        <el-button
          class="save-btn"
          type="primary"
          :disabled="!dateRange || !dateRange.start || !dateRange.end"
          @click="isAdding ? confirmSelections() : updateSchedule()"
        >
          {{ isAdding ? "Confirm" : "Update" }}
        </el-button>
      </div>
    </div>

    <div v-if="showConflictWarning" class="conflict-warning-modal">
      <p>
        {{ conflictMessage }}
      </p>
      <el-button size="small" @click="showConflictWarning = false"
        >OK</el-button
      >
    </div>
  </div>
</template>

<script>
export default {
  props: {
    selectedRow: {
      type: Object,
      required: true,
    },
    scheduleDates: {
      type: Array,
      required: true,
    },
    isAdding: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dateRange: {
        start: null,
        end: null,
      },
      conflictMessage: "",
      minSelectableDate: new Date(new Date().setHours(0, 0, 0, 0)),
      showConflictWarning: false,
    };
  },
  mounted() {
    this.initializeDateRange();
  },
  watch: {
    selectedRow: "initializeDateRange",
    dateRange(newRange) {
      if (newRange && newRange.start) {
        this.$emit("updateStartDate", newRange.start);
      }
      if (newRange && newRange.end) {
        this.$emit("updateEndDate", newRange.end);
      }
    },
  },
  computed: {
    allAttributes() {
      const existingScheduleAttributes = this.scheduleDates
        .filter((d) => d.startDate && d.endDate && d.color)
        .map((schedule) => {
          const start = new Date(schedule.startDate);
          const end = new Date(schedule.endDate);

          return {
            key: schedule.id,
            dates: { start, end },
            highlight: {
              style: {
                backgroundColor: schedule.color,
                opacity: 0.8,
              },
            },
            popover: {
              label: schedule.name ? schedule.name : "_Scheduled_",
            },
          };
        });
      return existingScheduleAttributes;
    },
  },
  methods: {
    initializeDateRange() {
      if (
        !this.isAdding &&
        this.selectedRow.startDate &&
        this.selectedRow.endDate
      ) {
        const start = new Date(this.selectedRow.startDate);
        const end = new Date(this.selectedRow.endDate);
        this.dateRange = { start, end };
      } else {
        this.dateRange = null;
      }
    },
    handleDateChange() {
      this.showConflictWarning = false;
    },
    isRangeConflict(start, end) {
      const normalizedStart = new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate()
      );
      const normalizedEnd = new Date(
        end.getFullYear(),
        end.getMonth(),
        end.getDate()
      );

      const rangesToCheck = this.isAdding
        ? this.scheduleDates
        : this.scheduleDates.filter((d) => d.id !== this.selectedRow.id);

      return rangesToCheck.some((range) => {
        const rangeStart = new Date(range.startDate);
        const rangeEnd = new Date(range.endDate);

        return normalizedStart <= rangeEnd && normalizedEnd >= rangeStart;
      });
    },
    cancelEdit() {
      this.$emit("cancelEdit");
    },
    formatDateForAPI(date) {
      return new Date(date).toISOString().split("T")[0];
    },
    async confirmSelections() {
      if (!this.dateRange || !this.dateRange.start || !this.dateRange.end)
        return;

      // if data is in past show conflict warning
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (this.dateRange.start < today || this.dateRange.end < today) {
        this.conflictMessage = "Selected dates cannot be in the past.";
        this.showConflictWarning = true;
        return;
      }

      // if (this.isRangeConflict(this.dateRange.start, this.dateRange.end)) {
      //   this.$vToastify.error(
      //     "Scheduled dates overlap with existing schedule(s)."
      //   );
      //   this.showConflictWarning = true;
      //   this.conflictMessage = "The selected date range overlaps with an existing schedule. Please select a different range.";
      //   return;
      // }

      try {
        const payload = {
          startDate: this.formatDateForAPI(this.dateRange.start),
          endDate: this.formatDateForAPI(this.dateRange.end),
          template: this.selectedRow.id,
        };

        await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/pinlocations/schedules`,
          payload
        );

        this.$vToastify.success("Schedule created successfully.");
        this.$emit("confirmSave", {
          startDate: payload.startDate,
          endDate: payload.endDate,
        });

        this.dateRange = null;
      } catch (error) {
        this.$vToastify.error(
          error.response.data.message || "Failed to create schedule."
        );
        console.log("Error confirming selections:", error.data);
      }
    },
    async updateSchedule() {
      if (!this.dateRange || !this.dateRange.start || !this.dateRange.end)
        return;

      // if (this.isRangeConflict(this.dateRange.start, this.dateRange.end)) {
      //   this.$vToastify.error(
      //     "The updated dates overlap with existing schedule(s)."
      //   );
      //   this.showConflictWarning = true;
      //   this.conflictMessage = "The selected date range overlaps with an existing schedule. Please select a different range.";
      //   return;
      // }

      // if data is in past show conflict warning
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (this.dateRange.start < today || this.dateRange.end < today) {
        this.conflictMessage = "Selected dates cannot be in the past.";
        this.showConflictWarning = true;
        return;
      }

      try {
        const id = this.selectedRow.id;
        const payload = {
          startDate: this.formatDateForAPI(this.dateRange.start),
          endDate: this.formatDateForAPI(this.dateRange.end),
        };

        await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/pinlocations/schedules/${id}`,
          payload
        );

        this.$vToastify.success("Schedule updated successfully.");
        this.dateRange = null;
        this.$emit("confirmSave");
      } catch (error) {
        this.$vToastify.error(
          error.response.data.message || "Failed to update schedule"
        );
      }
    },
  },
};
</script>

<style scoped>
.custom-date-picker {
  background-color: #222222;
  color: white;
  padding: 20px;
  border-radius: 8px;
  position: relative;
}

.custom-date-picker >>> .vc-container {
  border: none;
  background-color: transparent;
  color: white;
  font-family: inherit;
}

.custom-date-picker >>> .vc-header,
.custom-date-picker >>> .vc-title,
.custom-date-picker >>> .vc-arrow {
  color: white;
}

.custom-date-picker >>> .vc-weekday {
  color: #a0a0a0;
}

.custom-date-picker >>> .vc-day-box.is-not-in-month {
  color: #777;
}

.custom-date-picker >>> .vc-highlight-bg {
  opacity: 0.6;
}

.custom-date-picker >>> .vc-weeks {
  grid-template-columns: repeat(7, 1fr) !important;
}

.footer-buttons {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}

.conflict-warning-modal {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translate(0, -50%);
  padding: 20px;
  background: #333;
  border: 1px solid #ff4081;
  border-radius: 8px;
  z-index: 1000;
  text-align: center;
  text-overflow: unset;
}
</style>
