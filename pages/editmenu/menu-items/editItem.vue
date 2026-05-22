<template>
  <div class="add-user-block">
    <!-- Details Dialog Box Start -->
    <el-dialog v-if="itemCurrentData" title="Edit Item" :visible.sync="dialogVisible" @close="closeDialogue" width="40%"
      class="detail-dialog-box detail-dialog-box-add usermanagement-table" style="margin-top: 7vh; padding-top: 0px">
      <div class="active-switch">
        <p class="m-0 switch-title">Active</p>
        <label class="switch me-3">
          <input id="checkbox" v-model="itemCurrentData.active" type="checkbox" style="visibility: hidden" />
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
                <el-input placeholder="Start typing..." style="border-radius: 5px"
                  v-model="itemCurrentData.name"></el-input>
              </div>
            </el-col>
          </el-row>
          <!-- multiple cards -->
          <el-row class="mb-3">
            <div class="card-content">
              <el-col :xs="24" :sm="10" :md="10" :lg="12" :xl="15">
                <div class="goal-module-main bar-main item-card" style="height: 140px">
                  <div class="players-name-left">
                    <p class="primary_heading">Price</p>
                  </div>
                  <span class="description">Set a price for this item</span>
                  <el-row :gutter="10" class="d-flex" style="
                      align-items: center;
                      gap: 5px;
                      margin: 0;
                      margin-top: 13px;
                    ">
                    <span style="color: white; font-weight: 600; font-size: 16px">{{ currency }}</span>
                    <div class="add-itemPrice" id="">
                      <input type="number" placeholder="00" v-model="itemCurrentData.priceInteger"
                        @input="validateIntegerInput" />
                    </div>
                    <span style="color: white; font-weight: bold; font-size: 40px">.</span>
                    <div class="add-itemPrice" id="">
                      <input type="number" placeholder="00" v-model="itemCurrentData.priceDecimal"
                        @input="validateDecimalInput" />
                    </div>
                  </el-row>
                </div>
              </el-col>

              <el-col :xs="24" :sm="10" :md="10" :lg="12" :xl="15">
                <div class="goal-module-main bar-main item-card" style="height: 140px">
                  <div class="players-name-left">
                    <p class="primary_heading">Group</p>
                  </div>
                  <span class="description">Select under which group this item will appear</span>

                  <el-select v-model="itemCurrentData.group" placeholder="Select" style="width: 100%; margin-top: 32px">
                    <el-option v-for="group in allModifiers?.groups" :key="group.id" :label="group.name"
                      :value="group.id">
                    </el-option>
                  </el-select>
                </div>
              </el-col>
            </div>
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
                  <el-input type="textarea" :rows="2" placeholder="Start typing" style="border-radius: 5px"
                    v-model="itemCurrentData.description"></el-input>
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
              <div class="modifiers-section">
                <div class="grid-content bg-purple mentainance--main w-100 mt-2" v-for="modifier in setModifiers"
                  :key="modifier.id">
                  <div class="mentainance-label">
                    <p class="m-0">{{ modifier.name }}</p>
                    <label class="switch me-3">
                      <input 
                        v-model="modifier.isCommon" 
                        @change="toggleModifier(modifier.id)" 
                        id="checkbox" type="checkbox" 
                        style="visibility: hidden" 
                      />
                      <span class="slider round text-center">
                        <span class="switch-button-tee-on">On</span>
                        <span class="switch-button-tee-off" style="top: -20px !important">Off</span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            </el-col>
          </el-row>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer mt-4">
        <el-button @click="deleteItem()" class="item-delete-dialogue">
          <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
          Delete
        </el-button>
        <div class="add-options">
          <span class="me-4 goaltime-cancel" @click="cancelClicked" style="color: #606266">Cancel</span>
          <el-button @click="updateItem()" class="user-add-dialogue">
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
    <!-- No Group Validation Dialog -->
    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showNoNameDialog" width="30%"
      @close="closeValidationDialogs">
      <span>Please give your item a name before Saving</span>
      <div slot="footer" class="dialog-footer">
        <el-button class="user-add-dialogue" @click="closeValidationDialogs">Got It</el-button>
      </div>
    </el-dialog>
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
      value: "",
      // itemCurrentData: null,
      commonModifiers: [],
      setModifiers: [], // for comapring the commanmodifiers and all modifierz and applying true or false on it
      showNoNameDialog: false,
      showNoGroupDialog: false,
      itemCurrentData: {
        priceInteger: "",
        priceDecimal: "",
      },
    };
  },
  props: ["dialogVisible", "editItemId", "getAllItems"],
  computed: {
    ...mapGetters("foodbev", ["getSetup"]),
    currentText: function () {
      return this.texts[this.currentTextIndex];
    },
    currency() {
      return this.$store.getters["foodbev/getCurrency"];
    },
    displayText() {
      if (this.formData.role === null) {
        return "Save";
      }
      const selected = this.allRoles[this.formData.role];
      return selected ? selected.text : "Edit";
    },
  },
  watch: {
    // Watch for changes in editItemId
    editItemId(newValue) {
      if (newValue) {
        this.itemCurrentData = [];
        // Fetch item data from API using editItemId
        this.getSelectedItemData(newValue);
      }
    },
  },
  created() {
    this.getSetupData();
  },
  mounted() {
    // this.getSetupData();
  },
  methods: {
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
    // NOW Getting data of the selected Item
    async getSelectedItemData(id) {
      if (id) {
        try {
          const res = await this.$axios.$get(
            `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/${id}`
          );
          // Parse the price into integer and decimal parts
          let priceInteger = "00";
          let priceDecimal = "00";
          if (res.price !== null) {
            const priceParts = res.price.toFixed(2).split(".");
            priceInteger = priceParts[0].padStart(2, "0");
            priceDecimal = priceParts[1].padStart(2, "0");
          }
          this.itemCurrentData = {
            ...res,
            priceInteger,
            priceDecimal,
          };
          await this.checkCommonModifiers(); // Check for common modifiers after fetching selected item data
        } catch (e) {
          console.error(e);
        }
      }
    },
    // Updating the price based on the integer and decimat
    // updatePrice() {
    //   const price = parseFloat(
    //     `${this.itemCurrentData.priceInteger}.${this.itemCurrentData.priceDecimal}`
    //   );
    //   this.itemCurrentData.price = price;
    // },
    validateIntegerInput() {
      let input = this.itemCurrentData.priceInteger.replace(/\D/g, "");
      if (input.length === 1) {
        input = "0" + input;
      }
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }
      if (input.length === 0) {
        input = "00";
      }
      this.itemCurrentData.priceInteger = input;
    },
    validateDecimalInput() {
      let input = this.itemCurrentData.priceDecimal.replace(/\D/g, "");
      if (input.length === 0) {
        input = "00";
      }
      if (input.length === 1) {
        input = "0" + input;
      }
      if (input.length > 1 && input.startsWith("0")) {
        input = input.slice(1);
      }
      if (input.length > 2) {
        input = "99";
      }
      this.itemCurrentData.priceDecimal = input;
    },
    // updatePrice() {
    //   this.validateIntegerInput();
    //   this.validateDecimalInput();
    // },

    toggleModifier(modifierId) {
      const index = this.itemCurrentData.modifiers.indexOf(modifierId);
      if (index !== -1) {
        this.itemCurrentData.modifiers.splice(index, 1);
      } else {
        this.itemCurrentData.modifiers.push(modifierId); //all the modifiers that are selected
      }
    },
    // Checking the eqal Modifiers between all and the selectedItem
    async checkCommonModifiers() {
      if (
        this.itemCurrentData &&
        this.allModifiers &&
        this.allModifiers.modifiers
      ) {
        this.commonModifiers = this.itemCurrentData.modifiers.filter(
          (currentItemModifier) =>
            this.allModifiers.modifiers.some(
              (setupModifier) => setupModifier.id === currentItemModifier
            )
        );
        this.setupModifiers();
      }
    },
    async setupModifiers() {
      if (
        this.allModifiers &&
        this.itemCurrentData &&
        this.allModifiers.modifiers &&
        this.itemCurrentData.modifiers
      ) {
        const selectedModifiersIds = new Set(this.itemCurrentData.modifiers);

        this.setModifiers = this.allModifiers.modifiers.map((setupModifier) => {
          const isCommon = selectedModifiersIds.has(setupModifier.id);
          return { ...setupModifier, isCommon };
        });
      }
    },
    async updateItem() {
      if (!this.itemCurrentData.name) {
        this.showNoNameValidationDialog();
        return;
      }
      if (!this.itemCurrentData.group) {
        this.showNoGroupValidationDialog();
        return;
      }
      try {
        const price = parseFloat(
          `${this.itemCurrentData.priceInteger}.${this.itemCurrentData.priceDecimal}`
        ).toFixed(2);

        const { priceInteger, priceDecimal, ...restData } =
          this.itemCurrentData;
        const updatedData = {
          ...restData,
          price: price,
        };
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/${this.editItemId
          }`,
          updatedData
        );
        this.$vToastify.success(res.message);
        this.$emit("item-updated");
        this.$emit("cancel-dialog");
      } catch (e) {
        console.error(e);
      }
    },
    async deleteItem() {
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/${this.editItemId
          }`
        );
        this.$emit("item-updated");
        this.$emit("cancel-dialog");
        this.$vToastify.success(res.message);
      } catch (e) {
        console.error(e);
      }
    },
    // OLD CODE
    discardDialogs() {
      this.showCancelUserDialog = false;
      this.dialogVisible = false;
    },
    cancelClicked() {
      this.showCancelUserDialog = true;
    },
    closeDialogue() {
      this.$emit("cancel-dialog");
    },

    // VALIDATION.
    showNoNameValidationDialog() {
      this.showNoNameDialog = true;
    },
    // Method to show the validation dialog for no group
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
  top: -25px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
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
  color: rgba(255, 255, 255);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

::v-deep .disclaimer-label .el-input__inner {
  border-radius: 4px !important;
  background: #3f3e3e !important;
}

::v-deep .item-delete-dialogue {
  color: #fff !important;
  background: #606266 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 37px !important;
  font-weight: 400 !important;
  margin-bottom: 5px !important;
  padding: 0 15px !important;
}

.active-switch {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: end;
  position: relative;
  top: -36px;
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
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
}

.el-input__inner {
  height: 45px !important;
}

.el-dialog__body {
  padding: 0px 10px 10px 10px !important;
}

.el-dialog__body {
  padding: 0px 12px 10px !important;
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

::v-deep .detail-dialog-box .el-dialog__title {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 10px;
  color: #ffffff !important;
}
</style>
