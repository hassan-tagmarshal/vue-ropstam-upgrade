<template>
  <div>
    <el-dialog
      class="delete-dialog"
      title="Delete Geofence Group"
      :visible="deleteConfirmation"
      @close="close"
      width="40%"
      height="30%"
      :modal-append-to-body="false"
    >
      <span class="delete-text"
        >Are you sure you want to delete this geofence group?</span
      >
      <span slot="footer" class="dialog-footer">
        <div
          class="d-flex justify-content-between align-items-center delete-dialog-buttons"
        >
          <el-button
            @click="deleteGroup"
            class="goaltime-delete"
          >
            <img
              :src="require('@/assests/icons/delete-icon.svg')"
              alt="Save Icon"
              class="save-icon"
            />
            Delete
          </el-button>
          <span class="me-4 goaltime-cancel" @click="close">Cancel</span>
        </div>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "DeleteConfirmation",
  props: {
    deleteConfirmation: {
      type: Boolean,
      required: true,
    },
  },
  methods: {
    deleteGroup() {
      this.$emit("delete-group");
    },
    close() {
      this.$emit("close");
    },
  },
};
</script>

<style></style>
