<template>
  <div id="weekChart" class="chart-container"></div>
</template>

<script>
export default {
  name: "MyChart",
  mounted() {
    Highcharts.chart("weekChart", {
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
          "Week 75",
          "Week 76",
          "Week 77",
          "Week 78",
          "Week 79",
          "Week 80",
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
          // plotLines: [
          //   {
          //     color: "#FFFFFF",
          //     width: 2,
          //     value: 0,
          //     zIndex: 5,
          //   },
          // ],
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
          // plotLines: [
          //   {
          //     color: "#FFFFFF",
          //     width: 2,
          //     value: 0,
          //     zIndex: 5,
          //   },
          // ],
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
            enabled: true,
            format: "{point.percentage:.0f}%",
            style: {
              color: "#ffffff",
            },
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
            { y: 434, color: "#bc2ecb" }, // Slow 40+ or more
            { y: 290, color: "#7a0000" }, // Slow 30+
            { y: 307, color: "#b10000" }, // Slow 20+
            { y: 200, color: "#e93939" }, // Slow 10+
            { y: 150, color: "#ff9933" }, // Slow
            { y: 100, color: "#89bf40" }, // On Pace
          ],
        },
        {
          name: "Rail",
          data: [
            { y: 272, color: "#e93939" }, // Slow 10+
            { y: 153, color: "#ff9933" }, // Slow
            { y: 156, color: "#89bf40" }, // On Pace
            { y: 100, color: "#7db236" }, // On Pace -10
            { y: 90, color: "#6fa329" }, // On Pace -20
            { y: 80, color: "#609617" }, // On Pace -30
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
          ],
        },
        {
          name: "Group Tracked Data",
          type: "spline",
          yAxis: 1,
          data: [1100, 670, 730, 500, 800, 1000],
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
