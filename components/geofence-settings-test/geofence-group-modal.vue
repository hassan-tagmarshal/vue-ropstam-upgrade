<template>
  <div>
    <el-dialog
      ref="dialog"
      :visible.sync="dialogVisible"
      :before-close="handleClose"
      width="90%"
      class="geofence-group-modal-class"
      :modal-append-to-body="false"
      :show-close="false"
      center
    >
      <div slot="title" class="geofence-group-modal-class-header">
        <div class="header-left">
          <span class="edit-or-new">
            {{ groupToEdit.id === 1 ? "NEW GROUP" : "EDIT GROUP" }}</span
          >
          <span class="group-name-in-header">{{ geoFenceGroup.name }}</span>
        </div>
        <div class="header-right">
          <div class="active-switch-container">
            <span class="active-label">Active</span>
            <el-switch
              v-model="geoFenceGroup.isActive"
              class="switch-fence-flow"
              active-text="Off"
              inactive-text="On"
              active-color="#89BF40"
              inactive-color="#3F3E3E"
            >
            </el-switch>
          </div>

          <i
            class="el-icon-close close-icon"
            @click="discardChangesModal = true"
          ></i>
        </div>
      </div>

      <div class="geofence-group-sub-header">
        <div class="help-text">Name:</div>
        <div class="flex-geofence-starter geofence-group-name">
          <form
            class="geofence-text-name-form"
            v-if="editName"
            @submit.prevent="saveText"
          >
            <el-input
              v-model="geoFenceGroup.name"
              autofocus
              ref="inputSection"
              @blur="saveText"
              style="border: 1px solid #89bf40 !important; border-radius: 5px"
              class="geofence-text-input"
            ></el-input>
          </form>
          <h2
            class="geofence-text-name-static ps-2"
            @click="editName = true"
            v-else
          >
            <span>{{
              geoFenceGroup.name ? geoFenceGroup.name : "Geofence Group Name..."
            }}</span>
            <i class="el-icon-edit-outline"></i>
          </h2>

          <ColorPicker
            style="margin: 0 10px"
            @onColorChange="onColorChange"
            :selectedColor="geoFenceGroup.color"
          />
        </div>
      </div>

      <div class="dialog-body">
        <div
          v-if="loadingGroupData || loading"
          class="loader-div-geofence-group"
        >
          <WhiteLoaderIcon />
        </div>
        <div class="content-wrapper">
          <!-- Left Panel - Geofence Group Settings -->
          <div class="left-panel">
            <h3 class="panel-title">Geofence Group Settings:</h3>
            <div class="help-text">Device Type:</div>
            <el-row :gutter="10" class="aligned-row">
              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <div class="title-text">
                  <el-select
                    v-model="geoFenceGroup.playingGroupType"
                    placeholder="Playing Group Type"
                    class="select-value-geofence"
                  >
                    <template v-slot:prefix>
                      <img
                        src="../../assests/icons/geofence-phone.svg"
                        alt="Icon"
                        class="custom-icon"
                      />
                    </template>
                    <el-option
                      v-for="item in playingGroupComputed"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </div>
              </el-col>

              <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                <div
                  class="switch-row greey-background"
                  style="padding: 8px; margin-bottom: 8px"
                >
                  <span class="switch-label"
                    >Generate Operator Notification</span
                  >
                  <el-switch
                    v-model="geoFenceGroup.generateOperatorNotification"
                    class="switch-fence-flow"
                    active-text="Off"
                    inactive-text="On"
                    active-color="#89BF40"
                    inactive-color="#666666"
                  />
                </div>
              </el-col>
            </el-row>

            <ActiveTimes
              :activeTimePreset="geoFenceGroup.activeTimeDays"
              @updateTimeDays="updateTimeDays"
              @AddNewActiveTime="AddNewActiveTime"
            />
          </div>

          <div class="right-panel">
            <h3 class="panel-title">Additional Hardware Settings:</h3>

            <div class="help-text" style="margin-bottom: 5px">
              Player Alert Type:
            </div>
            <div class="title-text" style="margin-bottom: 10px">
              <el-select
                v-model="geoFenceGroup.alertType"
                placeholder="Alert Type"
                class="select-value-geofence"
                filterable
              >
                <template v-slot:prefix>
                  <img
                    src="../../assests/icons/geofence-bell.svg"
                    alt="Icon"
                    class="custom-icon"
                  />
                </template>
                <el-option
                  v-for="item in alertOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </div>

            <div
              class="switch-row greey-background"
              style="margin-bottom: 15px"
            >
              <span class="switch-label">2Way Visible</span>
              <el-switch
                v-model="geoFenceGroup.twoWayVisible"
                class="switch-fence-flow"
                active-text="Off"
                inactive-text="On"
                active-color="#89BF40"
                inactive-color="#666666"
              />
            </div>

            <div
              class="switch-row greey-background"
              style="margin-bottom: 25px"
            >
              <span class="switch-label">Cart Stop</span>
              <el-switch
                v-model="geoFenceGroup.isCartControlActive"
                class="switch-fence-flow"
                active-text="Off"
                inactive-text="On"
                active-color="#89BF40"
                inactive-color="#666666"
              />
            </div>

            <div
              v-if="geoFenceGroup.isCartControlActive && false"
              class="form-group slider-group"
              style="margin-bottom: 5px"
            >
              <label class="form-label">Buffer Distance:</label>
              <div class="help-text">
                The set distance at which a driver is informed they are nearing
                a geofence area
              </div>
              <div class="greey-background">
                <p style="margin-bottom: -10px">
                  <i class="el-icon-watch"></i> Buffer (Meters)
                </p>
                <div class="slider-row">
                  <div class="slider-container">
                    <el-slider
                      v-model="geoFenceGroup.cartControl.bufferZone"
                      :min="0"
                      :max="20"
                      :show-tooltip="false"
                    />
                  </div>
                  <div class="slider-value">
                    {{ geoFenceGroup?.cartControl?.bufferZone }}
                  </div>
                  <div class="slider-unit">Meters</div>
                </div>
              </div>
            </div>

            <div
              v-if="geoFenceGroup.isCartControlActive && false"
              class="form-group slider-group"
              style="margin-bottom: 5px"
            >
              <label class="form-label">Entrance Timer:</label>
              <div class="help-text">
                Countdown in seconds to travel the geofence before being
                stopped. If Battery Cart, set to 0
              </div>
              <div class="greey-background">
                <p style="margin-bottom: -10px">
                  <i class="el-icon-watch"></i>
                  Time (Seconds)
                </p>
                <div class="slider-row">
                  <div class="slider-container">
                    <el-slider
                      v-model="geoFenceGroup.cartControl.stopAtTimer"
                      :min="0"
                      :max="10"
                      :show-tooltip="false"
                    />
                  </div>
                  <div class="slider-value">
                    {{ geoFenceGroup.cartControl.stopAtTimer }}
                  </div>
                  <div class="slider-unit">Seconds</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="dialog-footer">
        <el-button
          class="footer-delete-button"
          icon="el-icon-delete"
          @click="openDeleteConfirmation"
        >
          Delete
        </el-button>
        <div class="footer-right">
          <span class="exit-link" @click="discardChangesModal = true"
            >Exit</span
          >
          <el-button class="save-button" type="success" @click="saveGeofence">
            <img
              :src="require('@/assests/icons/save-changes.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            {{ groupToEdit.id === 1 ? "Save New Group" : "Save Group" }}
          </el-button>
        </div>
      </div>
    </el-dialog>
    <DeleteConfirmation
      :deleteConfirmation="deleteConfirmation"
      @delete-group="deleteGeofence"
      @close="closeDeleteConfirmation"
    ></DeleteConfirmation>
    <DiscardChangesConfirmation
      :discardChangesModal="discardChangesModal"
      @discardChanges="(discardChangesModal = false), emitCloseEvent()"
      @continueEditing="discardChangesModal = false"
    />
  </div>
