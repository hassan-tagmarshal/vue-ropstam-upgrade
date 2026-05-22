<template>
  <div class="d-flex justify-content-center text-white flex-wrap">
    <div
      v-for="item in tags"
      :key="item.id"
      :class="[
        {clicked: isSelected(item.id)},
        {disabled: !isSelected(item.id) && isTagDisabled(item.id)},
        {'set-align': type == 'carts'},
        {'set-align2': type == 'walkers'},
      ]"
      v-on:click="addTag(item)"
    >
      <h2>{{ item.tag }}</h2>
    </div>
    <DoubleAssignDialog
      :doubleAssignDialog="doubleAssignDialog"
      :selectedTag="selectedTag"
      :assignedTeetimes="assignedTeetimes"
      @discardChanges="discardChanges"
      @continueAssigning="continueAssigning"
    />
  </div>
</template>

<script>
import DoubleAssignDialog from './DoubleAssignDialog.vue'
import { mapGetters } from 'vuex'
export default {
  props: ['teeTimeIdForTags', 'type'],
  components: {
    DoubleAssignDialog,
  },
  data() {
    return {
      doubleAssignDialog: false,
      selectedTag: null,
    }
  },
  computed: {
     ...mapGetters('teetimes', ['getTeeTimeByDateList']),
    assignedTeetimes() {
      if (this.selectedTag) {
        return this.getTeeTimeByDateList.filter(
          teeTime => this.selectedTag.assignedTeetimes.includes(teeTime.id)
        );
      } else {
        return [];
      }
    },

    tags() {
      return this.type == 'carts'
        ? this.$store.getters['teetimes/getCartTagsList']
        : this.$store.getters['teetimes/getWalkerTagsList']
    },
    selectedHole() {
      return this.$store.getters['teetimes/getSelectedHole']
    },
    shotgunTeetimes() {
      return this.$store.getters['shotgun/getShotgunTeetimes']
    },
    shotgunByDate() {
      return this.$store.getters['shotgun/getShotgunByDate']
    },
    selectedIndex() {
      return this.$store.getters['teetimes/getSelectedIndex']
    },
  },

  methods: {
    discardChanges() {
      this.doubleAssignDialog = false
      this.selectedTag = null
    },
    continueAssigning() {
      this.doubleAssignDialog = false
      this.$store.dispatch("teetimes/addTagToTeetime", {
        tag: this.selectedTag,
        teetimeId: this.teeTimeIdForTags,
      })
      this.selectedTag = null
    },
    isSelected(id) {
      let isSelected = this.tags.some(
        tag => tag.id == id && tag.assignedTeetimes.some(
          assignedTeetimeId => assignedTeetimeId == this.teeTimeIdForTags
        )
      )

      // Check shotguns
      if(!isSelected && typeof this.selectedIndex !== 'undefined') {
        const shotgun = this.shotgunTeetimes[this.selectedIndex]
        isSelected = shotgun && shotgun.tags.some(tag => tag.id == id)
      }

      if(!isSelected && this.shotgunByDate) {
        isSelected = this.shotgunByDate.some(
          shotgun => shotgun.id == this.teeTimeIdForTags && shotgun.tags.some(
            shotgunTag => (shotgunTag.id || shotgunTag.deviceId) == id
          )
        )
      }
      return isSelected
    },
    isTagDisabled(id) {
      const isDisabled = this.tags.some(tag => tag.id == id && tag.assignedTeetimes.length)
      if(isDisabled) return true
      // Check shotguns
      return this.shotgunTeetimes.some(shotgunTeetime => shotgunTeetime.tags.some(tag => tag.id == id))
    },
    addTag(tag) {
      if(!this.isSelected(tag.id) && this.isTagDisabled(tag.id)) {
        this.doubleAssignDialog = true
        this.selectedTag = tag
        return
      } else {
        this.$store.dispatch("teetimes/addTagToTeetime", {
          tag,
          teetimeId: this.teeTimeIdForTags,
        })
      }      
    },
  },
}
</script>