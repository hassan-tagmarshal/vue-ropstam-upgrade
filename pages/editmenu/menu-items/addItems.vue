<template>
  <div class="add-user-block">
    <!-- Details Dialog Box Start -->
    <el-dialog title="New Item" :visible.sync="dialogVisible" @close="closeDialogue" :before-close="closeDialogue"
      width="40%" class="detail-dialog-box detail-dialog-box-add usermanagement-table" ref="dialogContent">
      <div class="active-switch">
        <p class="m-0 switch-title">Active</p>
        <label class="switch me-3">
          <input id="checkbox" v-model="active" type="checkbox" style="visibility: hidden" />
          <span class="slider round text-center">
            <span class="switch-button-tee-on">On</span>
            <span class="switch-button-tee-off" style="top: -20px !important">Off</span>
          </span>
        </label>
      </div>
      <el-form label-width="120px" class="demo-ruleForm">
        <div>
          <!-- Name -->
          <el-row class="mb-3">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="disclaimer-label">
                <div class="border-label">
                  <div class="d-flex mb-2" style="flex-direction: column">
                    <p class="m-0">Name</p>
                    <span style="font-size: smaller; color: gray">Please enter a name below</span>
                  </div>
                </div>
                <el-input placeholder="Start typing" style="border-radius: 5px" v-model="name"></el-input>
              </div>
            </el-col>
          </el-row>
          <!-- multiple cards -->
          <el-row :gutter="10" class="mb-3">
              <el-col :xs="24" :sm="14" :md="24" :lg="12" :xl="15" class="mb-3">
                <div class="goal-module-main bar-main item-card" style="height: 140px">
                  <div class="players-name-left">
                    <p class="primary_heading">Price</p>
                  </div>
                  <span class="description">Set a price for this item</span>
                  <el-row :gutter="10" class="d-flex" style="
                      gap: 5px;
                      margin: 0;
                      justify-content: flex-start;
                      align-items: baseline;
                    ">
                    <span style="
                        font-size: 16px;
                        font-style: normal;
                        font-weight: 600;
                        color: white;
                      ">{{ currency }}</span>
                    <div class="add-itemPrice" id="">
                      <input type="text" placeholder="00" v-model="priceInteger" @input="validateIntegerInput" />
                    </div>
                    <span style="color: white; font-weight: bold; font-size: 40px">.</span>
                    <div class="add-itemPrice" id="">
                      <input type="text" placeholder="00" v-model="priceDecimal" @input="validateDecimalInput" />
                    </div>
                  </el-row>
                </div>
              </el-col>

              <el-col :xs="24" :sm="10" :md="24" :lg="12" :xl="9" class="mb-3">
                <div class="goal-module-main bar-main item-card" style="height: 140px">
                  <div class="players-name-left">
                    <p class="primary_heading">Group</p>
                  </div>

                  <div v-if="allModifiers && allModifiers.groups.length > 0">
                    <span class="description">Select under which group this item will appear</span>

                    <el-select v-model="group" placeholder="Select" style="width: 100%; margin-top: 20px">
                      <el-option v-for="group in allModifiers?.groups" :key="group.id" :label="group.name"
                        :value="group.id">
                      </el-option>
                    </el-select>
                  </div>
                  <div class="mt-5" v-else>
                    <p class="description">
                      Please Create a Group before continuing
                    </p>
                  </div>
                </div>
              </el-col>
          </el-row>
          <!-- Description -->
          <el-row class="mb-3">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="disclaimer-label">
                <div class="border-label">
                  <div class="d-flex mb-2" style="flex-direction: column">
                    <p class="m-0">Item Description</p>
                    <span style="font-size: smaller; color: gray">Describe your item (size , ingredients, allergens,
                      etc)</span>
                  </div>
                  <el-input type="textarea" :rows="1" placeholder="Start typing" style="border-radius: 5px"
                    v-model="description"></el-input>
                </div>
              </div>
            </el-col>
          </el-row>
          <!-- Modifiers -->
          <el-row class="">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="border-label my-3 ps-2">
                <p class="m-0 modifier-heading">Modifiers</p>
              </div>
              <div class="modifiers-section" v-if="allModifiers && allModifiers.modifiers.length > 0">
                <div class="grid-content bg-purple mentainance--main w-100 mt-2"
                  v-for="modifier in allModifiers?.modifiers" :key="modifier.id">
                  <div class="mentainance-label">
                    <p class="m-0">{{ modifier.name }}</p>
                    <label class="switch me-3">
                      <input id="checkbox" type="checkbox" style="visibility: hidden"
                        @change="toggleModifier(modifier.id)" :checked="isModifierSelected(modifier.id)" />
                      <span class="slider round text-center">
                        <span class="switch-button-tee-on">On</span>
                        <span class="switch-button-tee-off" style="top: -20px !important">Off</span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>
              <div class="mt-5" v-else>
                <p class="description">Please Add Modifiers</p>
              </div>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer mt-4">
        <div class="add-options">
          <span class="me-4 goaltime-cancel" @click="cancelClicked" style="color: #606266">Cancel</span>
          <el-button @click="addItem()" class="user-add-dialogue">
            <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
            Save
          </el-button>
        </div>
      </span>
    </el-dialog>
    <!-- Details Dialog Box End -->
    <!-- Cancel Dialog Box Start -->
    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showCancelUserDialog" width="30%">
      <span class="delete-text">Are you sure you want to discard any changes?</span>
      <span slot="footer" class="dialog-footer">
        <span class="me-4 goaltime-cancel" @click="discardDialogs">Discard</span>
        <el-button class="user-add-dialogue" @click="showCancelUserDialog = false">
          <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
          Continue Editing
        </el-button>
      </span>
    </el-dialog>
    <!-- Cancel Dialog Box End -->
    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showNoNameDialog" width="30%"
      @close="closeValidationDialogs">
      <span>Please give your item a name before Saving</span>
      <div slot="footer" class="dialog-footer">
        <el-button class="user-add-dialogue" @click="closeValidationDialogs">Got It</el-button>
      </div>
    </el-dialog>

    <!-- No Group Validation Dialog -->
    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showNoGroupDialog" width="30%"
      @close="closeValidationDialogs">
      <span>Please Assign a Group to your item</span>
      <div slot="footer" class="dialog-footer">
        <el-button class="user-add-dialogue" @click="closeValidationDialogs">Got It</el-button>
        <el-button class="user-add-dialogue" @click="handleExitWithoutGroup">Exit without Assigning Group</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
