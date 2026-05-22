<template>
  <div>
    <!-- Premium Round Information Popover  Start -->
    <template v-if="seen == false">
      <div class="highlighted-premium-hole p-0 mb-3" id="hide"> </div>
    </template>
    <!-- Premium Round Information Popover  Ends -->
    <div class="bar-menu" @dragover.stop @mouseleave="resetChartTitle">
      <p id="chartTitle" class="bar-chart-head bar-chart-title"> </p>
      <apexcharts v-if="isLoaded" class="bar-chart-sidebar" width="330" height="115" :options="chartOptions"
        :series="series" className="apex-charts" dir="ltr" />
    </div>
  </div>
</template>

<script>
import VueApexCharts from 'vue3-apexcharts'
import { mapGetters } from 'vuex'
import { checkVisibility } from '@/utils/helpers'

export default {
  props: {
    holeTimesToggle: {
      type: Boolean,
      default: true,
    },
    playerData: {
      type: Object,
      default: null,
    },
    holeTimesData: {
      type: Object,
      default: null,
    },
  },
  watch: {
    playerData: {
      immediate: true,
      deep: true,
      async handler(newValue, oldValue) {
        // await this.updateData();
      },
    },
    holeTimesToggle: {
      handler(newValue, oldValue) {
        this.seen = newValue
      },
    },
    getWidgetOrder: {
      handler(newValue, oldValue) {
        this.seen = checkVisibility(newValue, 'Hole Times')
      },
    },
  //   holeTimesData: {
  //   handler(newValue, oldValue) {
  //     if (!this.isLoaded) {  // Add a condition to avoid repeated calls
  //       this.holeTimesCollection = newValue
  //       this.updateData()
  //     }
  //   },
  //   deep: true,
  //   immediate: true,
  // },
  holeTimesData: {
      async handler(newValue, oldValue) {
        this.holeTimesCollection = newValue
        await this.updateData()
      },
    },
  },
  computed: {
    ...mapGetters('tagSideBar', ['getWidgetOrder', 'getRoundId']),
    barChartColors: {
      get() {
        return this.chartColors
      },
      set(value) {
        this.chartColors = value
      },
    },
  },
  async mounted() {
    this.resetChartTitle();
    await this.setGraphData()
    this.seen = checkVisibility(this.getWidgetOrder, 'Hole Times')
  },
  data() {
    return {
      xaxisLine: '',
      xaxisdata: '',
      holeTimesCollection: this.holeTimesData,
      chartColors: '',
      seen: true,
      isLoaded: false,
      chartOptions: {
        chartData: [],
        noData: {
          text: 'No Data',
        },
        selection: {
          enabled: false,
        },
        dataLabels: {
          enabled: false,
        },
        colors: [
          ({ value, seriesIndex, w }) => {
            return this.barChartColors[seriesIndex]
          },
        ],
        chart: {
          id: 'basic-bar',
          height: 115,
          type: 'bar',
          events: {
            click: function (chart, w, e) {
              // console.log(chart, w, e)
            },
          },
        },

        grid: {
          show: true,
          borderColor: '#90A4AE',
          strokeDashArray: 0,
          opacityFrom: 0,
          position: 'back',
          xaxis: {
            lines: {
              show: false,
            },
          },
          yaxis: {
            lines: {
              show: false,
            },
          },
          row: {
            colors: undefined,
            opacity: 0.9,
          },
          column: {
            colors: undefined,
            opacity: 1,
          },
          padding: {
            top: 0,
            right: 10,
            bottom: 0,
            left: 10,
          },
        },
        fill: {
          colors: undefined,
          opacity: 9,
          type: 'solid',
          gradient: {
            shade: 'dark',
            type: 'horizontal',
            shadeIntensity: 0.5,
            gradientToColors: undefined,
            inverseColors: true,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 50, 100],
            colorStops: [],
          },
        },
        plotOptions: {
          bar: {
            distributed: true,
            vetical: true,
            barHeight: '100%',
          },
        },
        legend: {
          show: false,
          showForSingleSeries: false,
          showForNullSeries: true,
          showForZeroSeries: true,
          position: 'bottom',
          horizontalAlign: 'center',
          floating: false,
          fontSize: '14px',
          fontFamily: 'Helvetica, Arial',
          fontWeight: 400,
          formatter: undefined,
          inverseOrder: false,
          width: undefined,
          height: undefined,
          tooltipHoverFormatter: undefined,
          customLegendItems: [],
          offsetX: 0,
          offsetY: 0,
          holeNumber:'',
          labels: {
            colors: undefined,
            useSeriesColors: false,
          },
          markers: {
            width: 12,
            height: 12,
            strokeWidth: 0,
            strokeColor: '#fff',
            fillColors: undefined,
            radius: 12,
            customHTML: undefined,
            onClick: undefined,
            offsetX: 0,
            offsetY: 0,
          },
          itemMargin: {
            horizontal: 5,
            vertical: 0,
          },
          onItemClick: {
            toggleDataSeries: true,
          },
          onItemHover: {
            highlightDataSeries: true,
          },
        },
        xaxis: {
          categories: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
          labels: {
            show: true,
            style: {
              colors: '#fff',
              fontSize: '8px',
              cssClass: 'apexcharts-xaxis-label',
            },
          },
        },
        yaxis: {
          min: 0,
          max: 20,
          tickAmount: 2,
        },
        tooltip: {
          custom: function ({ series, seriesIndex, dataPointIndex, w }) {
            // Get the hole number
            const chartTitleElement = document.getElementById('chartTitle') // Get the title element by ID
            if (chartTitleElement) {
              const holeNumber = w.config.chartData[dataPointIndex]?.hole
              chartTitleElement.textContent = holeNumber !== undefined ? `Hole ${holeNumber}` : 'Hole'
              // chartTitleElement.textContent = `Hole times`
            }
            return `<div class="arrow-box-bar">
                      <div class="arrow-row">
                          <div class="arrow-status-times d-flex">
                              <span  class='color-bar-projected' style='background-color:#0090D0 !important;'></span>
                              <div class="times-inner">
                                  <span>${w.config.chartData[dataPointIndex].target}</span><span class="time-barchart-options">Target Time</span>
                              </div>
                          </div>
                          &nbsp;
                          <div class="arrow-status-times d-flex">
                              <span  class='color-bar-projected' style='background-color:${w.config.chartData[dataPointIndex].color}'></span>
                              <div class="times-inner">
                                  <span>${w.config.chartData[dataPointIndex].time}</span><span class="time-barchart-options">Actual Time</span>
                              </div>
                          </div>
                      </div>
                  </div>`
            // <span  class='color-bar-projected' style='background-color:${w.config.chartData[dataPointIndex].color} !important;'>:style="{ 'background-color': ${w.config.chartData[dataPointIndex].color} }"</span>
          },
        },
      },
      series: [
        {
          name: 'hole',
          data: [],
        },
      ],
    }
  },
  methods: {
    //------------------RESET TITLE ON HOVER AWAY-------------------
    resetChartTitle() {
      const chartTitleElement = document.getElementById('chartTitle')
      if (chartTitleElement) {
        chartTitleElement.textContent = 'Hole Times'
      }
    },
    //------------------UPDATE GRAPH DATA-------------------
    async updateData() {
      await this.setGraphData()
    },
    //-------------------SET GRAPH DATA---------------------
    async setGraphData() {
      this.barChartColors = ''
      const response = this.holeTimesCollection
      await this.setXaxis(response)
      if (response && response.length != 0) {
        let arrData=[]
        if(this.holeTimesCollection && this.holeTimesCollection.length==18){
        arrData = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        }else if(this.holeTimesCollection && this.holeTimesCollection.length==9){
        arrData = [0, 0, 0, 0, 0, 0, 0, 0, 0]
        }
        let formattedTime = ''
        formattedTime = this.xaxisdata.map((item, index) => {
          return (arrData[index] = parseInt(item['time'].substring(3, 5)))
        })
        await this.findMaxTime(formattedTime)
        let arrColors=[]
        if(this.holeTimesCollection && this.holeTimesCollection.length==18){
        arrColors = ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
        }else if(this.holeTimesCollection && this.holeTimesCollection.length==9){
        arrColors = ['', '', '', '', '', '', '', '', '']
        }

        await this.xaxisdata.map((item, index) => {
          return (arrColors[index] = item.color)
        })
        this.barChartColors = arrColors
        await this.xaxisdata.map((item, index) => {
          this.chartOptions.chartData[index] = ''
          this.chartOptions.chartData[index] = item
        })
        this.series = [
          {
            data: arrData,
          },
        ]
      } else {
        let arrData = []
        this.series = [
          {
            data: arrData,
          },
        ]
      }
      this.isLoaded = true
    },
    //--------------SET THE UPPER LIMIT ON YAXIS-----------------
    findMaxTime(formattedTime) {
      let length = formattedTime ? formattedTime.length : 0
      let max = 0
      for (let i = 0; i < length; i++) {
        if (formattedTime[i] > max) {
          max = formattedTime[i]
        }
      }
      let remainder = max % 10
      let difference = 10 - remainder
      let chartUpperlimit = max + difference
      this.chartOptions = {
        ...this.chartOptions,
        yaxis: {
          ...this.chartOptions.yaxis,
          max: chartUpperlimit,
          min: 0,
          tickAmount: chartUpperlimit / 10,
        },
      }
    },
    //-------------SET DYNAMIC XAXIS---------------
    setXaxis(data) {
      if (data) {
        this.xaxisLine = []
        this.xaxisdata = []
        data.map((item) => {
          this.xaxisLine.push(item.hole)
          this.xaxisdata.push(item)
        })
        this.chartOptions = {
          ...this.chartOptions,
          xaxis: {
            ...this.chartOptions.xaxis,
            categories: this.xaxisLine,
          },
        }
      }
    },
  },
  components: {
    apexcharts: VueApexCharts,
  },
}
</script>

<style>
.bar-chart-sidebar .apexcharts-tooltip {
  position: absolute !important;
  transform: translateX(45px) !important;
  width: 60% !important;
  left: 80px !important;
  top: -34px !important;
  /* width: 60% !important; */
  transition: 0.15s ease all;
  z-index: 1000000 !important;
}

.bar-chart-title {
  font-family: 'Roboto';
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 100%;
  margin: 0px !important;
  padding: 5px 5px;
  text-transform: capitalize;
  color: #ffffff;
}

.bar-chart-sidebar .apexcharts-tooltip {
  transition: 0.15s ease all;
  z-index: 1000000 !important;
}

.color-bar-projected {
  background-color: #e24535;
  height: 45px !important;
  width: 3px !important;
  margin-right: 5px;
  border-radius: 3px;
  margin-top: 2px;
}

.times-inner {
  display: flex;
  flex-direction: column;
  margin-top: 5px;
}

.arrow-status-times {
  height: 60px !important;
  padding-top: 5px !important;
  padding-left: 5px !important;
  padding-right: 8px !important;
  background-color: #353535;
}
</style>
