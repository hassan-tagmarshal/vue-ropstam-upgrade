<template>
  <div id="appl" v-if="isChartDataReady">
    <div id="chart" ref="chart">
      <div class="chart-span">
        <p class="chart-countdown track-countdown">
          <!-- <img src="../../assests/icons/delayed-tooltip.svg" alt=""> -->
          {{ mins }} <br /><span>mins</span>
        </p>
      </div>
      <apexcharts  type="donut" class="donut-chart" :width="175" :height="170"
        :options="chartOptions" :series="chartOptions.series" />
    </div>
  </div>
</template>

<script>
import VueApexCharts from 'vue3-apexcharts'
import { ref } from 'vue'
import { mapGetters } from 'vuex'

export default {
  props: {
    tagSidbarHeaderData: {
      type: Object,
      default: null,
    },
  },
  watch: {
    tagSidbarHeaderData: {
      handler(newValue, oldValue) {
        this.setGraphData()
      },
    },
  },
  components: {
    apexcharts: VueApexCharts,
  },
  data() {
    return {
      isChartDataReady: false, // Initially false
      donutRoundInfo: false,
      chartColors: '',
      chartPaceData: '',
      chartOptions: {
        colors: [
          ({ value, seriesIndex, w }) => {
            return this.paceWheelColors[seriesIndex]
          },
        ],
        holes: Array(18).fill(''),  // Initialize with default empty values

        legend: {
          show: false,
          fontSize: '14px',
          fontFamily: 'Helvetica, Arial',
          fontWeight: 400,
          itemMargin: {
            vertical: 1,
          },
          formatter: function (seriesName, opts) {
            return '<div class="legend-info">' + '<span>' + seriesName + '</span>' + '<span>' + opts.w.globals.series[opts.seriesIndex] + '</span>' + '</div>'
          },
        },
        dataLabels: {
          enabled: false,
        },
        labels: [],
        plotOptions: {
          pie: {
            expandOnClick: false,
            donut: {
              size: '50%',
              labels: {
                show: false,
                name: {
                  show: false,
                  fontSize: '12px',
                  fontFamily: 'Rubik',
                  color: '#fff',
                  offsetY: 0,
                },
                value: {
                  show: false,
                  fontSize: '12px',
                  fontFamily: 'Helvetica, Arial, sans-serif',
                  color: '#fff',
                  offsetY: 0,
                  formatter: function (val) {
                    return val
                  },
                },
              },
            },
          },
        },
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 800,
          animateGradually: {
            enabled: true,
            delay: 150,
          },
          dynamicAnimation: {
            enabled: true,
            speed: 350,
          },
        },
        tooltip: {
          custom: function ({ series, seriesIndex, dataPointIndex, w }) {
          // Ensure w.config.holes is accessible and correctly set
          const holeNumber = w.config.holes &&  w.config.holes[seriesIndex] ? w.config.holes[seriesIndex] : 'Unknown';
          const paceText = w.config.labels && w.config.labels[seriesIndex] ? w.config.labels[seriesIndex] : 'Incomplete';

          return (
            '<div class="arrow-box">' +
            '<div class="arrow-hole">' +
            `<img src='${require('../../assests/icons/flag.svg')}' alt="" class="flag-tooltip"> ` +
            '<span>' +
            `&nbsp; Hole ${holeNumber}` +  // Display the correct hole number
            '</span>' +
            '</div>' +
            '<div class="arrow-status">' +
            `<span class="color-bar" style='background-color:${w.globals.colors[seriesIndex]}'></span>` +
            `<span>` +
            ` ${paceText}` +  // Display the correct pace text
            `</span>` +
            '</div>' +
            '</div>'
          );
        }
        },

        stroke: {
          show: true,
          curve: ['smooth', 'straight', 'stepline'],
          // lineCap: 'butt',
          colors: ['#4A4A4A'],
          width: 2,
          dashArray: 1,
          borderRadius: 10,
        },
        datasets: [
          {
            borderColor: ['#ffffff'],
          },
        ],
        series: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
      },
    }
  },
  async mounted() {
    await this.setGraphData()
  },
  computed: {
    // ...mapGetters('tagSideBar', ['getRoundId']),
    getRoundId() {
      return this.$route.params.id ? this.$route.params.id : ''
    },
    paceWheelColors: {
      get() {
        return this.chartColors
      },
      set(value) {
        this.chartColors = value
      },
    },
    mins() {
      return this.getTagSideBarHeader.pace ? this.getTagSideBarHeader.pace.time : '0'
    },
    paceText: {
      get() {
        return this.getTagSideBarHeader ? (this.getTagSideBarHeader.pace ? this.getTagSideBarHeader.pace.text : '') : ''
      },
    },

    // holeNumber: {
    //   get() {
    //     return this.getTagSideBarHeader ? (this.getTagSideBarHeader.hole ? this.getTagSideBarHeader.hole.number : '') : ''
    //   },
    // },
    getTagSideBarHeader() {
      return this.tagSidbarHeaderData
    },
  },
  methods: {
    //----------------SET DONUT CHART DATA---------------
    async setGraphData() {
  this.paceWheelColors = '';
  const response = await this.tagSidbarHeaderData

  let arrData = Array(18).fill(0);
  let arrColors = Array(18).fill('');
  let arrHoles = Array(18).fill(''); // Store hole numbers separately

  if (response && response.holeTimes) {
    let secondSetIndex = 9;

    response.holeTimes.forEach((item) => {
      const holeIndex = item.hole - 1;

      if (holeIndex < 24 && arrData[holeIndex] === 0) {
        arrData[holeIndex] = 10;
        arrHoles[holeIndex] = item.hole; // Store hole number
        this.chartOptions.labels[holeIndex] = item.paceText || 'Incomplete';

        arrColors[holeIndex] = item.color;
      } else if (holeIndex < 9) {
        arrData[secondSetIndex] = 10;
        arrHoles[secondSetIndex] = item.hole; // Store hole number for 10-18
        this.chartOptions.labels[secondSetIndex] = item.paceText || 'Incomplete';

        arrColors[secondSetIndex] = item.color;
        secondSetIndex++;
      }
    });

    // Spread operator to force reactivity and update tooltip correctly
    const holeItem = this.chartOptions.holes = [...arrHoles];
    this.paceWheelColors = arrColors;
    this.chartOptions.series = arrData;
    this.isChartDataReady = true;
      }
    }
  },
}
</script>

