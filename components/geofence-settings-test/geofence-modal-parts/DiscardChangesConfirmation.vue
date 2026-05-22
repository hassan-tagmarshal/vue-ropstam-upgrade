<template>
  <div>
    <el-dialog
      class="delete-dialog"
      title="Discard Geofence Group changes"
      :visible="discardChangesModal"
      @close="continueEditing"
      width="40%"
      height="30%"
      :modal-append-to-body="false"
    >
      <span class="delete-text"
        >Are you sure you want to discard any changes?</span
      >
      <span slot="footer" class="dialog-footer">
        <div
          class="d-flex justify-content-between align-items-center delete-dialog-buttons"
        >
          <el-button @click="discardChanges" class="goaltime-delete">
            <img
              :src="require('@/assests/icons/delete-icon.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Discard
          </el-button>
          <el-button type="success" style="padding: 15px 20px" @click="continueEditing">
            <img
              :src="require('@/assests/icons/save-changes.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Continue Editing
          </el-button>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "discardChangesModal",
  props: {
    discardChangesModal: {
      type: Boolean,
      required: false,
    },
  },
  methods: {
    discardChanges() {
      this.$emit("discardChanges");
    },
    continueEditing() {
      this.$emit("continueEditing");
    },
  },
};
</script>

<style></style>
