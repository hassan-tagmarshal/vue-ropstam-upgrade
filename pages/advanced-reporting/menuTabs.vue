<template>
  <el-container class="menu-settings">
    <el-row :gutter="10" class="interaction-row w-100 pt-4">
      <div class="w-100 setting-header">
        <el-col
          :xs="24"
          :sm="24"
          :md="24"
          :lg="11"
          :xl="15"
          class="padding__none"
        >
          <div class="grid-content bg-purple interaction-heading">
            <p>Advanced Reporting</p>
          </div>
        </el-col>
        <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5" class="p-0 w-100">
          <div
            class="grid-content bg-purple-light usermanagement-breadcrumbs-main"
          >
            <el-breadcrumb separator-class="el-icon-arrow-right ">
              <el-breadcrumb-item class="interaction-breadcrumbs"
                >Management</el-breadcrumb-item
              >
              <el-breadcrumb-item
                class="interaction-breadcrumbs interaction-inner"
                >Adcanced Reporting</el-breadcrumb-item
              >
            </el-breadcrumb>
          </div>
        </el-col>
      </div>
    </el-row>
    <el-row :gutter="10" class="caddie-player-row" style="width: 100%">
      <el-col
        :xs="24"
        :sm="24"
        :md="24"
        :lg="24"
        :xl="24"
        style="padding-right: 0px"
      >
        <div class="w-100 avanced-reporting-options">
          <el-row class="mobile-header">
            <div
              class="w-100 d-flex column-header-responsive"
              style="margin-right: 10px; justify-content: start"
            >
              <el-col
                :xs="24"
                :sm="24"
                :md="12"
                :lg="4"
                :xl="4"
                class="no_padding me-2"
              >
                <div class="grid-content bg-purple-light">
                  <p class="m-0 dropdown-title caddie-player-row">
                    Round length
                  </p>
                  <el-select
                    v-model="roundLengthDefault"
                    placeholder="Select"
                    @change="checkDropdownChanges"
                  >
                    <el-option
                      v-for="item in roundLength"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </div>
              </el-col>
              <el-col
                :xs="24"
                :sm="24"
                :md="12"
                :lg="4"
                :xl="4"
                class="no_padding me-2"
              >
                <div class="grid-content bg-purple-light">
                  <p class="m-0 dropdown-title caddie-player-row">
                    Hole combinations:
                  </p>
                  <el-select
                    v-model="holeComboDefault"
                    placeholder="Select"
                    @change="checkDropdownChanges"
                  >
                    <el-option
                      v-for="item in holeCombinations"
                      :key="item.name"
                      :label="item.label"
                      :value="item.name"
                    >
                    </el-option>
                  </el-select>
                </div>
              </el-col>
              <el-col
                :xs="24"
                :sm="24"
                :md="12"
                :lg="4"
                :xl="4"
                class="no_padding me-2"
              >
                <div class="grid-content bg-purple-light">
                  <p class="m-0 dropdown-title caddie-player-row">
                    Starting hole:
                  </p>
                  <el-select
                    v-model="startHoleDefault"
                    placeholder="Select"
                    @change="checkDropdownChanges"
                  >
                    <el-option
                      v-for="item in startHole"
                      :key="item.section"
                      :label="item.name"
                      :value="item.section"
                    >
                    </el-option>
                  </el-select>
                </div>
              </el-col>
              <el-col
                :xs="24"
                :sm="24"
                :md="12"
                :lg="4"
                :xl="4"
                class="no_padding me-1"
              >
                <div class="grid-content bg-purple-light">
                  <p class="m-0 dropdown-title">Playing group sizes:</p>
                  <el-select
                    v-model="groupSizeDefault"
                    placeholder="Select"
                    @change="checkDropdownChanges"
                  >
                    <el-option
                      v-for="item in groupSize"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </div>
              </el-col>
            </div>
          </el-row>
          <div
            class="calendar-portion"
            style="
              display: flex;
              align-items: center;
              justify-content: flex-end;
              gap: 12px;
            "
          >
            <div
              class="advanced-calendar"
              style="
                width: 100%;
                cursor: pointer;
                max-width: 278px;
                min-width: 277px;
                cursor: pointer;
              "
            >
              <div class="demo-input-suffix">
                <Calendar @report-data="handleReportData" />
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
    <div class="menu-header">
      <el-row :gutter="10" class="menu-row-content d-flex" style="width: 100%">
        <el-col
          :xs="14"
          :sm="14"
          :md="14"
          :lg="50"
          :xl="20"
          class="menu-tabs-column"
        >
          <div class="menu-tabs" style="padding: 0px !important">
            <div class="d-flex profile-tab tabs">
              <span
                class="profile-tab-btn"
                @click="activetab = 1"
                :class="{ 'active-table-profile': activetab === 1 }"
                >Teetimes Overview</span
              >
              <span class="border-right"></span>
              <span
                class="profile-tab-btn"
                @click="activetab = 2"
                :class="{ 'active-table-profile': activetab === 2 }"
                >Daily Overview</span
              >
              <span
                class="profile-tab-btn"
                @click="activetab = 3"
                :class="{ 'active-table-profile': activetab === 3 }"
                >Weekday Overview</span
              >
              <span
                class="profile-tab-btn"
                @click="activetab = 4"
                :class="{ 'active-table-profile': activetab === 4 }"
                >Week Overview</span
              >
              <span
                class="profile-tab-btn"
                @click="activetab = 5"
                :class="{ 'active-table-profile': activetab === 5 }"
                >Monthly Overview</span
              >
            </div>
          </div>
          <div class="d-flex action-btns">
            <el-button class="interaction-csv m-0" type="file">
              <img src="~@/assests/icons/upload-csv.svg" alt="" />
              Export CSV
            </el-button>
            <el-button type="success" class="generate-btn">
              <img
                class="p-5"
                v-if="isLoading"
                src="../../assests/icons/refresh.gif"
              />
              <img
                v-else
                src="../../assests/icons/generate-analytics-hub.svg"
              />
              Generate report</el-button
            >
          </div>
        </el-col>
      </el-row>
    </div>

    <el-row style="width: 100%">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
        <div v-show="activetab === 1" class="tabcontent-profiile">
          <teeTimesComponent />
        </div>
        <div v-if="activetab === 2" class="tabcontent-profiile">
          <dailyComponent />
        </div>
        <div v-if="activetab === 3" class="tabcontent-profiile">
          <weekdayComponent />
        </div>
        <div v-if="activetab === 4" class="tabcontent-profiile">
          <weekComponent />
        </div>
        <div v-if="activetab === 5" class="tabcontent-profiile">
          <monthlyComponent />
        </div>
      </el-col>
    </el-row>
  </el-container>
