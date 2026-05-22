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
        <template v-for="group in allGeofenceGroups">
          <div class="background-geofence" :id="group.id">
            <div class="flex-geofence">
              <div class="flex-geofence-starter">
                <ColorPicker :id="group.id" :key="group.id" @onColorChange="onColorChange"
                  :selectedColor="group.color" />
                <form @submit.prevent="saveText" v-if="editGroupId == group.id">
                  <el-input v-model="group.name" :id="group.id" autofocus ref="inputSection" @blur="saveText"
                    class="geofence-text-input"></el-input>
                </form>
                <h2 class="geofence-text-name ps-2" @click="editGroupId = group.id" v-else>{{ group.name ? group.name :
                  'Geofence Group Name' }} </h2>
              </div>
              <div class="fence-group-check">
                <p class="text-fence-edit" @click="editGroupId = group.id" v-if="editGroupId != group.id">Edit</p>
                <label class="switch me-3">
                  <input id="checkbox" type="checkbox" :checked="group.isActive" :id="'group' + group.id"
                    @change="updateGroupToggle(group.id)" class="ms-2" />
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>
                <!-- <div class="geofence-selected-preset" v-if="group.presetName != null">{{ group.presetName != null ? group.presetName : 'N/A' }}</div> -->


                <el-select :value="group.presetName"
                  @change="(selectedValue) => { selectPreset(selectedValue); changeSelected(selectedValue, group) }"
                  placeholder="Choose Preset" class="geofence-preset" v-if="groupPresets.length > 0">
                  <el-option v-for="item in groupPresets" :key="item.id" :label="item.name" :value="item.name">
                  </el-option>
                </el-select>
                <img src="~@/assests/icons/arrow-map-geofence.svg" @click="toggleDiv(group.id)" alt="Open Gap Monitor"
                  :class="{ toggle_arrow: showGroupId != group.id, 'arrow-not-rotated': showGroupId == group.id }"
                  style="cursor: pointer" class="gap-arrow" />
              </div>
            </div>
            <div v-if="showGroupId == group.id" :class="{ hidden: isHidden }" class="arrow-border">
              <el-row :gutter="10">
                <p class="group-text p-1 mb-2"> Group Settings: </p>
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                  <div class="title-text">
                    <el-select v-model="groupAndGeofences.alertType" placeholder="Alert Type"
                      class="select-value-geofence" filterable>
                      <template v-slot:prefix class="geofence-prefix">
                        <img src="../../assests/icons/geofence-bell.svg" alt="Icon" class="custom-icon" />
                      </template>
                      <el-option v-for="item in alertOptions" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                  <div class="title-text">
                    <el-select v-model="groupAndGeofences.playingGroupType" placeholder="Playing Group Type"
                      class="select-value-geofence">
                      <template v-slot:prefix class="geofence-prefix">
                        <img src="../../assests/icons/geofence-phone.svg" alt="Icon" class="custom-icon" />
                      </template>
                      <el-option v-for="item in playingGroup" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </div>
                </el-col>
                <div class="pt-5">
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <div class="title-text">
                      <el-button @click="openDialog" class="w-100 active-fence-dialog">
                        <img src="../../assests/icons/geofence-time.svg" alt="Icon" class="custom-icon" />
                        <p class="m-0"> Time Active</p>
                      </el-button>
                      <template v-if="dialogVisible">
                        <ActiveTime @saveAtiveTimeDays="saveAtiveTimeDays" :groupId="group.id"
                          :dialogVisible="dialogVisible" @close-dialog="closeDialog" />
                      </template>
                    </div>
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <div class="title-text toggle-eye-value" @click="changeIconEye">
                      <img :src="iconSrc" alt="Icon" class="ps-1" />
                      <p class="m-0 eye-icon-fence" v-if="groupAndGeofences.twoWayVisible">2Way Invisible</p>
                      <p class="m-0 eye-icon-fence" v-else>2Way Visible</p>
                    </div>
                  </el-col>
                </div>
              </el-row>
              <span class="geofence-text-group" v-if="toggleSwitch"
                :class="{ 'class-for-true': hasData, 'class-for-false': !hasData }"> Geofences: </span>
              <div v-if="addGeofenceId == group.id || groupAndGeofences">
                <div v-for="(item, index) in groupAndGeofences.geofences" :key="item.id">
                  <AddGroup class="show-fence" @geofenceSaved="geofenceSaved" :itemId="item.id" :geofenceData="item"
                    :borderColor="group.color" @delete="deleteComponent" />
                </div>
                <div v-if="isAddGeofence">
                  <AddGroup class="show-fence" @geofenceSaved="geofenceSaved" @delete="deleteComponent"
                    :color="group.color" />
                </div>
              </div>
              <br />
              <div class="add-fence" @click="addComponent(group.id)"> + Add Geofence </div>
              <div class="exit-fence group-footer">
                <span class="cancel-fence-tooltip border-none text-white" @click="deleteGroup(group.id)">
                  <img src="~@/assests/icons/delete-icon.svg" class="save-button-icon mb-1 pe-2" />
                  Delete Group
                </span>
                <el-button v-if="editGroupId == group.id" @click="updateGeofenceGroup(group)"
                  class="save-fence-tooltip border-none">
                  <img src="~@/assests/icons/save-changes.svg" class="save-button-icon pe-2" />
                  Update Group
                </el-button>
              </div>
            </div>
          </div>
        </template>
        <!-- END GROUP LIST -->
        <!-- START ADD NEW GROUP -->
        <template v-if="isAddGroup">
          <div class="background-geofence">
            <div class="flex-geofence">
              <div class="flex-geofence-starter">
                <ColorPicker @onColorChange="onColorChange" :selectedColor="yellow" />
                <form @submit.prevent="saveText" v-if="editGroupId == '1'">
                  <el-input v-model="geoFenceGroupName" autofocus ref="inputSection" @blur="saveText"
                    class="geofence-text-input"></el-input>
                </form>
                <h2 class="geofence-text-name ps-2" @click="editGroupId = '1'" v-else>Geofence Group Name</h2>
              </div>
              <div class="fence-group-check">
                <p class="text-fence-edit" @click="editGroupId = '1'" v-if="editGroupId != '1'">Edit</p>
                <label class="switch me-3">
                  <input id="checkbox" type="checkbox" :checked="geoFenceGroup.isActive" :id="1"
                    @change="updateGroupToggle(1)" class="ms-2" />
                  <span class="slider round text-center">
                    <span class="switch-button-tee-on">On</span>
                    <span class="switch-button-tee-off">Off</span>
                  </span>
                </label>

                <el-select v-model="presetValue" @change="selectPreset(presetValue, '1')" placeholder="Choose Preset"
                  class="geofence-preset">
                  <el-option v-for="item in groupPresets" :key="item.id" :label="item.name" :value="item.name">
                  </el-option>
                </el-select>
                <img src="~@/assests/icons/arrow-map-geofence.svg" @click="toggleDiv('1')" alt="Open Gap Monitor"
                  :class="{ toggle_arrow: isHidden, 'arrow-not-rotated': !isHidden }" style="cursor: pointer"
                  class="gap-arrow" />
              </div>
            </div>
            <div v-if="showGroupId == '1'" :class="{ hidden: isHidden }" class="arrow-border">
              <el-row :gutter="10">
                <p class="group-text p-1 mb-2"> Group Settings: </p>
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                  <div class="title-text">
                    <el-select v-model="geoFenceGroup.alertType" placeholder="Alert Type" class="select-value-geofence"
                      filterable>
                      <template v-slot:prefix class="geofence-prefix">
                        <img src="../../assests/icons/geofence-bell.svg" alt="Icon" class="custom-icon" />
                      </template>
                      <el-option v-for="item in alertOptions" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </div>
                </el-col>
                <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                  <div class="title-text">
                    <el-select v-model="geoFenceGroup.playingGroupType" placeholder="Playing Group Type"
                      class="select-value-geofence">
                      <template v-slot:prefix class="geofence-prefix">
                        <img src="../../assests/icons/geofence-phone.svg" alt="Icon" class="custom-icon" />
                      </template>
                      <el-option v-for="item in playingGroup" :key="item.value" :label="item.label" :value="item.value">
                      </el-option>
                    </el-select>
                  </div>
                </el-col>
                <div class="pt-5">
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <div class="title-text">
                      <el-button @click="openDialog" class="w-100 active-fence-dialog">
                        <img src="../../assests/icons/geofence-time.svg" alt="Icon" class="custom-icon" />
                        <p class="m-0"> Time Active</p>
                      </el-button>
                      <template v-if="dialogVisible">
                        <ActiveTime @saveAtiveTimeDays="saveAtiveTimeDays" :activeTimePreset="activeTimePreset"
                          :groupId="'1'" :dialogVisible="dialogVisible" @close-dialog="closeDialog" />
                      </template>
                    </div>
                  </el-col>
                  <el-col :xs="24" :sm="24" :md="12" :lg="12" :xl="12">
                    <div class="title-text toggle-eye-value" @click="changeIconEye">
                      <img :src="iconSrc" alt="Icon" class="ps-1" />
                      <p class="m-0 eye-icon-fence" v-if="groupAndGeofences.twoWayVisible">2Way Invisible</p>
                      <p class="m-0 eye-icon-fence" v-else>2Way Visible</p>
                    </div>
                  </el-col>
                </div>
              </el-row>
              <div class="exit-fence group-footer">
                <!-- <span class="cancel-fence-tooltip border-none text-white"  @click="deleteGroup(1)">
                  <img src="~@/assests/icons/delete-icon.svg" class="save-button-icon mb-1 pe-2" />
                  Delete Group
                </span> -->
                <el-button @click="saveGeofenceGroup()" class="save-fence-tooltip border-none">
                  <img src="~@/assests/icons/save-changes.svg" class="save-button-icon pe-2" />
                  Save Group
                </el-button>
              </div>
            </div>
          </div>
        </template>
        <!-- END ADD NEW GROUP -->
        <div class="fence-text mt-2">
          <p v-if="allGeofenceGroups.length == 0 && isAddGroup == false">You currently don’t have any geofence groups
            added</p>
          <div class="text-end button-fence mt-2">
            <el-button @click="addGroup" type="success" class="button-template-input-geofence"
              :disabled="isAddButtonDisabled"
              :style="{ backgroundColor: isAddButtonDisabled ? '#4A4A4A !important' : '' }">
              <img src="~@/assests/icons/add.png" alt="" class="add-icon-template" /> Add Geofence Group</el-button>
          </div>
        </div>
      </div>
      <br />
      <div class="add-fence" v-if="(showDivToShow, hideGroupFence)"> + Add Geofence Group </div>
    </div>
  </div>