</template>

<script>
import "@/assests/css/geofence.css";
import "@/assests/css/variablegoaltimes.css";
import ActiveTimes from "./geofence-modal-parts/ActiveTimes.vue";
import ColorPicker from "@/components/geofence-settings/geofence-groups/ColorPicker.vue";
import DeleteConfirmation from "./geofence-modal-parts/DeleteConfirmation.vue";
import DiscardChangesConfirmation from "./geofence-modal-parts/DiscardChangesConfirmation.vue";
import WhiteLoaderIcon from "@/components/svgs/WhiteLoaderIcon.vue";

export default {
  name: "GeoFenceGroupModal",
  components: {
    ActiveTimes,
    ColorPicker,
    DeleteConfirmation,
    DiscardChangesConfirmation,
    WhiteLoaderIcon,
  },
  props: {
    groupToEdit: {
      type: Object,
      default: () => ({}),
    },
    dialogVisible: {
      type: Boolean,
      default: false,
    },
    groupAndGeofences: {
      type: Object,
      default: () => ({}),
    },
    loadingGroupData: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      closeCallback: null,
      deleteConfirmation: false,
      discardChangesModal: false,
      loading: false,
      alwaysOn: false,
      alertOptions: [
        {
          value: "Subtle Player Alert",
          label: "Subtle Player Alert",
        },
        {
          value: "No Alert",
          label: "No Alert",
        },
        {
          value: "Audible Player Alert",
          label: "Audible Player Alert",
        },
      ],
      playingGroup: [
        {
          value: "Cart Only",
          label: "Cart Only",
        },
        {
          value: "Walker Only",
          label: "Walker Only",
        },
        {
          value: "Cart & Walker",
          label: "Cart & Walker",
        },
      ],
      editName: false,
      geoFenceGroup: {
        id: 1,
        name: "",
        color: "#89BF40",
        playingGroupType: "",
        alertType: "",
        generateOperatorNotification: true,
        twoWayVisible: true,
        activeTimeDays: [],
        isActive: true,
        isCartControlActive: false,
        cartControl: {
          bufferZone: 5,
          goAtTimeout: 120,
          goAtTimer: 10,
          goForTimer: 10,
          stopAtTimer: 0,
        },
      },
    };
  },

  watch: {
    groupToEdit: {
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          if (newVal.id === 1) {
            this.geoFenceGroup = newVal;
          } else {
            this.geoFenceGroup.id = newVal.id;
            this.geoFenceGroup.name = newVal.name || "";
            this.geoFenceGroup.color = newVal.color;
            this.geoFenceGroup.isActive = newVal.isActive;
            this.geoFenceGroup.generateOperatorNotification = newVal.generateOperatorNotification;
          }

          if (newVal && newVal.id && newVal.id !== 1) {
            this.geoFenceGroup.activeTimeDays = newVal.activeTimeDays;
          }
        }
      },
      deep: true,
      immediate: true,
    },

    groupAndGeofences: {
      handler(newVal, oldVal) {
        if (newVal !== oldVal) {
          this.geoFenceGroup.alertType = newVal.alertType;
          this.geoFenceGroup.cartControl = newVal.cartControl;
          this.geoFenceGroup.isCartControlActive = newVal.isCartControlActive;
          this.geoFenceGroup.twoWayVisible = newVal.twoWayVisible;
          this.geoFenceGroup.playingGroupType = newVal.playingGroupType;
          this.geoFenceGroup.activeTimeDays = newVal.activeTimeDays;
          this.geoFenceGroup.generateOperatorNotification = newVal.generateOperatorNotification;
        }
      },
      deep: true,
      immediate: true,
    },
  },
  computed: {
    playingGroupComputed() {
      if (this.geoFenceGroup.isCartControlActive) {
        return this.playingGroup.filter((item) => item.value !== "Walker Only");
      }
      return this.playingGroup;
    },
  },
  methods: {
    emitCloseEvent() {
      this.$emit("close");
    },

    handleClose(done) {
      this.discardChangesModal = true;
      this.closeCallback = done;
    },

    confirmDiscard() {
      this.discardChangesModal = false;
      this.emitCloseEvent();
      if (this.closeCallback) {
        this.closeCallback();
      }
    },

    cancelDiscard() {
      this.discardChangesModal = false;
    },

    handleCloseIconClick() {
      this.handleClose(() => {
        this.$emit("close");
      });
    },

    updateTimeDays(newTimeDays) {
      this.geoFenceGroup.activeTimeDays = newTimeDays;
    },

    AddNewActiveTime(alwaysOn) {
      const newTime = {
        startTime: alwaysOn ? "00:00" : "06:00",
        endTime: alwaysOn ? "23:59" : "18:00",
        days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
      };
      this.geoFenceGroup.activeTimeDays.push(newTime);
    },

    onColorChange(color) {
      this.geoFenceGroup.color = color;
    },

    saveText() {
      this.editName = false;
    },
    async addNewGroup() {
      try {
        this.$vToastify.removeToast();

        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/geofence/groups`,
          this.geoFenceGroup
        );
        this.$emit("newGroupAdded");
        this.$emit("close");
        this.$vToastify.success(res.message);
      } catch (err) {
        if (
          err.response &&
          err.response.data &&
          Array.isArray(err.response.data.message)
        ) {
          err.response.data.message.forEach((errorGroup) => {
            for (let field in errorGroup) {
              if (Array.isArray(errorGroup[field])) {
                errorGroup[field].forEach((errorMessage) => {
                  this.$vToastify.error(errorMessage);
                });
              }
            }
          });
        } else {
          this.$vToastify.error("An unexpected error occurred.");
        }
      } finally {
        this.loading = false;
      }
    },
    async updateGroup() {
      let updateData = {
        ...this.geoFenceGroup,
      };

      delete updateData.id;
      try {
        this.$vToastify.removeToast();
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/geofence/groups/` +
            this.groupToEdit.id +
            ``,
          updateData
        );
        var text = res.message;
        this.$vToastify.success(text);
        this.$emit("newGroupAdded");
        this.$store.dispatch("geofence/updateGroupStatus", {
          status: this.geoFenceGroup.isActive,
          id: this.geoFenceGroup.id,
        });
        this.$emit("close");
      } catch (err) {
        this.$vToastify.error("Failed to update geofence group");
        if (
          err.response &&
          err.response.data &&
          Array.isArray(err.response.data.message)
        ) {
          err.response.data.message.forEach((errorGroup) => {
            for (let field in errorGroup) {
              if (Array.isArray(errorGroup[field])) {
                errorGroup[field].forEach((errorMessage) => {
                  this.$vToastify.error(errorMessage);
                });
              }
            }
          });
        } else if (err.response.status == 400) {
          this.$vToastify.error("missing fields");
        }
      } finally {
        this.loading = false;
      }
    },
    async saveGeofence() {
      if (!this.geoFenceGroup.name) {
        this.$vToastify.warning("Please enter a name for the geofence group.");
        return;
      }
      if (!this.geoFenceGroup.playingGroupType) {
        this.$vToastify.warning(
          "Please select a playing group type for the geofence group."
        );
        return;
      }
      if (!this.geoFenceGroup.alertType) {
        this.$vToastify.warning(
          "Please select an alert type for the geofence group."
        );
        return;
      }
      if (this.geoFenceGroup.activeTimeDays.length === 0) {
        this.$vToastify.warning(
          "Please add at least one active time for the geofence group."
        );
        return;
      }

      this.loading = true;

      if (this.groupToEdit.id === 1) {
        this.addNewGroup();
      } else {
        this.updateGroup();
      }
    },

    openDiscardChangesModal() {
      this.discardChangesModal = true;
    },

    closeDeleteConfirmation() {
      this.deleteConfirmation = false;
    },

    openDeleteConfirmation() {
      this.deleteConfirmation = true;
    },
    async deleteGeofence() {
      this.deleteConfirmation = false;
      if (this.groupToEdit.id === 1) {
        this.$emit("close");
        return;
      } else {
        this.loading = true;
        try {
          const res = await this.$axios.$delete(
            `${this.$auth.$storage.getLocalStorage(
              "baseUrl"
            )}/geofence/groups/` +
              this.groupToEdit.id +
              ``
          );
          let text = res.message;
          this.$emit("removeGroup", this.groupToEdit.id);
          this.$vToastify.success(text);
        } catch (error) {
          console.error("Error deleting geofence group:", error);
          this.$vToastify.error("Failed to delete geofence group.");
        } finally {
          this.loading = false;
          this.$emit("close");
        }
      }
    },
  },
};
</script>

