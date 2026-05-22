<template>
  <div>
    <!--  Interactions Content -->
    <el-row :gutter="10" class="interaction-row">
      <el-col :xs="24" :sm="24" :md="14" :lg="16" :xl="16">
        <div class="grid-content bg-purple interaction-heading">
          <div class="d-flex interact-tab tabs">
            <el-button class="interaction-tab-btn" v-if="hasCarts" @click="activetab = 1" :class="[activetab === 1 ? 'active-table' : '']">Carts</el-button>
            <el-button class="interaction-tab-btn" v-if="hasWalkers" @click="activetab = 2" :class="[activetab === 2 ? 'active-table' : '']">Walkers</el-button>
          </div>
        </div>
      </el-col>
    </el-row>
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" style="overflow-y: scroll">
      <div class="tabcontent tab-content-tags add-tags-modal">
        <ItemTags
          :teeTimeIdForTags="teeTimeIdForTags"
          :type="activetab == 1 ? 'carts' : 'walkers'"
        />
      </div>
    </el-col>
    <!-- End Interactions Content -->
  </div>
</template>

<script>
import ItemTags from './ItemTags.vue'
import '../../assests/css/interactions.css'

export default {
  props: ['teeTimeIdForTags'],
  mounted() {
    this.setActiveTab
  },
  computed:{
    setActiveTab() {
      if(this.hasCarts) {
        this.activetab = 1
      } else if(this.hasWalkers) {
        this.activetab = 2
      }
    },
    hasCarts() {
      return this.$store.getters['teetimes/getCartTagsList'].length
    },
    hasWalkers() {
      return this.$store.getters['teetimes/getWalkerTagsList'].length
    },
  },
  data() {
    return {
      activetab: 1,
    }
  },
  methods: {
    isSelected(id) {
    let isSelected = this.tags.some(
      tag => tag.id == id && tag.assignedTeetimes.some(
        assignedTeetimeId => assignedTeetimeId == this.teeTimeIdForTags
      )
    );

    this.$emit('updateSelectedTags', this.tags.filter(tag => isSelected)); // Emit selected tags

    return isSelected;
  },

  addTag(tag) {
    this.$store.dispatch("teetimes/addTagToTeetime", {
      tag,
      teetimeId: this.teeTimeIdForTags,
    });

    // Emit selected tags after adding a tag
    this.$emit('updateSelectedTags', this.tags.filter(tag => this.isSelected(tag.id)));
  },
},
  components: {
    ItemTags,
  },
}
</script>
