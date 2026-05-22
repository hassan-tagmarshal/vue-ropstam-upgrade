<template>
  <div id="holeStatsChart"></div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  watch: {
    getHoleStatsData: {
        handler(newValue) {
            if (newValue) {
                this.drawChart();
                }
            },
        },
  },
  mounted() {
    this.drawChart();
    this.$root.$on('handleFullscreenStats', this.handleFullscreenStats);
    this.$root.$on('handleScreenCaptureStats', this.handleScreenCaptureStats);


  },
  beforeDestroy() {
    this.$root.$off('handleFullscreenStats', this.handleFullscreenStats);
    this.$root.$off('handleScreenCaptureStats', this.handleScreenCaptureStats);

  },
  computed: {
        ...mapGetters('analytics', ['getHoleStatsData']),
        holeStats() {
          return this.getHoleStatsData ? this.getHoleStatsData : 'N/A'
        },
        teesValue() {
          if (this.getHoleStatsData !== null) {
            return this.getHoleStatsData.data.map(item => ({
              actual: item.tee.actual,
              color: item.tee.color,
              opacity: item.tee.opacity,
              fillColor: `rgba(${this.hexToRgb(item.green.color)}, ${item.green.opacity})`
            }))
          }
        },
        fairwaysValue() {
          if (this.getHoleStatsData !== null) {
            return this.getHoleStatsData.data.map(item => ({
              actual: item.fairway.actual,
              color: item.fairway.color,
              opacity: item.fairway.opacity,
              fillColor: `rgba(${this.hexToRgb(item.green.color)}, ${item.green.opacity})`
            }))
          }
        },
        greensValue() {
          if (this.getHoleStatsData !== null) {
            return this.getHoleStatsData.data.map(item => ({
              actual: item.green.actual,
              color: item.green.color,
              opacity: item.green.opacity,
              fillColor: `rgba(${this.hexToRgb(item.green.color)}, ${item.green.opacity})`
            }))
          }
        },
        teeTargets(){
          if (this.getHoleStatsData !== null) {
            return this.getHoleStatsData.data.map((item) => item.tee.target)
          }
        }, 
        fairwayTargets(){
          if (this.getHoleStatsData !== null) {
            return this.getHoleStatsData.data.map((item) => item.fairway.target)
          }
        },
        greenTargets(){
          if (this.getHoleStatsData !== null) {
            return this.getHoleStatsData.data.map((item) => item.green.target)
          }
        },
        highestHoleTimeInSeconds() {
          if (!this.getHoleStatsData || !this.getHoleStatsData.data) {
            return null;
          }

          let highestTimeInSeconds = 0

          this.getHoleStatsData.data.forEach(item => {
            const actualTimeInSeconds = this.timeStringToSeconds(item.actual)
            const targetTimeInSeconds = this.timeStringToSeconds(item.target)
            highestTimeInSeconds = Math.max(highestTimeInSeconds, actualTimeInSeconds, targetTimeInSeconds)
          })

          return highestTimeInSeconds
        },
  },
  methods: {
    drawChart() {
      const exportIconURL = require('@/assests/icons/export-chart-icon.svg')
      const data = this.getHoleStatsData

      if (!data || !data.data || data.data.length === 0) {
        console.error('No data available for chart rendering')
        return;
      }
      const container = document.getElementById('holeStatsChart')
      if (!container) {
        console.error('holeStatsChart container not found when rendering chart')
        return
      }
      const teeColors = this.teesColor
      const fairwayColors = this.fairwaysColor
      console.log("hello", fairwayColors)
      const greenColors = this.greensColor
      const xAxisCategories = data.data.map(item => (item.hole !== null ? item.hole : ''))
      const maxYLabel = this.highestHoleTimeInSeconds
      Highcharts.chart(container, {

        chart: {
          type: "column",
          backgroundColor: '#2C2B2B',
        },
        title: {
          text: "",
          align: "left"
        },
        xAxis: {
          categories: xAxisCategories,
          gridLineWidth: 0,
          min: 0,
          // max: 18,
          gridLineColor: '#FFF',
          gridLineDashStyle: 'dot',
          title: {
            text: '',
            style: {
              color: '#FFF',
              fontFamily: 'Barlow Condensed',
              fontSize: '14px',
              fontStyle: 'normal',
              fontWeight: 500,
              lineHeight: '16px',
              letterSpacing: '0.5px'
            },
          },
          labels: {
            style: {
              color: '#FFF',
              fontFamily: 'Barlow Condensed',
              fontSize: '14px',
              fontStyle: 'normal',
              fontWeight: 500,
              lineHeight: '16px',
              letterSpacing: '0.5px'
            },
            step: 1,
            rotation: 0,
          },
          allowDecimals: true,
          startOnTick: false,
          endOnTick: false
        },
        yAxis: {
          gridLineWidth: 0.5,
          min: 0,
          max: maxYLabel,
          gridLineColor: '#FFF',
          gridLineDashStyle: 'dot',
          title: {
            text: '',
            style: {
              color: '#FFF',
              fontFamily: 'Barlow Condensed',
              fontSize: '12px',
              fontStyle: 'normal',
              fontWeight: 300,
              lineHeight: '16px',
              letterSpacing: '0.5px'
            },
          },
          labels: {
            style: {
              color: '#FFF',
              fontFamily: 'Barlow Condensed',
              fontSize: '12px',
              fontStyle: 'normal',
              fontWeight: 300,
              lineHeight: '16px',
              letterSpacing: '0.5px'
            },
            formatter: function () {
              var hours = Math.floor(this.value / 3600);
              var minutes = Math.floor((this.value % 3600) / 60);
              var remainingSeconds = this.value % 60;

              var formattedHours = (hours < 10 ? "0" : "") + hours    
              var formattedMinutes = (minutes < 10 ? "0" : "") + minutes 
              var formattedSeconds = (remainingSeconds < 10 ? "0" : "") + remainingSeconds 

              return formattedHours + ":" + formattedMinutes + ":" + formattedSeconds;
            },
            step: 1,
          },
          allowDecimals: true,
          startOnTick: true,
          endOnTick: true,
          lineWidth: 1, // Add border line
          lineColor: '#FFF' // Border line color
        },
        tooltip: {
          useHTML: true,
          borderWidth: 0,
          shadow: true,
          backgroundColor: 'rgba(255,255,255,0)',
          formatter: function () {
            return ( `
              <div class="tooltip-stats">
                <div class="mt-2">
                  <div class="d-flex stats-limit-border">
                    <div class="group-hole-info">
                      <p class="m-0 number-hole-group">Hole ${this.point.category}</p>
                    </div>
                  </div>
                  <div class="d-flex mt-2">
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color: #0090D0"></span>
                        <div>
                          <p class="m-0 number-track-holes">Total Goal</p>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.target}</p>
                        </div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${this.point.tooltipInfo.color}"></span>
                        <div>
                          <p class="m-0 number-track-holes">Total Actual</p>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.actual}</p>
                        </div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${this.point.tooltipInfo.color}"></span>
                        <div>
                          <p class="m-0 number-track-holes">${this.point.tooltipInfo.paceText}</p>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.pace}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                 
                </div>
                <div class="d-flex justify-content-center">
                  <div class="d-flex mt-2 w-100 justify-content-center">
                    <div class="grd-content" style="width: 50px;">
                    
                      </div>
                  
                    <div class="grd-content"  style="width: 70px;">
                      <div class="group-stats-holes">
                        <div>
                          <p class="m-0 holes-stats-text ps-3">Tee</p>
                        </div>
                      </div>
                    </div>
                    <div class="grd-content d-flex justify-content-center" style="width: 90px;">
                      <div class="group-stats-holes">
                        <div>
                          <p class="m-0 holes-stats-text">Fairway</p>
                        </div>
                      </div>
                    </div>

                    <div class="grd-content d-flex justify-content-center" style="width: 80px;">
                      <div class="group-stats-holes">
                        <div>
                          <p class="m-0 holes-stats-text">Green</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  </div>
                  <div class="tooltip-options">
                  <div class="tooltip-options-value"> Actual </div>
                  <div class="d-flex mt-2">
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${this.point.tooltipInfo.tee.color}"></span>
                        <div>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.tee.actual}</p>
                        </div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${this.point.tooltipInfo.fairway.color}"></span>
                        <div>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.fairway.actual}</p>
                        </div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color:${this.point.tooltipInfo.green.color}"></span>
                        <div>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.green.actual}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="tooltip-options">
                  <div class="tooltip-options-value ps-2"> Goal </div>
                  <div class="d-flex mt-2">
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color: #0090D0"></span>
                        <div>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.tee.target}</p>
                        </div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2 me-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color: #0090D0"></span>
                        <div>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.fairway.target}</p>
                        </div>
                      </div>
                    </div>
                    <div class="grd-content bg-dark-stats p-2">
                      <div class="group-stats-holes">
                        <span class="tracked-line" style="background-color: #0090D0"></span>
                        <div>
                          <p class="m-0 holes-stats-number">${this.point.tooltipInfo.green.target}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </div>`
              );
            return tooltipHTML;
          }
        },
        plotOptions: {
          column: {
            stacking: "normal",
            // colorByPoint: true,
            borderWidth: 0,
            borderRadius: 4,
            groupPadding: 0.2,
            animation: {
              duration: 1500,
            },
          },
          series: {
            point: {
              events: {
                mouseOver: (e) => {
                  const idx = e?.target?.index;
                  const tooltipInfo = Number.isInteger(idx)
                    ? this.getHoleStatsData?.data?.[idx]
                    : null;

                  if (tooltipInfo) {
                    e.target.tooltipInfo = tooltipInfo;
                  }
                },
              },
            },
          },
        },
        legend: {
          enabled: false
        },
        series: [
          {
            name: '',
            data: this.greenTargets ? this.greenTargets.map(time => this.timeStringToSeconds(time)) : [],
            stack: "Target",
            color: '#373737'
          },
          {
            name: '',
            data: this.fairwayTargets ? this.fairwayTargets.map(time => this.timeStringToSeconds(time)) : [],
            stack: "Target",
            color: '#ADADADBF'
          },
          {
            name: '',
            data: this.teeTargets ? this.teeTargets.map(time => this.timeStringToSeconds(time)) : [],
            stack: "Target",
            color: '#ADADAD'
          },
          {
            name: '',
            data: this.greensValue ? this.greensValue.map(item => ({
              y: this.timeStringToSeconds(item.actual),
              color: item.color,
              opacity: item.opacity,
              fillColor: item.fillColor
            })) : [],
            stack: "Actual",
          },         
          {
            name: '',
            data: this.fairwaysValue ? this.fairwaysValue.map(item => ({
              y: this.timeStringToSeconds(item.actual),
              color: item.color,
              fillColor: item.fillColor
            })) : [],
            stack: "Actual",
          },
          {
            name: '',
            data: this.teesValue ? this.teesValue.map(item => ({
              y: this.timeStringToSeconds(item.actual),
              color: item.color,
              fillColor: item.fillColor
            })) : [],
            stack: "Actual",
          },
          
        ],
        exporting: {
          enabled: false,
          buttons: {
            contextButton: {
              menuItems: ['viewFullscreen','downloadJPEG'], // Customize the menu items
              symbol: `url(${exportIconURL})`, // Use the URL of the imported icon
            }
          }
        }
      });
    },
    handleFullscreenStats() {
      const chart = Highcharts.charts[Highcharts.attr(document.getElementById('holeStatsChart'), 'data-highcharts-chart')];
      if (chart) {
        chart.fullscreen.toggle();
      }
    },
    handleScreenCaptureStats(){
  const chart = Highcharts.charts[Highcharts.attr(document.getElementById('holeStatsChart'), 'data-highcharts-chart')];
  if (chart) {
    chart.exportChart({
      type: 'image/png',
      filename: 'hole-stats-chart'
    });
  }
},
    timeStringToSeconds(timeString) {
      const [hours, minutes, seconds] = timeString.split(':').map(Number);
      return hours * 3600 + minutes * 60 + seconds;
    },
    hexToRgb(hex) {
        // Remove '#' if present
        hex = hex.replace(/^#/, '');
        
        // Convert short-form hex to full-form if necessary
        if (hex.length === 3) {
            hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
        }

        // Parse hex string to RGB values
        var bigint = parseInt(hex, 16);
        var r = (bigint >> 16) & 255;
        var g = (bigint >> 8) & 255;
        var b = bigint & 255;

        // Return RGB values as an object
        return `${r}, ${g}, ${b}`;
    }
  }
};
</script>