<style scoped>
.greey-background p {
  color: white;
}
/* Main dialog styling */
.geofence-group-modal-class >>> .el-dialog {
  background-color: #222 !important;
  color: white;
  border-radius: 8px;
  max-height: 85vh;
  margin-top: 10vh !important;
  display: flex;
  flex-direction: column;
}

.geofence-group-modal-class >>> .el-dialog__header {
  padding: 0;
  border-radius: 8px 8px 0 0;
  flex-shrink: 0;
}

.geofence-group-modal-class >>> .el-dialog__body {
  background-color: #222;
  padding: 0;
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Header styling */
.geofence-group-modal-class-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 22px;
  padding: 15px 3px;
  border-bottom: 1px solid #444;
}

.header-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.edit-or-new {
  color: #a4a4a4;
  font-weight: bold;
  font-size: 12px;
  width: 100%;
  text-align: left;
}

.group-name-in-header {
  color: white;
  font-weight: bold;
  font-size: 18px;
}

.edit-icon {
  color: #999;
  cursor: pointer;
  font-size: 16px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.active-switch-container {
  display: flex;
  align-items: center;
  gap: 10px;
}

.active-label {
  color: white;
  font-size: 14px;
}

/* Custom switch */
.custom-switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

.custom-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #666;
  transition: 0.4s;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
}

