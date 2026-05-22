<template>
    <div class="p-2 mobile-tracked">


        <div class="d-flex justify-content-between items-wrap-graph">
            <div class="d-flex justify-content-between w-100">
                <div class="d-flex mt-2 me-4">
                    <!-- <p style="color: beige;">{{ timeArray }}</p> -->
                    <span class="group-track-icon">
                        <img src="../../../assests/icons/edit.svg" />
                    </span>
                    <div class="group-weather-info">
                        <p class="m-0 number-weather-group">{{ averageRoundTimeData.avgRoundTime || 'N/A' }}
                            <span>/{{ averageRoundTimeData?.avgGoalTime || 'N/A' }}</span>
                        </p>
                        <p class="m-0 tag-track-group mt-1">Average round time</p>
                    </div>

                </div>

                <div class="d-flex mt-2 me-2 pe-2  mobile-accuracy">

                    <div class="average-round-info mb-2 me-3" v-if="showTeeTimeBracket">
                        <p class="m-0 number-average-group">Tee Time Bracket</p>
                        <p class="m-0 average-track-group mt-1">{{ teeTimeBracket || 'N/A' }}</p>
                    </div>
                    <div class="average-round-info mb-2 me-3">
                        <p class="m-0 number-average-group">Groups Tracked</p>
                        <p class="m-0 average-track-group mt-1">
                            {{ typeof currentGroupsTracked !== 'undefined' && currentGroupsTracked !== null ?
                                currentGroupsTracked : (typeof averageRoundTimeData.groupsTracked !== 'undefined' &&
                                    averageRoundTimeData.groupsTracked !== null ? averageRoundTimeData.groupsTracked : 'N/A') }}
                        </p>
                    </div>
                    <div class="d-flex average-round-info mb-2 me-3">
                        <span class="average-round-stick" :style="{ backgroundColor: barColor }" />
                        <div>
                            <p class="m-0 number-average-group">Avg Round Time</p>
                            <p class="m-0 average-track-group mt-1">{{ currentRoundTime ||
                                averageRoundTimeData.avgRoundTime || 'N/A' }}</p>
                        </div>

                    </div>
                    <div class="d-flex average-round-info mb-2">
                        <span class="average-round-stick" style="background-color: #197C9A" />
                        <div>
                            <p class="m-0 number-average-group">Goal Time</p>
                            <p class="m-0 average-track-group mt-1">{{ currentGoalTime ||
                                averageRoundTimeData.avgGoalTime
                                || 'N/A' }}</p>
                        </div>

                    </div>
                </div>
            </div>

            <div class="text-white mt-2 mobile-option">
                <el-dropdown :hide-on-click="true" trigger="hover">
                    <span class="el-dropdown-link">
                        <img src="../../../assests/icons/export-chart-icon.svg" alt="">
                    </span>
                    <el-dropdown-menu slot="dropdown" class="condition-dropdown">
                        <el-dropdown-item><span @click="downloadCsv">Download .csv</span></el-dropdown-item>
                        <el-dropdown-item v-if="isMobile"><span @click="handleScreenCaptureAverage">Download
                                .jpg</span></el-dropdown-item>
                        <el-dropdown-item v-else> <span @click.prevent="captureAndDownloadScreenshot">Download
                                .jpg</span>
                        </el-dropdown-item>
                        <el-dropdown-item> <span @click="handleFullscreenClick">Full Screen</span>
                        </el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>

            </div>
        </div>

        <VueJsonToCsv :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]" csv-title="Avg. Round Time"
            :labels="{
                TeetimeBracket: { title: 'Teetime Bracket' },
                GroupsTracked: { title: 'Groups Tracked' },
                AverageRoundTime: { title: 'Average RoundTime' },
                AverageGoalTime: { title: 'Average GoalTime' },
            }" @success="(val) => handleSuccess(val)" @error="(val) => handleError(val)">
            <button ref="downloadCSV" class="interaction-csv d-none" type="file">
                <img src="~@/assests/icons/upload-csv.svg" alt="" />
                Hidden Export CSV
            </button>
        </VueJsonToCsv>

        <div class="my-3">
            <el-row class="mb-2">
                <el-col :span="24" class="mobile-chart-overflow" v-if="getDayAverageRoundTimeData !== null">
                    <averageRoundChart @mouse-over-category="handleMouseOverCategory"
                        @mouse-leave-category="handleMouseLeave" />
                </el-col>
                <el-col :span="24" class="mobile-chart-overflow text-center" v-else>
                    <img src="../../../assests/icons/loading-green.svg" alt="" class="loader-size">
                </el-col>

            </el-row>

        </div>


    </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import averageRoundChart from "./averageRoundChart.vue";
