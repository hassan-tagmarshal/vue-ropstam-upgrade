<template>
  <!-- Card Time Props  Start -->
  <div>
    <!-- {{ teetimeSetup }} -->
    <div class="card text-white card-bg mb-3" style="height: 100px">
      <div class="card-header">{{ cardHead }}</div>
      <div class="card-body">
        <div class="justify-content-between d-flex card-subhead">
          <!-- <div class="switch-assembly d-flex"> -->
          <div class="auto-assign-part d-flex">
            <div>
              <h6 class="card-title" @click="autoAssignAlert()">{{ cardSubhead }}</h6>
              <p>{{ cardOptionsPinning }}</p>
            </div>
            <!-- Auto Assign -->
            <label class="switch auto-switch">
              <input id="checkbox" type="checkbox" @click="autoAssign()" />
              <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label>
          </div>
          <!-- <p class="switch-text">{{ cardOptions }}</p> -->
          <!-- <div class="pinning-part d-flex">
            <div>
              <h6 class="pinning-head">{{ cardSubheadPinning }}</h6>
              <p>{{ cardOptionsPinning }}</p>
            </div> -->
            <!-- Teetime Pinning -->
            <!-- <label class="switch pinning-switch"> -->
              <!-- <input id="checkbox-tee-pinning" type="checkbox" @click="teetimePinning()" /> -->
              <!-- <span class="slider round text-center">
                <span class="switch-button-tee">On</span>
                <span class="switch-button-tee">Off</span>
              </span>
            </label> -->

          <!-- </div> -->
          <!-- </div> -->
          <!-- <p class="switch-text">{{ cardOptionsPinning }}</p> -->
          <!-- <p class="">{{ cardOptionsPinning }}</p> -->
          <!-- ./Auto Assign -->
          <!-- Sync Teetimes -->
          <input type="hidden" name="_token" :value="csrf" />
          <!-- <b-button @click="syncTeetimes()" variant="success" class="sync-refresh">
            <img :src="syncIcon" style="width: 10px; height: auto" /> &nbsp;
            {{ buttonText }}
          </b-button> -->
          <b-button @click="syncTeetimes()" variant="success" class="sync-refresh" :disabled="isSyncButtonDisabled"
            :style="{ backgroundColor: isSyncButtonDisabled ? '#4A4A4A !important' : '' }">
            <img :src="syncIcon" style="width: 10px; height: auto" /> &nbsp;
            {{ buttonText }}
          </b-button>
          <b-button variant="success" class="upload-csv-teetime" @click="modalShowManual = !modalShowManual">
            <img :src="uploadcsv" style="width: 18px; height: auto" /> &nbsp;
            {{ buttonTextCSV }}
          </b-button>
        </div>
        <!-- End Sync Teetimes -->
        <p class="card-text">{{ cardOption }}</p>
      </div>
    </div>

    <!-- Upload CSV Modal Start -->
    <div>
      <b-modal v-model="modalShowManual" id="modal-md" size="md" title="ASSIGN TAG" class="modal-size-tag">
        <CsvModalText />
        <template #modal-header>
          <div class="d-tee-modal2">
            <h4 style="color: #fff">Upload CSV</h4>
          </div>
        </template>
        <template #modal-footer>
          <button @click="downloadTemplate" v-b-modal.modal-close_visit class="btn btn- btn-sm m-1 btn-hover-2"
            style="color: #89bf40; padding: 10px 25px 10px 25px"> Download Template </button>
          <label for="file-upload" v-b-modal.modal-close_visit class="btn btn-success btn-sm m-1"
            style="background: #89bf40; padding: 10px 25px 10px 25px; display: flex; align-items: center">
            <input v-on:change="uploadFile($event)" ref="file" id="file-upload" type="file" name="file" />
            <img :src="uploadcsv" style="width: 18px; height: 18px" /> &nbsp; Upload CSV
          </label>
        </template>
      </b-modal>
    </div>
    <!-- End Upload CSV Modal -->
  </div>
  <!-- Card Time Props  Ends -->
</template>

<script>
import CsvModalText from './CsvModalText.vue'
import { reactive, ref } from 'vue'
import { mapGetters } from 'vuex'

