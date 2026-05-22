<!-- ChildComponent.vue -->
<template>
  <div>
    <!-- <p style="color: white;">{{ dialogVisible }}</p> -->
    <el-dialog :visible.sync="dialogVisible" @close="closeDialog" title="Loops management" class="caddie-assign-dialog">
      <!-- Your child component's content goes here -->
      <!-- {{ assignedCaddies }} -->
      <div class="assign-body mb-3 p-3">
        <div class="assign-header">
          <p> <img src="../../../assests/icons/caddie-highlight-green.svg" class="me-2" /> Assign</p>
        </div>
        <div class="assign-select mt-4">
          <AssignCaddie
            @removeCaddie="removeCaddie"
            :teetimeForCaddie="teetimeForCaddie"
            :teetimeIdforCaddie="teetimeIdforCaddie"
            
            @assignedInvited="assignedInvitedStore"
            @caddies-assigned="handleAssignedCaddies"
            @updatedSelectedItems="handleUpdatedSelectedItems" />
            <!-- :shotgunCaddie="shotgunCaddie" -->
        </div>
      </div>
      <div class="invite-body p-3">
        <div class="invite-header">
          <p> <img src="../../../assests/icons/caddie-highlight-blue.svg" class="me-2" /> Invite</p>
          <div class="invited-select-all">
            <p>Select All</p>
            <label class="switch">
              <input id="checkbox" type="checkbox" style="visibility: hidden" @change="toggleSelectAll" :checked="selectAll" />
              <span class="slider round text-center">
                <span class="switch-button-tee-on">On</span>
                <span class="switch-button-tee-off">Off</span>
              </span>
            </label>
          </div>
        </div>
        <div class="invite-select">
          <InviteCaddie
            @removeInvitedCaddie="removeInvitedCaddie"
            :teetimeForCaddie="teetimeForCaddie"
            :isSelectAll="selectAll"
            :teetimeIdforCaddie="teetimeIdforCaddie"
            
            @assignedInvited="assignedInvitedStore"
            @updateSelectAll="handleUpdateSelectAll"
            @caddies-selected="handleSelectedCaddies" />
            <!-- :shotgunCaddie="shotgunCaddie" -->
        </div>
      </div>
      <div slot="footer" class="footer-caddie-tooltip">
        <span class="exit-caddie-tooltip" @click="openDialog">Exit</span>
        <span type="primary" class="save-caddie-tooltip" @click="assignInviteCaddies"> <img src="../../../assests/icons/caddie-message.svg" class="me-2" /> Save & Inform Caddies</span>
      </div>
    </el-dialog>
    <!--------- Caddie Exit Confirmation Dialog --------->
    <template>
      <el-dialog class="delete-dialog" title="Are you sure you would like to exit before saving?" :visible.sync="caddieConfirmation" width="32%" height="30%">
        <span class="me-4 goaltime-cancel" @click=";(caddieConfirmation = false), closeDialog()">Yes</span>
        <span class="me-4 goaltime-cancel" @click="caddieConfirmation = false">No</span>
      </el-dialog>
    </template>
  </div>
</template>

<script>
import AssignCaddie from './AssignCaddie.vue'
import InviteCaddie from './InviteCaddie.vue'