<style>
#holeStatsChart {
  max-width: auto;
  margin: 0 auto;
  height: 286px;
}
::v-deep .highcharts-credits{
  visibility: hidden;
}
.highcharts-button-box {
  display: none !important; /* Hide the Highcharts button box */
}
.highcharts-tooltip span {
  border-radius: 10px;
  background: #222;
  box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.25);
  padding: 8px 15px;
}

.tooltip-options-value {
  color: #FFF;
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

.number-hole-group>span {
  color: #6D6D6D;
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
  display: flex
}

.number-hole-group {
  color: #FFF;
  font-family: "Barlow Condensed";
  font-size: 24px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  text-transform: uppercase;
}

.number-track-holes {
  color: #FFF;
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
.holes-stats-text{
  color: #FFF;
font-family: Roboto;
font-size: 12px;
font-style: normal;
font-weight: 400;
}
.stats-limit-border {
  border-bottom: 0.5px solid #4A4A4A;
  /* margin-bottom: 10px; */
  padding-bottom: 10px;
}

.bg-dark-stats {
  border-radius: 4px;
  background: #2C2B2B !important;
  width: 100%;

}

.group-hole-info {
  display: flex;
  flex-direction: column;
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
  #holeStatsChart {
    width: 860px;
  }
}
</style>