/* Import the CSS file using the import statement */
import "@/assests/css/usermanagement.css";
import { mapActions, mapGetters } from "vuex";
export default {
  data() {
    return {
      showCancelUserDialog: false,
      disclaimer: { isActive: true, text: "" },
      allRoles: "",
      isTextToggled: false,
      showDuplicateUserDialog: false,
      value: "",

      // POST NEW ITEM

      name: "",
      priceInteger: "", // for the value before the decimal point
      priceDecimal: "", // for the value after the decimal point
      group: "",
      description: "",
      active: false,
      modifiers: [],
      activeModifiers: {},

      // SETUP MODIFIERS
      allModifiers: null,
      modifierActive: false,
      showNoNameDialog: false,
      showNoGroupDialog: false,
    };
  },
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    dialogVisible(val) {
      if (val) {
        this.resetData();
        this.scrollToTop();
      }
    },
  },

  computed: {
    // ...mapGetters('foodbev', ['getSetup']),
    currentText: function () {
      return this.texts[this.currentTextIndex];
    },

    displayText() {
      if (this.formData.role === null) {
        return "Save";
      }

      const selected = this.allRoles[this.formData.role];
      return selected ? selected.text : "Edit";
    },
    currency() {
      return this.$store.getters["foodbev/getCurrency"];
    },
  },
  created() {
    this.getSetupData();
  },

  mounted() {
    // this.allModifiers = this.getSetup;
  },
  methods: {
    ...mapActions("foodbev", ["getItemsData"]),
    scrollToTop() {
      this.$nextTick(() => {
        const dialogContent =
          this.$refs.dialogContent.$el.querySelector(".el-dialog__body");
        if (dialogContent) {
          // const scrollTopValue = 1000;
          dialogContent.scrollTo({ top: 1000, behavior: "auto" });
        }
      });
    },

    // INTEGRATION

    // FETCH ALL THE MODIFIERS FROM SETUP
    async getSetupData() {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/setup`
        );
        this.allModifiers = res;
      } catch (e) {
        console.error(e);
      }
    },

    // PRICE VALIDATION
    validateIntegerInput() {
      // Ensure only digits are entered
      let input = this.priceInteger.replace(/\D/g, "");
      // Ensure leading zero for single-digit input if necessary
      if (input.length === 1) {
        input = "0" + input;
      }
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }
      if (input.length < 0) {
        input = "00";
      }
      this.priceInteger = input;
    },
    validateDecimalInput() {
      // Ensure only digits are entered
      let input = this.priceDecimal.replace(/\D/g, "");
      // Ensure leading zero for single-digit input
      if (input.length === 1) {
        input = "0" + input;
      }
      // Remove leading zero for two-digit numbers
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }
      // Cycle between 00 to 99 when '-' is pressed
      if (input === "-") {
        if (this.priceDecimal === "-") {
          input = "00";
        } else {
          let num = parseInt(this.priceDecimal);
          if (isNaN(num)) num = 0;
          num = (num + 1) % 100;
          input = num.toString().padStart(2, "0");
        }
      }
      // Ensure the value is between 00 and 99
      const decimalNumber = parseInt(input);
      if (isNaN(decimalNumber)) {
        input = "00";
      } else {
        input = Math.min(Math.max(decimalNumber, 0), 99)
          .toString()
          .padStart(2, "0");
      }
      this.priceDecimal = input;
    },
    formattedPrice() {
      // Now Converting the price parts to strings
      const integerPart = this.priceInteger.padStart(2, "0");
      const decimalPart = this.priceDecimal.padStart(2, "0");
      // Now Combining the integer and decimal parts with a decimal point
      return `${integerPart}.${decimalPart}`;
    },

    //ADDING NEW ITEM
    async addItem() {
      if (!this.name) {
        this.showNoNameValidationDialog();
        return;
      }
      if (!this.group) {
        this.showNoGroupValidationDialog();
        return;
      }
      const fnb = {
        name: this.name,
        price: parseFloat(this.formattedPrice()),
        group: this.group,
        description: this.description,
        active: this.active,
        modifiers: this.modifiers,
      };
      try {
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/`,
          fnb
        );
        this.$emit("cancel-dialog");
        this.$vToastify.success(res.message);

        // await this.getItemsData();
        const fresh = {
          name: this.name,
          price: parseFloat(this.formattedPrice()),
          group: this.group.name,
          description: this.description,
          active: this.active,
          modifiers: this.modifiers,
        };
        this.$store.commit('foodbev/freshItem', fresh);
        await this.resetData();
      } catch (e) {
        console.error(e);
      }
    },
    resetData() {
      this.modifiers = [];
      this.name = "";
      this.priceInteger = "";
      this.priceDecimal = "";
      this.group = "";
      this.description = "";
      this.active = true;
    },
    toggleModifier(modifierId) {
      const index = this.modifiers.indexOf(modifierId);
      if (index !== -1) {
        // If modifier exists in the array, remove it
        this.modifiers.splice(index, 1);
      } else {
        // If modifier doesn't exist in the array, add it
        this.modifiers.push(modifierId);
      }
    },
    isModifierSelected(modifierId) {
      return this.modifiers.includes(modifierId);
    },
    // OLD CODE REUSE
    discardDialogs() {
      this.showCancelUserDialog = false;
      this.dialogVisible = false;
    },
    cancelClicked() {
      this.showCancelUserDialog = true;
    },
    closeDialogue() {
      this.resetData();
      this.scrollToTop();
      this.$emit("cancel-dialog");
    },

    //validation
    showNoNameValidationDialog() {
      this.showNoNameDialog = true;
    },
    showNoGroupValidationDialog() {
      this.showNoGroupDialog = true;
    },
    closeValidationDialogs() {
      this.showNoNameDialog = false;
      this.showNoGroupDialog = false;
    },
    handleExitWithoutGroup() {
      this.dialogVisible = false; // Close the main dialog
      this.closeValidationDialogs(); // Close all validation dialogs
    },
  },
};
</script>
<style scoped>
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

.mentainance-label {
  border-radius: 10px;
  background: #353535;
  justify-content: space-between;
  display: flex;
  padding: 15px;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.15);
}

.mentainance-label>p {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  text-transform: capitalize;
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
  padding-right: 5px;
}

/* Custom scrollbar styles */
.modifiers-section::-webkit-scrollbar {
  width: 5px;
  cursor: pointer;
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
}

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

.goal-module-main>span {
  margin-bottom: 20px;
}

.description {
  margin-left: 10px;
  color: #a4a4a4;
  font-weight: 400;
  font-size: 10px;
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
}

::v-deep .user-add-dialogue {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 37px !important;
  font-weight: 400 !important;
  /* width: 100%; */
  margin-bottom: 5px !important;
  padding: 0px 15px !important;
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

.detail-dialog-box {
  margin-top: 7vh; padding-top: 0px
}

@media screen and (max-width: 1024px) {
  .detail-dialog-box {
    margin-top: 10vh; /* Adjust for tablets */
  }
}

@media screen and (max-width: 768px) {
  .detail-dialog-box {
    margin-top: 10vh; /* Adjust for mobile */
  }
}
</style>
