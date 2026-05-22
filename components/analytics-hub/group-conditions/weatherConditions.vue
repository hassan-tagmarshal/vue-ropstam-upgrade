<template>
    <div class="p-2 mobile-tracked weather-block">

        <div class="mt-2 items-wrap-graph">
            <div class="d-flex">
                <span class="group-track-icon">
                    <img src="../../../assests/icons/condition-weather.svg" />
                </span>
                <div class="group-weather-head">
                    <p class="m-0 number-weather-group">
                        {{ conditions.min }} <span>{{ conditions.unit === 'imperial' ? '°F' : '°C' }}</span>
                        / {{ conditions.max }} <span>{{ conditions.unit === 'imperial' ? '°F' : '°C' }}</span></p>
                    <p class="m-0 tag-track-group mt-1">Conditions</p>
                </div>
            </div>

            <div class="text-white">
                <el-dropdown :hide-on-click="true" trigger="hover">
                    <span class="el-dropdown-link">
                        <img src="../../../assests/icons/export-chart-icon.svg" alt="">
                    </span>
                    <el-dropdown-menu slot="dropdown" class="condition-dropdown">
                        <el-dropdown-item><span @click="downloadCsv">Download .csv</span></el-dropdown-item>
                        <el-dropdown-item> <span @click.prevent="captureAndDownloadScreenshot">Download .jpg</span>
                        </el-dropdown-item>

                    </el-dropdown-menu>
                </el-dropdown>

            </div>
        </div>
        <VueJsonToCsv 
                    :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]"
                    csv-title="Weather Conditions"
                    :labels="{
                    datetime: { title: 'Date & Time' },
                    max: { title: 'Max' },
                    min: { title: 'Min' },
                    icon: { title: 'Icon' },
                    rainfall: { title: 'Rainfall' },
                    windDirection: { title: 'Wind Direction' },
                    }"
                    @success="(val) => handleSuccess(val)"
                    @error="(val) => handleError(val)">
                  <button ref="downloadCSV" class="interaction-csv d-none" type="file">
                    <img src="~@/assests/icons/upload-csv.svg" alt="" />
                    Hidden Export CSV 
                  </button>
        </VueJsonToCsv>

        <div class="my-3 over-flow-weather" v-if="getConditionsData !== null">
            <el-row v-for="(item, index) in conditions.data" :key="index" class="mb-2 bg-dark-tracked">
                <el-col :span="6">
                    <div class="grd-content  p-2">
                        <div class="group-track-holes">
                            <p class="m-0 number-track-holes">{{ item.dateOrTime }}</p>
                            <p class="m-0 holes-track-number">{{ item.day }}</p>
                        </div>
                    </div>
                </el-col>
                <el-col :span="10">
                    <div class="grid-content p-2">
                        <div class="group-weather-info">
                            <div class="d-flex item-weather-condition">
                                <p class="m-0 number-track-holes-value" v-if="item.temp !== undefined">{{ item.temp }}</p>
                                <p class="m-0 number-track-holes-value" v-else>{{ item.dailyTempHigh }}/{{ item.dailyTempLow }}</p>
                                <p class="m-0 holes-track-number-value">{{ conditions.unit === 'imperial' ? '°F' : '°C' }}</p>
                            </div>

                            <div class="d-flex item-weather-item">
                                <img :src="getIconUrl(item.icon)" alt="" class="ps-3">
                                <p v-if="item.rainfall" class="m-0 holes-track-rainfall-value">{{ item.rainfall }}<span style="text-transform: lowercase;">{{ conditions.unit === 'imperial' ? 'in' : 'mm' }}</span></p>
                            </div>

                        </div>
                    </div>
                </el-col>

                <el-col :span="8">
                    <div class="grid-content p-2">
                        <div class="group-weather-info-wind">
                            <p class="m-0 holes-track-number-info">{{ item.windSpeed }}</p>
                            <img :style="{ transform: 'rotate(' + item.windDirection + 'deg)' }"
                                src="../../../assests/icons/arrow-left-top.svg" alt="">
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div class="my-3 over-flow-weather text-center" v-else>
            <img src="../../../assests/icons/loading-green.svg" alt="" class="loader-size">
        </div>

    </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import { mapGetters } from 'vuex'
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
export default {

    mounted() {

    },
    computed: {
        ...mapGetters('analytics', ['getConditionsData', 'getPayload']),

        conditions() {
            if (this.getConditionsData) return this.getConditionsData;
            return { min: '', max: '', unit: 'imperial', data: [] };
        },
        getIconUrl() {
            return (icon) => {
                if (!icon) return require('../../../assests/icons/cloudy-weather.svg');
                const i = icon.toLowerCase();

                if (i === 'thunderstorm') return require('../../../assests/icons/thunderstorm-weather.svg');
                if (i === 'snow') return require('../../../assests/icons/snow-weather.svg');
                if (i === 'rain') return require('../../../assests/icons/rain-weather.svg');
                if (i === 'windy') return require('../../../assests/icons/windy-weather.svg');
                if (i === 'cloudy') return require('../../../assests/icons/cloudy-weather.svg');
                if (i === 'clear') return require('../../../assests/icons/clear-weather.svg');
                if (i === 'sunny') return require('../../../assests/icons/sunny-weather.svg');

                return require('../../../assests/icons/cloudy-weather.svg');
            }
        },
        
    },
    data() {
        return {
            csvData: [],
        }

    },


    methods: {

        async captureAndDownloadScreenshot() {
            const element = document.querySelector('.weather-output');
            const originalHeight = element.scrollHeight;
            element.style.height = `${originalHeight}px`;
            const canvas = await html2canvas(element, { scrollY: -window.scrollY });
            element.style.height = `${originalHeight}px`;

            canvas.toBlob(blob => {
                saveAs(blob, 'weather-output.jpg');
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
            const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/analyticshub/conditions`
            const response = await this.$axios.get(url, {params: payloadWithExportAction})
            this.csvData = this.parseCSV(response.data)
            setTimeout(() => {
                this.$refs.downloadCSV.click()
            }, 1000)
        },
        parseCSV(csvString) {
            // Split the CSV string into rows
            const rows = csvString.split("\n");
            
            // Extract headers from the first row and remove spaces
            const headers = rows[0].split(",").map((header) => header.trim());
            
            // Initialize an array to store the result objects
            const result = [];
            
            // Process each row starting from the second row
            for (let i = 1; i < rows.length; i++) {
                const row = rows[i];
                // Split each row into values
                const values = row.split(",");
                // Create an object with headers as keys and values as values
                const obj = {};
                headers.forEach((header, index) => {
                    obj[header] = values[index] ? values[index].trim() : "";
                });
                // Push the object to the result array
                result.push(obj);
            }
            
            return result;
        },
        handleSuccess(val) {
            console.log("successData", val);
        },
        handleError(val) {},
    },
    components: {
        VueJsonToCsv,
    },
};
</script>

<style scoped>
.loader-size {
    width: 150px;
    height: 150px;
}
.condition-dropdown {
    background-color: #222 !important;
    border: none;

}
.item-weather-condition{
    width: 45px !important;
}
.item-weather-item{
    padding-left: 10px !important;
    padding-right: 30px !important;
    width: 85px !important;
    justify-content: space-between !important;
    align-items: center !important;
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

.weather-output {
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

.items-wrap-graph {
    display: flex;
    justify-content: space-between;
}

.group-track-icon img {
    width: auto;
    height: 20px;
}

.number-weather-group>span {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 100%;
    text-transform: uppercase;
}

.group-track-holes {
    border-right: 0.5px solid #4A4A4A;
    text-align: center;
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
    margin-right: 5px !important;
}

.group-weather-info {
    display: flex;
    /* flex-direction: column; */
    padding-left: 10px;
    height: 39px;
    align-items: center;
}

.group-weather-info-wind {
    display: flex;
    /* flex-direction: column; */
    padding: 0px 10px;
    height: 100%;
    justify-content: flex-end;
    align-items: center;
    height: 39px !important;
}

.group-weather-head {
    display: flex;
    flex-direction: column;
    padding-left: 10px;
    align-items: flex-start;
}

.group-weather-info .number-track-holes-value {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    text-transform: uppercase;
}

.group-weather-info-wind .number-track-holes-value {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    text-transform: uppercase;
}

.group-weather-info .holes-track-number-value {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    padding-top: 15px;
    padding-left: 5px;
    line-height: 100%;
    text-transform: uppercase;
}


.group-weather-info .holes-track-rainfall-value {
    padding-left: 20px;
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    /* padding-left: 25px; */
    width: 7px;
    text-transform: uppercase;
}


.group-weather-info-wind .holes-track-number-value {
    color: #FFF;
    font-family: "Barlow Condensed";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    padding-top: 8px;
    padding-left: 5px;
    line-height: 100%;
    text-transform: uppercase;
}

.group-weather-info .holes-track-number-info {
    color: #FFF;
    text-align: center;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    padding-right: 10px;
}

.group-weather-info-wind .holes-track-number-info {
    color: #FFF;
    text-align: center;
    font-family: Roboto;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    padding-right: 10px;
}

.group-weather-info img {
    height: 18px;
}

.group-weather-info-wind img {
    height: 18px;
}

.over-flow-weather {
    height: 240px;
    overflow: auto;
    border-radius: 4px;
}
.over-flow-weather::-webkit-scrollbar {
    width: 4px;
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

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(34, 34, 34, 0.6);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 10;
  color: white;
  border-radius: 10px;
  font-family: "Barlow Condensed";
  font-size: 20px;
  text-align: center;
}

.weather-block{
    position: relative;
}
</style>