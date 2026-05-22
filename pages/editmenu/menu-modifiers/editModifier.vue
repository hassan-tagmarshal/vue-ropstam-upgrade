<template>
  <div class="add-user-block">
    <!-- Details Dialog Box Start -->
    <el-dialog title="Edit Modifier" :visible.sync="dialogVisible" @close="closeDialogue" width="40%"
      class="detail-dialog-box detail-dialog-box-add usermanagement-table" style="margin-top: 7vh; padding-top: 0px">
      <div class="active-switch">
        <p class="m-0 switch-title">Active</p>
        <label class="switch me-3">
          <input id="checkbox" type="checkbox" style="visibility: hidden" v-model="modifierData.active" />
          <span class="slider round text-center">
            <span class="switch-button-tee-on">On</span>
            <span class="switch-button-tee-off" style="top: -20px !important">Off</span>
          </span>
        </label>
      </div>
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
                <el-input :rows="1" placeholder="Start typing" style="border-radius: 5px"
                  v-model="modifierData.name"></el-input>
              </div>
            </div>
          </el-col>
          <!-- Modifiers -->
          <div class="modifiers-section">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple mentainance--main mt-2 w-100">
                <div class="mentainance-label">
                  <p class="m-0">Allow golfers to select multiple options</p>
                  <label class="switch me-3">
                    <input id="checkbox" type="checkbox" style="visibility: hidden"
                      v-model="modifierData.selectMultiple" />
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
                  <p class="m-0">Make this modifier a compulsory choice</p>
                  <label class="switch me-3">
                    <input id="checkbox" type="checkbox" style="visibility: hidden"
                      v-model="modifierData.choiceRequired" />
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
                          ">+ {{ currency }} {{ option.priceInteger }}.{{ option.priceDecimal }}</span>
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
              </div>
            </div>
          </el-col>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer mt-4">
        <el-button @type="primary" @click="openDeleteConfirmation(editModifierId)" class="item-delete-dialogue">
          <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
          Delete
        </el-button>
        <div class="">
          <span class="me-4 goaltime-cancel" @click="closeDialogue" style="color: #606266">Cancel</span>
          <el-button @type="primary" @click="saveChanges()" class="user-add-dialogue">
            <img :src="require('@/assests/icons/save-changes.svg')" alt="Save Icon" class="save-icon" />
            Save
          </el-button>
        </div>
      </span>
    </el-dialog>
    <!-- Details Dialog Box End -->
    <!-- Cancel Dialog Box Start -->
    <el-dialog class="delete-dialog" title="Delete Modifier" :visible.sync="deleteConfirmation" width="31.5%"
      height="30%">
      <span class="delete-text">Are you sure you want to delete this Modifier?
      </span>
      <span slot="footer" class="dialog-footer">
        <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
          <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
          <el-button class="goaltime-delete" @click="deleteModifier">
            <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon pe-2" />
            Delete
          </el-button>
        </div>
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
// import { applyDrag } from '../utils/helpers'
import { applyDrag } from "../../../utils/helpers";

