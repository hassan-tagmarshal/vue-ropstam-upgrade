<template>
    <div class="p-2 mobile-tracked">

        <div class="items-wrap-graph">
            <div class="d-flex mt-2">
                <span class="group-track-icon">
                    <img src="../../../assests/icons/group-track.svg" />
                </span>
                <!-- <p style="color: aliceblue;">{{ getGroupsTrackedData }}</p> -->
                <div class="group-track-info">
                    <p class="m-0 number-track-group">{{ groupsTrackedData.groupsTracked || '0' }}</p>
                    <p class="m-0 tag-track-group mt-1">Groups tracked</p>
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
                        <el-dropdown-item> <span @click="handleFullscreenClickTracked">Full Screen</span>
                        </el-dropdown-item>
                    </el-dropdown-menu>
                </el-dropdown>

            </div>
        </div>
        <VueJsonToCsv :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]" csv-title="Groups Tracked"
            :labels="{
                GroupsTracked: { title: 'Groups Tracked' },
                Eighteen: { title: 'Eighteen' },
                Nine: { title: 'Nine' },
                Shotguns: { title: 'Shotguns' },
                OnePlayer: { title: 'One Player' },
                TwoPlayers: { title: 'Two Players' },
                ThreePlayers: { title: 'Three Players' },
                FourPlayers: { title: 'Four Players' },
                FivePlayers: { title: 'Five Players' },
                SixPlayers: { title: 'Six Players' },
                Unassigned: { title: 'Unassigned' },
            }" @success="(val) => handleSuccess(val)" @error="(val) => handleError(val)">
            <button ref="downloadCSV" class="interaction-csv d-none" type="file">
                <img src="~@/assests/icons/upload-csv.svg" alt="" />
                Hidden Export CSV
            </button>
        </VueJsonToCsv>
        <div class="my-3">
            <el-row>
                <el-col :span="8">
                    <div class="grid-content bg-dark-tracked p-2">
                        <div class="group-track-holes">
                            <p class="m-0 number-track-holes">18 holes:</p>
                            <p class="m-0 holes-track-number">{{ groupsTrackedData.eighteen || '0' }}</p>
                        </div>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="grid-content bg-dark-tracked p-2">
                        <div class="group-track-holes">
                            <p class="m-0 number-track-holes">9 holes:</p>
                            <p class="m-0 holes-track-number">{{ groupsTrackedData.nine || '0' }}</p>
                        </div>
                    </div>
                </el-col>
                <el-col :span="8">
                    <div class="grid-content bg-dark-tracked p-2">
                        <div class="group-track-info">
                            <p class="m-0 number-track-holes">Shotgun:</p>
                            <p class="m-0 holes-track-number">{{ groupsTrackedData.shotguns || '0' }}</p>
                        </div>
                    </div>
                </el-col>
            </el-row>

        </div>

        <div class="group-size-tracked">
            <el-row>
                <el-col :xs="7" :sm="7" :md="7" :lg="7" :xl="7">
                    <div class="group-size-text">
                        <p class="mb-1">
                            Group Sizes:
                        </p>
                    </div>

                    <div v-for="(value, key) in groupsTrackedData?.groupSizes" :key="key">
                        <div class="group-size-wrap">
                            <div class="group-player-wrap">
                                <span class="player-group-dot" :style="{ opacity: value.opacity }"></span>
                                <!-- Render group size label dynamically based on key -->
                                <p class="mb-2">{{ getGroupSizeLabel(key) || 'N/A' }}: <span>{{ value.value || 'N/A'
                                        }}</span></p>
                            </div>
                        </div>
                    </div>
                </el-col>

                <el-col :xs="17" :sm="17" :md="17" :lg="17" :xl="17">

                    <div class="grid-content mobile-chart-overflow" v-if="getGroupsTrackedData !== null">
                        <groupTrackedGraph />
                    </div>
                    <div class="grid-content mobile-chart-overflow" v-else>
                        <img src="../../../assests/icons/loading-green.svg" alt="" class="loader-size">
                    </div>
                </el-col>
            </el-row>
        </div>

    </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import groupTrackedGraph from "../group-tracked/groupTrackedGraph.vue";
