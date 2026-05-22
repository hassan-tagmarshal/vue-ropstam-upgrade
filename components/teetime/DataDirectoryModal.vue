<template>
  <div class="">
    <!-- Dialog Box Start -->
    <el-dialog title="APPLY ALL" :visible.sync="dialogVisible" @close="closeDialog" width="30%"
      class="detail-dialog-box usermanagement-table">
      <div class="py-2" style="border-top: 1px solid">
        <p class="text-white">
          Select Data Directory Options to apply to multiple teetimes
        </p>
      </div>

      <el-form label-width="120px" class="d-flex flex-column gap-5">
        <!-- Teesheet Select Box -->
        <el-row class="d-flex flex-column gap-2 justify-content-center">
          <p class="m-0 modifier-heading">Select Teesheet</p>
          <div class="card-content">
            <el-col>
              <div class="d-flex justify-content-between align-items-center bar-main item-card">
                <p class="modifier-heading m-0">Teesheet</p>
                <el-select v-model="fieldsData.teetime" placeholder="Select">
                  <el-option label="All" value="All"></el-option>
                  <template v-for="hole in holes">
                    <el-option v-if="hole.name != 'Shotgun'" :key="hole.name" :label="hole.name"
                      :value="hole.startSection">
                    </el-option>
                  </template>
                </el-select>
              </div>
            </el-col>
          </div>
        </el-row>

        <!-- Data Directory Select Boxs -->
        <el-row class="d-flex flex-column gap-2 justify-content-center">
          <p class="m-0 modifier-heading">Data Directory Fields</p>
          <div class="card-content">
            <el-col class="item-card d-flex flex-column gap-2 px-3 py-4">
              <!-- Data Directory Fields -->
              <template v-if="hasDataDirectoryFields">
                <div v-for="(field, key) in fields" :key="key"
                  class="d-flex justify-content-between align-items-center pb-2">
                  <p class="modifier-heading m-0">{{ field.name }}</p>
                  <el-select v-model="fieldsData[field.name.replace(/ /g, '_')]" class="" placeholder="Select">
                    <el-option v-for="(option, idx) in field.options ? field.options : []" :key="idx" :label="option"
                      :value="option">
                    </el-option>
                  </el-select>
                </div>
              </template>
            </el-col>
          </div>
        </el-row>
      </el-form>

      <!-- Duplicated data modal code start here -->
      <el-dialog class="delete-dialog" :visible.sync="deleteConfirmation" width="35%" height="30%" center top="40vh"
        append-to-body>
        <div>
          <div class="d-flex justify-content-center mt-3">
            <img :src="notepadIcon" />
          </div>
          <div class="text-style d-flex justify-content-center mt-2">
            Overwrite data?
          </div>
          <div class="sub-text-style d-flex justify-content-center mb-1 mt-4 px-3">
            There is already data saved in one or more of these fields, would you
            like to overwrite this data?
          </div>
        </div>
        <span slot="footer" class="dialog-footer">
          <span slot="footer" class="dialog-footer mt-4">
            <div class="add-options card-subhead d-flex align-items-center justify-content-end gap-3">
              <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false"
                style="color: #606266">Cancel</span>
              <b-button variant="success"
                class="text-nowrap d-flex align-items-center justify-content-center gap-2 px-3"
                @click="overrideDataCall()">
                <img :src="notepadIcon" />
                Yes
              </b-button>
            </div>
          </span>
        </span>
      </el-dialog>

      <!-- Duplicate data modal code end here -->

      <span slot="footer" class="dialog-footer mt-4">
        <div class="add-options card-subhead d-flex align-items-center justify-content-end gap-3">
          <span class="me-4 goaltime-cancel" @click="closeDialog" style="color: #606266">Exit</span>
          <b-button variant="success" class="text-nowrap d-flex align-items-center justify-content-center gap-2 px-3"
            @click="validateData()">
            <img :src="notepadIcon" />
            Apply All
          </b-button>
        </div>
      </span>
    </el-dialog>
    <!-- Details Dialog Box End -->
  </div>
</template>

<script>
/* Import the CSS file using the import statement */
import "@/assests/css/usermanagement.css";

