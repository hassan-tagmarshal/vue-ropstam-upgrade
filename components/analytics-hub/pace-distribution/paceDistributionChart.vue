<template>
  <div id="paceDistributionChart">

  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'DonutChart',

  watch: {
    getPaceDistributionData: {
      handler(newValue) {
        if (newValue) {
          this.renderChart();
        }
      },
      immediate: true // Ensure the chart is rendered immediately when data is available
    },
  },
  mounted() {
       this.renderChart()
    this.$root.$on('handleFullscreenClickPace', this.handleFullscreenClickPace);
  },
  beforeDestroy() {
    this.$root.$off('handleFullscreenClickPace', this.handleFullscreenClickPace);
  },
  computed: {
    ...mapGetters('analytics', ['getPaceDistributionData']),
    paceDistribution() {
      return this.getPaceDistributionData ? this.getPaceDistributionData : 'N/A';
    },
  },
  methods: {
    renderChart() {
      // const exportIconURL = require('@/assets/icons/export-chart-icon.svg');
      const data = this.getPaceDistributionData;

      if (!data || !data.data || data.data.length === 0) {
        console.error('No data available for chart rendering');
        return;
      }

      const container = document.getElementById('paceDistributionChart')
      if (!container) {
        console.error('paceDistributionChart container not found when rendering chart');
        return;
      }

      Highcharts.chart(container, {
        chart: {
          type: 'pie',
          backgroundColor: '#2C2B2B',
          borderRadius: 4,
        },
        title: {
          text: '',
        },
        tooltip: {
          shared: true,
          useHTML: true,
          borderWidth: 0,
          shadow: true,
          backgroundColor: 'rgba(255,255,255,0)',
          formatter: function () {
            return (`
              <div class="tooltip-stats">
                  <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${this.point.tooltipInfo.color}"></span>
                        <div>
                          <p class="m-0 number-track-holes"><span> ${this.point.tooltipInfo.title} </span></p>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.percentage}%</p>
                        </div>
                    </div>
                </div>
              </div>
            `);
          }
        },
        accessibility: {
          point: {
            valueSuffix: '%'
          }
        },
        plotOptions: {
          pie: {
            innerSize: '50%',
            allowPointSelect: true,
            borderWidth: 2,
            borderColor: '#353535',
            cursor: 'pointer',
            dataLabels: {
              enabled: true,
              format: '<b style="font-size: 20px">{point.name}</b>: {point.percentage:.1f}%',
              distance: 25,
              connectorWidth: 1,
              connectorPadding: 5
            }
          },
          series: {
            point: {
              events: {
                mouseOver: function (e) {
                  const tooltipInfo = data.data.find((item, index) => index === e.target.index)
                  if (tooltipInfo) {
                    e.target.tooltipInfo = tooltipInfo
                  }
                }
              },
            },
          },
        },
        series: [{
          enableMouseTracking: true,
          animation: {
            duration: 2000
          },
          colorByPoint: true,
          data: data.data.map(item => ({
            name: item.title,
            y: item.percentage,
            color: item.color,
            dataLabels: {
              enabled: true,
              format: `<span style="font-family: Barlow Condensed; font-size: 16px; font-style: normal; font-weight: 500; color: #FFF;">${item.percentage}%</span><br><span style="font-family: Roboto; font-size: 10px; font-style: normal; font-weight: 400; color: #ADADAD;">${item.title}</span>`,
              align: 'center',
            },
          }))
        }],
        exporting: {
          enabled: false,
          buttons: {
            contextButton: {
              menuItems: ['viewFullscreen'],
              // symbol: `url(${exportIconURL})`,
            }
          }
        },
      });
    },
    handleFullscreenClickPace() {
      const chart = Highcharts.charts.find(chart => chart.renderTo.id === 'paceDistributionChart');
      if (chart) {
        chart.fullscreen.toggle();
      }
    },
  }
};
</script>

<style scoped>
#paceDistributionChart {
  height: 357px;
  width: 100%;
}

::v-deep .highcharts-button-box {
  display: none !important;
}
@media only screen and (min-width: 350px) and (max-width: 991px) {
  #paceDistributionChart {
    width: 100%;
  }
}
.group-stats-holes {
  display: flex;
}
.tracked-line {
  height: auto;
  width: 3px;
  margin-right: 7px;
  background: #89BF40 !important;
  border-radius: 10px !important;
  padding: 0px !important;
}
.number-track-holes {
  color: #ADADAD;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
}
.number-track-holes span {
  color: #ADADAD;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
}
.holes-stats-number {
  color: #FFF;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
}
::v-deep .highcharts-tooltip span {
  padding: 0px !important;
}
::v-deep .highcharts-credits {
  visibility: hidden;
}
</style>
