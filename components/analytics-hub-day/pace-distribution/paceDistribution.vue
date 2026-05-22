<template>
    <div class="p-2 mobile-tracked">
        <div class="items-wrap-graph">
            <div class="d-flex mt-2">
            <span class="group-track-icon">
                <img src="../../../assests/icons/edit.svg" />
            </span>
            <div class="group-weather-info">
                <p class="m-0 number-weather-group"> {{roundNumber}}%<span>/ {{distribution.avgGoal}}%</span></p>
                <p class="m-0 tag-track-group mt-1">Pace distribution</p>
            </div>

        </div>
        <div class="text-white mt-2">
                <el-dropdown :hide-on-click="true" trigger="hover">
                    <span class="el-dropdown-link">
                        <img src="../../../assests/icons/export-chart-icon.svg" alt="">
                    </span>
                    <el-dropdown-menu slot="dropdown" class="condition-dropdown">
                        <el-dropdown-item><span @click="downloadCsv">Download .csv</span></el-dropdown-item>
                        <el-dropdown-item> <span @click.prevent="captureAndDownloadScreenshot">Download .jpg</span>
                        </el-dropdown-item>
                        <el-dropdown-item> <span @click="handleFullscreenClickPace">Full Screen</span>
                        </el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>

            </div>

        </div>
        <VueJsonToCsv 
                    :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]"
                    csv-title="Pace Distribution"
                    :labels="{
                    PaceBracket: { title: 'Pace Bracket' },
                    Percentage: { title: 'Percentage' },
                    }"
                    @success="(val) => handleSuccess(val)"
                    @error="(val) => handleError(val)">
                  <button ref="downloadCSV" class="interaction-csv d-none" type="file">
                    <img src="~@/assests/icons/upload-csv.svg" alt="" />
                    Hidden Export CSV 
                  </button>
        </VueJsonToCsv>


        <div class="my-3">
            <el-row class="mb-2">
                <el-col :span="24" class="mobile-chart-overflow" >
                    <PaceDistributionChart v-show="getDayPaceDistributionData !== null"/>
                </el-col>
                <el-col :span="24" class="mobile-chart-overflow text-center set-position" v-if="getDayPaceDistributionData === null">
                    <img src="../../../assests/icons/loading-green.svg" alt="" class="loader-size">
                </el-col>

            </el-row>

        </div>
    </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import PaceDistributionChart from "../pace-distribution/paceDistributionChart.vue";
import { mapGetters } from 'vuex'
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

export default {

    mounted() {
    },

    computed: {
        ...mapGetters('analyticsDay', ['getDayPaceDistributionData', 'getPayload']),

        distribution() {
            return this.getDayPaceDistributionData ? this.getDayPaceDistributionData : 'N/A'
        },
        roundNumber(){
            const number = this.getDayPaceDistributionData ? this.getDayPaceDistributionData?.avgOnPace : '0'
            const rounded = Math.round((number + Number.EPSILON) * 100) / 100
            return rounded

        }
    },

    data() {
        return {
            csvData: [],
        }

    },


    methods: {
        handleFullscreenClickPace() {
    this.$root.$emit('handleFullscreenClickPace');
},
       //---------------------- Method to map group save images format ----------------------
       async captureAndDownloadScreenshot() {
            const element = document.querySelector('.pace-output');
            const originalHeight = element.scrollHeight;
            element.style.height = `${originalHeight}px`;
            const canvas = await html2canvas(element, { scrollY: -window.scrollY });
            element.style.height = `${originalHeight}px`;

            canvas.toBlob(blob => {
                saveAs(blob, 'pace-output.jpg');
            }, 'image/jpeg');
        },
        async downloadCsv(){
            console.log('payload', this.getPayload)
            this.$vToastify.success('Downloading… Your download will start soon')
            const payload = this.getPayload
            const payloadWithExportAction = {
                ...payload,
                action: 'export'
            }
            console.log('payloadWithExportAction', payloadWithExportAction)
            const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/analyticshub/paceDistribution`
            const response = await this.$axios.get(url, {params: payloadWithExportAction})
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
        handleError(val) {},
    },
    components: {
        PaceDistributionChart,
        VueJsonToCsv
    },
};
</script>

<style scoped>
.set-position {
    position: absolute;
    top: 70px;
}
.loader-size {
    width: 150px;
    height: 150px;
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

.pace-output {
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

.number-weather-group > span {
color: #6D6D6D;
font-family: "Barlow Condensed";
font-size: 14px;
font-style: normal;
font-weight: 500;
line-height: 100%; 
text-transform: uppercase;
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
.mobile-chart-overflow{
    overflow: auto !important;;
}
}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
    .mobile-tracked{
        margin-bottom: 10px !important;
    }
    .items-wrap-graph{
    flex-wrap: wrap;
    flex-direction: row;
    /* justify-content: space-between; */
    }
}
</style>