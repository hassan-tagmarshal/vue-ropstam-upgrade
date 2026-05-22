<template>
  <div>
    <el-select v-model="value" filterable remote class="assign-caddie-option mb-4" reserve-keyword placeholder="Search Caddies" @change="handleSelectChange" :remote-method="searchCaddie" :loading="loading">
      <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.label" :disabled="item.disabled"></el-option>
    </el-select>

    <div class="caddie-assign-div">
      <span class="caddie-assign-label">Invited:</span>
      <div class="mt-2">
        <span v-if="selectedItems.length === 0 && !isAllCaddiesDisabled" @click="removeNone" class="caddie-none">None</span>
        <div class="another-div span-selected-caddie">
          <span v-for="(selectedItem, index) in selectedItems" :key="index" @click="removeFromSelected(selectedItem, index)">
            {{ selectedItem.label }}
            <img src="../../../assests/icons/caddie-cross.svg" />
          </span>
          <span v-if="isSelectAll == true"> All<img src="../../../assests/icons/caddie-cross.svg" @click="switchSelectAll(false)" /> </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import '@/assests/css/caddie.css'
export default {
  props: {
    teetimeIdforCaddie: String,
    isSelectAll: Boolean,
    teetimeForCaddie: {
      type: Object,
      default: null,
    },
    // shotgunCaddie: {
    //   type: Boolean,
    //   default: false,
    // },
  },
  watch: {
    selectedItems: 'updateOptions',
    isSelectAll(newIsSelectAll) {
      if (newIsSelectAll) {
        this.selectedItems = []
      }
      this.updateOptions()
    },
  },
  created() {
    this.updateOptions()
  },
  data() {
    return {
      value: null,
      assignedCaddie: [],
      selectedItems: [],
      options: [],
      noCaddiesMessage: 'No caddies found',
      loading: false,
    }
  },
  mounted() {
    this.searchCaddieByName('')
    // if(!this.shotgunCaddie){
      this.pushSelected(this.getInvitedCaddies)    
    // }
  },
  computed: {
    filteredOptions() {
      return this.options.filter((item) => !this.selectedItems.some((selected) => selected.label === item.label))
    },
    getInvitedCaddies() {
      return this.teetimeForCaddie.invitedCaddies
    },
    isAllCaddiesDisabled() {
      return this.options.every((item) => item.disabled)
    },
  },
  methods: {
    //--------------------INVITE & SEARCH CADDIES----------------------
    async searchCaddieByName(query) {

      const type = 'invited'
      const teetimeId = this.teetimeIdforCaddie

      // Don't call API if teetimeId is undefined (in case of shotgun)
      // if(this.shotgunCaddie){
      //   return 
      // }

      try {
        this.loading = true
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/caddietag/search/${type}/${teetimeId}/${query}`)
        this.assignedCaddie = res.map((caddie) => {
          return {
            name: caddie.name,
            deviceId: caddie.deviceId,
            enabled: caddie.enabled,
          }
        })
        this.updateOptions()
      } catch (err) {
      } finally {
        this.loading = false
      }
    },
    //-------------------- SEARCH ----------------------
    searchCaddie(query) {
      if (query !== '') {
        setTimeout(() => {
          this.searchCaddieByName(query)
        }, 100)
      } else {
        this.searchCaddieByName('')
      }
    },
    //---------------- TOGGLE SWITCH VALUE --------------------
    switchSelectAll(value) {
      const selectedCaddieIds = this.selectedItems
        .map((selected) => {
          const caddie = this.assignedCaddie.find((c) => c.name === selected.label)
          return caddie ? caddie.deviceId : null
        })
        .filter((id) => id !== null)
      this.$emit('caddies-selected', selectedCaddieIds, value)
    },
    isItemSelected(item) {
      return this.selectedItems.some((selected) => selected.label === item)
    },
    pushSelected(data) {
      if(data != undefined){
        data.map((item) => {
        this.selectedItems.push({ label: item.caddie, value: item.id })
      })
      }
      
    },
    handleSelectChange(newValue) {
      if (newValue) {
        if (!this.selectedItems.some((selected) => selected.label === newValue)) {
          const targetObject = this.options.find((element) => element.label == newValue)
          this.selectedItems.push({ label: newValue, value: targetObject.value })
          const selectedOption = this.options.find((option) => option.label === newValue)
          if (selectedOption) {
            selectedOption.disabled = true
          }
        }
        this.value = null
        this.searchCaddieByName('')
      }
    },
    removeFromSelected(selectedItem, index) {
      this.selectedItems.splice(index, 1)
      const removedCaddie = this.options.find((option) => option.label === selectedItem.label)
      if (removedCaddie) {
        removedCaddie.disabled = false
      }
      this.$emit('removeInvitedCaddie', this.selectedItems, 'invited')
    },
    removeNone() {
      const noneIndex = this.selectedItems.findIndex((item) => item.label === 'None')
      if (noneIndex !== -1) {
        this.selectedItems.splice(noneIndex, 1)
      }
    },
    updateOptions() {
      this.options = this.assignedCaddie.map((item) => ({
        value: item.deviceId,
        label: item.name,
        disabled: !item.enabled || (this.isSelectAll ? true : this.isItemSelected(item.name)),
      }))
      this.reStructureCaddies()
      this.$emit('caddies-selected', {
        invited: this.selectedItems.map((selected) => selected.value),
        inviteAll: this.isSelectAll,
      })
    },
    reStructureCaddies() {
      let caddiesData = {
        invitedCaddies: [],
      }
      this.selectedItems.map((item) => {
        let data = {
          id: item.value,
          caddie: item.label,
          isInvited: true,
        }
        caddiesData.invitedCaddies.push(data)
      })
      this.$emit('assignedInvited', caddiesData, 'invited')
    },
  },
}
</script>

<style scoped>
.span-selected-caddie > span {
  border-radius: 20px;
  background: var(--Tag-Blue, #0090d0);
  display: inline-flex;
  padding: 4px 8px;
  justify-content: center;
  align-items: center;
  gap: 4px;
  color: #fff;
  text-align: center;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 14px;
  margin: 0px 15px 15px 0px;
  cursor: pointer;
}

.caddie-invite-div {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  text-transform: capitalize;
}

::v-deep .assign-caddie-option .el-input__icon:after {
  content: url('../../../assests/icons/search.svg') !important;
}

::v-deep .assign-caddie-option .el-input .el-select__caret {
  transform: rotateX(3deg) rotateY(-5deg) translateZ(50px) !important;
}

::v-deep.el-select-dropdown__item.is-disabled:hover {
  background-color: unset !important;
  cursor: not-allowed;
  color: #888;
}

::v-deep .el-icon-arrow-up::before {
  display: none !important;
}
</style>