.switch-slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.4s;
  border-radius: 50%;
}

.custom-switch input:checked + .switch-slider {
  background-color: #89bf40;
}

.custom-switch input:checked + .switch-slider:before {
  transform: translateX(26px);
}

.switch-text-on,
.switch-text-off {
  font-size: 10px;
  color: white;
  font-weight: bold;
}

.close-icon {
  color: #999;
  cursor: pointer;
  font-size: 18px;
}

.close-icon:hover {
  color: white;
}

/* Body content */
.dialog-body {
  padding: 15px 25px 25px 25px;
  flex: 1;
  overflow-y: auto;
}

.content-wrapper {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
  min-height: 0;
}

.aligned-row {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.panel-title {
  color: white;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
}

.form-group {
  margin-bottom: 25px;
}

.form-label {
  display: block;
  color: white;
  font-size: 14px;
  margin-bottom: 8px;
}

.form-select {
  width: 100%;
}

.switch-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.switch-label {
  color: white;
  font-size: 14px;
}

/* Active time section */
.active-time-section {
  background-color: #3a3a3a;
  border-radius: 6px;
  padding: 20px;
  margin-top: 10px;
}

.time-header-row {
  display: grid;
  grid-template-columns: 200px 1fr 120px;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #555;
}

.time-header-col {
  color: #ccc;
  font-size: 13px;
  font-weight: 600;
}

.always-on-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.time-row {
  display: grid;
  grid-template-columns: 200px auto 1fr;
  gap: 15px;
  align-items: center;
  margin-bottom: 15px;
  padding: 15px;
  border-radius: 4px;
}

.new-time-row {
  border: 2px dashed #89bf40;
  background-color: rgba(137, 191, 64, 0.1);
}

.existing-time-row {
  background-color: #444;
}

.time-inputs {
  display: flex;
  align-items: center;
  gap: 10px;
}

.time-separator {
  color: white;
  font-weight: bold;
}

.time-picker-small {
  width: 80px;
}

.add-button,
.delete-button {
  display: flex;
  justify-content: center;
  align-items: center;
}

.add-icon {
  color: #89bf40;
  font-size: 18px;
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
  background-color: rgba(137, 191, 64, 0.2);
}

.delete-icon {
  color: #ff4757;
  font-size: 16px;
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
  background-color: rgba(255, 71, 87, 0.2);
}

.days-container {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}

.day-button {
  font-size: 11px;
  padding: 5px 8px;
  min-width: auto;
}

/* Slider styling */
.slider-group .help-text {
  color: #999;
  font-size: 12px;
  margin-bottom: 15px;
  line-height: 1.4;
  word-break: auto-phrase;
}

.slider-row {
  display: grid;
  grid-template-columns: 1fr 40px 60px;
  gap: 15px;
  align-items: center;
}

.slider-value {
  color: white;
  font-weight: bold;
  text-align: center;
  background-color: #444;
  padding: 5px;
  border-radius: 4px;
}

.slider-unit {
  color: #ccc;
  font-size: 12px;
}

/* footer styling */

.dialog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  margin: 0 25px;
  border-top: 1px solid #444;
  border-radius: 0 0 8px 8px;
  flex-shrink: 0;
}

