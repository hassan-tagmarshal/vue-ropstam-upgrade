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
            <p>Hole Time Adjustment</p>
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
                >Hole Time Adjustment</el-breadcrumb-item
              >
            </el-breadcrumb>
          </div>
        </el-col>
      </div>
    </el-row>

    <div class="menu-header">
      <el-row :gutter="10" class="d-flex">
        <el-col
          :xs="14"
          :sm="14"
          :md="14"
          :lg="16"
          :xl="16"
          class="padding__none"
        >
          <div class="" style="padding: 0px !important">
            <div class="d-flex profile-tab tabs">
              <span
                class="profile-tab-btn"
                @click="activetab = 1"
                :class="{ 'active-table-profile': activetab === 1 }"
                >Tournaments</span
              >
              <span class="border-right"></span>
              <span
                class="profile-tab-btn"
                @click="activetab = 2"
                :class="{ 'active-table-profile': activetab === 2 }"
                >Templates</span
              >
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <el-row style="width: 100%">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
        <div v-if="activetab === 1" class="tabcontent-profiile">
          <tournaments />
        </div>
        <div v-if="activetab === 2" class="tabcontent-profiile">
          <templates />
        </div>
      </el-col>
    </el-row>
  </el-container>
</template>

<script>
import tournaments from "@/components/hole-time-adjustment/tournaments-table";
import templates from "@/components/hole-time-adjustment/templates-table";
export default {
  components: {
    tournaments,
    templates,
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
  }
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
  align-items: center;
  width: 100%;
}

.menu-add {
  width: 26% !important;
}

@media (max-width: 570px) {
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
}

.profile-tab {
  display: flex;
  max-width: 310px;
  min-width: 271px;
  width: 100%;
  padding: 5px;
  background: hsl(0, 0%, 13%);
  border-radius: 4px;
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
</style>
