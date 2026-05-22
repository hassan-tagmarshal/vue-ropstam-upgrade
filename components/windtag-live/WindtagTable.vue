<template>
  <div class="usermanagement-table tabcontent">

    <el-table
      ref="windTable"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :data="getWintagLive" 
      :sort-orders="['ascending', 'descending']" 
      max-height="600"
      class="table-sty"
      style="width: 100%;" 
      stripe 
      :row-key="getRowKey"
      :row-class-name="tableRowClassName"
      @row-click="handleRowClick"
    >
      <el-table-column type="expand" width="1" class-name="hidden-expand-column">
        <template slot-scope="props">
          <div 
            class="expanded-row-content" 
            :style="{display: getWintagLiveHoleInfoLoading ? 'flex' : ''}" 
            v-if="expandedRow === props.row.holeInfo.holeNumber"
        >
            <div v-if="!getWintagLiveHoleInfoLoading" class="wind-widget">
               <div class="widget-header-windtag">
                  <img src="@/assests/icons/wind.svg" class="header-icon" alt="Wind" />
                  <div class="header-text">
                      <h4 class="widget-title">WIND SPEED</h4>
                      <span class="widget-subtitle">OVER TIME (10MIN AVG)</span>
                  </div>
               </div>
               <div v-if="getWintagLiveHoleInfo.windSpeed.length > 0" class="graph-container">
                   <WindGraph 
                      :dataPoints="getWintagLiveHoleInfo.windSpeed" 
                      :holeNumber="props.row.holeInfo.holeNumber" 
                      :unit="props.row.windInfo.speedUnit" 
                   />
               </div>
                <div class="windtag-no-data" v-if="getWintagLiveHoleInfo.windSpeed.length === 0">
                    <span>No active device found for this hole</span>
                </div>
            </div>

           
            
            <div style="margin: auto;" v-if="getWintagLiveHoleInfoLoading" class="loader">
                <el-spinner  />
            </div>

             <HoleMap v-if="!getWintagLiveHoleInfoLoading" class="hole-map-container" :location="getWintagLiveHoleInfo.holeMap" />
          </div>
        </template>
      </el-table-column>

      <el-table-column prop="number" label="Hole" :min-width="60" align="center">
         <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }}</span>
        </template>
        <template slot-scope="scope">
           <div class="d-flex align-items-center">
             <span class="status-dot" :style="{ background: scope.row.holeInfo?.dataStatusIndicator ? scope.row.holeInfo.dataStatusIndicator : 'transparent' }"></span>
             <span class="hole-number">{{ scope.row.holeInfo.holeNumber }}</span>
           </div>
        </template>
      </el-table-column>

      <el-table-column prop="windSpeed" label="Wind Speed" :min-width="100" align="center">
         <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }}</span>
        </template>
        <template slot-scope="scope">
            <span class="speed-badge" :class="getSpeedColor(scope.row.windInfo.windSpeed)">
                {{ 
                    scope.row.windInfo.windSpeed !== null
                        ? `${scope.row.windInfo.windSpeed} ${scope.row.windInfo.speedUnit}` 
                        : '-' 
                }}
            </span>
        </template>
      </el-table-column>

      <el-table-column prop="windCategory" label="Category" :min-width="100">
         <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="windDescription" label="Effect" :min-width="150">
         <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }}</span>
        </template>
      </el-table-column>

      <el-table-column prop="windBearing" label="Bearing" :min-width="80" align="center">
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }}</span>
        </template>
        <template slot-scope="scope">
            <div class="d-flex align-items-center justify-content-center">
                <span class="bearing-text-cell">{{ scope.row.bearingInfo.windDirection }}</span>
                <svg v-if="scope.row.bearingInfo.windBearing !== null" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" :style="{ transform: `rotate(${getSnappedRotation(scope.row.bearingInfo.windBearing)}deg)` }" class="ml-2">
                    <path fill="white" d="M11 20V7.83l-5.58 5.59L4 12l8-8 8 8-1.41 1.41L13 7.83V20h-2z" />
                </svg>
            </div>
        </template>
      </el-table-column>

      <el-table-column prop="pinIn" label="Pin In/Out" :min-width="90" align="center">
         <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }}</span>
        </template>
        <template slot-scope="scope">
             <img v-if="scope.row.pinLocationPulled" src="@/assests/icons/flag.svg" class="pin-icon" />
             <img v-else src="@/assests/icons/flag-out.svg" class="pin-icon" />
        </template>
      </el-table-column>

      <el-table-column label="Action" width="70" align="center">
          <template slot="header">
              <span class="action-header-text">Action</span>
          </template>
          <template slot-scope="scope">
              <i 
                class="el-icon-arrow-down action-icon" 
                :class="{ 'is-expanded': expandedRow === scope.row.holeInfo.holeNumber }"
            ></i>
          </template>
      </el-table-column>

    </el-table>

  </div>