.dialog-footer >>> .el-button {
  width: auto;
}

.footer-right {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  width: auto;
}

.exit-link {
  color: #999;
  cursor: pointer;
  font-size: 14px;
}

.exit-link:hover {
  color: white;
}

.footer-delete-button {
  background: #3f3e3e !important;
  padding: 15px 25px;
  color: white;
  border: none;
}

.save-button {
  padding: 15px 25px;
  color: white !important;
  border: none;
  display: flex;
  align-items: center;
}
.save-icon {
  margin: 0 10px 0 0;
}
/* Element UI overrides */
.geofence-group-modal-class >>> .el-select .el-input__inner {
  background-color: #2c2c2c;
  border: 1px solid #444;
  color: white;
}

.geofence-group-modal-class >>> .el-select .el-input__inner:hover {
  border-color: #89bf40;
}

.geofence-group-modal-class >>> .el-select .el-input__inner:focus {
  border-color: #89bf40;
}

.geofence-group-modal-class >>> .el-select-dropdown {
  background-color: #2c2c2c;
  border: 1px solid #444;
}

.geofence-group-modal-class >>> .el-select-dropdown__item {
  color: white;
  background-color: #2c2c2c;
}

.geofence-group-modal-class >>> .el-select-dropdown__item:hover {
  background-color: #89bf40;
  color: white;
}

