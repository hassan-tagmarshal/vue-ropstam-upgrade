<template>
  <div id="dailyChart" class="chart-container"></div>
</template>

<script>
export default {
  name: "MyChart",
  mounted() {
    Highcharts.chart("dailyChart", {
      chart: {
        type: "column",
        backgroundColor: "#2C2B2B",
        borderRadius: 4,
      },
      title: {
        text: "",
        align: "left",
        style: {
          color: "#ffffff",
        },
      },
      xAxis: {
        categories: [
          "01 Jan",
          "02 Jan",
          "03 Jan",
          "04 Jan",
          "05 Jan",
          "06 Jan",
        ],
        labels: {
          style: {
            color: "#ffffff",
          },
        },
      },
      yAxis: [
        {
          gridLineDashStyle: "dot",
          gridLineWidth: 0.5,
          gridLineColor: "#FFF",
          lineWidth: 2,
          min: 0,
          title: {
            text: "Average <br> Round time",
            style: {
              color: "#ffffff",
            },
            align: "high",
            offset: 5,
            rotation: 0,
            y: 470,
            x: 5,
          },
          labels: {
            style: {
              color: "#FFF",
              fontFamily: "Roboto",
              fontSize: "12px",
              fontStyle: "normal",
              fontWeight: 300,
              lineHeight: "16px",
              letterSpacing: "0.5px",
            },
            formatter: function () {
              var hours = Math.floor(this.value / 3600);
              var minutes = Math.floor((this.value % 3600) / 60);
              var remainingSeconds = this.value % 60;
              var formattedHours = (hours < 10 ? "0" : "") + hours;
              var formattedMinutes = (minutes < 10 ? "0" : "") + minutes;
              var formattedSeconds =
                (remainingSeconds < 10 ? "0" : "") + remainingSeconds;
              return (
                formattedHours + ":" + formattedMinutes + ":" + formattedSeconds
              );
            },
          },
        },
        {
          gridLineDashStyle: "dot",
          gridLineWidth: 0.5,
          gridLineColor: "#FFF",
          lineWidth: 2,
          title: {
            text: "Groups <br> Tracked",
            style: {
              color: "#ffffff",
            },
            align: "high",
            offset: 35,
            rotation: 0,
            y: 450,
            x: -10,
          },
          labels: {
            format: "{value}",
            style: {
              color: "#ffffff",
            },
          },
          opposite: true,
          min: 0,
        },
      ],
      tooltip: {
        pointFormat:
          '<span style="color:{series.color}"></span>' +
          ": <b>{point.y}</b> ({point.percentage:.0f}%)<br/>",
        shared: true,
        backgroundColor: "#333333",
        style: {
          color: "#ffffff",
        },
      },
      plotOptions: {
        column: {
          stacking: "normal",
          dataLabels: {
            enabled: false, // Disabled data labels to remove numbers from bars
          },
          borderColor: "none", // Remove border around columns
          borderRadius: 10, // Apply border radius
          showInLegend: false,
        },
        series: {
          showInLegend: false,
        },
      },
      series: [
        {
          name: "Road",
          data: [
            { y: 43, color: "#bc2ecb" }, // Slow 40+ or more
            { y: 29, color: "#7a0000" }, // Slow 30+
            { y: 30, color: "#b10000" }, // Slow 20+
            { y: 20, color: "#e93939" }, // Slow 10+
            { y: 15, color: "#ff9933" }, // Slow
            { y: 10, color: "#89bf40" }, // On Pace
            { y: 50, color: "#89bf40" }, // On Pace
            { y: 66, color: "#89bf40" }, // On Pace
            { y: 77, color: "#89bf40" }, // On Pace
            { y: 33, color: "#89bf40" }, // On Pace
          ],
        },
        {
          name: "Rail",
          data: [
            { y: 27, color: "#e93939" }, // Slow 10+
            { y: 15, color: "#ff9933" }, // Slow
            { y: 15, color: "#89bf40" }, // On Pace
            { y: 10, color: "#7db236" }, // On Pace -10
            { y: 90, color: "#6fa329" }, // On Pace -20
            { y: 80, color: "#609617" }, // On Pace -30
            { y: 80, color: "#609617" }, // On Pace -30
            { y: 13, color: "#609617" }, // On Pace -30
            { y: 88, color: "#609617" }, // On Pace -30
            { y: 85, color: "#609617" }, // On Pace -30
          ],
        },
        {
          name: "Air",
          data: [
            { y: 13, color: "#7db236" }, // On Pace -10
            { y: 7, color: "#6fa329" }, // On Pace -20
            { y: 8, color: "#609617" }, // On Pace -30
            { y: 50, color: "#497b06" }, // On Pace -40 or more
            { y: 40, color: "#497b06" }, // On Pace -40 or more
            { y: 30, color: "#497b06" }, // On Pace -40 or more
            { y: 30, color: "#497b06" }, // On Pace -40 or more
            { y: 33, color: "#497b06" }, // On Pace -40 or more
            { y: 77, color: "#497b06" }, // On Pace -40 or more
            { y: 25, color: "#497b06" }, // On Pace -40 or more
          ],
        },
        {
          name: "Sea",
          data: [
            { y: 55, color: "#497b06" }, // On Pace -40 or more
            { y: 35, color: "#497b06" }, // On Pace -40 or more
            { y: 41, color: "#497b06" }, // On Pace -40 or more
            { y: 10, color: "#497b06" }, // On Pace -40 or more
            { y: 20, color: "#497b06" }, // On Pace -40 or more
            { y: 25, color: "#497b06" }, // On Pace -40 or more
            { y: 78, color: "#497b06" }, // On Pace -40 or more
            { y: 45, color: "#497b06" }, // On Pace -40 or more
            { y: 12, color: "#497b06" }, // On Pace -40 or more
            { y: 25, color: "#497b06" }, // On Pace -40 or more
          ],
        },
        {
          name: "Group Tracked Data",
          type: "spline",
          yAxis: 1,
          data: [1100, 670, 730, 500, 800, 1000 ,1220,888 , 1270 , 860 ],
          tooltip: {
            valueSuffix: " units",
          },
          showInLegend: false,
        },
      ],
      exporting: {
        enabled: false, // Disable the exporting module and hide the menu icon
      },
    });
  },
};
</script>

<style scoped>
.chart-container {
  height: 500px;
  /* max-width: 1200px; */
  width: 100%;
  color: white;
}
</style>
