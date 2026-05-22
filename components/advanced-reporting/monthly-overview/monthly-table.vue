<template>
  <div>
    <div class="usermanagement-table tabcontent chart-portion mb-5 p-3">
      <div class="tee-time-chart">
        <p style="color: white; padding-bottom: 1rem">Pace Distribution</p>
        <monthlyChart />
      </div>
      <div class="pace-distribution-info">
        <p class="pace-title">Pace Distribution</p>
        <div class="distribution-info">
          <span style="background-color: #bc2ecb"></span>
          <p class="pace-name">Slow 40+ or more</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #7a0000"></span>
          <p class="pace-name">Slow 30+</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #b10000"></span>
          <p class="pace-name">Slow 20+</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #e93939"></span>
          <p class="pace-name">Slow 10+</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #ff9933"></span>
          <p class="pace-name">Slow</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #89bf40"></span>
          <p class="pace-name">On Pace</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #7db236"></span>
          <p class="pace-name">On Pace -10</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #6fa329"></span>
          <p class="pace-name">On Pace -20</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #609617"></span>
          <p class="pace-name">On Pace -30</p>
        </div>
        <div class="distribution-info">
          <span style="background-color: #497b06"></span>
          <p class="pace-name">On Pace -40 or more</p>
        </div>
        <div class="pace-csv mt-4">
          <el-button class="interaction-csv m-0" type="file" style="width: 100% !important;">
            <img src="~@/assests/icons/upload-csv.svg" alt="" />
            Export CSV
          </el-button>
        </div>
      </div>
    </div>
    <div class="usermanagement-table tabcontent">
      <el-table :data="templateData">
        <el-table-column
          show-overflow-tooltip
          prop="month"
          label="Month"
          :min-width="150"
          sortable
          stripe
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.month }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="groupsRecorded"
          label="Groups Recorded"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.groupsRecorded }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="interventions"
          label="Interventions"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.interventions }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="checkIns"
          label="Check-Ins"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.checkIns }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="roundTimeAvg"
          label="Round Time Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.roundTimeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="roundTimeMax"
          label="Round Time Max"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.roundTimeMax }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="roundTimeMin"
          label="Round Time Min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.roundTimeMin }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Tee Time Averages -->
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 06:00 - 07:00"
          label="Tee Time Average 06:00 - 07:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 06:00 - 07:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 07:00 - 08:00"
          label="Tee Time Average 07:00 - 08:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 07:00 - 08:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 08:00 - 09:00"
          label="Tee Time Average 08:00 - 09:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 08:00 - 09:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 09:00 - 10:00"
          label="Tee Time Average 09:00 - 10:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 09:00 - 10:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 10:00 - 11:00"
          label="Tee Time Average 10:00 - 11:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 10:00 - 11:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 11:00 - 12:00"
          label="Tee Time Average 11:00 - 12:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 11:00 - 12:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 12:00 - 13:00"
          label="Tee Time Average 12:00 - 13:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 12:00 - 13:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 13:00 - 14:00"
          label="Tee Time Average 13:00 - 14:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 13:00 - 14:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 14:00 - 15:00"
          label="Tee Time Average 14:00 - 15:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 14:00 - 15:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 15:00 - 16:00"
          label="Tee Time Average 15:00 - 16:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 15:00 - 16:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 16:00 - 17:00"
          label="Tee Time Average 16:00 - 17:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 16:00 - 17:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 17:00 - 18:00"
          label="Tee Time Average 17:00 - 18:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 17:00 - 18:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 18:00 - 19:00"
          label="Tee Time Average 18:00 - 19:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 18:00 - 19:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="teeTimeAverage 19:00 - 20:00"
          label="Tee Time Average 19:00 - 20:00"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row["teeTimeAverage 19:00 - 20:00"] }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Percent Rounds < 30min -->
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds < 30min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds < 20min - < 30min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds < 10min - < 20min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds 0min - < 10min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds 0min - 10min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds 10min - 20min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds 20min - 30min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds 30min - 40min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="percentRoundsLessThan30min"
          label="% Rounds > 40min"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.percentRoundsLessThan30min }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole Averages -->
        <el-table-column
          show-overflow-tooltip
          prop="hole1Avg"
          label="Hole 1 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole2Avg"
          label="Hole 2 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole3Avg"
          label="Hole 3 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole3Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole4Avg"
          label="Hole 4 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole4Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole5Avg"
          label="Hole 5 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole5Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole6Avg"
          label="Hole 6 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole6Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole7Avg"
          label="Hole 7 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole7Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole8Avg"
          label="Hole 8 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole8Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole9Avg"
          label="Hole 9 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole9Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole10Avg"
          label="Hole 10 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole10Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole11Avg"
          label="Hole 11 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole11Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole12Avg"
          label="Hole 12 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole12Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole13Avg"
          label="Hole 13 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole13Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole14Avg"
          label="Hole 14 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole14Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole15Avg"
          label="Hole 15 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole15Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole16Avg"
          label="Hole 16 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole16Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole17Avg"
          label="Hole 17 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole17Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole18Avg"
          label="Hole 18 Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole18Avg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Halfway House Average -->
        <el-table-column
          show-overflow-tooltip
          prop="halfwayHouseAvg"
          label="Halfway House Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.halfwayHouseAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- ---------------------------------------------------------------------------------------------------------------------------------- -->
        <!-- ---------------------------------------------------------------------------------------------------------------------------------- -->
        <!-- ---------------------------------------------------------------------------------------------------------------------------------- -->
        <!-- Hole 1 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole1TeeAvg"
          label="Hole 1 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 1 Fairway Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole1FairwayAvg1"
          label="Hole 1 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1FairwayAvg1 }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 1 Fairway Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole1FairwayAvg2"
          label="Hole 1 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1FairwayAvg2 }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 1 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 1 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 2 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 2 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 2 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 3 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 3 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 3 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 4 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 4 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 4 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 5 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 5 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 5 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 6 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 6 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 6 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 7 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 7 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 7 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 8 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 8 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 8 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 9 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 9 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 9 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 10 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 10 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 10 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 11 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 11 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 11 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 12 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 12 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 12 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 13 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 13 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 13 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 14 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 14 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 14 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 15 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 15 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 15 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 16 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 16 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 16 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 17 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 17 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 17 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="hole1GreenAvg"
          label="Hole 18 Fairway Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole1GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Tee Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2TeeAvg"
          label="Hole 18 Tee Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2TeeAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Hole 2 Green Average -->
        <el-table-column
          show-overflow-tooltip
          prop="hole2GreenAvg"
          label="Hole 18 Green Average"
          :min-width="150"
          sortable
          :sort-orders="['ascending', 'descending', null]"
        >
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}</span>
          </template>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.hole2GreenAvg }}</span>
            </div>
          </template>
        </el-table-column>
        <!-- Continue adding similar blocks for all remaining data fields -->
      </el-table>
    </div>
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :pager-count="4"
            v-model="currentPage"
            :page-sizes="[10, 50, 100, 200, 300, 400]"
            :page-size="pageSize"
            layout="prev, pager, next, sizes"
            :total="totalSize"
          ></el-pagination>
        </div>
      </el-row>
    </el-col>
  </div>
