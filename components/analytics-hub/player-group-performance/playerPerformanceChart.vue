<template>
  <div id="playerPerformanceChart">

  </div>

</template>

<script>
import HoleTimeChart from "../../charts/bar-chart.vue"; // Import your Vue component
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      currentDate: "",
      // requestedIndices: [],
    };
  },
  watch: {
    getPlayingGroupPerformanceData: {
      handler(newValue) {
        if (newValue) {
          this.renderChart();
        }
      },
    },
  },
  mounted() {
    this.renderChart();
    this.$root.$on('handleFullscreenGroup', this.handleFullscreenGroup);
    this.$root.$on('handleScreenCapturePerformance', this.handleScreenCapturePerformance);

  },
  beforeDestroy() {
    this.$root.$off('handleFullscreenGroup', this.handleFullscreenGroup);
    this.$root.$off('handleScreenCapturePerformance', this.handleScreenCapturePerformance);

  },
  computed: {
    ...mapGetters("analytics", [
      "getPlayingGroupPerformanceData",
      "getGroupPerformanceTooltipByRoundDate",
      "getGroupPerformanceDayTooltip",
      "getRequestedIndices",
      "getRequestedDates"
    ]),
    groupPerformance() {
      return this.getPlayingGroupPerformanceData
        ? this.getPlayingGroupPerformanceData
        : "N/A";
    },
    getRoundId() {
      if (
        this.getPlayingGroupPerformanceData !== null &&
        Array.isArray(this.getPlayingGroupPerformanceData.data)
      ) {
        return this.getPlayingGroupPerformanceData.data.map((item) => item.id);
      } else {
        return [];
      }
    },
    timeArray() {
      if (this.getPlayingGroupPerformanceData) {
        const { start, end } = this.getPlayingGroupPerformanceData.yAxis;
        const startTime = new Date(`01/01/2022 ${start}`);
        const endTime = new Date(`01/01/2022 ${end}`);
        const timeArray = [];
        const interval = 20 * 60000;
        let currentTime = startTime;
        while (currentTime < endTime) {
          // Calculate the equivalent decimal value of the current time
          const timeDecimal = this.parseTime(
            currentTime.toLocaleTimeString("en-US", { hour12: false })
          );
          timeArray.push(timeDecimal.toFixed(2)); // Round to two decimal places
          currentTime = new Date(currentTime.getTime() + interval);
        }
        // Calculate the equivalent decimal value of the end time
        const endTimeDecimal = this.parseTime(
          endTime.toLocaleTimeString("en-US", { hour12: false })
        );
        timeArray.push(endTimeDecimal.toFixed(2)); // Round to two decimal places
        return timeArray;
      }
    },
    lowestRoundTime() {
      if (!this.getPlayingGroupPerformanceData || !this.getPlayingGroupPerformanceData.data) {
        return null;
      }
      const roundTimesInSeconds = this.getPlayingGroupPerformanceData.data.map(item => {
        const timeParts = item.roundTime.split(':')
        return (+timeParts[0]) * 3600 + (+timeParts[1]) * 60 + (+timeParts[2])
      })
      const lowestRoundTime = roundTimesInSeconds.reduce((min, time) => Math.min(min, time), Infinity)
      if (lowestRoundTime === 0) {
        return lowestRoundTime
      }
      return lowestRoundTime - 3600
    },
    maxYLabelInSeconds() {
      if (!this.getPlayingGroupPerformanceData || !this.getPlayingGroupPerformanceData.yAxis || !this.getPlayingGroupPerformanceData.yAxis.end) {
        return null
      }
      const timeParts = this.getPlayingGroupPerformanceData.yAxis.end.split(':')
      const hours = parseInt(timeParts[0])
      const minutes = parseInt(timeParts[1])
      const seconds = parseInt(timeParts[2])

      return hours * 3600 + minutes * 60 + seconds
    },
    eventsCountArray() {
      if (this.getPlayingGroupPerformanceData !== null) {
        return this.getPlayingGroupPerformanceData.data.map(
          (item) => item.eventsCount
        );
      }
    },
    roundTimeArray() {
      if (this.getPlayingGroupPerformanceData !== null) {
        return this.getPlayingGroupPerformanceData.data.map(
          (item) => item.roundTime
        );
      }
    },
    goalTimeArray() {
      if (this.getPlayingGroupPerformanceData !== null) {
        return this.getPlayingGroupPerformanceData.data.map(
          (item) => item.goalTime
        );
      }
    },
    colorArray() {
      if (this.getPlayingGroupPerformanceData !== null) {
        return this.getPlayingGroupPerformanceData.data.map(
          (item) => item?.color
        );
      }
    },
    timeOrDayArray() {
      if (this.getPlayingGroupPerformanceData !== null) {
        return this.getPlayingGroupPerformanceData.data.map(
          (item) => item.timeOrDay
        );
      }
    },
    dateArray() {
      if (this.getPlayingGroupPerformanceData !== null) {
        return this.getPlayingGroupPerformanceData.data.map(
          (item) => item.date
        );
      }
    },
  },
  methods: {
    renderChart() {

      const exportIconURL = require("@/assests/icons/export-chart-icon.svg"); // Adjust the path as needed
      const data = this.getPlayingGroupPerformanceData;
      if (!data || !data.data || data.data.length === 0) {
        console.error("No data available for chart rendering");
        return;
      }
      const container = document.getElementById('playerPerformanceChart')
      if (!container) {
        console.error('playerPerformanceChart container not found when rendering chart')
        return
      }
      // Define an array of colors for each data point
      const colors = this.colorArray;
      console.log("color", colors)
      // Define custom categories for y-axis
      const lowestRoundTime = this.lowestRoundTime
      const maxYLabel = this.maxYLabelInSeconds
      Highcharts.chart(container, {
        loading: {
          hideDuration: 1000,
          showDuration: 1000
        },
        chart: {
          type: "xy",
          backgroundColor: "#2C2B2B",
          borderRadius: 4,

          spacingRight: 20, // Add padding to the right of the chart
        },
        title: {
          text: "",
          style: {
            color: "#FFF",
          },
        },
        xAxis: [
          {
            categories: this.timeOrDayArray,
            crosshair: false,
            labels: {
              style: {
                color: "#FFF",
                textAlign: "start",
                fontFamily: "Roboto",
                fontSize: "12px",
                fontStyle: "normal",
                fontWeight: 400,
                letterSpacing: "0.5px",
              },
              rotation: (() => {
                return this.timeOrDayArray.length > 20 ? -45 : 0
              })(),
              step: 1,
            },
            gridLineWidth: 0.5,
            gridLineColor: "#FFF", // Set vertical grid line color to white
            startOnTick: false, // Ensure the axis starts exactly at the specified minimum value
            endOnTick: false, // Ensure the axis ends exactly at the specified maximum value
          },
        ],
        yAxis: {
          tickInterval: 1200,
          gridLineWidth: 0.5,
          min: lowestRoundTime,
          max: maxYLabel,
          gridLineColor: "#FFF",
          gridLineDashStyle: "dot",
          title: {
            text: "TEE TIME",
            style: {
              color: "#FFF",
              textAlign: "center",
              fontFamily: "Barlow Condensed",
              fontSize: "14px",
              fontStyle: "normal",
              fontWeight: 500,
              lineHeight: "16px",
              letterSpacing: "0.5px",
            },
            align: "high", // Align title to the top
            rotation: 0, // Rotate title if necessary
            offset: 10, // Offset from axis
            y: 373, // Adjust position vertically
            x: -3,
          },
          labels: {
            style: {
              color: "#FFF",
              // textAlign: 'start',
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

              var formattedHours = (hours < 10 ? "0" : "") + hours    //padZero(hours);
              var formattedMinutes = (minutes < 10 ? "0" : "") + minutes  // padZero(minutes);
              var formattedSeconds = (remainingSeconds < 10 ? "0" : "") + remainingSeconds // padZero(remainingSeconds);

              return formattedHours + ":" + formattedMinutes + ":" + formattedSeconds;
            },
          },

          allowDecimals: true,
          startOnTick: true, // Ensure the axis starts exactly at the specified minimum value
          endOnTick: true, // Ensure the axis ends exactly at the specified maximum value
        },
        tooltip: {
          useHTML: true,
          borderWidth: 0,
          shadow: true,
          backgroundColor: "rgba(255,255,255,0)",
          formatter: function () {
            const point = this.point;
            const self = this;

            if (self.series.chart.tooltipTimeoutId) {
              clearTimeout(self.series.chart.tooltipTimeoutId);
            }

            // Show "Loading..." immediately
            const loadingMessage = '<div class="tooltip-player-performance" style="color: white">Loading...</div>';

            self.series.chart.tooltipTimeoutId = setTimeout(function () {
              let tooltipContent;

              if (point.dateString) {
                tooltipContent = `<div class="tooltip-player-performance"><div class="mt-2">
                  <div class="d-flex justify-content-between stats-limit-border">
                    <div class="group-performance-info">
                      <p class="m-0 number-hole-group">${point.tooltipInfo.date}</p>
                    </div>
                    <div class="group-performance-starter">
                      <div class="performance-value-start">Primary Rounds Tracked</div>
                      <p class="m-0 performance-value-time">${point.tooltipInfo.roundsTracked}</p>
                    </div>
                  </div>
                  <div class="d-flex mt-2">
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${point.tooltipInfo.roundTime.color}"></span>
                        <div><p class="m-0 number-track-holes">AvgRound Time</p><p class="m-0 holes-stats-number">${point.tooltipInfo.roundTime.value}</p></div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color: #197C9A"></span>
                        <div><p class="m-0 number-track-holes">Goal Time</p><p class="m-0 holes-stats-number">${point.tooltipInfo.goalTime}</p></div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${point.tooltipInfo.pace.color}"></span>
                        <div><p class="m-0 number-track-holes">${point.tooltipInfo.pace.paceText}</p><p class="m-0 holes-stats-number">${point.tooltipInfo.pace.value}</p></div>
                      </div>
                    </div>
                  </div>
                </div></div>`;
              } else {
                tooltipContent = `<div class="tooltip-player-performance">
                  <div class="mt-2">
                      <div class="d-flex justify-content-between stats-limit-border">
                          <div class="group-performance-info">
                              <div class="performance-value-stats" style="background-color:${point.tooltipIdInfo.roundTime.color}">${point.tooltipIdInfo.tag}</div>
                              <p class="m-0 number-hole-group">${point.tooltipIdInfo.paceText}</p>
                          </div>
                          <div class="group-performance-starter">
                              <div class="performance-value-start">Start Hole</div>
                              <p class="m-0 performance-value-time">${point.tooltipIdInfo.startHole}</p>
                          </div>
                          <div class="group-performance-starter">
                              <div class="performance-value-start">Start Time</div>
                              <p class="m-0 performance-value-time">${point.category}</p>
                          </div>
                      </div>
                      <div class="d-flex mt-2">
                          <div class="grd-content bg-dark-stats p-2 me-2">
                              <div class="group-stats-holes">
                                  <span class="tracked-line" style="background-color:${point.tooltipIdInfo.roundTime.color}"></span>
                                  <div>
                                      <p class="m-0 number-track-holes">Round Time</p>
                                      <p class="m-0 holes-stats-number">${point.tooltipIdInfo.roundTime.value}</p>
                                  </div>
                              </div>
                          </div>
                          <div class="grd-content bg-dark-stats p-2 me-2">
                              <div class="group-stats-holes">
                                  <span class="tracked-line" style="background-color: #0090D0"></span>
                                  <div>
                                      <p class="m-0 number-track-holes">Goal Time</p>
                                      <p class="m-0 holes-stats-number">${point.tooltipIdInfo.goalTime}</p>
                                  </div>
                              </div>
                          </div>
                          <div class="grd-content bg-dark-stats p-2">
                              <div class="group-stats-holes">
                                  <span class="tracked-line" style="background-color: ${point.tooltipIdInfo.roundTime.color}"></span>
                                  <div>
                                      <p class="m-0 number-track-holes">${point.tooltipIdInfo.paceText}</p>
                                      <p class="m-0 holes-stats-number">${point.tooltipIdInfo.pace}</p>
                                  </div>
                              </div>
                          </div>
                      </div>
                      <div class="custom-performance-flex mt-2">
                          <div class="w-100 performance-value-fields mt-2">
                              <p class="m-0 pb-2"> Player Names:</p>
                              <div class="w-100 performance-items">
                                  <div class="player-list-item">${point.tooltipIdInfo.players.length ? point.tooltipIdInfo.players.join('</div><div class="player-list-item">') : 'N/A'}</div>
                              </div>
                          </div>
                          <div class="w-100 performance-value-fields  mt-2"></div>
                      </div>
                      <div class="custom-performance-flex"> 
                    <div class="w-100 performance-value-fields"> 
                        <p class="m-0 pb-2">Caddie Names:</p>
                            <div class="w-100 performance-items">
                              <div class="player-list-item">${point.tooltipIdInfo.caddies.length ? point.tooltipIdInfo.caddies.join('</div><div class="player-list-item">') : 'N/A'}</div>                            
                            </div>
                        </div>
                        <div class="w-100 performance-value-fields"> 
                            <p class="m-0 pb-2">Custom Fields:</p>
                            <div class="w-100 performance-items">
                              <div class="player-list-item">${point.tooltipIdInfo.dataDirectoryFields.length ? point.tooltipIdInfo.dataDirectoryFields.join('</div><div class="player-list-item">') : 'N/A'}</div>                            
                            </div>
                        </div>
                    </div>
                  </div>
              </div>`;
              }

              // Update the tooltip content with the generated HTML after delay
              if (self.series.chart && self.series.chart.tooltip && self.series.chart.tooltip.label) {
                self.series.chart.tooltip.label.attr({
                  text: tooltipContent,
                });
              }
            }, 500); // 0.5 second delay

            // Return initial loading message
            return loadingMessage;
          },
        },


        legend: {
          enabled: false,
        },
        plotOptions: {
          column: {
            // Set bar options
            borderWidth: 0, // Remove bar border
            borderRadius: 4, // Set border radius
            // align: 'center' // Align series data to the center
            groupPadding: 0.2, // Adjust the group padding to move columns closer together
            colorByPoint: true, // Use colors from the colors array
            pointPlacement: 0,
            animation: {
              duration: 1500,
            },
          },
          series: {
            point: {
              events: {
                mouseOver: async (e) => {
                  if (this.getPlayingGroupPerformanceData && this.getPlayingGroupPerformanceData.data.some((obj) => obj.id)) {
                    e.target.update({
                      tooltipIdInfo: {
                        loading: true
                      },
                    })
                    await this.fetchEventById(e.target.index)
                    const tooltipIdInfo = this.getGroupPerformanceDayTooltip.find((item) => item.idIndex === e.target.index)
                    const goalTime = this.getPlayingGroupPerformanceData.data.find((item) => item.timeOrDay === e.target.category)
                    if (tooltipIdInfo) {
                      e.target.update({
                        tooltipIdInfo: {
                          ...tooltipIdInfo,
                          loading: false,
                          startTime: e.target.category,
                          goalTime: goalTime.goalTime
                        }
                      })
                    }
                    console.log('tooltipIdInfo>>', tooltipIdInfo)
                  } else {
                    const datePayload = this.getPlayingGroupPerformanceData.data.find((item) => item.timeOrDay === e.target.category)
                    e.target.update({
                      tooltipInfo: {
                        loading: true
                      }
                    })
                    e.target.dateString = datePayload.date
                    console.log('dateString', e.target)
                    this.fetchEventByDate(e.target.dateString).then(() => {

                      console.log('check>>', this.getGroupPerformanceTooltipByRoundDate)
                      const tooltipInfo = this.getGroupPerformanceTooltipByRoundDate.find((item) => item.day === e.target.dateString)
                      const goalTime = this.getPlayingGroupPerformanceData.data.find((item) => item.timeOrDay === e.target.category)
                      console.log('tooltipInfo>>', tooltipInfo)
                      if (tooltipInfo) {
                        e.target.update({
                          tooltipInfo: {
                            ...tooltipInfo,
                            loading: false,
                            goalTime: goalTime.goalTime
                          }
                        })
                      }
                    })

                    console.log(e)
                    if (this.goalTimeArray && this.goalTimeArray.length > e.target.index) {
                      e.target.goalTime = this.goalTimeArray[e.target.index]
                    }
                  }
                },
              },
            },
          },
        },
        series: [
          {
            name: "Round Time",
            type: "column",
            borderColor: "#444444",
            data: data.data.map((item) => this.parseTime(item.roundTime)),
            colors: colors,
            events: {
              click: (event) => {

                console.log("event:>>", event);
                var clickedPointCategory = event.point.category;
                if (this.getPlayingGroupPerformanceData && this.getPlayingGroupPerformanceData.data.some((obj) => obj.id)) {

                  this.openRoundTrackmap(event.point.index)
                } else {
                  this.openDayDetail(event.point.index)
                }

              },
            },
          },
          {
            name: "Line Series",
            type: "line",
            data: data.data.map((item) => this.parseTime(item.goalTime)),
            color: "#0090D0", // Set color for the line series
            marker: {
              enabled: false, // Disable marker for the line series
            },
          },
        ],

        // Add exporting module configuration
        exporting: {
          enabled: true,
          buttons: {
            contextButton: {
              menuItems: [
                "viewFullscreen",
                // "downloadPDF",
                // "downloadSVG",
              ], // Customize the menu items
              symbol: `url(${exportIconURL})`, // Use the URL of the imported icon
            },
          },
        },
      });
    },
    handleFullscreenGroup() {
      const chart = Highcharts.charts[Highcharts.attr(document.getElementById('playerPerformanceChart'), 'data-highcharts-chart')];
      if (chart) {
        chart.fullscreen.toggle();
      }
    },
    handleScreenCapturePerformance() {
      const chart = Highcharts.charts[Highcharts.attr(document.getElementById('playerPerformanceChart'), 'data-highcharts-chart')];
      if (chart) {
        chart.exportChart({
          type: 'image/png',
          filename: 'Player-Performance-chart'
        });
      }
    },
    parseTime(timeString) {
      const [hours, minutes, seconds] = timeString.split(':').map(Number);
      return hours * 3600 + minutes * 60 + seconds;
    },
    secondsToHMS(seconds) {
      var hours = Math.floor(seconds / 3600);
      var minutes = Math.floor((seconds % 3600) / 60);
      var remainingSeconds = seconds % 60;

      var formattedHours = padZero(hours);
      var formattedMinutes = padZero(minutes);
      var formattedSeconds = padZero(remainingSeconds);

      return formattedHours + ":" + formattedMinutes + ":" + formattedSeconds;
    },
    padZero(num) {
      return (num < 10 ? "0" : "") + num;
    },


    async fetchEventByDate(event) {
      try {
        if (this.getRequestedDates.includes(event)) {
          return
        }
        if (typeof event === "string") {
          const existingDate = this.getGroupPerformanceTooltipByRoundDate.find(
            (item) => item.day === event
          );
          if (existingDate || /^\d{2}:\d{2}$/.test(event)) {
            console.log("Event already exists for date:", event)
            return
          }
          await this.$store.dispatch(
            "analytics/fetchPlayingGroupPerformanceTooltipByRoundDate",
            event
          )
        } else {
          console.log("Invalid event:", event)
        }
      } catch (error) {
        console.error("Error fetching events:", error)
      }
    },

    async fetchEventById(idIndex) {
      try {
        if (typeof idIndex === "number" && Number.isInteger(idIndex)) {
          const roundIds = this.getRoundId;
          if (roundIds.length > idIndex && idIndex >= 0) {
            const payload = roundIds[idIndex];
            const existingId = this.getGroupPerformanceDayTooltip.find(
              (item) => item.rounId === payload
            )
            if (existingId) {
              console.log("Event already exists for id:", payload)
              return
            }
            await this.$store.dispatch(
              "analytics/fetchPlayingGroupPerformanceDayTooltip",
              { payload, idIndex }
            )
          } else {
            console.log("Invalid index:", idIndex)
          }
        } else {
          console.log("Invalid idIndex:", idIndex)
        }
      } catch (error) {
        console.error("Error fetching events:", error)
      }
    },
    openRoundTrackmap(index) {
      const roundIds = this.getRoundId;
      if (roundIds.length > index && index >= 0) {
        const payload = roundIds[index]
        this.$store.commit('analytics/setTrackmapPagePayload', null)
        setTimeout(() => {
          this.$store.dispatch('analytics/trackmapPagePayload', payload)
        }, 10)
      }
    },
    openDayDetail(index) {
      const date = this.dateArray[index]
      this.$store.commit('analytics/setDetailPagePayload', null)
      setTimeout(() => {
        this.$store.dispatch('analytics/detailPagePayload', date)
      }, 10)
    }
  },

  components: {
    HoleTimeChart,
  },
};
</script>



