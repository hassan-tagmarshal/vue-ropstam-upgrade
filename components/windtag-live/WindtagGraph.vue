<template>
  <div :id="chartId" class="wind-graph"></div>
</template>

<script>
export default {
  name: 'WindGraph',
  props: {
    dataPoints: {
      type: Array,
      default: () => []
    },
    holeNumber: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        default: 'MPH'
    }
  },
  computed: {
      chartId() {
          return `wind-graph-${this.holeNumber}`;
      }
  },
  watch: {
    dataPoints: {
      handler(newValue) {
        if (newValue && newValue.length > 0) {
          this.renderChart();
        }
      },
      deep: true
    }
  },
  mounted() {
      if (this.dataPoints && this.dataPoints.length > 0) {
          this.renderChart();
      }
  },
  methods: {
    getPointColor(speed) {
        if (speed <= 5) return '#89BF40';
        if (speed <= 8) return '#FF9933';
        return '#E93939';
    },
    renderChart() {
      const container = document.getElementById(this.chartId);
      if (!container || !window.Highcharts || !this.dataPoints.length) return;
      
      const categories = this.dataPoints.map(p => p.time);
      const seriesData = this.dataPoints.map(p => {
        return {
          y: p.speed,
          marker: {
            fillColor: p.colour || this.getPointColor(p.speed), 
            radius: 4,
            states: {
              hover: {
                radius: 6
              }
            }
          }
        };
      });

      window.Highcharts.chart(container, {
        chart: {
          type: 'spline',
          backgroundColor: '#222',
          height: 250
        },
        title: { text: '' },
        xAxis: {
          categories: categories,
          labels: {
            style: { color: '#ccc' }
          },
          lineColor: '#444'
        },
        yAxis: {
          title: {
            text: `Wind Speed (${this.unit})`,
            style: { color: '#ccc' }
          },
          gridLineColor: '#333',
          min: 0
        },
        tooltip: {
          backgroundColor: '#333',
          style: { color: '#fff' },
          headerFormat: '<b>{point.key}</b><br>',
          pointFormat: `Wind Speed: <b>{point.y} ${this.unit}</b>`
        },
        credits: { enabled: false },
        series: [{
          name: 'Time of Day',
          data: seriesData,
          color: '#ccc'
        }]
      });
    }
  }
}
</script>

<style scoped>
.wind-graph {
    width: 100%;
}
::v-deep .highcharts-legend-item text {
    fill: #ccc !important;
}
::v-deep .highcharts-axis-labels text {
    fill: #ccc !important;
}
::v-deep .highcharts-axis-title {
    fill: #ccc !important;
}
</style>
