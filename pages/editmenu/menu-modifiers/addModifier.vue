<template>
  <div class="add-user-block">
    <!-- Details Dialog Box Start -->
    <el-dialog title="Add Modifier" :visible.sync="dialogVisible" @close="closeDialogue" :before-close="closeDialogue"
      width="40%" class="detail-dialog-box detail-dialog-box-add usermanagement-table" style="margin-top: 7vh">
      <el-form ref="formDataCaddie" :model="formData" :rules="formRules" label-width="120px" class="demo-ruleForm mb-5"
        autocomplete="off">
        <div>
          <!-- Name -->
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="disclaimer-label">
              <div class="border-label">
                <div class="d-flex mb-2" style="flex-direction: column">
                  <p class="m-0">Name</p>
                  <span style="font-size: smaller; color: gray">Please enter a name below</span>
                </div>
                <el-input :rows="1" placeholder="Start typing..." style="border-radius: 5px" v-model="name"></el-input>
              </div>
            </div>
          </el-col>
          <!-- Modifiers -->
          <div class="modifiers-section">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple mentainance--main mt-2 w-100">
                <div class="mentainance-label">
                  <p class="m-0" style="
                      color: #fff;
                      font-size: 14px;
                      font-style: normal;
                      font-weight: 400;
                    ">
                    Allow golfers to select multiple options
                  </p>
                  <label class="switch me-3">
                    <input id="checkbox" type="checkbox" style="visibility: hidden" v-model="selectMultiple" />
                    <span class="slider round text-center">
                      <span class="switch-button-tee-on">On</span>
                      <span class="switch-button-tee-off" style="top: -20px !important">Off</span>
                    </span>
                  </label>
                </div>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple mentainance--main mt-2 w-100">
                <div class="mentainance-label">
                  <p class="m-0" style="
                      color: #fff;
                      font-size: 14px;
                      font-style: normal;
                      font-weight: 400;
                    ">
                    Make this modifier a compulsory choice
                  </p>
                  <label class="switch me-3">
                    <input id="checkbox" type="checkbox" style="visibility: hidden" v-model="choiceRequired" />
                    <span class="slider round text-center">
                      <span class="switch-button-tee-on">On</span>
                      <span class="switch-button-tee-off" style="top: -20px !important">Off</span>
                    </span>
                  </label>
                </div>
              </div>
            </el-col>
          </div>
          <!-- Options -->
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <div class="disclaimer-label mt-4 mb-4">
              <div class="border-label">
                <div class="d-flex mb-2" style="flex-direction: column">
                  <p class="m-0">Options:</p>
                </div>
                <Container @drop="onDrop" drag-handle-selector=".column-drag-handle"
                  style="padding-bottom: 0 !important">
                  <Draggable class="mentainance-label option-rows mt-2" v-for="option in options" :key="option.id"
                    :class="{
                      disabled: option.saved,
                      greenBorder: !option.saved,
                    }" style="padding: 10px">
                    <div class="drag-option">
                      <img class="column-drag-handle" v-if="option.saved" src="@/assests/icons/small-dragger.svg"
                        alt="" />
                      <div v-if="!option.saved">
                        <input style="width: 100%" type="text" placeholder="Name" v-model="option.name"
                          :disabled="option.saved" />
                      </div>
                      <p v-else style="
                          margin: 0px;
                          background-color: transparent;
                          font-size: 14px;
                          font-style: normal;
                          font-weight: 400;
                        ">
                        {{ option.name }}
                      </p>
                    </div>
                    <div class="options">
                      <div class="price-inputs" v-if="!option.saved">
                        <span style="
                            color: white;
                            font-weight: bold;
                            font-size: 20px;
                          ">{{ currency }}</span>
                        <input type="number" placeholder="00" class="add-itemPrice" v-model="option.priceInteger" />
                        <span style="font-size: 30px; font-weight: bold">.</span>
                        <input class="add-itemPrice" type="number" placeholder="00" v-model="option.priceDecimal" />
                      </div>
                      <div class="price-inputs" v-else>
                        <span class="saved-price" style="
                            color: white;
                            font-size: 16px;
                            font-style: normal;
                            font-weight: 500;
                            text-align: end;
                          ">
                          + {{ currency }} {{ option.priceInteger }}.{{
                            option.priceDecimal
                          }}
                        </span>
                      </div>
                      <span class="action-edit" style="
                          color: #89bf40;
                          cursor: pointer;
                          margin-left: 10px;
                        " @click="toggleEditMode(option)" v-if="option.saved && !option.editMode">Edit</span>
                      <span class="action-save" style="
                          color: #89bf40;
                          cursor: pointer;
                          width: 150px;
                          margin-left: 10px;
                        " @click="saveOption(option)" v-if="!option.saved && !option.editMode">Save</span>
                      <span class="action-update" style="
                          color: #89bf40;
                          cursor: pointer;
                          width: 150px;
                          margin-left: 10px;
                        " @click="editOption(option)" v-if="!option.saved && option.editMode">Save</span>
                      <img v-if="option.saved" src="~@/assests/icons/delete-icon.svg" alt="Delete" class="delete-icon"
                        @click="deleteOption(option)" style="margin-left: 0px !important" />
                    </div>
                  </Draggable>
                </Container>

                <div class="add-options mt-2" @click="addOption">
                  <p>{{ addOptionText }}</p>
                </div>
                <div class="text-center">
                  <!-- <p v-if="!modifierId">
                    Create a Modifier before adding an option
                  </p> -->
                </div>
              </div>
            </div>
          </el-col>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer mt-4">
        <div class="add-options-action">
          <span class="me-4 goaltime-cancel" @click="cancelClicked" style="color: #606266">Cancel</span>
          <el-button @type="primary" @click="createModifiers()" class="user-add-dialogue" :disabled="modifierCreated">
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
        <el-button @type="primary" class="user-add-dialogue" @click="showCancelUserDialog = false">
          <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
          Continue Editing
        </el-button>
        <!-- <span class="me-4 goaltime-cancel" @click="discardDialogs"
          >Discard</span
        > -->
        <el-button @type="primary" class="cancel-dialogue" @click="discardDialogs">
          Cancel
        </el-button>
      </span>
    </el-dialog>
    <!-- Cancel Dialog Box End -->
    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showCancelWithoutSavingDialog">
      <span class="delete-text">Are you sure you want to cancel without saving?</span>
      <span slot="footer">
        <el-button class="user-add-dialogue" @click="discardChanges">Exit</el-button>
        <el-button class="user-add-dialogue" type="primary" @click="showCancelWithoutSavingDialog = false">Continue
          Editing</el-button>
      </span>
    </el-dialog>

    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showNameMissingDialog">
      <span>Please give your modifier a name</span>
      <span slot="footer">
        <el-button class="user-add-dialogue" type="primary" @click="showNameMissingDialog = false">Got it</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
