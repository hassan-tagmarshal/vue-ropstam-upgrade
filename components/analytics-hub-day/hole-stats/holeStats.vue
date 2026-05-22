<template>
  <div class="p-2 mobile-tracked">
    <div class="mt-2 items-wrap-graph">
      <div class="d-flex set-wrap-graph">
        <div class="d-flex mt-2 w-25">
          <span class="group-track-icon">
            <img src="../../../assests/icons/condition-weather.svg" />
          </span>
          <div class="group-weather-info">
            <p class="m-0 number-weather-group">{{ holeStats.holesOnPace }}<span>/
                {{ holeStats.totalHoles }}</span></p>
            <p class="m-0 tag-track-group mt-1">hole stats</p>
          </div>
        </div>
        <div class="d-flex mt-2 w-75">
          <el-row class="w-100">
            <el-col :span="8">
              <div class="grd-content bg-dark-tracked p-2 me-2">
                <div class="group-track-holes">
                  <span class="tracked-line"
                    :style="{ backgroundColor: tees.color }"></span>
                  <div>
                    <p class="m-0 number-track-holes">Tees</p>
                    <p class="m-0 holes-track-number">{{ tees.value }} <span class="mins-avg-holestats">min avg</span>
                    </p>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grd-content bg-dark-tracked p-2 me-2">
                <div class="group-track-holes">
                  <span class="tracked-line"
                    :style="{ backgroundColor: fairway.color }"></span>
                  <div>
                    <p class="m-0 number-track-holes">Fairways</p>
                    <p class="m-0 holes-track-number">{{ fairway.value }} <span class="mins-avg-holestats">min
                        avg</span>
                    </p>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="grd-content bg-dark-tracked p-2">
                <div class="group-track-holes">
                  <span class="tracked-line"
                    :style="{ backgroundColor: green.color }"></span>
                  <div>
                    <p class="m-0 number-track-holes">Greens</p>
                    <p class="m-0 holes-track-number">{{ green.value }} <span class="mins-avg-holestats">min avg</span>
                    </p>
                  </div>
                </div>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
      <div class="text-white me-2 w-25 d-flex justify-content-end mobile-option">
        <el-dropdown :hide-on-click="true" trigger="hover">
          <span class="el-dropdown-link">
            <img src="../../../assests/icons/export-chart-icon.svg" alt="">
          </span>
          <el-dropdown-menu slot="dropdown" class="condition-dropdown">
            <el-dropdown-item v-if="isMobile"><span @click="handleScreenCaptureStats">Download
                .jpg</span></el-dropdown-item>
            <el-dropdown-item v-else><span @click.prevent="captureAndDownloadScreenshot">Download
                .jpg</span></el-dropdown-item>
            <el-dropdown-item><span @click="downloadCsv">Download .csv</span></el-dropdown-item>
            <el-dropdown-item><span @click="handleFullscreenStats">Full Screen</span></el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>
    <VueJsonToCsv :json-data="csvData.length ? csvData : [{ Message: 'No Data Found' }]" csv-title="Hole Stats" :labels="{
              Hole: { title: 'Hole' },
              TeeAverage: { title: 'Tee Average' },
              TeeTarget: { title: 'Tee Target' },
              FairwayAverage: { title: 'Fairway Average' },
              FairwayTarget: { title: 'Fairway Target' },
              GreenAverage: { title: 'Green Average' },
              GreenTarget: { title: 'Green Target' },
              HoleAverage: { title: 'Hole Average' },
              HoleTarget: { title: 'Hole target' },
              HoleAverage: { title: 'Hole Average' }
            }" @success="(val) => handleSuccess(val)" @error="(val) => handleError(val)">
      <button ref="downloadCSV" class="interaction-csv d-none" type="file">
        <img src="~@/assests/icons/upload-csv.svg" alt="" />
        Hidden Export CSV
      </button>
    </VueJsonToCsv>
    <div class="my-3 mobile-overflow-chart">
      <el-row class="mb-2">
        <el-col :span="24">
          <div class="stats-options">
            <div class="flex-wrap-playgroup mb-3">
              <div class="text-white starter-wrap">AVG PACE</div>
              <div v-for="(pace, index) in avgPaceArray" :key="index" class="text-white starter-wrapper">
                <span :style="{ color: pace.color }">
                  {{ pace.avgPace }}
                </span>
              </div>
            </div>
          </div>
          <div class="mobile-chart-overflow" v-if="getDayHoleStatsData !== null">
            <holeStatsChart />
          </div>
          <div class="mobile-chart-overflow text-center" v-else>
            <img src="../../../assests/icons/loading-green.svg" alt="" class="loader-size">
          </div>
          <div>
            <div class="flex-wrap-course">
              <div class="text-white starter-wrap-course" v-if="courseNames.length">
                <span style="width: 35px;"></span>
                <div style="width: 100%; display: flex; justify-content: space-around;">
                  <span v-for="(name, index) in courseNames" :key="index" style="min-width: 60px; text-align: center;">
                    {{ name }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import VueJsonToCsv from "vue-json-to-csv";
import holeStatsChart from "./holeStatsChart.vue";
import { mapGetters } from 'vuex'
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

export default {
  data() {
    return {
      csvData: [],
      isMobile: window.innerWidth < 1200
    };
  },
  mounted() {
    this.checkScreenSize();
    window.addEventListener('resize', this.checkScreenSize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.checkScreenSize);
  },
  computed: {
    ...mapGetters('analyticsDay', ['getDayHoleStatsData', 'getPayload']),
    holeStats() {
      return this.getDayHoleStatsData ? this.getDayHoleStatsData : 'N/A';
    },
    tees() {
      return this.getDayHoleStatsData ? this.getDayHoleStatsData.avgPerSection.tee : 'N/A';
    },
    fairway() {
      return this.getDayHoleStatsData ? this.getDayHoleStatsData.avgPerSection.fairway : 'N/A';
    },
    green() {
      return this.getDayHoleStatsData ? this.getDayHoleStatsData.avgPerSection.green : 'N/A';
    },
    courseNames() {
      // Use getDayHoleStatsData for correct course names
      if (this.getDayHoleStatsData && this.getDayHoleStatsData.courseNames) {
        return this.getDayHoleStatsData.courseNames;
      }
      return [];
    },
    avgPaceArray() {
      if (this.getDayHoleStatsData && Array.isArray(this.getDayHoleStatsData.data)) {
        return this.getDayHoleStatsData.data.map(item => ({
          avgPace: item.avgPace,
          color: item.color
        }));
      } else {
        return [];
      }
    },
  },

  methods: {
    handleFullscreenStats() {
      this.$root.$emit('handleFullscreenStats');
    },

    handleScreenCaptureStats() {
      this.$root.$emit('handleScreenCaptureStats');

    },

    //---------------------- Method to map group save images format ----------------------
    async captureAndDownloadScreenshot() {
      const element = document.querySelector('.stats-output');
      const originalHeight = element.scrollHeight;
      element.style.height = `${originalHeight}px`;
      const canvas = await html2canvas(element, { scrollY: -window.scrollY });
      element.style.height = `${originalHeight}px`;

      canvas.toBlob(blob => {
        saveAs(blob, 'stats-output.jpg');
      }, 'image/jpeg');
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
      const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/analyticshub/holeStats`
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
    handleError(val) { },
    checkScreenSize() {
      this.isMobile = window.innerWidth < 1200;
    }
  },
  components: {
    holeStatsChart,
    VueJsonToCsv
  }
};
</script>

<style scoped>
.loader-size {
  width: 150px;
  height: 150px;
}

.items-wrap-graph {
  display: flex;
  justify-content: space-between;
}

.set-wrap-graph {
  width: 75% !important;
}
.starter-wrap-course {
  width: 100%;
  /* border-right: 0.5px solid #4A4A4A; */
  display: flex;
  align-items: center;
  color: #FFF;
  justify-content: center;
  text-align: right;
  font-family: "Barlow Condensed";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-transform: uppercase;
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

.stats-output {
  background-color: #222 !important;
}

.flex-wrap-course {
  display: flex;
  justify-content: space-between;
  padding: 4px;
  background: #2C2B2B;
}

.mins-avg-holestats {
  color: #FFF;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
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

.tracked-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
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

.tracked-line {
  height: auto;
  width: 3px;
  margin-right: 7px;
  /* background: #89BF40; */
  border-radius: 10px;
}

.group-track-holes {
  display: flex
}

.number-tracked-edit {
  color: var(--Tag-Green, #89BF40);
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  cursor: pointer;
}

.flex-wrap-playgroup {
  display: flex;
  /* align-items: center; */
  justify-content: space-between;
  padding: 10px;
  border-radius: 4px;
  background: #2C2B2B;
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

.event-wrapper {
  width: 34px;
  text-align: center;
  border-right: 0.5px solid #4A4A4A;
}

.event-wrapper span {
  border-radius: 20px;
  background: var(--Tag-Yellow, #FFD700);
  color: #222;
  text-align: center;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  padding: 2px;
}

.event-wrap {
  width: 92px;
  border-right: 0.5px solid #4A4A4A;
  display: flex;
  align-items: center;
  color: #FFF;
  justify-content: center;

  text-align: right;
  font-family: "Barlow Condensed";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-transform: uppercase;
}


.starter-wrapper {
  width: 35px;
  text-align: center;
}

.starter-wrapper span {
  /* color: var(--Tag-Green, #89BF40); */
  font-family: "Barlow Condensed";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-transform: uppercase;
  padding: 2px;
}

.starter-wrap {
  width: 65px;
  border-right: 0.5px solid #4A4A4A;
  display: flex;
  align-items: center;
  color: #FFF;
  justify-content: center;
  text-align: right;
  font-family: "Barlow Condensed";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-transform: uppercase;
}

.flex-wrap-playgroup .event-wrapper:last-child {
  border-right: none !important;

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
  width: auto;

}

.group-weather-info {
  display: flex;
  flex-direction: column;
  padding-left: 10px;
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
  .stats-options {
    width: 860px;

  }

  .mobile-overflow-chart {
    overflow: auto !important;
  }

}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
  .mobile-tracked {
    margin-bottom: 10px !important;
  }

  .mobile-option {
    width: 100% !important;
  }

  .set-wrap-graph {
    width: 100% !important;
  }

  .items-wrap-graph {
    flex-wrap: wrap;
    flex-direction: row;
    justify-content: space-between;
  }
}
</style>