</template>

<script>
import { ElButton, ElDialog } from "element-ui";
// import editAdjucement from "../edit-adjustment";
import monthlyChart from "./monthly-chart";
export default {
  components: { monthlyChart },
  data() {
    return {
      isRotateClassApply: "",
      isLoading: true,
      pageSize: 10,
      currentPage: 1,
      totalSize: 0,
      templateData: [
        {
          month: "05:00 - 06:00",
          groupsRecorded: 5,
          interventions: 2,
          checkIns: 3,
          roundTimeAvg: "25 mins",
          roundTimeMax: "30 mins",
          roundTimeMin: "20 mins",
          "teeTimeAverage 06:00 - 07:00": "5:14:56",
          "teeTimeAverage 07:00 - 08:00": "4:14:56",
          "teeTimeAverage 08:00 - 09:00": "3:14:56",
          "teeTimeAverage 09:00 - 10:00": "2:14:56",
          "teeTimeAverage 10:00 - 11:00": "1:14:56",
          "teeTimeAverage 11:00 - 12:00": "0:14:56",
          "teeTimeAverage 12:00 - 13:00": "6:14:56",
          "teeTimeAverage 13:00 - 14:00": "5:14:56",
          "teeTimeAverage 14:00 - 15:00": "4:14:56",
          "teeTimeAverage 15:00 - 16:00": "3:14:56",
          "teeTimeAverage 16:00 - 17:00": "2:14:56",
          "teeTimeAverage 17:00 - 18:00": "1:14:56",
          "teeTimeAverage 18:00 - 19:00": "0:14:56",
          "teeTimeAverage 19:00 - 20:00": "1:05:56",
          roundsUnder30: "19%",
          hole1Avg: "0:14:56",
          hole2Avg: "0:14:56",
          hole3Avg: "0:14:56",
          hole4Avg: "0:14:56",
          hole5Avg: "0:14:56",
          hole6Avg: "0:14:56",
          hole7Avg: "0:14:56",
          hole8Avg: "0:14:56",
          hole9Avg: "0:14:56",
          hole10Avg: "0:14:56",
          hole11Avg: "0:14:56",
          hole12Avg: "0:14:56",
          hole13Avg: "0:14:56",
          hole14Avg: "0:14:56",
          hole15Avg: "0:14:56",
          hole16Avg: "0:14:56",
          hole17Avg: "0:14:56",
          hole18Avg: "0:14:56",
          hole19Avg: "0:14:56",
          halfwayHouseAvg: "0:09:04",
          hole1TeeAvg: "0:05:00",
          hole1FairwayAvg: "0:04:00",
          hole1GreenAvg: "0:04:00",
          hole2TeeAvg: "0:04:00",
          hole2GreenAvg: "0:04:00",
          hole3TeeAvg: "0:04:00",
          hole3FairwayAvg: "0:04:00",
          hole3GreenAvg: "0:04:00",
          hole4TeeAvg: "0:04:00",
          hole4FairwayAvg: "0:04:00",
          hole4GreenAvg: "0:04:00",
          hole5TeeAvg: "0:04:00",
          hole5FairwayAvg: "0:04:00",
          hole5GreenAvg: "0:04:00",
          hole6TeeAvg: "0:04:00",
          hole6GreenAvg: "0:04:00",
          hole7TeeAvg: "0:04:00",
          hole7FairwayAvg: "0:04:00",
          hole7GreenAvg: "0:04:00",
          hole8TeeAvg: "0:04:00",
          hole8FairwayAvg: "0:04:00",
          hole8GreenAvg: "0:04:00",
          hole9TeeAvg: "0:04:00",
          hole9GreenAvg: "0:04:00",
          hole10TeeAvg: "0:04:00",
          hole10FairwayAvg: "0:04:00",
          hole10GreenAvg: "0:04:00",
          hole11TeeAvg: "0:04:00",
          hole11FairwayAvg: "0:04:00",
          hole11GreenAvg: "0:04:00",
          hole12TeeAvg: "0:04:00",
          hole12FairwayAvg: "0:04:00",
          hole12GreenAvg: "0:04:00",
          hole13TeeAvg: "0:04:00",
          hole13GreenAvg: "0:04:00",
          hole14TeeAvg: "0:04:00",
          hole14FairwayAvg: "0:04:00",
          hole14GreenAvg: "0:04:00",
          hole15TeeAvg: "0:04:00",
          hole15FairwayAvg: "0:04:00",
          hole15GreenAvg: "0:04:00",
          hole16TeeAvg: "0:04:00",
          hole16GreenAvg: "0:04:00",
          hole17TeeAvg: "0:04:00",
          hole17FairwayAvg: "0:04:00",
          hole17GreenAvg: "0:04:00",
          hole18TeeAvg: "0:04:00",
          hole18FairwayAvg: "0:04:00",
          hole18GreenAvg: "0:04:00",
        },
        {
          month: "10:00 - 01:00",
          groupsRecorded: 4,
          interventions: 3,
          checkIns: 2,
          roundTimeAvg: "22 mins",
          roundTimeMax: "25 mins",
          roundTimeMin: "18 mins",
          "teeTimeAverage 06:00 - 07:00": "5:14:56",
          "teeTimeAverage 07:00 - 08:00": "4:14:56",
          "teeTimeAverage 08:00 - 09:00": "3:14:56",
          "teeTimeAverage 09:00 - 10:00": "2:14:56",
          "teeTimeAverage 10:00 - 11:00": "1:14:56",
          "teeTimeAverage 11:00 - 12:00": "0:14:56",
          "teeTimeAverage 12:00 - 13:00": "6:14:56",
          "teeTimeAverage 13:00 - 14:00": "5:14:56",
          "teeTimeAverage 14:00 - 15:00": "4:14:56",
          "teeTimeAverage 15:00 - 16:00": "3:14:56",
          "teeTimeAverage 16:00 - 17:00": "2:14:56",
          "teeTimeAverage 17:00 - 18:00": "1:14:56",
          "teeTimeAverage 18:00 - 19:00": "0:14:56",
          "teeTimeAverage 19:00 - 20:00": "1:05:56",
          roundsUnder30: "19%",
          hole1Avg: "0:14:56",
          halfwayHouseAvg: "0:09:04",
          hole1TeeAvg: "0:05:00",
          hole1FairwayAvg: "0:04:00",
          hole1GreenAvg: "0:04:00",
          hole2TeeAvg: "0:04:00",
          hole2GreenAvg: "0:04:00",
          hole3TeeAvg: "0:04:00",
          hole3FairwayAvg: "0:04:00",
          hole3GreenAvg: "0:04:00",
          hole4TeeAvg: "0:04:00",
          hole4FairwayAvg: "0:04:00",
          hole4GreenAvg: "0:04:00",
          hole5TeeAvg: "0:04:00",
          hole5FairwayAvg: "0:04:00",
          hole5GreenAvg: "0:04:00",
          hole6TeeAvg: "0:04:00",
          hole6GreenAvg: "0:04:00",
          hole7TeeAvg: "0:04:00",
          hole7FairwayAvg: "0:04:00",
          hole7GreenAvg: "0:04:00",
          hole8TeeAvg: "0:04:00",
          hole8FairwayAvg: "0:04:00",
          hole8GreenAvg: "0:04:00",
          hole9TeeAvg: "0:04:00",
          hole9GreenAvg: "0:04:00",
          hole10TeeAvg: "0:04:00",
          hole10FairwayAvg: "0:04:00",
          hole10GreenAvg: "0:04:00",
          hole11TeeAvg: "0:04:00",
          hole11FairwayAvg: "0:04:00",
          hole11GreenAvg: "0:04:00",
          hole12TeeAvg: "0:04:00",
          hole12FairwayAvg: "0:04:00",
          hole12GreenAvg: "0:04:00",
          hole13TeeAvg: "0:04:00",
          hole13GreenAvg: "0:04:00",
          hole14TeeAvg: "0:04:00",
          hole14FairwayAvg: "0:04:00",
          hole14GreenAvg: "0:04:00",
          hole15TeeAvg: "0:04:00",
          hole15FairwayAvg: "0:04:00",
          hole15GreenAvg: "0:04:00",
          hole16TeeAvg: "0:04:00",
          hole16GreenAvg: "0:04:00",
          hole17TeeAvg: "0:04:00",
          hole17FairwayAvg: "0:04:00",
          hole17GreenAvg: "0:04:00",
          hole18TeeAvg: "0:04:00",
          hole18FairwayAvg: "0:04:00",
          hole18GreenAvg: "0:04:00",
        },
        // Add more data as needed
      ],

      value: "",
    };
  },
  // mounted() {
  //     },
  methods: {
    increaseCount(row) {
      if (row.interactions >= 0) {
        row.interactions++;
      }
    },
    decreaseCount(row) {
      if (row.interactions > 0) {
        row.interactions--;
      }
    },
    handleSortChange(obj) {
      this.isRotateClassApply = obj.order === "ascending" ? obj.prop : "";
    },
    handleCurrentChange(newPage) {
      this.currentPage = newPage;
      this.updatePaginatedData();
    },
    handleSizeChange(newPageSize) {
      this.pageSize = newPageSize;
      this.currentPage = 1;
      this.updatePaginatedData();
    },
    updatePaginatedData() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      this.paginatedNotifications = this.allNotifications.slice(start, end);
      this.totalSize = this.allNotifications.length;
    },
  },
};
</script>
<style scoped>
::v-deep .action-container,
::v-deep .count-area {
  display: flex;
  justify-content: space-around;
}
::v-deep .goal-slider {
  width: 100%;
  min-width: 70px;
  margin-right: 20px;
}
::v-deep .percent-box {
  max-width: 72.857px;
  width: 100%;
  height: 34px;
  border-radius: 4px;
  background: #494949;
  display: flex;
  justify-content: center;
  align-items: center;
}
::v-deep .percent-box p {
  color: #fff;
  text-align: center;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  margin: 0px;
}
::v-deep .goal-slider .el-slider__runway {
  width: 100%;
  height: 3px !important;
  margin: 16px 0;
  background-color: #4a4a4a !important;
  border-radius: 3px;
  position: relative;
  cursor: pointer;
  vertical-align: middle;
}
::v-deep .el-slider__runway .el-slider__button-wrapper {
  height: 30px !important;
  width: 30px !important;
  position: absolute;
  z-index: 0 !important;
  top: -13px !important;
}
::v-deep .count-area {
  justify-content: center !important;
  gap: 20px;
  align-items: center;
}
::v-deep .count-btn {
  width: 25px;
  height: 25px;
  border-radius: 50%;
  background: transparent;
  border: transparent;
}
/* .count-btn:hover {
        border-color: 1px solid #89bf40 !important;
      } */