export default {
  components: { Container, Draggable },
  data() {
    return {
      showCancelUserDialog: false,
      deleteConfirmation: false,
      // editOption: false,
      showLabel: true,
      disclaimer: { isActive: true, text: "" },
      allRoles: "",
      formData: {
        name: "",
        surname: "",
        email: "",
      },
      options: [],
      modifierData: {
        active: Boolean,
        name: "",
        choiceRequired: Boolean,
        selectMultiple: Boolean,
      },
      // VALIDATION
      showCancelWithoutSavingDialog: false,
      showNameMissingDialog: false,
      storedOptionsIds: [],
    };
  },
  props: ["dialogVisible", "editModifierId"],
  computed: {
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
    addOptionText() {
      return this.options.some((option) => !option.saved)
        ? "Cancel"
        : " + Add Option";
    },
    currency() {
      return this.$store.getters["foodbev/getCurrency"];
    },
  },
  mounted() {
    // this.$store.dispatch("foodbev/getSetupData");
  },
  watch: {
    editModifierId: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && newValue !== undefined) {
          this.getSelectedModifier(newValue);
        }
      },
      immediate: true,
    },
  },
  methods: {
    // Dragger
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
          )}/foodandbev/modifiers/${this.editModifierId}/options/positions`,
          this.storedOptionsIds
        );
      } catch (e) {
        console.error(e);
      } finally {
        this.storedOptionsIds = [];
      }
    },

    // Get Selected Modifer Data
    async getSelectedModifier(id) {
      if (id) {
        try {
          const response = await this.$axios.$get(
            `${this.$auth.$storage.getLocalStorage(
              "baseUrl"
            )}/foodandbev/modifiers/${id}`
          );
          this.modifierData = response;
          this.modifierData.name = response.name;
          this.modifierData.choiceRequired = response.choiceRequired;
          this.modifierData.selectMultiple = response.selectMultiple;
          // this.options = response.options;
          this.options = response.options.map((option) => ({
            ...option,
            saved: true,
            editMode: false,
            priceInteger: Math.floor(option.price),
            priceDecimal: parseFloat((option.price % 1).toFixed(2)) * 100,
          }));
        } catch (e) {
          console.error(e);
        }
      }
    },
    // ADD OPTION STATICALLY
    async addOption() {
      if (this.addOptionText === "Cancel") {
        // Remove the newly added option
        this.showCancelWithoutSavingDialog = true;
      } else {
        this.options.push({
          name: "",
          priceInteger: "",
          priceDecimal: "",
          saved: false,
          editMode: false,
        });
      }
    },

    // FOR MODIFIERS
    async saveChanges() {
      if (!this.modifierData.name) {
        // Show the name missing dialog if name is empty
        this.showNameMissingDialog = true;
        return; // Stop execution if name is missing
      }
      try {
        const response = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${this.editModifierId}`,
          this.modifierData
        );
        this.$vToastify.success(response.message);
        this.$emit("modifiers-updated");
        this.closeDialogue();
        // Optionally, emit an event or perform other actions upon successful update
      } catch (error) {
        console.error("Error updating modifier: ", error);
        // Handle error appropriately
      }
    },
    openDeleteConfirmation() {
      this.deleteConfirmation = true;
    },
    async deleteModifier() {
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${this.editModifierId}`
        );

        this.$vToastify.success(res.message);
        this.$emit("modifiers-updated");
        this.deleteConfirmation = false;
        this.closeDialogue();
      } catch (e) {
        console.error(e);
      }
    },
    // ADD OPTIONS APIS & UPDATE OPTION API BASED ON THE OPTION SAVED
    async saveOption(option) {
      let price = parseFloat(`${option.priceInteger}.${option.priceDecimal}`);
      if (!price || isNaN(price)) {
        price = 0.0; // Set price to 0.00 if it's null or empty
      }
      try {
        const price = parseFloat(
          `${option.priceInteger}.${option.priceDecimal}`
        );
        const response = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${this.editModifierId}/options`,
          {
            name: option.name,
            price: price,
          }
        );
        option.id = response.id;
        option.saved = true;
        this.$vToastify.success(response.message);
      } catch (error) {
        console.error("Error saving option:", error);
      }
    },
    async editOption(option) {
      let price = parseFloat(`${option.priceInteger}.${option.priceDecimal}`);
      if (!price || isNaN(price)) {
        price = 0.0; // Set price to 0.00 if it's null or empty
      }
      try {
        const response = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${this.editModifierId}/options/${option.id}`,
          {
            name: option.name,
            price: parseFloat(`${option.priceInteger}.${option.priceDecimal}`),
          }
        );
        option.saved = true;
        option.editMode = false; // Exit edit mode after update
        this.$vToastify.success(res.message);
      } catch (error) {
        console.error("Error editing option:", error);
      }
    },
    async deleteOption(option) {
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/modifiers/${this.editModifierId}/options/${option.id}`
        );
        const index = this.options.findIndex((opt) => opt.id === option.id);
        if (index !== -1) {
          this.options.splice(index, 1);
        }
        this.$vToastify.success(res.message);
      } catch (error) {
        console.error("Error deleting option:", error);
      }
    },
    toggleEditMode(option) {
      option.editMode = !option.editMode; // Toggle edit mode switch to true
      option.saved = !option.saved; // switch to false
    },

    // ADD OPTION END STATICALLY
    cancelClicked() {
      this.showCancelUserDialog = true;
    },
    toggleOptions() {
      this.showLabel = !this.showLabel;
    },
    // cancelClicked() {
    //     this.$emit('cancel-dialog')
    // },
    closeDialogue() {
      this.$emit("cancel-dialog");
    },
    // VALIDATION
    async discardChanges() {
      this.options.pop();
      this.showCancelWithoutSavingDialog = false;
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
  top: -37px;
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
  justify-content: center;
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

.goaltime-table .el-dialog__body {
  padding: 0px 12px 10px !important;
}

/* .modifiers-section {
  max-height: 350px;
  overflow-y: auto;
  margin-top: 9rem;
  border: 1px solid transparent;
  padding-right: 5px;
} */

/* Custom scrollbar styles */
.modifiers-section::-webkit-scrollbar {
  width: 5px;
  cursor: pointer;
  /* Width of the scrollbar */
}

.modifiers-section::-webkit-scrollbar-track {
  background: #f1f1f1;
  /* Color of the track */
}

.modifiers-section::-webkit-scrollbar-thumb {
  background: #888;
  /* Color of the thumb */
  border-radius: 5px;
  /* Rounded corners of the thumb */
}

.modifiers-section::-webkit-scrollbar-thumb:hover {
  background: #555;
  /* Color of the thumb on hover */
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

.options {
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 5px;
  width: 40%;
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

.price-inputs {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}

.action-edit {
  width: 45px;
}

.saved-price {
  width: 80px;
  text-align: end;
}

.mentainance-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.smooth-dnd-container {
  padding-bottom: 0px !important;
}

.smooth-dnd-container {
  padding-bottom: 0px !important;
}

.borderColor {
  border: 1px solid #89bf40;
}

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
</style>