</template>

<script>
import ColorPicker from '@/components/geofence-settings/geofence-groups/ColorPicker.vue'
import AddGroup from '@/components/geofence-settings/geofence-groups/AddGroup.vue'
import ActiveTime from '@/components/geofence-settings/geofence-groups/ActiveTime.vue'
import '@/assests/css/geofence.css'
import '@/assests/css/variablegoaltimes.css'
import { mapGetters } from 'vuex'
import { cloneDeep } from 'lodash-es'

export default {
  watch: {
    getProperties: {
      handler(newValue, oldValue) {
        this.saveNewGeofence(newValue)
      },
    },
    getCoordinates: {
      handler(newValue, oldValue) {
        this.saveCoordinates(newValue)
      },
    },
  },
  data() {
    return {
      geoFenceGroupName: '',
      activeTimePreset: null,
      groupPresets: '',
      groupToggle: false,
      isAddGroup: false,
      isAddGeofence: false,
      addGeofenceId: '',
      showGroupId: '',
      groupAndGeofences: [],
      allGeofenceGroups: '',
      isCreateGeofecnce: false,
      geoFenceGroup: {
        name: 'Geofence Group Name',
        playingGroupType: '', //Cart Onl0y/Walker Only/Both
        alertType: '', // Buzz / Notify / Buzz & Notify
        twoWayVisible: true, // false,
        activeTimeDays: [],
        isActive: true,
        color: '',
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
      editGroupId: '',
      text: 'Geofence Group Name',
      inputValue: '',
      nextItemId: 0,
      iconSrc: require('@/assests/icons/geofence-eye.svg'),
      iconToggle: false,
      isHidden: false,
      value: '',
      value2: '',
      editingGroupId: '',
      presetValue: '',
      alertOptions: [
        {
          value: 'Subtle Player Alert',
          label: 'Subtle Player Alert',
        },
        {
          value: 'Audible Player Alert',
          label: 'Audible Player Alert',
        },
        {
          value: 'Notify Operator',
          label: 'Notify Operator',
        },
        {
          value: 'Subtle Player Alert & Notify Operator',
          label: 'Subtle Player Alert & Notify Operator',
        },
        {
          value: 'Audible Player Alert & Notify Operator',
          label: 'Audible Player Alert & Notify Operator',
        },
      ],
      playingGroup: [
        {
          value: 'Cart Only',
          label: 'Cart Only',
        },
        {
          value: 'Walker Only',
          label: 'Walker Only',
        },
        {
          value: 'Cart & Walker',
          label: 'Cart & Walker',
        },
      ],
      presetGroup: [
        {
          value: 'Greenkeeper',
          label: 'Greenkeeper',
        },
        {
          value: 'Security Fence',
          label: 'Security Fence',
        },
      ],
    }
  },
  computed: {
    ...mapGetters('geofence', ['getProperties', 'getCoordinates']),
    isAddButtonDisabled() {
      return this.editGroupId !== ''
    },
    hasData() {
      return this.componentList.length > 0
    },
    groupAndGeofencesData() {
      return this.groupAndGeofences.length > 0 ? (this.groupAndGeofences.geofences.length > 0 ? this.groupAndGeofences.geofences : null) : null
    },
  },
  mounted() {
    this.getAllGeofenceGroups()
    this.getPreset()
  },
  methods: {
    changeSelected(value, group) {
      group.presetName = value

    },
    saveAtiveTimeDays(data) {
      this.geoFenceGroup.activeTimeDays = data.activeTimeDays
    },
    selectPreset(presetNam) {
      let presetData
      this.groupPresets.map((item) => {
        item.isActive = true
        if (item.name == presetNam) {
          presetData = item
        }
        item.preset = item.id
        item.presetName = item.name
        // delete item.id
      })
      console.log(presetData, 'in condition')
      this.geoFenceGroup = cloneDeep(presetData)
      this.activeTimePreset = cloneDeep(presetData.activeTimeDays)
    },
    //------------GEOFENCE PRESETS------------
    async getPreset() {
      try {
        this.groupPresets = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/group/presets`)
      } catch (err) { }
    },
    //------------GEOFENCE GROUPS-------------
    async getAllGeofenceGroups() {
      try {
        this.allGeofenceGroups = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups`)

      } catch (err) { }
    },
    //------------GEOFENCE PROPERTIES-------------
    saveNewGeofence(data) {
      this.newGofence.properties = data
    },
    //------------GEOFENCE COORDINATES-------------
    saveCoordinates(data) {
      this.newGofence.geometry.coordinates = data
    },
    //----------------SAVE GEOFENCE GROUP-----------------
    async saveGeofenceGroup() {
      this.geoFenceGroup.name = this.geoFenceGroupName
      this.geoFenceGroup.color = this.geoFenceGroup.color == undefined ? '#BC2ECB' : this.geoFenceGroup.color
      try {
        this.$vToastify.removeToast()
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups`, this.geoFenceGroup)
        this.geoFenceGroup.id = res.id
        this.allGeofenceGroups.push(this.geoFenceGroup)
        this.isAddGroup = false
        this.$vToastify.success('Saved Successfully!')
      } catch (err) {
        this.$vToastify.error('missing fields')
      }
    },
    //----------------UPDATE GEOFENCE GROUP-----------------
    async updateGeofenceGroup(group) {
      let groupId = group.id
      let updateData = this.findGeofenceGroup(group)
      try {
        this.$vToastify.removeToast()
        const res = await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/` + groupId + ``, updateData)
        this.editGroupId = ''
        this.$vToastify.success('Updated Successfully!!')
      } catch (err) {
        if (err.response.status == 400) {
          this.$vToastify.error('missing fields')
        }
      }
    },
    //--------------FIND AND UPDATE GEOFENCE----------------
    findGeofenceGroup(group) {
      console.log('find preset id:', group)
      const matchingPreset = this.groupPresets.find(preset => preset.name === group.presetName)
      let updateData = {
        name: group.name,
        playingGroupType: this.groupAndGeofences.playingGroupType,
        alertType: this.groupAndGeofences.alertType,
        twoWayVisible: this.groupAndGeofences.twoWayVisible,
        activeTimeDays: this.geoFenceGroup.activeTimeDays,
        color: this.geoFenceGroup.color,
        isActive: this.geoFenceGroup.isActive,
        // preset:matchingPreset.id
      }
      this.editGroupId = ''
      return updateData
    },
    //-------------ADD GEOFENCE GROUP-----------------
    addGroup() {
      this.isAddGroup = true
      this.showGroupId = 1
      this.presetValue = ''
    },
    //------------ADD GEOFENCE------------------------
    addComponent(groupId) {
      this.addGeofenceId = groupId
      let color = this.geofenceColor(groupId)
      this.$store.dispatch('geofence/setGeofenceColor', color)
      this.isAddGeofence = true
      this.$store.dispatch('geofence/setGroupId', groupId)
      this.isCreateGeofecnce = true
      this.$store.dispatch('geofence/setIsAddGeofence', true)
      this.$emit('changeCursor', true)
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
      this.iconSrc = this.iconToggle ? require('@/assests/icons/eye-closed.svg') : require('@/assests/icons/geofence-eye.svg')
      this.groupAndGeofences.twoWayVisible = !this.groupAndGeofences.twoWayVisible;

    },
    saveText() {
      if (this.inputValue.trim() !== '') {
        this.text = this.inputValue
        // this.editMode = false
      }
    },
    //-----------------GET GROUP AND GEOFENCE---------------------
    async toggleDiv(id) {
      let color = this.geofenceColor(id)
      this.$store.dispatch('geofence/setGeofenceColor', color)
      if (id == this.showGroupId) {
        this.showGroupId = ''
      } else {
        this.showGroupId = id
        if (id == 1) {
          return
        }
        try {
          this.groupAndGeofences = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/` + id + ``)
        } catch (err) { }
      }
    },
    //------------------UPDATE GROUP TOGGLE-----------------
    async updateGroupToggle(id) {
      let checkbox = document.getElementById('group' + id)
      let status = checkbox.checked
      try {
        await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/` + status + `/` + id + ``)
        this.$vToastify.success('Updated Successfully!')
      } catch (err) { }
    },
    //-----------------DELETE GEOFENCE GROUP---------------
    async deleteGroup(id) {
      if (id == 1) {
        this.removeNewGroup()
      }
      try {
        await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/geofence/groups/` + id + ``)
        this.removeGroup(id)
        this.$vToastify.success('Deleted Successfully!')
      } catch (err) { }
    },
    //-----------------REMOVE NEW GROUP FROM LIST-----------------
    removeNewGroup() {
      this.isAddGroup = ''
      this.geoFenceGroup = {
        name: 'Geofence Group Name',
        playingGroupType: '',
        alertType: '',
        twoWayVisible: true,
        activeTimeDays: [],
        isActive: true,
        color: '',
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
      if (itemId == null) {
        this.addGeofenceId = ''
        this.$emit('deleteGeofence', itemId)
      } else {
        const indexToRemove = this.groupAndGeofences.geofences.findIndex((item) => item.id === itemId)
        if (indexToRemove !== -1) {
          this.groupAndGeofences.geofences.splice(indexToRemove, 1)
          this.$emit('deleteGeofence', itemId)
        }
      }
    },
  },
  components: {
    ColorPicker,
    AddGroup,
    ActiveTime,
  },
}
</script>

<style scoped>
.main-geofence-management {
  position: relative;
  padding-left: 10px;
  padding-top: 85px;
  width: 650px;
  height: min-content;
  margin-bottom: 50px;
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