<style>
#playerPerformanceChart {
  width: 100%;
  height: 400px;
}

.thisColor {
  color: green;
}

.tooltip-player-performance {
  width: 400px !important;
}

.highcharts-button-box {
  display: none !important;
  /* Hide the Highcharts button box */
}

.highcharts-tooltip span {
  border-radius: 10px;
  background: #222;
  box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.25);
  padding: 8px 15px;
}
.highcharts-credits {
  display: none !important;
}

.tooltip-options-value {
  color: #fff;
  font-family: Roboto;
  margin-right: 10px;
  padding-top: 10px;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
}

.tooltip-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.performance-value-fields>p {
  color: #fff;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
}

.performance-value-fields {
  margin: 5px;
}

.number-hole-group>span {
  color: #6d6d6d;
  font-family: "Barlow Condensed";
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-transform: uppercase;
}

.tracked-line {
  height: auto;
  width: 3px;
  margin-right: 7px;
  /* background: #89BF40 !important; */
  border-radius: 10px !important;
  padding: 0px !important;
}

.group-stats-holes {
  display: flex;
}

.number-hole-group {
  color: #fff;
  font-family: "Barlow Condensed";
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-transform: uppercase;
}

.number-track-holes {
  color: #fff;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
}

.holes-stats-number {
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
}