/* Import the CSS file using the import statement */
import "@/assests/css/usermanagement.css";
import { Container, Draggable } from "vue-smooth-dnd";
import { applyDrag } from "../../../utils/helpers";

import { mapActions } from "vuex";
export default {
  data() {
    return {
      showCancelUserDialog: false,
      disclaimer: { isActive: true, text: "" },
      showDuplicateUserDialog: false,

      // Create Modifier
      name: "",
      active: false,
      selectMultiple: false,
      choiceRequired: false,
      options: [],
      storedOptionsIds: [],
      modifierId: "",
      modifierCreated: false,
      optionId: "",
      // Loader
      loading: false,

      // VALIDATION
      showCancelWithoutSavingDialog: false,
      showNameMissingDialog: false,
    };
  },
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
  },
  components: { Container, Draggable },
  computed: {
    addOptionText() {
      // Disable the button if modifierId is empty
      return this.options.some((option) => !option.saved)
        ? "Cancel"
        : "+ Add Option";
    },
    formattedPrice() {
      return (index) => {
        const option = this.options[index];
        // Check if option is defined
        if (
          option &&
          option.priceInteger !== undefined &&
          option.priceDecimal !== undefined
        ) {
          // Convert the price parts to strings
          const integerPart = option.priceInteger.toString();
          const decimalPart = option.priceDecimal.toString();

          // If the decimal part has only one digit, pad it with a leading zero
          const formattedDecimalPart = decimalPart.padStart(2, "0");

          // Combine the integer and decimal parts with a decimal point
          return `${integerPart}.${formattedDecimalPart}`;
        }
        // Return empty string if option or its price parts are undefined
        return "";
      };
    },
    currency() {
      return this.$store.getters["foodbev/getCurrency"];
    },
  },
  mounted() {
    // this.$store.dispatch("foodbev/getSetupData");
  },
  methods: {
    ...mapActions("foodbev", ["getModifiers"]),
    // DRAG FUNCTIONS
    onDrop(dropResult) {
      this.options = applyDrag(this.options, dropResult);

      this.storedOptionsIds = this.options.map((option) => option.id);
      this.dragOptions();
    },

    async dragOptions() {
      try {
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${this.modifierId}/options/positions`,
          this.storedOptionsIds
        );
      } catch (e) {
        console.error(e);
      } finally {
        this.storedOptionsIds = [];
      }
    },

    // ADD OPTION static
    async addOption() {
      if (this.addOptionText === "Cancel") {
        // Remove the newly added option
        this.showCancelWithoutSavingDialog = true;
      } else {
        this.options.push({
          name: "",
          priceInteger: "0",
          priceDecimal: "00",
          saved: false,
          editMode: false,
        });
      }
    },

    async saveOption(option) {
      this.loading = true;

      let price = parseFloat(`${option.priceInteger}.${option.priceDecimal}`);
      if (!price || isNaN(price)) {
        price = 0.0; // Set price to 0.00 if it's null or empty
      }
      option.saved = true;
      // await this.$store.dispatch("foodbev/getModifiers");
      // try {
      //   const response = await this.$axios.$post(
      //     `${this.$auth.$storage.getLocalStorage(
      //       "baseUrl"
      //     )}/foodandbev/modifiers/${this.modifierId}/options`,
      //     {
      //       name: option.name,
      //       price: price,
      //     }
      //   );
      //   option.id = response.id;
      //   option.saved = true;
      //   await this.$store.dispatch("foodbev/getModifiers");
      //   this.loading = false;
      // } catch (error) {
      //   console.error("Error saving option:", error);
      // }
    },
    async editOption(option) {
      option.saved = true;
      option.editMode = false; // Exit edit mode after update
      await this.$store.dispatch("foodbev/getModifiers");
      // try {
      //   const response = await this.$axios.$patch(
      //     `${this.$auth.$storage.getLocalStorage(
      //       "baseUrl"
      //     )}/foodandbev/modifiers/${this.modifierId}/options/${option.id}`,
      //     {
      //       name: option.name,
      //       price: parseFloat(`${option.priceInteger}.${option.priceDecimal}`),
      //     }
      //   );
      //   option.saved = true;
      //   option.editMode = false; // Exit edit mode after update

      //   await this.$store.dispatch("foodbev/getModifiers");
      // } catch (error) {
      //   console.error("Error editing option:", error);
      // }
    },

    async deleteOption(option) {
      const index = this.options.findIndex((opt) => opt.id === option.id);
      if (index !== -1) {
        this.options.splice(index, 1);
      }

      await this.$store.dispatch("foodbev/getModifiers");
      // try {
      //   const res = await this.$axios.$delete(
      //     `${this.$auth.$storage.getLocalStorage(
      //       "baseUrl"
      //     )}/foodandbev/modifiers/${this.modifierId}/options/${option.id}`
      //   );
      //   const index = this.options.findIndex((opt) => opt.id === option.id);
      //   if (index !== -1) {
      //     this.options.splice(index, 1);
      //   }

      //   await this.$store.dispatch("foodbev/getModifiers");
      // } catch (error) {
      //   console.error("Error deleting option:", error);
      // }
    },
    toggleEditMode(option) {
      option.editMode = !option.editMode; // Toggle edit mode switch to true
      option.saved = !option.saved; // switch to false
    },
    // CREATE MODIFIER
    // async createModifiers() {
    //   if (!this.name) {
    //     // Show the name missing dialog if name is empty
    //     this.showNameMissingDialog = true;
    //     return; // Stop execution if name is missing
    //   }
    //   this.loading = true;
    //   const fd = {
    //     active: this.active,
    //     name: this.name,
    //     selectMultiple: this.selectMultiple,
    //     choiceRequired: this.choiceRequired,
    //     // options: this.options            //Not needed on creating the Modifier. -- Add options seperately
    //   };
    //   try {
    //     const res = await this.$axios.$post(
    //       `${this.$auth.$storage.getLocalStorage(
    //         "baseUrl"
    //       )}/foodandbev/modifiers`,
    //       fd
    //     );
    //     this.modifierId = res.id;
    //     await this.getModifiers();
    //     this.modifierCreated = true;
    //     this.$vToastify.success("Modifier Successfuly Added");
    //   } catch (e) {
    //     console.error(e);
    //   }
    // },
    async createModifiers() {
      if (!this.name) {
        this.showNameMissingDialog = true;
        return;
      }
      this.loading = true;
      let optionData = [];
      this.options.forEach((item) => {
        optionData.push({
          name: item.name,
          price: item.priceInteger + "." + item.priceDecimal,
        });
      });
      const fd = {
        active: this.active,
        name: this.name,
        selectMultiple: this.selectMultiple,
        choiceRequired: this.choiceRequired,
        options: optionData,
      };
      try {
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers`,
          fd
        );
        // this.modifierId = res.id;
        // this.modifierCreated = true;
        this.closeDialogue();
        this.resetData();
        this.$vToastify.success("Modifier Successfully Added");
      } catch (e) {
        console.error(e);
      } finally {
        this.loading = false;
        let data = {
          pageNumber: 1,
          perPageSize: 10,
        };
        await this.$store.dispatch("foodbev/getModifiers", data);
      }
    },
    resetData() {
      this.name = "";
      this.active = false;
      this.selectMultiple = false;
      this.choiceRequired = false;
      this.options = [];
    },
    async getModifiersData() {
      try {
        // Trigger getModifiers action
        await this.$store.dispatch("item/getModifiers");
      } catch (error) {
        console.error("Error fetching modifiers:", error);
      }
    },
    // DELETE MODIFIER
    async deleteModifierOption() {
      const id = this.modifierId;
      const optionId = this.groupId; /////// groupid is not needed here
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${id}/options/${optionId}`
        );
        this.$vToastify.success("Deleted");
      } catch (e) {
        console.error(e);
      }
    },

    discardDialogs() {
      this.resetData();
      this.showCancelUserDialog = false;
      this.dialogVisible = false;
    },
    cancelClicked() {
      this.showCancelUserDialog = true;
    },
    beforeClose(action, done) {
      if (action === "close") {
        this.resetData();
      }
      done();
    },
    closeDialogue() {
      this.$emit("cancel-dialog");
      this.resetData();
    },
    duplicateUserDialog() {
      this.showDuplicateUserDialog = true;
    },

    // VALIDATION
    async discardChanges() {
      this.options = [];
      this.showCancelWithoutSavingDialog = false;
    },
  },
};
</script>
<style scoped>
::v-deep .cancel-dialogue {
  color: #89bf40 !important;
  border-radius: 4px !important;
  height: 37px !important;
  font-weight: 400 !important;
  margin-bottom: 5px !important;
  padding: 0px 15px !important;
  background: transparent;
  border: 1px solid #89bf40;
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

.mentainance-label {
  border-radius: 10px;
  background: #353535;
  justify-content: space-between;
  display: flex !important;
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

.el-input__inner {
  height: 45px !important;
}

.option-price {
  width: 100%;
}

.add-itemPrice {
  background-color: #4a4a4a !important;
  border-radius: 4px;
  border: transparent;
  height: 35px;
  width: 60px;
  font-size: xx-large;
  text-align: center;
}

.mentainance-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.option-rows {
  background-color: #222222 !important;
}

.option-rows input {
  border-radius: 5px;
  width: 50%;
  background-color: rgb(74, 74, 74);
  height: 35px;
  border: transparent;
  padding-left: 5px;
  color: white;
}

.option-rows p {
  border-radius: 5px;
  width: 50%;
  background-color: rgb(74, 74, 74);
  height: 35px;
  display: flex;
  justify-content: start;
  align-items: center;
  padding-left: 5px;
}

.options {
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 5px;
  width: 40%;
}

.add-options {
  text-align: center;
}

.add-options p {
  cursor: pointer;
  color: #89bf40;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
}

.add-options-action {
  width: 100%;
  text-align: end;
}

.modifiers-section {
  max-height: 320px;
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

.disabled input {
  pointer-events: none;
  opacity: 0.5;
}

.drag-option {
  width: 60%;
  display: flex;
  gap: 5px;
  align-items: center;
}

.smooth-dnd-container {
  padding-bottom: 0px !important;
}

.smooth-dnd-container {
  padding-bottom: 0px !important;
}

.greenBorder {
  border: 1px solid #89bf40;
}

.price-inputs {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.saved-price {
  width: 80px;
  text-align: end !important;
}

.action-edit {
  width: 45px;
}

::v-deep span.dialog-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
