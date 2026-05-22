<template>
  <div>
    <el-dialog
      class="delete-dialog"
      title="Double Assignment"
      :visible="doubleAssignDialog"
      @close="exit"
      width="30%"
      height="30%"
      :modal-append-to-body="false"
    >
      <span class="delete-text"
        >
        This tag has already been assigned at
        <br v-if="assignedTeetimes.length > 1" />
        <span v-for="teetime in assignedTeetimes" :key="teetime.id">
          {{ teetime.time }} on hole {{ teetime.hole }}
          <br>
        </span>
        <br><br>
        Are you sure you want to continue?</span
      >
      <span slot="footer" class="dialog-footer">
        <div
          class="d-flex justify-content-between align-items-center delete-dialog-buttons"
        >
          <el-button style="background-color: transparent !important" @click="exit" class="goaltime-delete">
            Exit
          </el-button>
          <el-button type="success" style="padding: 15px 20px" @click="continueAssigning">
            <img
              :src="require('@/assests/icons/save-changes.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Continue 
          </el-button>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "DoubleAssignDialog",
  props: {
    doubleAssignDialog: {
      type: Boolean,
      required: false,
    },
    selectedTag: {
      type: Object,
      required: false,
    },
    assignedTeetimes: {
      type: Array,
      required: false,
    },
  },

  methods: {
    exit() {
      this.$emit("discardChanges");
    },
    continueAssigning() {
      this.$emit("continueAssigning");
    },
  },
};
</script>

<style></style>