import { mapGetters } from 'vuex'
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
export default {
    data() {
        return {
            csvData: [],
            showTeeTimeBracket: false,
            teeTimeBracket: '',
            currentGroupsTracked: null,
            currentRoundTime: null,
            currentGoalTime: null,
            isMobile: window.innerWidth < 1200,
            barColor: ''
        }

    },

    mounted() {
        this.checkScreenSize();
        window.addEventListener('resize', this.checkScreenSize);
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.checkScreenSize);
    },
    computed: {
        ...mapGetters('analyticsDay', ['getDayAverageRoundTimeData', 'getPayload']),
        averageRoundTimeData() {
            return this.getDayAverageRoundTimeData ? this.getDayAverageRoundTimeData : 'N/A'
        },
    },

    methods: {
        handleFullscreenClick() {
            this.$root.$emit('triggerFullscreenAverage');
        },
        handleScreenCaptureAverage() {
            this.$root.$emit('handleScreenCaptureAverage');
        },
        checkScreenSize() {
            this.isMobile = window.innerWidth < 1200;
        },
        //---------------------- Method to map group save images format ----------------------
        async captureAndDownloadScreenshot() {
            const element = document.querySelector('.round-output');
            const originalHeight = element.scrollHeight;
            element.style.height = `${originalHeight}px`;
            const canvas = await html2canvas(element, { scrollY: -window.scrollY });
            element.style.height = `${originalHeight}px`;

            canvas.toBlob(blob => {
                saveAs(blob, 'round-output.jpg');
            }, 'image/jpeg');
        },
        handleMouseOverCategory(tooltip) {
            console.log('handleMouseOverCategory', tooltip)
            this.showTeeTimeBracket = true
            this.teeTimeBracket = tooltip.category.replace('to', '-')
            if (tooltip.tooltipInfo) {
                this.currentGroupsTracked = tooltip.tooltipInfo.groupsTracked !== null ? tooltip.tooltipInfo.groupsTracked : null
                if (tooltip.tooltipInfo.avgRoundTime && tooltip.tooltipInfo.avgGoalTime) {
                    const roundTime = new Date(`1970-01-01T${tooltip.tooltipInfo.avgRoundTime}Z`);
                    const goalTime = new Date(`1970-01-01T${tooltip.tooltipInfo.avgGoalTime}Z`);
                    this.barColor = roundTime.getTime() < goalTime.getTime() ? '#89BF40' : '#E63946';
                } else {
                    this.barColor = null
                }
                this.currentRoundTime = tooltip.tooltipInfo.avgRoundTime !== null ? tooltip.tooltipInfo.avgRoundTime : null
                this.currentGoalTime = tooltip.tooltipInfo.avgGoalTime !== null ? tooltip.tooltipInfo.avgGoalTime : null
            } else {
                this.currentGroupsTracked = null
                this.currentRoundTime = null
                this.currentGoalTime = null
                this.barColor = null
            }
        },
        handleMouseLeave() {
            this.showTeeTimeBracket = false
            this.currentGroupsTracked = null
            this.currentRoundTime = null
            this.currentGoalTime = null
        },
        async downloadCsv() {
            console.log('payload', this.getPayload)
            this.$vToastify.success('Downloading… Your download will start soon')
            const payload = this.getPayload
            const payloadWithExportAction = {
                ...payload,
                action: 'export'
            }
            console.log('payloadWithExportAction', payloadWithExportAction)
            const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/analyticshub/avgroundtime`
            const response = await this.$axios.get(url, { params: payloadWithExportAction })
            this.csvData = this.parseCSV(response.data)
            setTimeout(() => {
                this.$refs.downloadCSV.click()
            }, 1000)
        },
        parseCSV(csvString) {
            // Split the CSV string into rows
            const rows = csvString.trim().split('\n')
            // Extract headers from the first row and remove spaces
            const headers = rows.shift().split(',').map(header => header.trim().replace(/\s+/g, ''))
            // Initialize an array to store the result objects
            const result = []
            // Process each row
            rows.forEach(row => {
                // Split each row into values
                const values = row.split(',')
                // Create an object with headers as keys and values as values
                const obj = {}
                headers.forEach((header, index) => {
                    obj[header] = values[index] ? values[index].trim() : ''
                });
                // Push the object to the result array
                result.push(obj)
            })
            return result
        },
        handleSuccess(val) {
            console.log("successData", val);
        },
        handleError(val) { },
    },
    components: {
        averageRoundChart,
        VueJsonToCsv
    },
};
</script>

<style scoped>
.loader-size {
    width: 200px;
    height: 200px;
}

.items-wrap-graph {
    display: flex;
    justify-content: space-between;
}

.condition-dropdown {
    background-color: #222 !important;
    border: none;

}

.condition-dropdown span {
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    color: #FFF;
    font-weight: 400;
}

.condition-dropdown .el-dropdown-menu__item:hover {
    background-color: #89BF40 !important;

}

.condition-dropdown .el-dropdown-menu__item:focus {
    background-color: #89BF40 !important;

}

.round-output {
    background-color: #222 !important;
}

.group-track-icon {
    border-radius: 100%;
    background: #353535;
    /* padding: 10px; */
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.group-track-icon img {
    width: auto;
    height: 20px;
}

.number-weather-group>span {
    color: #6D6D6D;

    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.average-round-stick {
    width: 3px;
    background: #89BF40;
    border-radius: 4px;
    margin-right: 8px;
}

.group-track-holes {
    border-right: 0.5px solid #4A4A4A;
}

.player-group-dot {
    width: 8px;
    height: 8px;
    display: flex;
    background: var(--Tag-Green, #89BF40);
    opacity: 0.4;
    border-radius: 100%;
    margin-right: 4px;
    margin-top: 5px;
}

.group-player-wrap {
    display: flex;
    /* align-items: center; */
}

.average-round-info {
    background: #2C2B2B;
    padding: 5px 10px;
    border-radius: 4px;
}

.number-average-group {
    color: #FFF;
    font-family: Roboto;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
}

.average-track-group {
    color: #FFF;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 700;
}

.group-player-wrap p {
    color: #FFF;
    font-family: Roboto;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
}

.group-player-wrap p>span {
    color: #FFF;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 700;

}

.number-weather-group {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.number-track-holes {
    color: #FFF;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
}

.group-size-text p {
    color: #FFF;

    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
}

.holes-track-number {
    color: #FFF;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
}

.number-track-group {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.tag-track-group {
    color: #6D6D6D;

    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.bg-dark-tracked {
    border-radius: 4px;
    background: #2C2B2B !important;
}

.group-weather-info {
    display: flex;
    flex-direction: column;
    padding-left: 10px;
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
    .mobile-chart-overflow {
        overflow: auto !important;
        ;
    }

}

@media only screen and (min-width: 350px) and (max-width: 685px) {
    .items-wrap-graph {
        flex-direction: column !important;
    }

    .mobile-accuracy {
        padding-right: 0px !important;
        margin-right: 0px !important;
        flex-direction: column;
        height: auto;
        justify-content: space-between;

    }

    .average-round-info {
        margin-right: 0px !important;
    }
}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
    .mobile-tracked {
        margin-bottom: 10px !important;
    }

    .mobile-option {
        text-align: right !important;
        width: 100% !important;
        padding-right: 10px !important;
    }

    .items-wrap-graph {
        flex-wrap: wrap;
        flex-direction: row;
        justify-content: space-between;
    }
}
</style>