export default {
  props: {
    dialogVisible: Boolean,
    teetimeIdforCaddie: String,
    teetimeForCaddie: {
      type: Object,
      default: null,
    },
    // shotgunCaddie: {
    //   type: Boolean,
    //   default: false,
    // },
  },
  components: {
    AssignCaddie,
    InviteCaddie,
  },
  computed: {
    getteetimeForCaddie() {
      return this.teetimeForCaddie
    },
  },
  data() {
    return {
      caddieConfirmation: false,
      selectAll: false,
      invitedCaddies: {
        invited: [],
        inviteAll: false,
      },
      assignedCaddies: {
        assigned: [],
      },
    }
  },
  mounted() {},
  methods: {
    handleUpdatedSelectedItems(selectedItems, type) {
      const selectedIds = selectedItems.map((item) => item.value)
      this.assignedCaddies.assigned = selectedIds
      console.log('Extracted selectedIds:', selectedIds)
    },
    removeAssignedCaddie(data) {
      this.assignedCaddies.assigned = data
    },
    removeInvitedCaddie(data) {
      this.assignedCaddies.invited = data
    },
    assignedInvitedStore(data, type) {
      data.teetimeId = this.teetimeIdforCaddie
      this.CaddiesData = data
    },
    //--------------- Toggle the switch state --------------------
    toggleSelectAll() {
      this.selectAll = !this.selectAll
    },
    handleUpdateSelectAll(value) {
      this.selectAll = value
    },
    //---------------- EMITTED DATA FROM inviteCaddie ----------------------
    handleSelectedCaddies(data) {
      this.invitedCaddies = data
    },
    handleAssignedCaddies(data) {
      this.assignedCaddies = data
    },
    //--------------- Emit and close the dialog box --------------------
    closeDialog() {
      this.$emit('toggleDialog', false)
    },
    //---------------- ASSIGN/INVITE CADDIES --------------------------
    async assignInviteCaddies() {
      try {
        const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/caddietag/assignToTeetime/${this.teetimeIdforCaddie}`
        const payload = {
          assigned: this.assignedCaddies.assigned,
          invited: this.invitedCaddies.invited,
          inviteAll: this.selectAll,
        }
        const response = await this.$axios.patch(url, payload)
        this.$emit('assignedInvitedCaddies')
      } catch (error) {}
      this.closeDialog()
    },
    //---------------UPDATE TEETIME LIST--------------
    updateCaddiesInTeetime(payload) {
      let assignedInvited = {
        teetimeId: this.teetimeIdforCaddie,
        assigned: this.assignedCaddies,
        invited: this.invitedCaddies,
        inviteAll: payload.inviteAll,
      }
    },
    openDialog() {
      this.caddieConfirmation = true
    },
  },
}
</script>

<style scoped>
@media screen and (max-width: 991px) and (min-width: 350px) {
  ::v-deep .caddie-assign-dialog .el-dialog {
    width: 80% !important;
  }
}

::v-deep .caddie-assign-dialog .el-dialog {
  border-radius: 10px;
  background: #222;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.25);
  top: -50px;
}

::v-deep .caddie-assign-dialog .el-dialog .el-dialog__title {
  color: #fff;
  font-family: Barlow Condensed;
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  /* line-height: 15px; */
  text-transform: uppercase;
}

::v-deep .caddie-assign-dialog .el-dialog .el-dialog__header {
  padding: 30px 20px 10px;
  border-bottom: 0.5px solid #4a4a4a;
  margin: 0px 20px;
}

::v-deep .caddie-assign-dialog .el-dialog .el-dialog__body > .assign-body,
.caddie-assign-dialog .el-dialog .el-dialog__body > .invite-body {
  border-radius: 10px;
  background: #2c2b2b;
  box-shadow: 0px 8px 8px 0px rgba(0, 0, 0, 0.15);
}
::v-deep .caddie-assign-dialog .el-dialog__body {
  margin: 0px 20px !important;
  border-bottom: 1px solid #4a4a4a !important;
  padding: 30px 0px !important;
}
::v-deep .el-dialog__headerbtn .el-dialog__close {
  font-size: 32px;
  color: #adadad;
}

::v-deep .caddie-assign-dialog .el-dialog .el-dialog__body > .assign-body > .assign-header > p,
.caddie-assign-dialog .el-dialog .el-dialog__body > .invite-body > .invite-header > p {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  padding: 0px;
  margin: 0px;
  font-style: normal;
  font-weight: 600;
  line-height: 0px;
  text-transform: capitalize;
}

.invited-select-all {
  display: flex;
  align-items: center;
}

.invited-select-all > p {
  margin: 0px !important;
  padding-right: 15px !important;
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 10px;
  /* 71.429% */
  text-transform: capitalize;
}

::v-deep .caddie-assign-dialog .el-dialog .el-dialog__body > .assign-body > .assign-header,
.caddie-assign-dialog .el-dialog .el-dialog__body > .invite-body > .invite-header {
  border-bottom: 1px solid;
  margin-bottom: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0px;
}

.exit-caddie-tooltip {
  color: var(--Tag-Light-Gray, #adadad);
  font-family: Roboto;
  margin-right: 40px !important;
  cursor: pointer;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
}

.save-caddie-tooltip {
  color: var(--White, #fff);
  text-align: center;
  font-family: Roboto;
  font-size: 14px;
  cursor: pointer;
  font-style: normal;
  font-weight: 400;
  line-height: 140%;
  /* 19.6px */
  border-radius: 4px;
  background: var(--Tag-Green, #89bf40);
  padding: 4px 12px;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  display: flex;
}

.footer-caddie-tooltip {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

::v-deep .assign-caddie-option .el-input .el-input__inner {
  border-radius: 4px;
  background: #4a4a4a !important;
  color: #fff;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 148%;
}
::v-deep .assign-caddie-option .el-input .el-input__inner::placeholder {
  border-radius: 4px;
  background: #4a4a4a !important;
  color: #fff;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 148%;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  /* height: 25px; */
  margin-top: 0px !important;
  margin-bottom: 5px !important;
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
  top: 0px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  top: -20px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}

.switch input:checked + .slider {
  background-color: #89bf40;
}

.switch input:checked + .slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: '';
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 50px;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
}
</style>