</template>

<script>
import '../../assests/css/usermanagement.css' 
import WindGraph from './WindtagGraph.vue';
import HoleMap from './HoleMap.vue';
import { mapGetters } from 'vuex';

export default {
  name: 'WindTableV2',
  components: {
      WindGraph,
      HoleMap
  },
  data() {
      return {
          isLoading: false,
          currentPage: 1,
          pageSize: 10,
          currentSortParam: '',
          isRotateClassApply: '',
          expandedRow: null,
          polling: null
      }
  },
  mounted() {
    this.$store.dispatch("windtag/fetchWintagLive");
    this.fetchData();
    this.polling = setInterval(this.fetchData, 5000);
},
  beforeDestroy() {
        clearInterval(this.polling);
 },
computed: {
    ...mapGetters("windtag", ["getWintagLiveLoading", "getWintagLive", "getWintagLiveHoleInfo", "getWintagLiveHoleInfoLoading"],),
  },
  methods: {
    fetchData() {
          this.$store.dispatch("windtag/fetchWintagLive");
    },

    getRowKey(row) {
        return row.holeInfo.holeNumber;
    },

    tableRowClassName({row}) {
        if (this.expandedRow === row.holeInfo?.holeNumber) {
            return 'expanded-row-highlight';
        }
        return '';
    },

    handleRowClick(row) {
        this.toggleRow(row);
    },
      toggleRow(row) {
        const rowId = row.holeInfo.holeNumber;
        
        if (this.expandedRow === rowId) {
            this.expandedRow = null;
            this.$refs.windTable.toggleRowExpansion(row, false);
        } else {
            if (this.expandedRow !== null) {
                 const oldRow = this.getWintagLive.find(r => r.holeInfo.holeNumber === this.expandedRow);
                 if (oldRow) this.$refs.windTable.toggleRowExpansion(oldRow, false);
            }

            this.expandedRow = rowId;
            this.$refs.windTable.toggleRowExpansion(row, true);
            
            this.$store.dispatch("windtag/fetchHoleInfo", {
                holeNumber: row.holeInfo?.holeNumber,
                holeColour: row.holeInfo?.holeColour
            });
        }
    },
      getSpeedColor(speed) {
          if (speed === null || speed === undefined) return '';
          if (speed <= 5) return 'green-bg';
          if (speed <= 8) return 'orange-bg';
          return 'red-bg';
      },
      getSnappedRotation(bearing) {
          return (Math.round(bearing / 45) * 45) - 180;
      },
  }
}
</script>

<style scoped>
.windtag-no-data {
    color: #888;
    font-size: 14px;
    text-align: center;
    padding: 20px 0;
}
::v-deep .el-table td.el-table__cell {
    border: none !important;
}

::v-deep .el-table th > .cell span {
    font-family: 'Roboto', sans-serif !important;
    font-size: 14px !important;
    font-weight: 400 !important;
    color: #fff !important;
}

::v-deep .el-table td > .cell {
    font-family: 'Roboto', sans-serif !important;
    font-size: 14px !important;
    font-weight: 400 !important;
}

/* Action column header text specifically */
::v-deep .action-header-text {
    font-weight: 400 !important;
    text-transform: capitalize;
}