export default {
  data() {
    return {
      notepadIcon: require("../../assests/icons/notepad.svg"),

      disclaimer: { isActive: true, text: "" },

      fieldsData: {
        teetime: "All",
        Player_Type: "",
        Gender: "",
        Handicap: "",
      },
      name: "",
      group: "",

      active: true,
      modifiers: [],

      // SETUP MODIFIERS
      allModifiers: null,
      modifierActive: false,
      deleteConfirmation: false,
      checkValidation: false,
    };
  },
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
  },
  mounted() { },
  computed: {
    holes() {
      return this.$store.getters['teetimes/getTeetimeSetup'].holes;
    },
    fields() {
      return this.$store.getters['teetimes/getTeetimeSetup'].dataDirectoryFields.fields;
    },
    hasDataDirectoryFields() {
      const teetimeSetup = this.$store.getters['teetimes/getTeetimeSetup'];
      return teetimeSetup.dataDirectoryFields && teetimeSetup.dataDirectoryFields.fields;
    },
    dataDirectoryField() {
      return this.$store.getters["teetimes/getTeeTimeByDateList"];
    },
    getTodaysDate() {
      return this.$store.getters['teetimes/getTodaysDate'];
    },
  },
  created() {
    this.getSetupData();
  },
  methods: {
    // INTEGRATION
    overrideDataCall() {
      this.deleteConfirmation = false;
      this.checkValidation = true;
      this.applyAll();
    },
    validateData() {
      this.dataDirectoryField.filter((item) => {
        if (item.startSection == this.fieldsData.teetime) {
          if (item.dataDirectoryFields.length > 0) {
            item.dataDirectoryFields.filter((item) => {
              if (
                item.key !== undefined &&
                item.key !== null &&
                item.key !== ""
              ) {
                this.deleteConfirmation = true;
              }
            });
          } else {
            this.checkValidation = !this.deleteConfirmation;
          }
        }
      });
      this.applyAll();
    },
    async applyAll() {
    let payload = {
      startSection: this.fieldsData.teetime === 'All' ? null : this.fieldsData.teetime,
      dataDirectoryFields: [
        {
          key: "Player Type",
          value: this.fieldsData.Player_Type,
        },
        {
          key: "Gender",
          value: this.fieldsData.Gender,
        },
        {
          key: "Handicap",
          value: this.fieldsData.Handicap,
        },
      ],
    };

    console.log("payload", payload);
    if (this.checkValidation == true || this.fieldsData.teetime === 'All') {
      try {
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/teetime/saveAllDataDirectoryField`,
          payload
        );
        if (res.message.includes("Data Directory Fields updated successfully")) {
          this.$store.dispatch('teetimes/fetchTeetimesByDate', this.getTodaysDate);
          this.$vToastify.success("Successfully Apply DataDirectory to all!");

          // Keep "All" selected after the API call
          this.fieldsData.teetime = "All"; 
          this.dialogVisible = false;
          this.checkValidation = false;
          this.resetValues();
        }
      } catch (error) {
        this.$vToastify.error("Something Went Wrong!");
        this.dialogVisible = false;
        this.resetValues();
      }
    }
  },


    // FETCH ALL THE MODIFIERS FROM SETUP
    async getSetupData() {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/setup`
        );
        this.allModifiers = res;
        console.log("getSetupData() -->", this.allModifiers);
      } catch (e) {
        console.error(e);
      }
    },

    discardDialogs() {
      this.dialogVisible = false;
    },
    closeDialog() {
      this.$emit("closeDialog");
    },

    //------------------RESET DATA---------------------
    resetValues() {
    // Explicitly set teetime to "All" instead of leaving it empty
    this.fieldsData = {
      teetime: "All",  // Keep "All" as the default selection
      Player_Type: "",
      Gender: "",
      Handicap: "",
    };
  },
  },
};
</script>

<style scoped>
.delete-dialog {
  background-color: rgba(0, 0, 0, 0.5);
  /* 50% transparent black */
}

.text-style {
  color: #fff;
  font-weight: 400 !important;
  font-size: 18px !important;
  line-height: 24px !important;
  font-family: "Barlow Condensed" !important;
  word-break: keep-all;
  word-wrap: break-word;
}

.sub-text-style {
  color: #fff;
  font-weight: 400 !important;
  font-size: 16px !important;
  word-break: keep-all;
  overflow-wrap: break-word;
  line-height: 24px !important;
  font-family: "Barlow Condensed" !important;
}

.data-directory-cancel {
  color: #89bf40;
}

.data-directory-yes-style {
  background-color: #89bf40;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px 4px !important;
}