::v-deep .goal-slider .el-slider__bar {
  height: 4px;
}

::v-deep .goal-slider .el-slider__button {
  color: #adadad;
  background-color: #adadad;
  border: 2px solid #adadad;
}
.el-slider__bar {
  height: 4px !important;
}
::v-deep .red .el-slider__bar {
  background-color: #e93939;
}
::v-deep .orange .el-slider__bar {
  background-color: #ff9933;
}
::v-deep .green .el-slider__bar {
  background-color: #89bf40;
}

::v-deep .saason-actions {
  display: flex;
  justify-content: end;
  margin-top: 1rem;
}
::v-deep .apply-btn {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 32px;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
  padding: 4px 18px !important;
  transition: none !important;
  outline: none;
}

::v-deep .default-cancel-btn {
  color: #adadad;
  cursor: pointer;
}
::v-deep .cell-with-border {
  border-right: 1px solid #dcdfe6 !important; /* Adjust the color to match your design */
}

/* NEW */
p {
  margin: 0 !important;
}
::v-deep .el-input__inner {
  height: 36px;
  width: 100%;
  border-radius: 5px;
  border-style: hidden;
  background-color: #515151 !important;
  color: white;
}
::v-deep .time-template-dropdown {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
::v-deep .time-template-dropdown .el-select {
  width: 90%;
}
::v-deep .el-table .el-table__row td:last-child {
  right: 0px !important;
}

/* ::v-deep td.el-table_2_column_8.el-table__cell {
    position: relative;
  }
  ::v-deep td.el-table_2_column_8.el-table__cell::after {
    content: "";
    position: absolute;
    top: 15px;
    right: 0;
    bottom: 0;
    width: 1px;
    height: 25px;
    background-color: #494949;
  } */

::v-deep .link-btn {
  position: relative;
}
::v-deep .link-btn::after {
  content: "";
  position: absolute;
  top: 3px;
  right: -7px;
  bottom: 0;
  width: 1px;
  height: 16px;
  background-color: #494949;
}
@media (min-width: 320px) and (max-width: 450px) {
  .table-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start !important;
    justify-content: start !important;
  }
}
::v-deep .rotate-arrow-accending {
  transform: rotate(0deg);
}
::v-deep .rotate-arrow-decending {
  transform: rotate(180deg);
}