/* Action Column Seperator */
::v-deep .el-table td.el-table__cell:last-child,
::v-deep .el-table th.el-table__cell:last-child {
    position: relative;
}

::v-deep .el-table td.el-table__cell:last-child::before,
::v-deep .el-table th.el-table__cell:last-child::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    height: 30px;
    width: 0.5px;
    background-color: #4a4a4a !important;
}

/* Action Icon Styling */
::v-deep .el-table td.el-table__cell:last-child .cell {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
}

.action-icon {
    font-size: 15px !important;
    font-weight: 900 !important; 
    cursor: pointer;
    transition: transform 0.3s ease; /* Add smooth animation */
    /* Remove the static transform: rotate(90deg); */
}

/* Add the expanded state */
.action-icon.is-expanded {
    transform: rotate(90deg); /* Rotates the arrow down when open */
}

::v-deep .el-table th > .cell {
    white-space: nowrap;
}

::v-deep .el-table th.el-table__cell:nth-child(2),
::v-deep .el-table th.el-table__cell:nth-child(2) .cell {
    border-right: none !important;
    border-left: none !important;
}

.status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 10px;
}
.status-dot.green { background-color: #89BF40; }
.status-dot.orange { background-color: #FF9933; }
.status-dot.red { background-color: #E93939; }

.speed-badge {
    padding: 4px 10px;
    border-radius: 12px;
    color: white;
    font-weight: bold;
    font-size: 12px;
}
.green-bg { background-color: #89BF40 !important; }
.orange-bg { background-color: #FF9933 !important; }
.red-bg { background-color: #E93939 !important; }

.bearing-text-cell {
    min-width: 35px;
    text-align: right;
    display: inline-block;
}

.bearing-arrow-small {
    width: 16px;
    height: 16px;
    margin-right: 5px;
}

.pin-icon {
    width: 20px;
}


/* Expanded Widget Styling */
.wind-widget {
    background-color: #222;
    padding: 15px;
    border-radius: 6px;
    border: 1px solid #6d6d6d;
    margin-bottom: 10px;
    margin-left: 10px;
    margin-right: 13px;
}

.hole-map-container {
    background-color: #222;
    padding: 15px;
    border-radius: 6px;
    border: 1px solid #6d6d6d;
    margin-left: 10px;
    margin-right: 13px;
    margin-bottom: 10px;
}

.widget-header-windtag {
    display: flex;
    align-items: center;
    margin-bottom: 15px;
}

.header-icon {
    width: 40px;
    height: 40px;
    margin-right: 15px;
}

.header-text {
    display: flex;
    flex-direction: column;
    font-size: 30px;
}

.widget-title {
    color: #eee;
    font-size: 16px; 
    font-weight: bold;
    margin: 0;
    line-height: 1.2;
    text-transform: uppercase;
}

.widget-subtitle {
    color: #888;
    font-size: 11px;
    text-transform: uppercase;
    font-weight: normal;
}

.mt-3 { margin-top: 20px; }

/* Styles to hide the default expand arrow column if desired */
::v-deep .hidden-expand-column .cell {
    display: none;
    visibility: hidden;
}
::v-deep .hidden-expand-column {
    padding: 0 !important;
    border: none !important;
    width: 0 !important;
}
::v-deep .el-table tr {
    background: transparent !important;
}

::v-deep .el-table__body tr.el-table__row td.el-table__cell {
    transition: background-color 0.2s ease;
    margin-left: 25px !important;
}

::v-deep .el-table__body tr.el-table__row:hover > td.el-table__cell {
    background-color: #353535 !important;
    cursor: pointer;
}

/* Specific hover color for expanded rows */
::v-deep .el-table__body tr.expanded-row-highlight:hover > td.el-table__cell {
    background-color: #616161 !important;
}

::v-deep .el-table .expanded-row-highlight td.el-table__cell {
    background-color: #616161 !important;
}

::v-deep .el-table__expanded-cell {
    background-color: #616161 !important;
    padding: 20px !important;
}

.expanded-row-content {
    background-color: #616161;
}
</style>
