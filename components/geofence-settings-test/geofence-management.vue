<template>
  <div class="main-geofence-management" :class="{ 'not-display-fence': hideFence }">
    <div class="geofence-manage">
      <div class="fence-header">
        <div class="fence-head">
          <h3>GEOFENCE MANAGEMENT</h3>
        </div>
        <el-divider></el-divider>
      </div>
      <div class="fence-group-main">
        <!-- START GROUP LIST -->
        <!-- <p style="color: whitesmoke;">{{ allGeofenceGroups }}</p>  -->
        <p class="title-groups" v-if="allGeofenceGroups.length > 0">Geofence Groups</p>
         <div v-if="fetchAllGeofenceGroups" class="text-center">
          <WhiteLoaderIcon />
        </div>
        <template  v-for="group in allGeofenceGroups">
          <div v-if="!fetchAllGeofenceGroups" class="background-geofence" :id="group.id" :key="group.id">
            <div class="flex-geofence">
              <div class="flex-geofence-starter">
                <span class="group-color" :style="'background-color: ' + group.color"/>
                <div class="geofence-group-name ps-2">
                  <span>
                    {{ splitGroupName(group.name ? group.name : 'Geofence Group Name')[0] }}
                  </span>
                  <br v-if="splitGroupName(group.name ? group.name : 'Geofence Group Name')[1]" />
                  <span v-if="splitGroupName(group.name ? group.name : 'Geofence Group Name')[1]">
                    {{ splitGroupName(group.name ? group.name : 'Geofence Group Name')[1] }}
                  </span>
                </div>
              </div>
              <div class="fence-group-check">
                <div class="fence-group-actions">
                  <div class="action-separator" v-if="group.playingGroupType"></div>
                  <span class="device-type-wrapper" v-if="group.playingGroupType">
                    <span class="device-type-indicator">{{ group.playingGroupType }}</span>
                    <div class="action-separator"></div>
                  </span>
                  <div class="show-hide" :style="'cursor: pointer;'">
                    <div v-if="group.isVisible" class="d-flex align-items-center" @click="updateVisibleGroup(group.id, false)">
                      <span>Show/Hide</span>
                      <span class="px-2">
                        <img src="~@/assests/icons/eye-button.svg" />
                      </span>
                    </div>
                    <div v-else class="d-flex align-items-center" @click="updateVisibleGroup(group.id, true)">
                      <span>Show/Hide</span>
                      <span class="px-2">
                        <img src="~@/assests/icons/eye-button-crossed.svg" />
                      </span>
                    </div>
                  </div>
                </div>
                <label class="active-group-box px-2">
                  <span v-if="group.isActive" class="text-center active-group active-status">Active</span>
                  <span v-else class="text-center active-group inactive-status">Inactive</span>
                </label>
                <p class="text-fence-edit" @click="editGroup(group.id)">Settings</p>
                <img src="~@/assests/icons/arrow-map-geofence.svg" @click="toggleDiv(group.id)" alt="Open Gap Monitor"
                  :class="{ toggle_arrow: showGroupId != group.id, 'arrow-not-rotated': showGroupId == group.id }"
                  style="cursor: pointer" class="gap-arrow" />
              </div>
            </div>
            <div v-if="showGroupId == group.id" :class="{ hidden: isHidden }" class="arrow-border">
              <span class="geofence-text-group" v-if="toggleSwitch"
                :class="{ 'class-for-true': hasData, 'class-for-false': !hasData }"> Geofences: </span>
              <div v-if="addGeofenceId == group.id || groupAndGeofences">
                <!-- Geofence List -->
                <p class="title-groups mt-3" v-if="groupAndGeofences.geofences">Group Geofences</p>
                <div v-if="loadingGroupData" class="text-center">
                  <WhiteLoaderIcon />
                </div>
                <template v-else>
                  <div v-for="(item) in groupAndGeofences.geofences" :key="item.id">
                    <AddGroup class="show-fence" :isAddGeofence="isAddGeofence" @geofenceSaved="geofenceSaved" @geofenceEdit="geofenceEdit"
                      @initiateEdit="initiateEdit" @geofenceDeleted="geofenceDeleted" @cancelEdit="cancelEdit"
                      :itemId="item.id" :geofenceData="item" :group="group" :groupId="group.id" :groupStatus="getGroupStatus.status" :borderColor="group.color" :polygonComplete="polygonComplete"
                      @delete="deleteComponent" />
                  </div>
                  <div 
                    class="no-geofences-in-group" 
                    v-if="groupAndGeofences?.geofences?.length == 0 && !isAddGeofence && !loadingGroupData"
                  >
                    No Geofences in this group
                  </div>
                </template>

                <!-- Add New Geofence -->
                <div v-if="isAddGeofence">
                  <AddGroup class="show-fence" :itemId="1" @geofenceSaved="geofenceSaved" @geofenceDeleted="geofenceDeleted"
                    @delete="deleteComponent" @deleteGeofenceBox="deleteGeofenceBox" :color="group.color"
                    :isAddGeofence="isAddGeofence" :polygonComplete="polygonComplete" :borderColor="group.color" />
                </div>
              </div>
              <br />
              <div class="add-fence" @click="addComponent(group.id)" :class="[!isCreateGeofecnce ? 'disable-div' : '']">
                + Add
                Geofence </div>
              <div class="exit-fence group-footer">
                <span class="cancel-fence-tooltip border-none text-white" @click="deleteIntimation(group.id)">
                  <img src="~@/assests/icons/delete-icon.svg" class="save-button-icon mb-1 pe-2" />
                  Delete Group
                </span>
              </div>
            </div>
          </div>
        </template>
        <!-- END GROUP LIST -->
        <div class="fence-text mt-2">
          <p v-if="allGeofenceGroups.length == 0 && isAddGroup == false && !fetchAllGeofenceGroups">You currently don’t have any geofence groups
            added</p>

          <div v-if="!fetchAllGeofenceGroups" class="text-end button-fence mt-2">
            <el-button @click="addGroup" type="success" class="button-template-input-geofence"
              :disabled="isAddButtonDisabled"
              :style="{ backgroundColor: isAddButtonDisabled ? '#4A4A4A !important' : '' }">
              <img src="~@/assests/icons/add.png" alt="" class="add-icon-template" /> Add Geofence Group</el-button>
          </div>
        </div>
      </div>
      <br />
      <div class="add-fence" v-if="(showDivToShow, hideGroupFence)"> + Add Geofence Group </div>
      <!--------- DELETE Confirmation Dialog --------->
      <el-dialog class="delete-dialog" title="Delete Geofence Group" @close="deleteConfirmation = false" :visible="deleteConfirmation" width="40%"
        height="30%" :modal-append-to-body="false">
        <span class="delete-text">Are you sure you want to delete this geofence group?</span>
        <span slot="footer" class="dialog-footer">
          <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
            <el-button @click="deleteGroup" class="goaltime-delete" :disabled="isDeleting">
              <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon" />
              Delete
            </el-button>
            <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
          </div>
        </span>
      </el-dialog>

        <GeofenceGroupModal 
          @close="closeGeofenceModal()" 
          @removeGroup="removeGroup"
          @newGroupAdded="fetchGeofencePolygonData()"
          :dialogVisible="editGroupId !== null" 
          :groupToEdit="groupToEdit" 
          :groupAndGeofences="groupAndGeofences"
          :loadingGroupData="loadingGroupData"
        />
     
    </div>
  </div>