import { mapGetters } from 'vuex'
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

export default {

    mounted() {

    },
    computed: {
        ...mapGetters('analytics', ['getGroupsTrackedData', 'getPayload']),

        groupsTrackedData() {
            return this.getGroupsTrackedData ? this.getGroupsTrackedData : 'N/A'
        },
    },
    data() {
        return {
            csvData: [],
            isGroupFlag: false
        }

    },


    methods: {
        handleFullscreenClickTracked() {
            this.$root.$emit('handleFullscreenClickTracked');
        },
        //---------------------- Method to map group save images format ----------------------

        async captureAndDownloadScreenshot() {
            const element = document.querySelector('.tacked-output');
            const originalHeight = element.scrollHeight;
            element.style.height = `${originalHeight}px`;
            const canvas = await html2canvas(element, { scrollY: -window.scrollY });
            element.style.height = `${originalHeight}px`;

            canvas.toBlob(blob => {
                saveAs(blob, 'tacked-output.jpg');
            }, 'image/jpeg');
        },
        //---------------------- Method to map group size key to display label ----------------------
        getGroupSizeLabel(key) {
            switch (key) {
                case 'singlePlayers':
                    return 'Single';
                case 'twoPlayers':
                    return '2 Players';
                case 'threePlayers':
                    return '3 Players';
                case 'fourPlayers':
                    return '4 Players';
                case 'fivePlayers':
                    return '5 Players';
                case 'sixPlayers':
                    return '6 Players';
                case 'unassigned':
                    return 'Unassigned';
                default:
                    return key; // Use the key itself if no label mapping is specified
            }
        },
        async downloadCsv() {
            this.$vToastify.success('Downloading… Your download will start soon')
            const payload = this.getPayload
            const payloadWithExportAction = {
                ...payload,
                action: 'export'
            }
            console.log('payloadWithExportAction', payloadWithExportAction)
            const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/analyticshub/groupstracked`
            const response = await this.$axios.get(url, { params: payloadWithExportAction })
            this.csvData = this.parseCSV(response.data)
            setTimeout(() => {
                this.$refs.downloadCSV.click()
            }, 1000)
        },
        parseCSV(csvString) {
            // Split the CSV string into rows
            const rows = csvString.trim().split("\n");

            // Extract headers from the first row and remove spaces
            const headers = rows[0].split(",").map((header) => header.trim());

            // Determine if the response is the 'Title,Value' format
            if (headers.includes('Title') && headers.includes('Value')) {
                // Initialize an object to store key-value pairs
                const result = {};

                // Process each row starting from the second row
                for (let i = 1; i < rows.length; i++) {
                    const [title, value] = rows[i].split(",").map((item) => item.trim());
                    result[title] = value; // Use the title as key and value as the value
                }

                return [result]; // Return an array with a single object
            }

            // If response is in the original format
            const result = [];
            for (let i = 1; i < rows.length; i++) {
                const row = rows[i];
                const values = row.split(",");
                const obj = {};
                headers.forEach((header, index) => {
                    obj[header] = values[index] ? values[index].trim() : "";
                });
                result.push(obj);
            }

            return result;
        },
        handleSuccess(val) {
            console.log("successData", val);
        },
        handleError(val) { },
    },
    components: {
        groupTrackedGraph,
        VueJsonToCsv
    },
};
</script>

<style scoped>
.loader-size {
    width: 150px;
    height: 150px;
}

.group-size-tracked {
    height: 185px !important;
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

.tacked-output {
    background-color: #222 !important;
}

.group-track-icon img {
    width: auto;
    height: 20px;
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

.number-track-group {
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

.group-track-info {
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

@media only screen and (min-width: 350px) and (max-width: 1200px) {
    .mobile-tracked {
        margin-bottom: 10px !important;
    }

    .items-wrap-graph {
        flex-wrap: wrap;
        flex-direction: row;
        /* justify-content: space-between; */
    }
}
</style>