</template>

<script>
import teeTimesComponent from "@/components/advanced-reporting/teetimes-overview/teetimes-table.vue";
import dailyComponent from "@/components/advanced-reporting/daily-overview/daily-table.vue";
import weekdayComponent from "@/components/advanced-reporting/weekday-overview/weekday-table.vue";
import weekComponent from "@/components/advanced-reporting/week-overview/week-table.vue";
import monthlyComponent from "@/components/advanced-reporting/monthly-overview/monthly-table.vue";
import Calendar from "./calendar/index";

export default {
  components: {
    teeTimesComponent,
    dailyComponent,
    weekdayComponent,
    weekComponent,
    monthlyComponent,
    Calendar,
  },
  data() {
    return {
      activetab: 1,
      selectedDate: "",
      IndiDay: [],
    };
  },
  watch: {
    activetab(newVal, oldVal) {
      if (newVal !== oldVal && newVal === 1) {
      }
    },
  },
  methods: {
    handleDateSelected(selectedDate) {
      this.selectedDate = selectedDate;
    },
  },
};
</script>

<style scoped>
.menu-settings {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.setting-header {
  display: flex;
  justify-content: center;
  align-items: center;
}

.active-table-profile {
  font-weight: 600 !important;
  background: #6d6d6d;
}

.menu-header {
  display: flex;
  justify-content: space-between;
  align-items: end;
  width: 100%;
}

.menu-add {
  width: 26% !important;
}

/* @media (max-width: 570px) {
  .menu-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .setting-header {
    flex-direction: column;
    gap: 20px;
  }

  .el-button {
    width: 150px !important;
  }
} */

.profile-tab {
  display: flex;
  /* max-width: 310px; */
  min-width: 271px;
  width: 100%;
  padding: 5px;
  background: hsl(0, 0%, 13%);
  border-radius: 4px;
}
.menu-tabs-column {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}
.generate-btn {
}
.menu-tabs {
  min-width: 660px;
}

.active-table-profile[data-v-d7fbc958] {
  font-weight: 600 !important;
  background: #6d6d6d;
}

.profile-tab-btn {
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  width: 100%;
  font-style: normal;
  font-size: 14px;
  font-weight: 400 !important;
  border: none;
  line-height: 14px !important;
  padding: 5px !important;
  color: #fff;
  text-align: center;
}

.goal-module-add {
  color: white !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 30px;
  width: 100%;
  margin-bottom: 5px;
  font-size: 14px !important;
  font-weight: 400 !important;
  padding: 4px 18px !important;
  transition: none !important;
  outline: none;
}

::v-deep .el-input {
  top: 0px !important;
}
::v-deep .usermanagement-breadcrumbs-main {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 13px !important;
}

::v-deep .user-add {
  color: #fff !important;
  background: #89bf40 !important;
  border-radius: 4px !important;
  border: none !important;
  height: 34px !important;
  width: 100% !important;
  min-width: 100px !important;
  font-weight: 400 !important;
  margin-bottom: 5px !important;
  padding: 9px 12px !important;
}

::v-deep .dropdown-title {
  color: white;
  font-size: 11px;
  padding-bottom: 5px;
}
::v-deep .grid-content .el-select-dropdown.el-popper {
  background: #3e3e3e !important;
}
::v-deep .grid-content .el-input__inner {
  background-color: #606266 !important;
}

::v-deep .avanced-reporting-options {
  display: flex;
  /* flex-direction: column; */
  align-items: end;
  grid-gap: 15px;
  /* gap: 15px; */
  justify-content: space-between;
  border-bottom: 1px solid #616161;
  padding-bottom: 15px;
}
/*
::v-deep .grid-content.bg-purple-light {
  width: 63%;
} */
@media (min-width: 580px) and (max-width: 1430px) {
  .menu-header {
    flex-direction: column;
    align-items: start;
    gap: 15px;
    width: 100%;
  }
  .column-header-responsive {
    justify-content: flex-start !important;
  }
}

@media (min-width: 320px) and (max-width: 579px) {
  .menu-header {
    flex-direction: column;
    align-items: start;
    gap: 15px;
    width: 100%;
  }
  .column-header-responsive {
    justify-content: flex-start !important;
    flex-wrap: wrap !important;
  }
  .el-select {
    width: 100% !important;
  }
  .advanced-calendar {
    max-width: 100% !important;
  }
  .no_padding {
    margin-right: 0px !important;
  }
}
@media (min-width: 320px) and (max-width: 1200px) {
  .avanced-reporting-options {
    flex-direction: column;
    align-items: start !important;
  }
}
@media (min-width: 320px) and (max-width: 1040px) {
  .menu-tabs-column {
    flex-direction: column;
    align-items: start !important;
    gap: 10px;
  }
}
@media (min-width: 320px) and (max-width: 732px) {
  .menu-tabs {
    min-width: 270px !important;
    width: 100%;
  }
  .profile-tab {
    flex-direction: column;
    align-items: start !important;
    width: 100% !important;
  }
  .profile-tab-btn {
    padding: 12px 5px !important;
  }
  .menu-row-content {
    margin: 0px !important;
  }
}
@media (min-width: 320px) and (max-width: 580px) {
  .menu-tabs {
    min-width: 270px !important;
    width: 100%;
  }
  .profile-tab {
    flex-direction: column;
    align-items: start !important;
    width: 100% !important;
  }
  .profile-tab-btn {
    padding: 12px 5px !important;
  }
  .menu-row-content {
    margin: 0px !important;
  }
  .calendar-portion {
    width: 100% !important;
  }
  ::v-deep .action-btns {
    display: flex;
    flex-direction: column !important;
    gap: 10px !important;
    justify-content: flex-start !important;
    align-items: flex-start !important;
    width: 100% !important;
  }
  .action-btns button {
    width: 100% !important;
    margin-left: 0px !important;
    padding: 10px 0px !important;
  }
}
@media (min-width: 320px) and (max-width: 460px) {
  .advanced-calendar {
    min-width: 252px !important;
  }
  .menu-tabs-column {
    padding-left: 0px !important;
  }
  .profile-tab {
    /* max-width: 255px !important; */
    min-width: 255px !important;
  }
}
</style>
