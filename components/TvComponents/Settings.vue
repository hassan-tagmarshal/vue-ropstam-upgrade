<template>
    <div class="setting-container col-md-4 col-lg-4 col-sm-12 col-12 pb-2">
        <div class="setting-head-wrapper" style="position: relative;">
            <div v-if="isLoadingSettings" class="settings-overlay">
                <div class="spinner"></div>
            </div>
            <div class="setting-head d-flex justify-content-between py-2">
                <p class="title m-0 p-0 text-uppercase">TAGMARSHAL TV PAGE - SETUP</p>
                <el-button class="tv-display-redirect" @click="navigateToTvPage">
                    Go to Tv Page
                    <i class="el-icon-arrow-right"></i>
                </el-button>
            </div>        

            <!-- Display Options -->
            <div class="display-options d-flex flex-column mt-3 mb-2 text-white">
                <p style="font-weight: 600; font-size: 16px;">Display Options :</p>
                <p style="font-weight: 400; font-size: 14px;">Which pages would you like to display:</p>
                <div class="display-switches">
                    <div class="switch-card w-full mb-2">
                        <p class="mt-1">Course Map</p>
                        <label class="switch">
                            <input v-model="form.courseMapActive" id="checkbox" type="checkbox" style="visibility: hidden" />
                            <span class="slider round text-center">
                                <span class="switch-button-tee-on">On</span>
                                <span class="switch-button-tee-off">Off</span>
                            </span>
                        </label>
                    </div>
                    <div class="switch-card w-full mb-2">
                        <p class="mt-1">Playing Groups</p>
                        <label class="switch">
                            <input v-model="form.playingGroupsActive" id="checkbox" type="checkbox" style="visibility: hidden" />
                            <span class="slider round text-center">
                                <span class="switch-button-tee-on">On</span>
                                <span class="switch-button-tee-off">Off</span>
                            </span>
                        </label>
                    </div>
                    <div class="switch-card w-full mb-3">
                        <p class="mt-1">Courses Stats</p>
                        <label class="switch">
                            <input v-model="form.courseStatsActive" id="checkbox" type="checkbox" style="visibility: hidden" />
                            <span class="slider round text-center">
                                <span class="switch-button-tee-on">On</span>
                                <span class="switch-button-tee-off">Off</span>
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Display Settings -->
            <div class="display-settings d-flex flex-column mt-3 text-white">
                <p style="font-weight: 600; font-size: 16px;">Display Settings :</p>
                <p style="font-weight: 400; font-size: 10px; color: #A4A4A4;">Duration: (10 - 120 Seconds)</p>
                <div class="slider-container">
                    <p><i class="el-icon-time pe-2"></i>Change Interval (seconds)</p>

                    <div class="block d-flex ps-2">
                        <el-slider v-model="form.displayInterval" :max="120" style="width: 70%;" class="me-3">
                        </el-slider>
                        <input type="number" v-model.number="form.displayInterval" max="120" class="text-input me-3"
                            style="width: 10%;" @input="handleInput" />
                        <p class="seconds-text">Seconds</p>
                    </div>
                </div>
            </div>

            <!-- Backgroung image section -->
            <div class="background-section d-flex flex-column mt-3 text-white">
                <p style="font-weight: 600; font-size: 16px;">Background </p>
                <div class="image-upload-card">
                    <p><img src="~@/assests/icons/upload-tag.png" alt="" style="width: 21px; height: 13px"
                            class="pe-2">Upload Image</p>
                        <p style="font-weight: 400; font-size: 10px; color: #A4A4A4;">
                            Download the template to upload image in the correct size 
                            <img src="~@/assests/icons/bage-question.svg" alt="" style="width: 21px; height: 13px" class="pe-2">
                        </p> 
                        <p style="font-weight: 400; font-size: 10px; color: #A4A4A4;">
                            Accepted: JPG and JPEG only &bull; Resolutions: 1280×720, 1920×1080, 3840×2160, 7680×4320
                        </p>
                    <div class="download-upload">
                        <div class="download-tv-page-template" @click="downloadTemplate('/storage/TV-Page/background-tvpage-img.zip')" style="text-decoration: none;">
                        <p style="color: #89BF40;">
                            <img src="~@/assests/icons/download-template.svg" alt="" class="pe-2">
                            Download Template
                        </p>
                        </div>
                        <el-upload 
                            class="upload-demo" 
                            action="" 
                            :auto-upload="false" 
                            :on-change="onBackgroundImageChange"
                            :on-remove="handleBackgroundRemove"
                            :before-remove="beforeRemoveBackground"
                            :file-list="localTvSettings.backgroundMediaNames" 
                            :multiple="false" 
                            :limit="1" 
                            :accept="'.jpg, .jpeg'"
                            :on-exceed="handleBgExceed"
                        >
                            <el-button 
                                :disabled="localTvSettings.backgroundMediaNames.length === 1" 
                                :style="{ background: localTvSettings.backgroundMediaNames.length === 1 ? '#6d6d6d' : '' }" 
                                class="add-button-upload"
                            >
                                <i class="el-icon-picture-outline pe-2"></i>
                                Add Image
                            </el-button>
                        </el-upload>

                    </div>
                </div>
            </div>

            <!-- Advertisment image section -->
            <div class="background-section d-flex flex-column mt-3 text-white">
                <p style="font-weight: 600; font-size: 16px;">Advertisement</p>
                <div class="image-upload-card">
                    <p><img src="~@/assests/icons/upload-tag.png" alt="" style="width: 21px; height: 13px"
                            class="pe-2">Upload Image</p>
                   
                        <p style="font-weight: 400; font-size: 10px; color: #A4A4A4;">Download the template to upload image in
                            the correct size <img src="~@/assests/icons/bage-question.svg" alt=""
                            style="width: 21px; height: 13px" class="pe-2">
                        </p>
                        <p style="font-weight: 400; font-size: 10px; color: #A4A4A4;">
                            Accepted: JPG and JPEG only &bull; Resolutions: 1280×720, 1920×1080, 3840×2160, 7680×4320
                        </p>
                    <div class="download-upload ">
                        <div class="download-tv-page-template" @click="downloadTemplate('/storage/TV-Page/advert-tvpage-img.zip')" style="text-decoration: none;">
                         <p style="color: #89BF40;">
                            <img src="~@/assests/icons/download-template.svg" alt="" class="pe-2">
                            Download Template
                            </p>
                        </div>
                        <el-upload 
                            class="upload-demo" 
                            :on-remove="onRemoveAds"
                            :before-remove="beforeRemoveAd"
                            :limit="10" 
                            multiple
                            :on-success="handleSuccess"
                            :on-progress="handleProgress"
                            :on-change="onAdvertisementImageChange"
                            :file-list="getTvSettings?.advertMediaNames" 
                            :on-exceed="handleAdsExceed"
                            :accept="'.jpg, .jpeg'"
                        >
                            <el-button 
                                class="add-button-upload"
                                :disabled="localTvSettings.advertMediaNames.length === 10"
                                :style="{ background: localTvSettings.advertMediaNames.length === 10 ? '#6d6d6d ' : '' }"
                            ><i class="el-icon-picture-outline pe-2"></i>Add
                                Image {{advertPercent}}
                            </el-button>
                        </el-upload>
                    </div>
                </div>
            </div>

            <div class="action-buttons d-flex justify-content-between">
                <el-button @click="$router.push('/')" class="exit-btn">Exit</el-button>
                <div class="ps-5">
                    <el-button class="tv-display-redirect " @click="navigateToTvPage">Go to Tv Page</el-button>
                    <el-button 
                        class="save-btn" 
                        :type="hasChanges ? 'success' : 'info'" 
                        @click="saveSettings"
                    >
                        <img src="~@/assests/icons/floppy.svg" alt="" class="pe-2">Save
                    </el-button>
                </div>

            </div>
        </div>

        <el-dialog class="delete-dialog" title="Delete Image" :visible.sync="deleteConfirmation" width="31.5%"
            height="30%">
            <p class="delete-text ms-2">Are you sure you want to delete this image?</p>
            <span slot="footer" class="dialog-footer">
                <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
                    <span class="me-4 goaltime-cancel" @click="cancelDelete">Cancel</span>
                    <el-button class="goaltime-delete" @click="onDeleteImage">
                        <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon pe-2" />
                        Delete
                    </el-button>

                </div>
            </span>
        </el-dialog>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import { uploadMediaFiles } from '@/utils/helpers';

