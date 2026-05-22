<template>
  <div id="averageRoundChart">
  </div>
</template>

<script>
export default {
  props: {
    averageRound: {
      type: Array,
      required: true
    }
  },
  watch: {
    averageRound: {
      handler(newValue) {
        if (newValue) {
          this.renderChart();
        }
      },
      deep: true
    },
  },
  mounted() {
    this.renderChart()
  },
  computed: {
    lowestRoundTime() {
      if (!this.averageRound || !this.averageRound) {
        return null;
      }
      const roundTimesInSeconds = this.averageRound.map(item => {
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
      if (!this.averageRound || !this.averageRound.leftYAxes || !this.averageRound.leftYAxes.end) {
        return null
      }      
      const timeParts = this.averageRound.leftYAxes.end.split(':')
      const hours = parseInt(timeParts[0])
      const minutes = parseInt(timeParts[1])
      const seconds = parseInt(timeParts[2])
      
      return hours * 3600 + minutes * 60 + seconds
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
      const averageRoundData = this.averageRound
      const xAxisCategories = averageRoundData.map(item => {
        if (item.timeBracket.includes('onwards')) {
          return item.timeBracket.replace('onwards', '  onwards')
        }
        return item.timeBracket
      })
      const lowestRoundTime = this.lowestRoundTime
      const maxYLabel = this.maxYLabelInSeconds

      const splineData = averageRoundData.map(item => this.parseTime(item.avgRoundTime))
      const lineData = averageRoundData.map(item => this.parseTime(item.avgGoalTime))
      const seriesData = averageRoundData.map((item, index) => ({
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
              lineHeight: '10px',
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
          },
        },
        yAxis: [
          {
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
              rotation: 0,
              y: 30,
              x: 30
            },
            labels: {
              style: {
                color: '#5D5D5D',
                fontSize: '12px',
                fontWeight: '500',
                lineHeight: '16px',
                letterSpacing: '0.5px',
              },

            },
            opposite: true,
          },
          {
            min: lowestRoundTime,
            max: maxYLabel,
            tickPositioner: function(min, max) {
              var step = 2400,
              ret = [];
              for (var i = min; i <= max + step; i += step) {
                ret.push(i)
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
                lineHeight: '16px',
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
            allowDecimals: true,
          },
        ],
        tooltip: {
          enabled: false,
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
                  const tooltipInfo = this.averageRound.find((item, index) => index === e.target.x)
                  if (tooltipInfo) {
                      e.target.tooltipInfo = tooltipInfo
                    }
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
            data: averageRoundData.map(item => item.groupsTracked),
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
              menuItems: ['viewFullscreen'], // Customize the menu items

              symbol: `url(${exportIconURL})`, // Use the URL of the imported icon
            },
          },
        },
      });
    },
    triggerFullscreenAverage() {
      const chart = Highcharts.charts[Highcharts.attr(document.getElementById('averageRoundChart'), 'data-highcharts-chart' )];
      if (chart) {
        chart.fullscreen.toggle();
      }
    },
    handleScreenCaptureAverage(){
      const chart = Highcharts.charts[Highcharts.attr(document.getElementById('averageRoundChart'), 'data-highcharts-chart')];
      if (chart) {
        chart.exportChart({
          type: 'image/png',
          filename: 'average-stats-chart'
        });
      }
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
  height: 25vh;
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