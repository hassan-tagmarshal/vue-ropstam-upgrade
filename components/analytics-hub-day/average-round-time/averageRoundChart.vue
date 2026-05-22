<template>

  <div id="averageRoundChart">

  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  mounted() {
    this.renderChart()
  },
  computed: {
    ...mapGetters('analyticsDay', ['getDayAverageRoundTimeData']),
    lowestRoundTime() {
      if (!this.getDayAverageRoundTimeData || !this.getDayAverageRoundTimeData.data) {
        return null;
      }
      const roundTimesInSeconds = this.getDayAverageRoundTimeData.data.map(item => {
        const timeParts = item.avgRoundTime.split(':')
        return (+timeParts[0]) * 3600 + (+timeParts[1]) * 60 + (+timeParts[2])
      })
      const lowestRoundTime = roundTimesInSeconds.reduce((min, time) => Math.min(min, time), Infinity)
      if (lowestRoundTime === 0) {
        return lowestRoundTime
      }
      return lowestRoundTime - 3600   
    },
    maxYLabelInSeconds() {
      if (!this.getDayAverageRoundTimeData || !this.getDayAverageRoundTimeData.leftYAxes || !this.getDayAverageRoundTimeData.leftYAxes.end) {
        return null
      }      
      const timeParts = this.getDayAverageRoundTimeData.leftYAxes.end.split(':')
      const hours = parseInt(timeParts[0])
      const minutes = parseInt(timeParts[1])
      const seconds = parseInt(timeParts[2])
      
      return hours * 3600 + minutes * 60 + seconds
    },
  },
  watch: {
    getDayAverageRoundTimeData: {
      handler(newValue) {
        if (newValue) {
          this.renderChart()
        }
      },
    },
  },
  data() {
    return {
      passEvent: [],
    }
  },
  methods: {
    renderChart() {
      const exportIconURL = require('@/assests/icons/export-chart-icon.svg')
      const data = this.getDayAverageRoundTimeData
      if (!data || !data.data || data.data.length === 0) {
        console.error('No data available for chart rendering')
        return;
      }
      const xAxisCategories = data.data.map(item => {
        if (item.timeBracket.includes('onwards')) {
          return item.timeBracket.replace('onwards', '  onwards')
        }
        return item.timeBracket
      })
      const lowestRoundTime = this.lowestRoundTime
      const maxYLabel = this.maxYLabelInSeconds

      const splineData = data.data.map(item => this.parseTime(item.avgRoundTime))
      const lineData = data.data.map(item => this.parseTime(item.avgGoalTime))
      const seriesData = data.data.map((item, index) => ({
        y: splineData[index],
        color: splineData[index] < lineData[index] ? '#89BF40' : (splineData[index] > lineData[index] ? '#E93939' : '#FFFFFF')
      }))

      Highcharts.chart('averageRoundChart', {
        chart: {
          backgroundColor: '#2C2B2B',
          borderRadius: 4,
        },
        title: {
          text: '',
        },
        xAxis: {
          categories: xAxisCategories,
          labels: {
            style: {
              color: '#5D5D5D',
              fontSize: '10px',
              fontWeight: '500',
              lineHeight: '10px', /* 100% */
              letterSpacing: '0.5px',
            },
            rotation: (() => {
              return xAxisCategories.length > 15 ? -45 : 0
            })(),
            formatter: function () {
              const text = this.value
              const maxCharsPerLine = 8
              if (text.length > maxCharsPerLine) {
                const firstLine = text.substring(0, maxCharsPerLine)
                const secondLine = text.substring(maxCharsPerLine)
                return firstLine + '<br>' + secondLine
              }
              return text
            },
            // useHTML: true,
          },
        },
        yAxis: [
          {
            // tickInterval: 0.5,
            gridLineWidth: 0,
            gridLineDashStyle: "dot",
            title: {
              text: 'Groups <br> Tracked',
              style: {
                color: '#5D5D5D',
                fontSize: '12px',
              },
              offset: 5,
              align: 'low',
              rotation: 0, // No rotation
              y: 30,
              x: 30
            },
            labels: {
              style: {
                color: '#5D5D5D',
                fontSize: '12px',
                fontWeight: '500',
                lineHeight: '16px', /* 100% */
                letterSpacing: '0.5px',
              },

            },
            opposite: true,
          },
          {
            tickInterval: 1200,
            min: lowestRoundTime,
            max: maxYLabel,
            tickPositioner: function(min, max) {
              var step = 1200,
                ret = []
              // Create an array with tick values
              for (var i = min; i <= max; i+= step) {
                ret.push(i)
              }
              // Only add max if it's not too close to the last tick
              if (max - ret[ret.length-1] > step/2) {
                ret.push(max)
              }
              return ret
            },
            gridLineDashStyle: "dot",
            gridLineWidth: 0.5,
            title: {
              text: '',
              style: {
                color: '#FFF',
                fontSize: '12px',
                fontWeight: '500',
                lineHeight: '16px', /* 100% */
                letterSpacing: '0.5px',
              },
            },
            labels: {
              style: {
                color: '#5D5D5D',
                fontSize: '12px',
              },
              formatter: function () {
                var hours = Math.floor(this.value / 3600)
                var minutes = Math.floor((this.value % 3600) / 60)
                var remainingSeconds = this.value % 60;

                var formattedHours = (hours < 10 ? "0" : "") + hours
                var formattedMinutes = (minutes < 10 ? "0" : "") + minutes
                var formattedSeconds = (remainingSeconds < 10 ? "0" : "") + remainingSeconds

                return formattedHours + ":" + formattedMinutes + ":" + formattedSeconds
              },
            },
            // startOnTick: true, // Ensure the axis starts exactly at the specified minimum value
            // endOnTick: true, 
          },
        ],
        tooltip: {
          shared: true,
          formatter: function () {
            return false;
          },
        },
        legend: {
          enabled: false
        },
        plotOptions: {

          column: {
            color: '#444444',
            borderColor: '#444444',
            borderWidth: 0,
          },
          spline: {
            lineColor: '#FFF',
          },
          line: {
            color: '#0090D0',
            marker: {
              enabled: false,
            },
            // yAxis: 1,
          },
          series: {
            point: {
              events: {
                mouseOver: function (e) {
                  const tooltipInfo = this.getDayAverageRoundTimeData.data.find((item) => item.timeBracket === e.target.category)
                  if (tooltipInfo) {
                      e.target.tooltipInfo = tooltipInfo
                    }
                  console.log('round-chart-event', e)
                  this.$emit('mouse-over-category', e.target)
                }.bind(this),
                mouseOut: function (e) {
                  this.$emit('mouse-leave-category', e.target)
                }.bind(this),
              },
            },
          },
        },
        series: [
          {
            name: 'Groups Tracked',
            type: 'column',
            data: data.data.map(item => item.groupsTracked),
            events: {
            },
          },
          {
            name: 'Avg Round Time',
            type: 'spline',
            data: seriesData,
            marker: {
              lineWidth: 2,
              lineColor: null, // Disable marker border
            },
            yAxis: 1,
          },
          {
            name: 'Avg Goal Time',
            type: 'line',
            data: lineData,
            yAxis: 1,
          },

        ],
        // Add exporting module configuration
        exporting: {
          enabled: false,
          buttons: {
            contextButton: {
              menuItems: [
                "downloadPNG",
                "downloadJPEG",
                "downloadPDF",
                "downloadSVG",
              ], // Customize the menu items
              symbol: `url(${exportIconURL})`, // Use the URL of the imported icon
            },
          },
        },
      });
    },
    parseTime(timeString) {
      const [hours, minutes, seconds] = timeString.split(':').map(Number);
      return hours * 3600 + minutes * 60 + seconds;
    },
  }
}
</script>

<style scoped>
#averageRoundChart {
  width: 100%;
  height: 227px;
}

.highcharts-yaxis-title {
  display: flex;
  justify-content: center;
  align-items: center;
}

::v-deep .highcharts-button-box {
  display: none !important;
  /* Hide the Highcharts button box */
}

::v-deep .highcharts-credits {
  visibility: hidden;
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
  #averageRoundChart {
    width: 860px;
  }
}
</style>