export default {
    data() {
        return {
            form: {
                courseMapActive: false,
                playingGroupsActive: false,
                courseStatsActive: false,
                displayInterval: 0, 
                backgroundImage: null,
                advertisementImage: null
            },
            backgroundFileList: [],
            advertisementFileList: [],
            isAdvertisementEdited: false,
            isBackgroundEdited: false,
            localTvSettings: {
                courseMapActive: false,
                playingGroupsActive: false,
                courseStatsActive: false,
                displayInterval: 0, 
                backgroundMediaNames: [],
                advertMediaNames: []
            },
            initialForm: null,
            hasChanges: false,
            deleteConfirmation: false,
            deleteList: [],
            advertPercent: '',
            pendingFile: null,
            deletePromiseResolve: null,
            deletePromiseReject: null,
            isDeleting: false  
        }
    },
    computed: {
        ...mapGetters('tvpage', ['getTvSettings', 'isLoadingSettings', 'isUpdatingSettings']),
    },
    watch: {

        deleteConfirmation(val) {
            if (!val && this.deletePromiseReject) {
                this.deletePromiseReject('closed');
                this.cleanupAfterDelete();
            }
        },

        getTvSettings: {
            deep: true,
            handler(newSettings) {
                if (newSettings) {
                    this.form.courseMapActive = newSettings.courseMapActive;
                    this.form.playingGroupsActive = newSettings.playingGroupsActive;
                    this.form.courseStatsActive = newSettings.courseStatsActive;
                    this.form.displayInterval = newSettings.displayInterval;

                    //Updating the local changes for local comparison
                    this.localTvSettings.courseMapActive = newSettings.courseMapActive;
                    this.localTvSettings.playingGroupsActive = newSettings.playingGroupsActive;
                    this.localTvSettings.courseStatsActive = newSettings.courseStatsActive;
                    this.localTvSettings.displayInterval = newSettings.displayInterval;
                    this.localTvSettings.backgroundMediaNames = newSettings.backgroundMediaNames;
                    this.localTvSettings.advertMediaNames = newSettings.advertMediaNames;
                    
                    this.initialForm = JSON.parse(JSON.stringify(this.form));
                }
            }
        },
        form: {
            handler() {
                this.checkForChanges();
            },
            deep: true
        },
        deleteConfirmation: {
            handler(val) {
                if (!val) {
                    this.deleteVisibleSync();
                }
            }
        }
    },
    mounted() {
        this.getSettings();
    },
    methods: {
        handleSuccess(response, file, fileList) {
            this.$vToastify.success(`Image${fileList.length > 1 ? 's' : ''} loaded successfully. Please save the changes to apply it on the Tv Page.`);
            this.advertPercent = '';
        },
        handleProgress(event, file, fileList) {
            this.advertPercent = `(${Math.round((event.percent))}%)`;
        },

        downloadTemplate(fileName) {
            const baseUrl = this.$config.baseUrl;

            if (!baseUrl) {
                console.error('Base URL is not defined');
                return;
            }

            const fileUrl = `${baseUrl}${fileName}`;

            const a = document.createElement('a');
            a.href = fileUrl;
            a.target = '_blank'; 
            // Security best practice for new tabs
            a.rel = 'noopener noreferrer';
            a.download = fileName;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        },
        checkForChanges() {
            const formChanged = JSON.stringify(this.form) !== JSON.stringify(this.initialForm);
            this.hasChanges = formChanged || this.isAdvertisementEdited || this.isBackgroundEdited;
        },
        handleInput(event) {
            const value = event.target.value;
            if (value > 120) {
                this.displayInterval = 120;
            }
        },
        handleBackgroundRemove(file, fileList) {
            // Update local list to match the component's internal list
            this.localTvSettings.backgroundMediaNames = fileList.map(f => ({
                url: f.url,
                name: f.name,
                imageName: f.imageName,
            }));
            this.isBackgroundEdited = true;
            this.checkForChanges();
        },
        onBackgroundImageChange(file, fileList) {
            this.backgroundFileList = fileList.slice(-1).map(f => f.raw);
            if (fileList.length === 0) {
                this.deleteConfirmation = true;
                this.deleteList.push(file.imageName);
                this.localTvSettings.backgroundMediaNames = [];
                this.isBackgroundEdited = true;
            }
            this.checkForChanges();
        },
        onAdvertisementImageChange(_, fileList) {
            this.advertisementFileList = fileList.filter(f => f.status === 'ready').map(f => f.raw);
            this.isAdvertisementEdited = true;
            this.checkForChanges();
        },
        beforeRemoveBackground(file) {
            return this.beforeRemove(file);
        },
        beforeRemoveAd(file) {
            return this.beforeRemove(file);
        },
        beforeRemove(file) {
            if (this.isDeleting) {
                this.$vToastify.warning('A deletion is already in progress.');
                return Promise.reject();
            }
            this.isDeleting = true;
            this.pendingFile = file;
            this.deleteConfirmation = true;

            return new Promise((resolve, reject) => {
                this.deletePromiseResolve = resolve;
                this.deletePromiseReject = reject;
            });
        },
        onRemoveAds(file, fileList) {
            const updatedList = fileList.filter(f => f.status === 'success').map(f => ({
                url: f.url,
                name: f.name,
                imageName: f.imageName,
            }));
            this.localTvSettings.advertMediaNames = updatedList;
            this.isAdvertisementEdited = true;
            this.checkForChanges();
        },
        onDeleteImage() {
            if (!this.pendingFile) return;

            // Call the API to delete the file on the server
            this.$store.dispatch('tvpage/deleteImage', [this.pendingFile.imageName])
                .then(res => {
                    this.$vToastify.success(res.message ?? 'Image deleted successfully.');
                    this.deletePromiseResolve(true);   // allow UI removal
                })
                .catch(error => {
                    this.$vToastify.error(error);
                    this.deletePromiseReject(error);    // prevent UI removal
                })
                .finally(() => {
                    this.cleanupAfterDelete();
                });
        },
        cleanupAfterDelete() {
            this.deleteConfirmation = false;
            this.pendingFile = null;
            this.deletePromiseResolve = null;
            this.deletePromiseReject = null;
            this.isDeleting = false;
        },
        cancelDelete() {
            this.deletePromiseReject('cancelled');
            this.cleanupAfterDelete();
        },
        deleteVisibleSync() {
            this.localTvSettings.advertMediaNames = this.getTvSettings.advertMediaNames;
            this.localTvSettings.backgroundMediaNames = this.getTvSettings.backgroundMediaNames;
            this.deleteList = [];
        },
        handleBgExceed() {
            this.$vToastify.warning('You can only upload 1 image for the background.');
        },
        handleAdsExceed() {
            this.$vToastify.warning('You can upload a maximum of 10 advertisement images.');
        },
        navigateToTvPage() {
            if (this.getTvSettings?.courseMapActive || this.getTvSettings?.playingGroupsActive || 
                this.getTvSettings?.courseStatsActive || this.getTvSettings?.advertMediaNames?.length > 0
            ) {
                this.$router.push('/tvdisplay/tvscreen');
            }
            else this.$vToastify.info('Please activate at least one Display Option.');
        },
        async getSettings() {
            try {
                await this.$store.dispatch('tvpage/fetchTvSettings');
            } 
            catch (error) {
                this.$vToastify.error(error);
            }
        },
        async saveSettings() {
            try {
                let payload = { ...this.updatedFields() };

                if (this.backgroundFileList.length > 0) {
                    const backgroundImg = await uploadMediaFiles(this.$store, this.backgroundFileList);

                    if (backgroundImg?.length > 0) {
                        payload.backgroundMediaNames = backgroundImg.map(background => ({
                            url: background.imageUrl,
                            name: background.originalName,
                            imageName: background.imageName,
                        }));
                    }
                }
                else if (this.isBackgroundEdited) {
                    payload.backgroundMediaNames = this.localTvSettings.backgroundMediaNames;
                }

                if (this.advertisementFileList.length > 0) {
                    const adsImg = await uploadMediaFiles(this.$store, this.advertisementFileList);

                    if (adsImg?.length > 0) {
                        const newAds = adsImg.map(adImg => ({
                            url: adImg.imageUrl,
                            name: adImg.originalName,
                            imageName: adImg.imageName,
                        }));
                        payload.advertMediaNames = newAds.concat(this.localTvSettings.advertMediaNames || []);
                    }
                }
                else if (this.isAdvertisementEdited) payload.advertMediaNames = this.localTvSettings.advertMediaNames;
                
                if (Object.keys(payload).length === 0) {
                    this.$vToastify.info('No changes made to save.');
                    return;
                }

                const res = await this.$store.dispatch('tvpage/updateTvSettings', payload);

                this.backgroundFileList = [];
                this.advertisementFileList = [];
                this.isAdvertisementEdited = false;
                this.isBackgroundEdited = false;
                this.hasChanges = false;
                this.$vToastify.success("Changes saved. <br><br> Updates will be applied in approximately 5 minutes.");
            } catch (error) {
                this.$vToastify.error(error);
            }
        },
        updatedFields() {
            const editedFields = {};
            for (const key in this.form) {
                if (this.form[key] !== this.getTvSettings[key] && key !== 'backgroundImage' && key !== 'advertisementImage') {
                    editedFields[key] = this.form[key];
                }
            }
            return editedFields;
        },
    }
}
</script>