</template>

<script>
import ColorPicker from '@/components/geofence-settings-test/geofence-groups/ColorPicker.vue'
import AddGroup from '@/components/geofence-settings-test/geofence-groups/AddGroup.vue'
import '@/assests/css/geofence.css'
import '@/assests/css/variablegoaltimes.css'
import { mapGetters } from 'vuex'
import GeofenceGroupModal from './geofence-group-modal.vue'
import WhiteLoaderIcon from "@/components/svgs/WhiteLoaderIcon.vue";

export default {

  components: {
    ColorPicker,
    AddGroup,
    GeofenceGroupModal,
    WhiteLoaderIcon
  },

  props: {
    isCreateGeofecnce: {
      type: Boolean,
      default: true
    },
    polygonCompleted: {
      type: String,
      default: null
    },
    latestGeofenceId: {
      type: String,
      default: null
    },
    geofenceclicked: {
      type: Object,
      default: null
    }
  },
  watch: {
    getProperties: {
      handler(newValue) {
        this.saveNewGeofence(newValue)
      },
    },
    getCoordinates: {
      handler(newValue) {
        this.saveCoordinates(newValue)
      },
    },
    polygonCompleted: {
      handler(newValue) {
        this.polygonComplete = newValue
      }
    },
    geofenceclicked: {
      handler(newValue) {
        if (newValue?.groupId && this.showGroupId !== newValue.groupId) {
          this.toggleDiv(newValue.groupId)
          const element = document.getElementById(newValue.groupId)          
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' })
          }
        }
      }
    },
    getLatestGoefenceId: {
      handler(newValue) {
        this.groupAndGeofences.geofences.forEach((item) => {
          if (item.id == null) {
            item.id = newValue
          }
        })
      },
    },

  },
  data() {
    return {
      showGeofenceModal: false,
      fetchAllGeofenceGroups: false,
      loadingGroupData: false,
      polygonComplete: null,
      deleteConfirmation: false,
      groupIdToDelete: null,
      geoFenceGroupName: '',
      activeTimePreset: [],
      groupToggle: false,
      isAddGroup: false,
      isAddGeofence: false,
      isDeleting: false,
      addGeofenceId: '',
      showGroupId: null,
      editingGroupId: '',
      groupAndGeofences: {},
      allGeofenceGroups: [],
      isSelectDisabled: true,
      geoFenceGroup: {
        id: 1,
        isVisible: true,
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
      newGofence: {
        geometry: {
          type: 'Polygon',
          coordinates: [],
        },
        group: '',
        properties: {},
      },
      showDivToShow: false,
      hideGroupFence: false,
      showDivToHide: true,
      dialogVisible: false,
      isClassAdded: false,
      toggleSwitch: false,
      hideFence: false,
      componentList: [],
      editGroupId: null,
      text: 'Geofence Group Name',
      inputValue: '',
      nextItemId: 0,
      iconSrc: require('@/assests/icons/eye-closed.svg'),
      iconToggle: false,
      isHidden: false,
      geofenceIds: [],
      isDisabled: false,
      divStatusCheck: []
    }
  },
  computed: {
    ...mapGetters('geofence', ['getProperties', 'getCoordinates', 'getLatestGoefence', 'getGroupColor', 'getLatestGoefenceId', 'getGroupStatus']),
    iconSrcBasedOnVisibility() {
      return this.groupAndGeofences.twoWayVisible
        ? require('@/assests/icons/geofence-eye.svg')
        : require('@/assests/icons/eye-closed.svg');
    },
    isAddButtonDisabled() {
      return this.isDisabled
    },
    groupToEdit() {

      if (this.editGroupId !== 1) {
        return this.allGeofenceGroups.find(group => group.id === this.editGroupId);
      } else {
        return this.geoFenceGroup
      }
      
    },
    hasData() {
      return this.componentList.length > 0
    },
    groupAndGeofencesData() {
      return Object.entries(this.groupAndGeofences).length > 0 ? (this.groupAndGeofences.geofences.length > 0 ? this.groupAndGeofences.geofences : null) : null
    },
  },
  mounted() {
    this.getAllGeofenceGroups()
    this.getHardwareSettings()
  },
  methods: {
    appendNewGeofence() {
      const properties = this.getProperties
      const freshGeofenceId = this.getLatestGoefenceId
      const newGeofence = {
        id: freshGeofenceId,
        name: properties.name,
        isActive: properties.isActive
      }
      this.groupAndGeofences.geofences.push(newGeofence)
      this.isAddGeofence = false
    },
    async updateVisibleGroup(groupId, isVisible) {
      try {
        const res = await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/${isVisible}/${groupId}`);
        this.$vToastify.success(res.message);

        const group = this.allGeofenceGroups.find(g => g.id === groupId);
        if (group) {
          group.isVisible = isVisible;
        }

        if (groupId !== 1) {
          this.$store.dispatch('geofence/updateGroupVisibleStatus', { status: isVisible, id: groupId });
          this.groupToggle = !this.groupToggle;
          this.$emit('groupToggeled', this.groupToggle);
        }
      } catch (err) {
        this.$vToastify.error('Failed to update group visibility');
      }
    },
    //------------GEOFENCE GROUPS-------------
    fetchGeofencePolygonData() {
      this.$emit('fetchGeofencePolygonData')
      this.getAllGeofenceGroups()
    },
    async getAllGeofenceGroups() {
      try {
        this.fetchAllGeofenceGroups = true
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups`)
        this.$store.dispatch('geofence/setGeofenceGroups', res);
        this.allGeofenceGroups = JSON.parse(JSON.stringify(res))
        this.fetchAllGeofenceGroups = false
      } catch (err) {
        this.fetchAllGeofenceGroups = true
        console.error('Error fetching geofence groups:', err);
       }
    },
    //------------GEOFENCE PROPERTIES-------------
    async getHardwareSettings() {
      try {
        const hardwareSettings = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/additionalHardwareSettings`)
        this.$store.dispatch('geofence/updateHardwareSettings', hardwareSettings);
      } catch (err) { }
    },
    saveNewGeofence(data) {
      this.newGofence.properties = data
    },
    //------------GEOFENCE COORDINATES-------------
    saveCoordinates(data) {
      this.newGofence.geometry.coordinates = data
    },
    //-------------ADD GEOFENCE GROUP-----------------
    addGroup() {
      this.isDisabled = true
      this.isAddGroup = true
      this.showGroupId = 1
      this.editGroupId = 1
    },
    //------------ADD GEOFENCE------------------------
    addComponent(groupId) {
      // return
      // this.updateFlag = ''
      this.addGeofenceId = groupId
      let color = this.geofenceColor(groupId)
      this.$store.dispatch('geofence/setGeofenceColor', color)
      this.isAddGeofence = true
      this.$store.dispatch('geofence/setGroupId', groupId)
      this.$store.dispatch('geofence/setIsAddGeofence', true)
      this.$emit('drawPolygon', color)
      this.$emit('updateDrawFlag', false)
    },
    deleteGeofenceBox(){
      this.isAddGeofence = false
    },
    //----------GEOFENCE COLOR------------
    geofenceColor(groupId) {
      let color = ''
      this.allGeofenceGroups.map((item) => {
        if (item.id == groupId) {
          color = item.color
        }
      })
      return color
    },
    geofenceSaved(hide) {
      this.$emit('geofenceSaved', hide)
    },
    initiateEdit(id) {
      this.$emit('initiateEdit', id)
    },
    cancelEdit(id) {
      this.$emit('cancelEdit', id)
      this.isSelectDisabled = true
      this.editGroupId = null
    },
    geofenceEdit(id) {
      // this.editGroupId = null
      // this.editGroupId = group.id
      this.$emit('geofenceEdit', id, this.editingGroupId)
    },
    geofenceDeleted(id) {
      // alert('geofenceDeleted')

      this.$emit('geofenceDeleted', id)
    },
    onColorChange(color) {
      this.geoFenceGroup.color = color
      this.$store.dispatch('geofence/setGroupColor', color)
    },


    openDialog() {
      this.dialogVisible = true
    },
    closeDialog() {
      this.dialogVisible = false
    },
    changeIconEye() {
      this.iconToggle = !this.iconToggle
      this.geoFenceGroup.twoWayVisible = this.iconToggle
      this.iconSrc = this.iconToggle ? require('@/assests/icons/geofence-eye.svg') : require('@/assests/icons/eye-closed.svg')
      this.groupAndGeofences.twoWayVisible = !this.groupAndGeofences.twoWayVisible;

    },
    saveText() {
      if (this.inputValue.trim() !== '') {
        this.text = this.inputValue
        // this.editMode = false
      }
    },
    
    closeGeofenceModal () {
      this.editGroupId = null
      this.isAddGroup = false
      this.isDisabled = false
      this.removeNewGroup()
    },
    async editGroup(groupId) {
      this.isSelectDisabled = false
      if (this.editGroupId !== groupId) {
        this.editGroupId = groupId
        if (this.showGroupId !== groupId) {
          this.toggleDiv(groupId)
        } else {
          let color = this.geofenceColor(groupId)
          this.$store.dispatch('geofence/setGeofenceColor', color)
          this.fetchGeofenceGroupData(groupId)
        }
      } else {
        this.editGroupId = null
      }
    },

    async fetchGeofenceGroupData (id) {
      this.loadingGroupData = true
        try {
          this.groupAndGeofences = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/` + id + ``)
          this.geofenceIds = this.groupAndGeofences.geofences.map(geofence => geofence.id)
          this.loadingGroupData = false
        } catch (err) {
          this.loadingGroupData = false
          this.$vToastify.error('Failed to load group data')
         }
    },
    //-----------------GET GROUP AND GEOFENCE---------------------
    async toggleDiv(id) {
      this.divStatusCheck.push(id)
      this.editingGroupId = id
      let color = this.geofenceColor(id)
      this.$store.dispatch('geofence/setGeofenceColor', color)
      if (id == this.showGroupId) {
        this.showGroupId = null
      } else {
        this.showGroupId = id
        if (id == 1) {
          return
        }
        this.fetchGeofenceGroupData(id)
      }
    },
    //------------------UPDATE GROUP TOGGLE-----------------
    async updateGroupToggle(id) {
      let checkbox = document.getElementById('group' + id)
      let status = checkbox.checked
      try {
        const res = await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/` + status + `/` + id + ``)
        var text = res.message
        this.$vToastify.success(text)
        if (id !== 1) {
          this.$store.dispatch('geofence/updateGroupStatus', { status, id })
          this.groupToggle = !this.groupToggle
          this.$emit('groupToggeled', this.groupToggle)
        }
        
      } catch (err) { }
    },
    //-----------------DELETE GEOFENCE GROUP---------------
    deleteIntimation(groupId) {
      this.groupIdToDelete = groupId
      this.deleteConfirmation = true
    },
    async deleteGroup() {
      this.isDeleting = true
      this.deleteConfirmation = false
      const id = this.groupIdToDelete
      if (id == 1) {
        this.removeNewGroup()
        this.editGroupId = null
        this.isDisabled = false
        return
      }
      this.$emit('geofenceIds', this.geofenceIds)
      try {
        const res = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/` + id + ``)
        var text = res.message
        this.$vToastify.success(text)
        this.isDisabled = false
        this.removeGroup(id)
        this.groupIdToDelete = null
        this.isDeleting = false
      } catch (err) { 
        this.isDeleting = false
      }
    },
    //-----------------REMOVE NEW GROUP FROM LIST-----------------
    removeNewGroup() {
      this.isAddGroup = false
      this.geoFenceGroup = {
        id: 1,
        isVisible: true,
        name: "",
        color: "#89BF40",
        playingGroupType: "",
        presetName: null,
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
      }
    },
    //-----------------REMOVE GROUP FROM LIST-----------------
    removeGroup(groupId) {
      this.allGeofenceGroups.map((item, index) => {
        if (item.id == groupId) {
          this.allGeofenceGroups.splice(index, 1)
        }
      })
      this.$emit('deleteGeofenceGroup', groupId)
    },
    hideFenceToggle() {
      this.hideFence = true
    },
    //---------------REMOVE GEOFENCE-----------------
    deleteComponent(itemId) {
      // this.groupAndGeofences.geofences.forEach((item, index) => {
      //   if (item.id == null) {
      //     item.id = this.getLatestGoefenceId
      //   }
      // })
      // return
      if (itemId == null || itemId == undefined) {
        // this.isAddGeofence = false
        this.addGeofenceId = ''
        this.$emit('deleteGeofence', itemId)
      } else {
        const indexToRemove = this.groupAndGeofences.geofences.findIndex((item) => item.id === itemId)
        if (indexToRemove !== -1) {
          this.groupAndGeofences.geofences.splice(indexToRemove, 1)
          this.$emit('deleteGeofence', itemId)
        }
      }

      this.$emit('updateDrawFlag', true)
      this.isAddGeofence = false
    },
    splitGroupName(name) {
      if (!name) return ['', ''];
      const words = name.split(' ');
      const firstLine = words.slice(0, 3).join(' ');
      const secondLine = words.slice(3).join(' ');
      return [firstLine, secondLine];
    },
  },
  
}
</script>