export default {
  components: {
    CsvModalText,
  },
  computed: {
    ...mapGetters('teetimes', ['getTeetimeSetup', 'getSelectedDate', 'getTodaysDate']),
    checkBoxHandler() {
      return this.isAutoAssign
    },
    // ----------- Check if the button should be disabled -----------
    isSyncButtonDisabled() {
      var date1 = this.getSelectedDate.date
      var date2 = this.getTodaysDate.date
      if (date1 < date2) {
        return true
      }
      return false
    },
  },
  watch: {
    teetimeSetup: {
      async handler(newValue, oldValue) {
        await this.setAutoAssign()
        await this.setTeetimePinning()
      },
    },
  },
  props: ['teetimeSetup', 'cardHead', 'cardSubhead', 'cardSubheadPinning', 'cardOptions', 'cardOption', 'cardOptionsPinning', 'buttonText', 'buttonTextCSV', 'imgIcon'],
  async mounted() {
    await this.setAutoAssign()
    await this.setTeetimePinning()
  },
  data() {
    return {
      isNotAutoAssign: false,
      isYesAutoAssign: true,
      isAutoAssign: '',
      syncIcon: require('../../assests/icons/refresh.svg'),
      uploadcsv: require('../../assests/icons/upload.svg'),
      refreshicon: require('../../assests/icons/refresh.svg'),
      refreshicongif: require('../../assests/icons/refresh.gif'),
      modalShowManual: false,
      formData: reactive({
        canAutoAssign: '',
      }),
    }
  },

  methods: {

  //   async autoAssignAlert() {
  //   const itemSubHead = this.cardSubhead;
  //   if (itemSubHead === 'Clear Teesheet') {
  //     try {
  //       // Make the GET API call to clear today's teetimes
  //       let res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/clearTodaysTeetimes`);

  //       // Show the response message in the toast if successful
  //       if (res?.message) {
  //         this.$vToastify.success(res.message); 
  //       } else {
  //         this.$vToastify.error('Failed to clear teetimes'); 
  //       }
  //     } catch (err) {
  //       // Show an error message in case the API call fails
  //       this.$vToastify.error('An error occurred while clearing teetimes');
  //       console.error('Error clearing teetimes:', err);
  //     }
  //   }
  // },

  async autoAssignAlert() {
  const itemSubHead = this.cardSubhead;
  if (itemSubHead === 'Clear Teesheet') {
    try {
      // Make the GET API call to clear today's teetimes
      let clearTeetimesRes = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/clearTodaysTeetimes`);
      
      // Show the response message in the toast if successful
      if (clearTeetimesRes?.message) {
        this.$vToastify.success('Successfully cleared all todays teetimes.');
      } else {
        this.$vToastify.error('Failed to clear teetimes');
      }
      
      this.$store.commit('teetimes/setTeetimesCleared', true);
    } catch (err) {
      // Show an error message in case any of the API calls fail
      this.$vToastify.error('An error occurred while processing the request');
      console.error('Error during auto-assign alert:', err);
    }
  }
},
    //----------------INITIALIZE AUTO ASSIGN-------
    setAutoAssign() {
      this.isAutoAssign = this.getTeetimeSetup.canAutoAssign
      document.getElementById('checkbox').checked = this.isAutoAssign
    },
    setTeetimePinning() {
        this.pinningActive = this.getTeetimeSetup.teetimePinningActive
        // document.getElementById('checkbox-tee-pinning').checked = this.pinningActive
     },
    //----------------AUTO ASSIGN------------------
    async autoAssign() {
      let check = document.getElementById('checkbox').checked
      let formData = {
        canAutoAssign: '',
      }
      formData.canAutoAssign = check
      try {
        let res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/autoAssignTagsToggle`, formData)
      } catch (err) { }
    },
     //----------------TEETIME PINNING------------------
     async teetimePinning() {
        // let check = document.getElementById('checkbox-tee-pinning').checked
        let formData = {
            teetimePinningActive: '',
        }
        formData.teetimePinningActive = check
        try {
            await this.$axios.$patch(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/pinning`, formData)
        } catch (err) { }
    },
    //----------------SYNC TEETIMES----------------
    async syncTeetimes() {
      this.syncIcon = this.refreshicongif
      await this.$store.dispatch('teetimes/syncTeetime')
      this.syncIcon = this.refreshicon
    },
    //-----------------UPLOAD FILE-----------------
    async uploadFile(event) {
      const uploadCsvForm = new FormData()
      let file = this.$refs.file.files[0]
      if (file.type.split('/')[1] == 'csv') {
        uploadCsvForm.append('file', file)
        try {
          const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/teetime/csvManualUpload`, uploadCsvForm)
          if (res?.message.includes('successfully')) {
            const date = this.$store.getters['teetimes/getSelectedDate']
            await this.$store.dispatch('teetimes/fetchTeetimesByDate', date)
            this.$vToastify.success('File Uploaded Successfully')
            this.modalShowManual = false
          }
        } catch (err) {
          this.$vToastify.error('File Uploading  Failed!!')
          console.log('Errors', err)
        }
      } else {
        this.$vToastify.info('File Should Be In CSV Format')
      }
    },
    //---------------DOWNLOAD TEMPLATE--------------
    async downloadTemplate() {
  try {
    console.log('Base URL:', process.env.BASE_URL);
    // Get the base URL from the environment variable
    const baseUrl = this.$config.baseUrl; // Ensure this matches your env setup
    if (!baseUrl) {
      throw new Error('BASE_URL is not defined');
    }
    
    const fileName = '/teetimestemplate.csv'; // File name

    // Construct the full file URL
    const fileUrl = `${baseUrl}${fileName}`;
    console.log('fileUrl:', fileUrl);
    // Open the file URL in a new tab
    window.open(fileUrl, '_blank');
  } catch (err) {
    console.error('Error downloading the template:', err);
  }
},
  },
}
</script>

<style scoped>
.card {
  max-width: fit-content;
}

.child-display .card-body .pinning-part {
  width: 50%;
  margin-left: 10px;
}

.switch-text {
  font-size: 12px;
  margin-top: 4px;
}

.child-display .card-body .auto-assign-part {
  /* border-right: 1px solid #4a4a4a; */
  width: fit-content;
  height: 50px;
}

.child-display .card-body .auto-switch {
  margin-left: 25px;
  position: absolute !important;
}

.child-display .card-body .pinning-switch {
  left: -3px;
}

.pinning-head {
  font-size: 14px !important;
  margin-right: 8px !important;
}

.card-subhead {
  gap: 90px;
}
</style>