<style scoped>
@import '@/assests/css/spinner.css';

.setting-container {
    border-radius: 10px;
    align-items: center;
    justify-content: center;
    height: auto;
    margin: 0px 45px;
    background: #222222;
    padding: 5px 20px;
    width: 500px;
}
.settings-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(34, 34, 34, 0.7);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.setting-head {
    border-bottom: #4A4A4A 0.5px solid;
}

.seconds-text {
    margin-bottom: 5px !important;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20%;
}

:deep(.slider-container .el-slider__runway) {
    background-color: #4A4A4A !important;
}

/* ::deep(.setting-container .el-upload-list__item-name) {
    color: #89bf40;
} */

:deep(.upload-demo .el-upload-list__item-name) {
    color: #89bf40;
}

.upload-demo {
    width: 250px 
}

.title {
    color: #fff;
}

.tv-display-redirect {
    background-color: transparent;
    color: #89BF40;
    border: none;
    cursor: pointer;
}

.display-options {
    border-bottom: #4A4A4A 0.5px solid;
}

.display-switches {
    font-size: 14px;
}

.switch-card {
    display: flex;
    justify-content: space-between;
    height: 40px;
    border-radius: 5px;
    background: #3F3E3E;
    padding: 5px 10px;

}

.display-settings {
    border-bottom: #4A4A4A 0.5px solid;
    padding-bottom: 17px;
}

