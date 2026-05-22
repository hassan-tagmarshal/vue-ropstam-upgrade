<template>

  <div ref="chartContainer">
    <!-- {{ commonTeeTimes }} -->
  </div>
</template>

<script>
export default {
  props: ['commonTeeTimes', 'caddieyAxisTeetimes'],
  watch: {
    commonTeeTimes: {
      immediate: true,
      handler(newVal, oldVal) {
        // Re-render the chart when props change
        this.generateChartData();
      }
    }
  },
  mounted() {
    this.generateChartData()
  },
  methods: {
    generateChartData() {
      const exportIconURL = require('@/assests/icons/export-chart-icon.svg'); // Adjust the path as needed
      if (!this.$refs.chartContainer) {
        console.error('Chart container element is not defined');
        return;
      }
      const xAxisCategories = [
        "01", "02", "03", "04", "05", "06", "07", "08", "09", "10",
        "11", "12", "13", "14", "15", "16", "17", "18", "19", "20",
        "21", "22", "23", "00"
      ];
      // const yAxisCategories = ["01", "02", "03", "04", "05", "06", "07"]
      let yAxisCategories = []

      const series = this.generateSeriesData(this.commonTeeTimes, xAxisCategories);
      // console.log("caddieyAxisTeetimes", this.caddieyAxisTeetimes)
      // Max height (yAxis) should be equal to max point value plus 2
      let maxValue = this.caddieyAxisTeetimes?.yAxis || 1;

      for (let i = 0; i <= maxValue; i++) {
        yAxisCategories.push("0" + i);
      }


      const options = {
        chart: {
          type: "column",
          backgroundColor: "#222",
          borderWidth: 0,
          borderRadius: 4,
          pointPlacement: 0,
          animation: {
            duration: 1000,
          },
        },
        title: {
          text: "",
          align: "left",
          style: {
            color: "#FFF",
            fontFamily: "Roboto",
            fontSize: "16px",
            fontStyle: "normal",
            fontWeight: "700",
          },
        },
        xAxis: {
          categories: xAxisCategories,
          labels: {
            style: {
              color: "#FFF",
              fontFamily: "Roboto",
              fontSize: "16px",
              fontStyle: "normal",
              // fontWeight: "700",
            },
            step: 1,
          },
          gridLineColor: "#888",
          gridLineWidth: 1,
          title: {
            text: "TEE TIME",
            style: {
              color: "#FFF",
              fontFamily: "Roboto",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: "700",
            },
          },
        },
        yAxis: {
          allowDecimals: false,
          min: 0,
          max: maxValue,
          tickInterval: 1,
          startOnTick: true,
          endOnTick: true,
          pointPlacement: 0,
          title: {
            text: "Rounds Recorded",
            style: {
              color: "#FFF",
              fontFamily: "Roboto",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: "700",
            },
          },
          labels: {
            formatter: function () {
              return this.value;
            },
            style: {
              color: "#FFF",
              fontFamily: "Roboto",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: "700",
            },
            step: 1,
          },
          gridLineColor: "#888",
          gridLineWidth: 1,
          gridLineDashStyle: "Dot",
        },
        plotOptions: {
          column: {
            stacking: "normal",
            grouping: true,
            shadow: false,
            borderWidth: 0,
            borderRadius: 4,
            cursor: "pointer", // Change cursor to pointer
          },
          series: {
            stacking: "overlay", // Set stacking for both series to overlay

          },
        },
        legend: {
          enabled: false,
        },
        tooltip: {
          enabled: false, // Disable tooltip
        },

        exporting: {
          enabled: true,
          buttons: {
            contextButton: {
              menuItems: [
                {
                  text: 'Download .png',
                  onclick: function () {
                    this.exportChart({ type: 'image/png' });
                  }
                },
                {
                  text: 'Download .jpeg',
                  onclick: function () {
                    this.exportChart({ type: 'image/jpeg' });
                  }
                },
                {
                  text: 'Download .pdf',
                  onclick: function () {
                    this.exportChart({ type: 'application/pdf' });
                  }
                },
                {
                  text: 'Download .svg',
                  onclick: function () {
                    this.exportChart({ type: 'image/svg+xml' });
                  }
                }
              ],   
              symbol: `url(${exportIconURL})`, // Use the URL of the imported icon
            }
          }
        },
        series: series,
      };
      // Destroy the existing chart instance, if any
      if (this.chartInstance) {
        this.chartInstance.destroy();
      }
      // Create the Highcharts chart
      this.chartInstance = Highcharts.chart(this.$refs.chartContainer, options);
    },
    generateSeriesData(commonTeeTimes, xAxisCategories) {
      const series = [
        { color: "#89BF40", name: "onPace", data: [] },
        { color: "#E93939", name: "slow", data: [] },
        { color: "#F93", name: "delayed", data: [] },
        { color: "#A020F0", name: "delayer", data: [] },
      ];

      // Initialize series data arrays
      series.forEach((s) => {
        xAxisCategories.forEach(() => {
          s.data.push({ y: 0 }); // Initialize with 0 values
        });
      });

      // Update series data based on commonTeeTimes
      //   commonTeeTimes.forEach((tee) => {
      //     const index = xAxisCategories.indexOf(tee.xAxis);
      //     series[0].data[index].y = tee.onPace.value;
      //     series[1].data[index].y = tee.slow.value;
      //     series[2].data[index].y = tee.delayed.value;
      //     series[3].data[index].y = tee.delayer.value;
      //   }


      // );


      commonTeeTimes.forEach((tee) => {
        const index = xAxisCategories.indexOf(tee.xAxis);
        series[0].data[index].y = tee.onPace.value;
        series[1].data[index].y = tee.slow.value;
        series[2].data[index].y = tee.delayed.value;
        series[3].data[index].y = tee.delayer.value;


      });
      return series;
    },
  },
  beforeDestroy() {
    // Destroy the chart instance to prevent memory leaks
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
  },
};
</script>
<style >
 .highcharts-button-box {
  display: none !important;
  /* Hide the Highcharts button box */
}
.highcharts-credits {
  display: none !important;
}
.highcharts-menu{
  background: #222 !important;
  box-shadow: none !important;
} 
.highcharts-menu-item{
  font-family: Roboto !important;
    font-size: 12px !important;
    font-style: normal !important;
    color: #FFF !important;
    font-weight: 400 !important;
}
.highcharts-menu-item:hover{
  background-color: #89BF40 !important;
  font-family: Roboto !important;
    font-size: 12px !important;
    font-style: normal !important;
    color: #FFF !important;
    font-weight: 400 !important
}
</style>