::v-deep .el-dialog__header {
  padding: 20px 10px 8px 10px !important;
}

::v-deep .el-dialog__header .el-dialog__title {
  font-weight: 500 !important;
  font-size: 24px !important;
  line-height: 24px !important;
  font-family: "Barlow Condensed" !important;
}

.fixed-column-history .btn {
  background-color: transparent !important;
}

::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 7px;
  height: 18px;
}

::v-deep .swith-dialog .el-switch__core:after {
  height: 14px;
}

::v-deep .user-fix .el-form-item__content {
  margin-left: 0px !important;
}

::v-deep .user-fix {
  margin-bottom: 0px !important;
}

::v-deep .el-form-item__error {
  position: unset !important;
  margin-bottom: 10px !important;
}

::v-deep .vue-country-select .dropdown-item.highlighted {
  background-color: #3f3e3e !important;
}

::v-deep .delete-dialog .el-dialog__body {
  word-break: keep-all !important;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  /* height: 25px; */
  margin-top: 0px !important;
  margin-bottom: 0px !important;
  color: #ffff;
}

::v-deep .swith-dialog {
  padding-bottom: 10px !important;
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
  top: -24px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}

::v-deep .vue__time-picker {
  display: inline-block;
  position: relative;
  font-size: 1em;
  width: 10em;
  font-family: sans-serif;
  vertical-align: middle;
  width: 110px;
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

span.dialog-footer.mt-4 {
  display: flex;
  width: 100%;
  justify-content: space-between;
}

.disclaimer-label {
  border-radius: 10px;
  background: #353535;
  padding: 15px;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.15);
}

.disclaimer-label p {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-transform: capitalize;
}

::v-deep .disclaimer-label .el-textarea__inner {
  border-radius: 4px;
  background: #3f3e3e;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

::v-deep .disclaimer-label .el-input__inner {
  border-radius: 4px !important;
  background: #3f3e3e !important;
}

.item-delete-dialogue {
  color: #fff !important;
  background: #606266 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 37px !important;
  font-weight: 400 !important;
  margin-bottom: 5px !important;
  padding: 0px 15px !important;
}

.active-switch {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: end;
  position: relative;
  top: -35px;
  right: 60px;
}

.switch-title {
  font-weight: 700;
  font-size: 16px;
  color: #ffffff;
}

.item-card {
  background: #353535 !important;
}

.card-content {
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 5px;
}

.add-itemPrice input {
  padding: 10px;
  background-color: #4a4a4a !important;
  border-radius: 4px;
  border: none;
  height: 50px;
  width: 70px;
  color: rgba(255, 255, 255, 0.3);
  font-family: Roboto;
  font-size: 30px;
  font-style: normal;
  font-weight: 600;
  text-align: center;
}

.el-input__inner {
  height: 45px !important;
}

.add-options {
  width: 100%;
  text-align: end;
}

.modifiers-section {
  max-height: 320px;
  overflow-y: auto;
  border: 1px solid transparent;
}

/* Custom scrollbar styles */
/* .modifiers-section::-webkit-scrollbar {
      width: 5px;
      cursor: pointer;x
  }
  
  .modifiers-section::-webkit-scrollbar-track {
      background: #f1f1f1;
  }
  
  .modifiers-section::-webkit-scrollbar-thumb {
      background: #888;
      border-radius: 5px;
  }
  
  .modifiers-section::-webkit-scrollbar-thumb:hover {
      background: #555;
  } */

p.modifier-heading {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 100%;
  text-transform: capitalize;
}

.players-name-left {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.add-itemPrice input {
  padding: 10px;
  background-color: #4a4a4a !important;
  border-radius: 4px;
  border: none;
  height: 50px;
  width: 70px;
  color: rgba(255, 255, 255, 0.3);
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-align: center;
}

.players-name-left p {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  margin: 0px 0px 0px 3px !important;
  padding: 5px 5px 2px !important;
  text-transform: capitalize;
  color: #ffffff;
}

.interaction-main input.el-input__inner {
  border: none;
  border-radius: 4px;
  color: #fff;
  height: 50px !important;
}

::v-deep .interaction-main input.el-input__inner {
  border: none;
  border-radius: 4px;
  color: #fff;
  height: 50px !important;
}

@media screen and (min-device-width: 365px) and (max-device-width: 991px) { 
  .delete-dialog .el-dialog
  {
    width: 80% !important;
  }
}


</style>