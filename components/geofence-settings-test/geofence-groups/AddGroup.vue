<template>
  <div>
    <!-- GeoFence Group info -->
    <div>
      <!-- {{ geofenceData }} -->
      <!-- {{ getLatestGoefence }} -->
      <div class="fence-border-loop" :style="'border-left: 5px solid' + borderColor">
        <el-row :gutter="10" class="alert-option-fence option-alert-fixed">
          <el-col :xs="24" :sm="24" :md="16" :lg="16" :xl="16">
            <span v-if="isSaved" class="fence-name">{{ properties.name }}</span>
            <el-input :id="createId()" placeholder="Geofence Name" v-model="properties.name" v-if="!isSaved"
              @keyup.enter.native="saveChanges" :disabled="!isEditing && isAddGeofence == false" />
          </el-col>
          <div class="flex-media-geofence">
            <el-col :xs="5" :sm="5" :md="5" :lg="5" :xl="5" class="text-end w-auto">
              <span v-if="itemId !== 1" class="pe-2 fence-edit tooltip-edit" @click="toggleEdit(group)"> {{ isEditing ? 'Cancel' : 'Edit' }} 
                <span v-show="!group?.isVisible" class="tooltiptext">Geofence group needs to be visible to edit</span>
              </span>
            </el-col>
            <div class="switch-fence-options">
              <el-col :xs="4" :sm="4" :md="5" :lg="5" :xl="5" class="me-3">
                <div class="flex-switch-fence">
                  <label class="switch">
                    <input id="checkbox" type="checkbox" :checked="properties.isActive" @change="updateGeofenceToggle()"
                      style="visibility: hidden" />
                    <span class="slider round text-center">
                      <span class="switch-button-tee-on">On</span>
                      <span class="switch-button-tee-off">Off</span>
                    </span>
                  </label>
                </div>
              </el-col>
              <el-col :xs="12" :sm="12" :md="2" :lg="2" :xl="2" class="text-end pe-3">
                <img src="~@/assests/icons/arrow-map-geofence.svg" alt="Open Gap Monitor"
                  :class="{ toggle_arrow: isHidden, 'arrow-not-rotated': !isHidden }" @click="toggleDiv"
                  class="gap-arrow" />
              </el-col>
            </div>
          </div>
        </el-row>
        <el-row :gutter="10" class="alert-option-fence edit-fence-option" :class="{ 'hidden-toggle-fence': isHidden }">
          <el-col :xs="24" :sm="24" :md="16" :lg="16" :xl="16" class="mt-2">
            <el-input type="textarea" v-model="properties.message" :autosize="{ minRows: 2, maxRows: 4 }"
              placeholder="Geofence Message..." :disabled="!isEditing && isAddGeofence == false" />
          </el-col>
          <div class="fence-text-save">
            <el-col :xs="24" :sm="24" :md="2" :lg="2" :xl="2" class="text-center">
              <img src="~@/assests/icons/delete-fence.svg" @click="setDeleteData" class="delete-fence-option" />
            </el-col>
            <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="6" class="text-end">
              <el-button v-if="isEditing" class="save-fence-tooltip border-none" @click="setUpdateData(), toggleDiv()"
                :disabled="isButtonDisabledDuringEdit"> Update </el-button>
              <el-button v-if="itemId === 1" class="save-fence-tooltip border-none" @click="saveChanges(), toggleDiv()"
                :class="buttonClass" :disabled="isButtonDisabled">
                <img src="~@/assests/icons/save-changes.svg" class="save-button-icon pe-2" />
                Save
              </el-button>

            </el-col>
          </div>
        </el-row>
      </div>
    </div>
    <!--------- DELETE Confirmation Dialog --------->
    <el-dialog class="delete-dialog" title="Delete Geofence" :visible="deleteConfirmation" width="40%" height="30%"
      :modal-append-to-body="false">
      <span class="delete-text">Are you sure you want to delete this Geofence?</span>
      <span slot="footer" class="dialog-footer">
        <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
          <el-button @click="deleteItem" class="goaltime-delete">
            <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon" />
            Delete
          </el-button>
          <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { cloneDeep } from 'lodash-es'