::v-deep .usermanagement-table .el-table th.el-table__cell.is-leaf .cell span {
  width: 100%;
  display: flex;
  justify-content: space-between;
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 700;
  line-height: 100%;
}

::v-deep .chart-portion {
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  gap: 20px;
  /* flex-wrap: wrap; */
  overflow-x: auto;
}
::v-deep .tee-time-chart {
  max-width: 1200px;
  min-width: 1200px;
  width: 100%;
}
::v-deep .pace-distribution-info {
  width: 100%;
  min-width: 170px;
}
::v-deep .pace-distribution-info .pace-title {
  color: white;
  border-bottom: 1px solid white;
  margin-bottom: 10px !important;
  padding-bottom: 5px !important;
  max-width: 145px;
}
::v-deep .pace-distribution-info .distribution-info {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 5px;
  margin-bottom: 3px;
}
::v-deep .pace-distribution-info .distribution-info span {
  width: 15px;
  height: 15px;
  border-radius: 50%;
}
::v-deep .pace-distribution-info .distribution-info {
  color: #fff;
}
::v-deep .el-table__body-wrapper.is-scrolling-middle {
  padding: 0 10px !important;
}

::v-deep .el-table {
  background: #222222;
  box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  border-radius: 10px;
  padding: 0px 4px 10px 4px;
}
::v-deep .el-table tr:nth-child(odd) {
  background-color: #4a4a4a !important;
}
::v-deep .el-table tr:nth-child(even) {
  background-color: #222222  !important;
}
::v-deep .el-table tr:hover {
  background-color: #4a4a4a !important;
}
</style>
