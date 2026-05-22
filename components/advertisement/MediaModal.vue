<template>
  <transition name="fade">
    <div class="modal-overlay" @click.self="handleClose">
      <div class="modal-container">
        <button class="close-btn" @click="handleClose">&times;</button>

        <div class="modal-body">
          <img v-if="isImage" :src="previewUrl" class="media-content" />

          <video v-else-if="isVideo" controls autoplay class="media-content">
            <source :src="previewUrl" :type="mimeType">
          </video>

          <div v-else class="error-msg">
            <p>No preview available for {{ fileData.name }}</p>
          </div>
        </div>
        
        <div class="modal-caption">{{ fileData.name }}</div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  props: {
    fileData: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      previewUrl: null,
      isLocalBlob: false // Track if we need to revoke the URL
    };
  },
  computed: {
    // Check extension if type is missing (common with remote URLs)
    isImage() {
      const type = this.mimeType;
      if (type) return type.startsWith('image/');
      return /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(this.fileData.url || this.fileData.name);
    },
    isVideo() {
      const type = this.mimeType;
      if (type) return type.startsWith('video/');
      return /\.(mp4|webm|ogg)$/i.test(this.fileData.url || this.fileData.name);
    },
    mimeType() {
      return this.fileData.raw?.type || '';
    }
  },
  watch: {
    fileData: {
      immediate: true,
      handler(newFile) {
        this.generatePreview(newFile);
      }
    }
  },
  methods: {
    generatePreview(file) {
      this.cleanup();

      if (file.url) {
        // Use existing remote URL
        this.previewUrl = file.url;
        this.isLocalBlob = false;
      } else if (file.raw) {
        // Generate local blob for uploaded files
        this.previewUrl = URL.createObjectURL(file.raw);
        this.isLocalBlob = true;
      }
    },
    cleanup() {
      if (this.isLocalBlob && this.previewUrl) {
        URL.revokeObjectURL(this.previewUrl);
      }
      this.previewUrl = null;
    },
    handleClose() {
      this.cleanup();
      this.$emit('close');
    }
  },
  mounted() {
    document.body.style.overflow = 'hidden';
  },
  beforeDestroy() {
    document.body.style.overflow = 'auto';
    this.cleanup();
  }
}
</script>

<style scoped>
/* Styles remain the same as your previous version */
.modal-overlay {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  z-index: 9999;
}
.modal-container {
  position: relative;
  max-width: 90%;
  max-height: 90vh; 
  display: flex;
  flex-direction: column;
  align-items: center;
}
.modal-body {
  width: 100%;
  display: flex;
  justify-content: center;
}
.media-content {
  max-width: 100%;
  max-height: 80vh; 
  object-fit: contain;
  border-radius: 4px;
}
.close-btn {
  position: absolute; top: -50px; right: -10px;
  background: none; border: none; color: white;
  font-size: 40px; cursor: pointer;
}
.modal-caption {
  color: #ccc;
  margin-top: 10px;
  text-align: center;
  width: 100%;
  text-overflow: ellipsis;
  overflow: hidden;
  height: 20px;
}
.error-msg { color: white; padding: 20px; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter, .fade-leave-to { opacity: 0; }
</style>