.slider-container {
    height: auto;
    border-radius: 5px;
    background: #3F3E3E;
    padding: 5px 10px;
    color: #fff;
    font-size: 14px;
}

/* set the space between items to 50px */
.download-upload {
    padding: 10px 20px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
}

.text-input {
    background: #4A4A4A;
    border: none;
    border-radius: 5px;
    color: #fff;
    display: flex;
    align-items: center;
    text-align: center;
}

.text-input:focus-visible {
    border: none !important;
    outline: none;

}

.slider-value-box {
    display: flex;
    align-items: center;
    height: 32px;
    border-radius: 5px;
    background: #4A4A4A;
    justify-content: center;
}

.background-section {
    border-bottom: #4A4A4A 0.5px solid;
    padding-bottom: 17px;
}

.image-upload-card {
    height: auto;
    border-radius: 5px;
    background: #3F3E3E;
    padding: 5px 10px;
    color: #fff;
    font-size: 14px;
}

.add-button {
    display: flex;
    align-items: center;
    justify-content: space-around;
    background: #89bf40;
    color: #fff;
    border: none;
    width: 35%;
    margin-bottom: 4px;
}

.add-button-upload {
    display: flex;
    align-items: center;
    justify-content: space-around;
    background: #89bf40;
    color: #fff;
    border: none;
    width: 150px;
    height: 30px;
    margin-bottom: 4px;
}

::v-deep .el-upload--text {
    display: flex;
    justify-content: flex-end;
}

.exit-btn {
    background-color: transparent;
    color: #ADADAD;
    border: none;
    cursor: pointer;
}

.save-btn {
    color: white;
    border: none;
    cursor: pointer;
    padding: 8px 27px;
    border-radius: 4px;
}

.action-buttons {
    padding: 20px 0px;
}

/* Switch Css */
.switch {
    position: relative;
    display: inline-block;
    width: 47px;
    height: 25px;
    color: #ffff;
}

.goal-counter-button-geofence {
    padding: 20px 0px !important;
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
    /* top: 6px !important; */
    position: relative !important;
    font-size: 10px !important;
    padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
    bottom: 20px;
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
    transform: translateX(22px) !important;
}

.switch .slider:before {
    position: absolute;
    content: '';
    height: 20px;
    width: 20px;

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
.download-tv-page-template {
    display: flex;
    width: 200px;
    align-items: baseline;
    white-space: nowrap;
    cursor: pointer;
}
</style>