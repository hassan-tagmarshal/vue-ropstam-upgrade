<template>
  <div id="teeTimeChart" class="chart-container"></div>
</template>

<script>
export default {
  name: "MyChart",
  mounted() {
    Highcharts.chart("teeTimeChart", {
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
          "Earlier 7:00",
          "7:00 to 8:00",
          "8:00 to 9:00",
          "9:00 to 10:00",
          "10:00 to 11:00",
          "11:00 to 12:00",
          "12:00 to 1:00",
          "1:00 to 2:00",
          "2:00 to 3:00",
          "3:00 to 4:00",
          "4:00 to 5:00",
          "5:00 to 6:00",
        ],
        labels: {
          style: {
            color: "#ffffff",
          },
        },
        lineWidth: 0, // Remove x-axis line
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
            y: 460,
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
            offset: 15,
            rotation: 0,
            y: 460,
            x:-10,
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
            { y: 434, color: "#bc2ecb" },
            { y: 290, color: "#7a0000" },
            { y: 307, color: "#b10000" },
            { y: 200, color: "#e93939" },
            { y: 150, color: "#ff9933" },
            { y: 100, color: "#89bf40" },
            { y: 120, color: "#bc2ecb" },
            { y: 130, color: "#7a0000" },
            { y: 140, color: "#b10000" },
            { y: 150, color: "#e93939" },
            { y: 160, color: "#ff9933" },
            { y: 170, color: "#89bf40" },
          ],
        },
        {
          name: "Rail",
          data: [
            { y: 272, color: "#e93939" },
            { y: 153, color: "#ff9933" },
            { y: 156, color: "#89bf40" },
            { y: 100, color: "#7db236" },
            { y: 90, color: "#6fa329" },
            { y: 80, color: "#609617" },
            { y: 110, color: "#e93939" },
            { y: 120, color: "#ff9933" },
            { y: 130, color: "#89bf40" },
            { y: 140, color: "#7db236" },
            { y: 150, color: "#6fa329" },
            { y: 160, color: "#609617" },
          ],
        },
        {
          name: "Air",
          data: [
            { y: 13, color: "#7db236" },
            { y: 7, color: "#6fa329" },
            { y: 8, color: "#609617" },
            { y: 50, color: "#497b06" },
            { y: 40, color: "#497b06" },
            { y: 30, color: "#497b06" },
            { y: 20, color: "#7db236" },
            { y: 25, color: "#6fa329" },
            { y: 15, color: "#609617" },
            { y: 35, color: "#497b06" },
            { y: 45, color: "#497b06" },
            { y: 55, color: "#497b06" },
          ],
        },
        {
          name: "Sea",
          data: [
            { y: 55, color: "#497b06" },
            { y: 35, color: "#497b06" },
            { y: 41, color: "#497b06" },
            { y: 10, color: "#497b06" },
            { y: 20, color: "#497b06" },
            { y: 25, color: "#497b06" },
            { y: 30, color: "#497b06" },
            { y: 40, color: "#497b06" },
            { y: 50, color: "#497b06" },
            { y: 60, color: "#497b06" },
            { y: 70, color: "#497b06" },
            { y: 80, color: "#497b06" },
          ],
        },
        {
          name: "Group Tracked Data",
          type: "spline",
          yAxis: 1,
          data: [
            1100, 670, 730, 500, 800, 1000, 1100, 670, 730, 500, 800, 1000,
          ],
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