<style scoped>
.cancel-edit {
  padding-right: 20px;
}

.title-groups {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 10px;
  text-transform: capitalize;
  margin-left: 5px;
}

.disabled {
  pointer-events: none;
  /* opacity: 0.5;  */
}

.main-geofence-management {
  position: relative;
  padding-left: 10px;
  padding-top: 85px;
  width: 650px;
  height: min-content;
  margin-bottom: 50px;
  z-index: 1000
}

.main-geofence-management .geofence-manage {
  border-radius: 10px;
  background: #222;
  padding: 20px 20px;
  box-shadow: 0px 5px 5px 0px rgba(0, 0, 0, 0.25);
}

.main-geofence-management .el-divider--horizontal {
  margin: 10px 0 !important;
  background-color: #4a4a4a !important;
}

.main-geofence-management .geofence-manage .fence-header .fence-head {
  display: flex !important;
  justify-content: space-between;
  align-items: center;
}

.class-for-false {
  display: none !important;
}

.class-for-true {
  display: block !important;
}

.main-geofence-management .geofence-manage .fence-header .fence-head>h3 {
  color: #fff;
  font-family: Barlow Condensed;
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: 15px;
  /* 62.5% */
  text-transform: uppercase;
}

.main-geofence-management .geofence-manage .fence-text>p {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 10px;
  /* 71.429% */
}