.stats-limit-border {
  border-bottom: 0.5px solid #4a4a4a;
  /* margin-bottom: 10px; */
  padding-bottom: 10px;
}

.bg-dark-stats {
  border-radius: 4px;
  background: #2c2b2b !important;
  width: 100%;
}

.group-performance-info {
  display: flex;
  align-items: center;
}

.performance-value-start {
  color: #fff;
  text-align: right;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
}

.performance-value-time {
  color: #fff;
  text-align: right;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
}

.group-performance-starter {
  display: flex;
  flex-direction: column;
}

.performance-value-stats {
  color: #fff;
  text-align: center;
  font-family: "Barlow Condensed";
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 124%;
  text-transform: uppercase;
  /* background: #e93939; */
  padding: 3px 6px;
  margin-right: 10px;
  border-radius: 0px;
  border: 1px solid #fff;
}

.custom-performance-flex {
  display: flex;
  justify-content: space-between;
}

.performance-items {
  display: flex;
  flex-direction: column;
  height: auto;
  padding: 5px 10px;
  border-radius: 4px;
  background: #2c2b2b;
}

.highcharts-tooltip {
  top: 0px !important;
}

.player-list-item {
  color: #fff;
  font-family: Roboto;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
}

@media only screen and (min-width: 350px) and (max-width: 1200px) {
  #playerPerformanceChart {
    width: 1070px;
  }
}
</style>
