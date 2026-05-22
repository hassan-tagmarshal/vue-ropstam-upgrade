<template>
  <div id="app">
    <div id="chart" ref="chart" v-if="paceInfo">
      <div class="chart-span">
        <p class="chart-countdown">
          <!-- <img src="../../assests/icons/delayed-tooltip.svg" alt=""> -->
          {{ mins }} <br /><span>mins</span>
        </p>
      </div>
      <apexcharts type="donut" class="donut-chart" :width="175" :height="170" :options="chartOptions" :series="series" />
    </div>
  </div>
</template>

<script>
import VueApexCharts from 'vue3-apexcharts'
import { ref } from 'vue'
import { mapGetters } from 'vuex'

export default {
  props: {
    playerData: {
      type: Object,
      default: null,
    },
    headerResponse: {
      type: Object,
      default: null,
    },
  },
  watch: {
    playerData: {
      immediate: true,
      deep: true,
      handler(newValue, oldValue) {
        // this.updateData()
      },
    },
    //-------UPDATE DATA ON API CALL-------
    headerResponse: {
      handler(newValue, oldValue) {
        this.tagSideBarHeaderData = newValue
        this.updateData()
      },
    },
  },
  components: {
    apexcharts: VueApexCharts,
  },
  data() {
    return {
      tagSideBarHeaderData: '',
      donutRoundInfo: false,
      chartColors: [],
      chartPaceData: '',
      chartOptions: {
        chart: { type: 'donut' },
        // defaulted to 18 elements
        labels: [
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
          'Incomplete',
        ],
        colors: [],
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
          style: {
            colors: ['#000'],
            fontSize: '14px',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 'bold',
            borderColor: '#000',
            borderWidth: 1,
            borderRadius: '5px',
            padding: {
              left: 10,
              right: 10,
              top: 5,
              bottom: 5,
            },
          },
        },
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
            const hole = this.headerResponse.holeTimes[seriesIndex].hole;
            return (
              '<div class="arrow-box">' +
              '<div class="arrow-hole">' +
              `<img src='${require('../../assests/icons/flag.svg')}' alt="" class="flag-tooltip"> ` +
              '<span>' +
              `&nbsp; Hole ${hole}` +
              '</span>' +
              '</div>' +
              '<div class="arrow-status">' +
              `<span class="color-bar" style='background-color:${w.globals.colors[seriesIndex]}'></span>` +
              `<span>` +
              ` ${w.globals.labels[seriesIndex]}` +
              `</span>` +
              '</div>' +
              '</div>'
            )
          }.bind(this),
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
      },
      // defaulted to 18 elements
      series: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
    }
  },
  mounted() {
    this.setGraphData()
  },
  computed: {
    ...mapGetters('tagSideBar', ['getRoundId']),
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
    getTagSideBarHeader() {
      return this.tagSideBarHeaderData
    },
    paceInfo() {
      return (this.playerData && this.playerData.roundId !== undefined);
    },
  },
  methods: {
    //------------------UPDATE GRAPH DATA-------------------
    updateData() {
      this.setGraphData()
    },
    //----------------SET DONUT CHART DATA---------------
    setGraphData() {
      const response = this.headerResponse
      if (response && response.holeTimes) {
        response.holeTimes.forEach((item, index) => {
          this.chartOptions.labels[index] = item['paceText']
          this.chartOptions.colors[index] = item['color']
        })
        this.series = response.holeTimes.map(item => 10)
      }
    },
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

.arrow-box > .arrow-hole > span {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  /* or 12px */
  color: #ffffff;
}

.arrow-box > .arrow-status {
  display: flex;
}

.arrow-box > .arrow-status > img {
  width: 10px;
  height: auto;
}

.arrow-box > .arrow-status > span {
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

.arrow-box > .arrow-status,
.arrow-box > .arrow-hole {
  background: #353535;
  border-radius: 4px;
  padding: 5px;
}

.arrow-box > .arrow-hole {
  display: flex;
  align-items: flex-end;
  width: 100% !important;
}

.arrow-box > .arrow-status {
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