import { mapActions, mapGetters } from 'vuex'
export default {
  props: {
    isAddGeofence: {
      type: Boolean,
      required: true
    },
    itemId: {
      default: null,
    },
    group: {
      default: null,
    },
    groupId: {
      default: null,
    },
    groupStatus: {
      default: null,
    },
    geofenceData: {
      default: null,
    },
    borderColor: {
      default: null,
    },
    polygonComplete: {
      type: String,
      default: null
    }
  },
  watch: {
    geofenceData: {
      handler(newVal, oldVal) {
        this.setGeofenceData(newVal)
      },
    },
    groupStatus: {
      handler(newVal) {
        const status = newVal;
        if (this.groupId === this.getGroupStatus.id) {
          this.properties.isActive = status;
        }
      },
      immediate: true,
    },
  },
  computed: {
    ...mapGetters('geofence', ['getEditGeofence', 'getLatestGoefence', 'getGroupColor', 'getLatestGoefenceId', 'getGroupStatus']),

    isButtonDisabled() {
      return this.properties.name === '' || !this.polygonComplete
    },
    isButtonDisabledDuringEdit() {
      return this.properties.name === ''
    },
    buttonClass() {
      return {
        'save-fence-tooltip': !this.isButtonDisabled,
        'disable-save-button': this.isButtonDisabled,
      }
    },
  },
  data() {
    return {
      isHidden: true,
      isSaved: false,
      isEditing: false,
      editableGeofenceBox: null,
      deleteConfirmation: false,
      originalProperties: null,
      properties: {
        name: '',
        message: '',
        isActive: true,
      },
    }
  },
  mounted() {
    this.setGeofenceData()
    if (this.itemId === 1) {
      this.isHidden = false
    }
  },
  methods: {
    ...mapActions('geofence', ['getLatestGeofence']),
    //------------SAVE GEOFENCE PROPERTIES--------------
    saveChanges() {
      this.isSaved = true
      this.isEditing = false
      // this.$store.dispatch('geofence/setIsAddGeofence', false)
      this.$store.dispatch('geofence/setProperties', cloneDeep(this.properties))
      this.$store.dispatch('geofence/setGeofenceEdit', null)
      this.$emit('geofenceSaved')
    },
    //-------------EDIT GEOFENCE-------------------------
    editChanges() {

      this.isEditing = true
      this.toggleDiv()
      this.isSaved = false
      this.originalProperties = cloneDeep(this.properties)
      let geofenceId = this.geofenceData ? this.geofenceData?.id : ''
      let ID = 'nameInput' + geofenceId
      var inputElement = document.getElementById(ID)
      if (inputElement) {
        inputElement.focus()
        this.$store.dispatch('geofence/setGeofenceEdit', this.geofenceData?.id)
      }
      this.isHidden = false
      this.$emit('initiateEdit', geofenceId)
    },
    cancelEdit() {
      this.$store.dispatch('geofence/editCancel', 'cancel-edit')
      this.isEditing = false
      this.properties = cloneDeep(this.originalProperties)
    },
    toggleEdit(group) {
      if (group && !group.isVisible) {
        return
      }
      if (this.isEditing || this.itemId === 1) {
        this.cancelEdit()
      } else {
        this.$store.dispatch('geofence/editCancel', null)
        this.editChanges()
      }
    },
    //------------SET UPDATE DATA---------------------
    setUpdateData() {
      this.$store.dispatch('geofence/setUpdatedProperties', cloneDeep(this.properties))
      let geofenceId = this.geofenceData ? this.geofenceData.id : ''
      this.isEditing = false
      this.$emit('geofenceEdit', geofenceId)
    },
    //----------UPDATE GOEFENCE TOGGLE----------------
    async updateGeofenceToggle() {
      this.properties.isActive = !this.properties.isActive
      let id = this.geofenceData ? this.geofenceData.id : null
      if (id == null) {
        return
      }
      this.properties.id = this.geofenceData ? this.geofenceData.id : null
      let status = this.properties.isActive
      try {
        await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/` + status + `/` + id + ``)
        this.$store.dispatch('geofence/setUpdatedProperties', cloneDeep(this.properties))
        this.$vToastify.success('Status Updated')
      } catch (err) { 
        this.$vToastify.error('Failed to update status')
      }
    },
    //-----------DELETE GEOFENCE-----------------------
    async deleteGeofence(id) {
      id = id || this.getLatestGoefence
      try {
        let response = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/${id}`)
        this.deleteConfirmation = false
        this.$vToastify.success(response.message)
      } catch (err) {
        this.$vToastify.error(response.message)
      }
    },
    //-------------TOGGLE GEOFENCE/ MESSAGE-----------------
    async toggleDiv() {
      this.isHidden = !this.isHidden
      let id = this.geofenceData ? this.geofenceData.id : null
      if (!this.isHidden && id != null) {
        try {
          let res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/` + id + ``)
          this.properties.message = res.message
          this.editableGeofenceBox = id
        } catch (err) { }
      }
    },
    //-----------SETTING GEOFENCE DATA-----------------
    setGeofenceData() {
      this.properties.name = this.geofenceData ? this.geofenceData.name : ''
      this.properties.isActive = this.geofenceData ? this.geofenceData.isActive : true
    },
    //------------TOGGLE GEOFENCE------------------------
    ativeGeofence() {
      this.properties.isActive = !this.properties.isActive
    },
    //-------------DELETE RECORD SELECTION--------------
    setDeleteData() {
      this.deleteConfirmation = true
      // this.$emit('deleteGeofenceBox')
    },
    createId() {
      let id = this.geofenceData ? this.geofenceData.id : ''
      return 'nameInput' + id
    },
    deleteItem() {
      if (this.geofenceData != null) {
        // return
        this.$emit('delete', this.geofenceData.id)
        this.deleteGeofence(this.geofenceData.id)
      } else {
        this.$emit('delete')
        // this.deleteGeofence()
      }
    },
  },
}
</script>

<style scoped>
::v-deep .el-textarea__inner {
  border-radius: 4px;
  background: #4a4a4a;
  color: #fff;
  border: none !important;
}

::v-deep .el-textarea__inner:focus {
  border: 1px solid#89bf40 !important;
}

.disable-save-button {
  border-radius: 4px;
  background: #6d6d6d !important;
}

.disable-save-button:hover {
  border-radius: 4px;
  background: #6d6d6d !important;
}

.hidden-toggle-fence {
  display: none !important;
}

/* Switch Css */
.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  height: 25px;
  color: #ffff;
}

::v-deep .el-textarea.is-disabled .el-textarea__inner {
  background: #4a4a4a !important;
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
  top: -1px !important;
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
  content: '';
  height: 20px;
  width: 20px;
  left: -1px;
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
/* Tooltip container */
.tooltip-edit {
  position: relative;
  display: inline-block;
  cursor: pointer;
}

/* Tooltip text */
.tooltiptext {
  visibility: hidden;
  width: 300px;
  background-color: #606266;
  color: #ffffff;
  text-align: center;
  padding: 5px 0;
  border-radius: 6px;
  position: absolute;
  z-index: 1;
  bottom: 25px;
  left: -15px; /* Ensure tooltip is displayed above content */
}
/* Creating the Bottom Arrow */
.tooltiptext::after {
  content: "";
  position: absolute;
  top: 100%; /* At the bottom of the tooltip */
  left: 8%;
  margin-left: -5px;
  border-width: 5px;
  border-style: solid;
  border-color: #606266 transparent transparent transparent;
}

/* Show the tooltip text on hover */
.tooltip-edit:hover .tooltiptext {
  visibility: visible;
}
</style>