<style>
.arrow-box {
  display: flex;
  height: 80px;
  padding: 5px;
  color: aliceblue;
  width: 100% !important;
  flex-direction: column;
  justify-content: space-around;
}


/* :v-deep .vue-apexcharts:nth-child(1){
  display:none !important;
} */
.arrow-box>.arrow-hole>span {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  /* or 12px */
  color: #ffffff;
}

.arrow-box>.arrow-status {
  display: flex;
}

.arrow-box>.arrow-status>img {
  width: 10px;
  height: auto;
}

.arrow-box>.arrow-status>span {
  font-family: 'Barlow Condensed';
  font-style: normal;
  font-weight: 500;
  font-size: 20px;
  line-height: 100%;
  /* or 20px */
  display: flex;
  align-items: center;
  color: #ffffff;
}

.arrow-box>.arrow-status,
.arrow-box>.arrow-hole {
  background: #353535;
  border-radius: 4px;
  padding: 5px;
}

.arrow-box>.arrow-hole {
  display: flex;
  align-items: flex-end;
  width: 100% !important;
}

.arrow-box>.arrow-status {
  display: flex;
  align-items: flex-end;
  width: 100% !important;
}

.donut-chart .apexcharts-tooltip {
  position: relative !important;
  width: 65% !important;
  left: -10px !important;
  top: -165px !important;
  transition: 0.15s ease all;
}

.arrow-status .color-bar {
  /* background-color: #E24535!important; */
  height: 25px !important;
  width: 2px !important;
  margin-right: 7px;
  border-radius: 3px;
}
</style>