.geofence-group-modal-class >>> .el-select-dropdown__item.selected {
  background-color: #89bf40;
  color: white;
}

.geofence-group-modal-class >>> .el-time-picker .el-input__inner {
  background-color: #444;
  border-color: #555;
  color: white;
  text-align: center;
  padding: 0 5px;
}

.geofence-group-modal-class >>> .el-slider__runway {
  background-color: #555;
}

.geofence-group-modal-class >>> .el-slider__bar {
  background-color: #89bf40;
}

.geofence-group-modal-class >>> .el-slider__button {
  border-color: #89bf40;
  background-color: #89bf40;
}

.geofence-group-modal-class >>> .el-button--success {
  background-color: #89bf40;
  border-color: #89bf40;
}

.geofence-group-modal-class >>> .el-button--info {
  background-color: #666;
  border-color: #666;
  color: #ccc;
}

.player-group-section {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.greey-background {
  background-color: #3f3e3e !important;
  padding: 10px;
  border-radius: 5px;
}

.geofence-group-sub-header {
  padding: 5px 20px 10px 20px;
}

.geofence-group-name {
  display: flex;
  align-items: center;
  border-bottom: 1px solid #444;
}

.geofence-group-name .geofence-text-name-form {
  width: 20vw;
  background-color: transparent;
  border: none;
  color: white;
  font-size: 18px;
}

.geofence-text-name-static {
  min-width: 20vw;
  background-color: #3f3e3e !important;
  border: none;
  color: white;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 15px;
  border-radius: 5px;
}

::v-deep .switch-fence-flow > .el-switch__label--left {
  color: #fff !important;
  position: absolute;
  left: 3px !important;
  z-index: 10;
  bottom: 2px;
  margin: 0 !important;
}
::v-deep .el-switch__label * {
  line-height: 0 !important;
  font-size: 10px !important;
}
::v-deep .switch-fence-flow > .el-switch__label--right {
  color: #fff !important;
  position: absolute;
  left: 22px !important;
  z-index: 10;
  bottom: 2px;
  margin: 0 !important;
}

::v-deep .title-text .el-select {
  width: -webkit-fill-available !important;
  height: 36px !important;
}

::v-deep
  .select-value-geofence
  .el-input--prefix
  .el-input__inner::placeholder {
  color: #a4a4a4;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 10px;
}

.loader-div-geofence-group {
  position: absolute;
  background: rgba(0, 0, 0, 0.55294);
  z-index: 12;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
  left: 0;
}

/* Responsive design */
@media (max-width: 1200px) {
  .geofence-group-modal-class >>> .el-dialog {
    width: 95% !important;
  }

  .content-wrapper {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .time-header-row {
    grid-template-columns: 150px 1fr 100px;
  }

  .time-row {
    grid-template-columns: 150px auto 1fr;
  }
}

@media (max-width: 768px) {
  .geofence-group-modal-class >>> .el-dialog {
    width: 98% !important;
    max-height: 95vh;
  }

  .aligned-row {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }

  .geofence-group-modal-class-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .header-right {
    width: 100%;
    justify-content: space-between;
  }

  .dialog-body {
    padding: 15px;
  }

  .content-wrapper {
    gap: 20px;
  }

  .time-header-row {
    grid-template-columns: 1fr;
    gap: 10px;
    text-align: center;
  }

  .time-row {
    grid-template-columns: 1fr;
    gap: 15px;
    text-align: center;
  }

  .time-inputs {
    justify-content: center;
  }

  .add-button,
  .delete-button {
    justify-content: center;
  }

  .days-container {
    justify-content: center;
  }

  .slider-row {
    grid-template-columns: 1fr;
    gap: 10px;
    text-align: center;
  }

  .slider-value {
    margin: 0 auto;
    max-width: 60px;
  }

  .dialog-footer {
    flex-direction: column;
    gap: 15px;
  }

  .dialog-footer >>> .el-button {
    width: 100%;
  }

  .footer-right {
    justify-content: center;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }
}

@media (max-width: 480px) {
  .geofence-group-modal-class >>> .el-dialog {
    width: 100% !important;
    margin: 10px;
    max-height: 95vh;
  }

  .days-container {
    gap: 3px;
  }

  .day-button {
    font-size: 9px;
    padding: 3px 5px;
  }

  .time-picker-small {
    width: 70px;
  }

  .panel-title {
    font-size: 14px;
  }

  .form-label {
    font-size: 12px;
  }
}
</style>