.main-geofence-management .button-template-input-geofence {
  margin: 0px !important;
  /* padding: unset !important; */
}

.button-template-input-geofence {
  padding: 5px 10px !important;
  font-size: 14px !important;
  font-weight: 400;
  border: none !important;
}

::v-deep .button-template-input-geofence>span {
  height: 30px !important;
  font-size: 14px !important;
  font-weight: 400;
  padding: 0px !important;
  display: flex !important;
  align-items: center !important;
  border: none !important;
}

.button-template-input-geofence span:hover {
  height: 30px !important;
  font-size: 14px !important;
  padding: 0px !important;

  font-weight: 400;
  border: none !important;
}

.hidden {
  display: none;
}

.show-fence-group {
  display: none;
}

.gap-close-fence {
  cursor: pointer;
}


.no-geofences-in-group {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 800;
  line-height: 10px;
  padding: 10px;
  margin: 0 5px;
  border: 1px solid #fff;
  text-align: center;
}

::v-deep .title-text .el-select {
  width: -webkit-fill-available !important;
  height: 36px !important;
}

::v-deep .select-value-geofence .el-input--prefix .el-input__inner::placeholder {
  color: #a4a4a4;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 10px;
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

.disable-div {
  pointer-events: none;
  /* background-color: #4a4a4a; */
  color: #4a4a4a;
}

.group-color {
  width: 5px;
  height: 35px;
  margin: 4px;
  border-radius: 5px;
}

.show-hide { 
  gap: 6px;
  display: flex;
  align-items: center;
  color: #fff;
  font-size: 14px;
}

.active-group {
  color: #fff;
  border-radius: 12px;
  padding: 2px 14px;
  font-size: 13px;
  display: inline-block;
  width: 80px;
  text-align: center;
}

.active-status {
  background: #89bf40;
}

.inactive-status {
  background: #e93939; 
}

.fence-group-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* Device type styles */
.device-type-wrapper {
  display: flex;
  align-items: center;
  margin-right: -2px;
}

.device-type-indicator {
  color: #fff;
  font-size: 14px;
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0 0 0 2px;
  white-space: nowrap;
  text-align: left;
  min-width: 100px;
}

.action-separator {
  height: 16px;
  width: 1px;
  background-color: #4a4a4a;
  margin: 0 2px;
}

.geofence-group-name {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  word-break: break-word;
  max-height: 2.8em; 
  font-weight: 600;
  color: #fff;
  line-height: 1.4;
}
</style>