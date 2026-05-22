<template>
  <el-container class="menu-settings">
    <el-row :gutter="10" class="interaction-row w-100 pt-2">
      <div class="w-100 setting-header">
        <el-col :xs="24" :sm="24" :md="24" :lg="11" :xl="15" class="padding__none">
          <div class="grid-content bg-purple interaction-heading">
            <p>Menu Settings</p>
          </div>
        </el-col>
        <!-- breadcrumbs -->
        <el-col :xs="24" :sm="24" :md="24" :lg="14" :xl="5" class="p-0 w-100">
          <div class="grid-content bg-purple-light usermanagement-breadcrumbs-main">
            <el-breadcrumb separator-class="el-icon-arrow-right ">
              <el-breadcrumb-item :to="{ path: '/' }" class="interaction-breadcrumbs">F&B
              </el-breadcrumb-item>
              <el-breadcrumb-item :to="{ path: '/editmenu' }" class="interaction-breadcrumbs interaction-inner">Edit
                Menu
              </el-breadcrumb-item>
            </el-breadcrumb>
          </div>
        </el-col>
      </div>
    </el-row>
    <!-- Tab Option Manupulation -->
    <div class="menu-header">
      <el-row :gutter="10" class="d-flex">
        <el-col :xs="14" :sm="14" :md="14" :lg="16" :xl="16" class="padding__none">
          <div class="" style="padding: 0px !important">
            <div class="d-flex profile-tab tabs">
              <span class="profile-tab-btn" @click="activetab = 1"
                :class="{ 'active-table-profile': activetab === 1 }">Items</span>
              <span class="border-right"></span>
              <span class="profile-tab-btn" @click="activetab = 2"
                :class="{ 'active-table-profile': activetab === 2 }">Groups</span>
              <span class="border-right"></span>
              <span class="profile-tab-btn" @click="activetab = 3"
                :class="{ 'active-table-profile': activetab === 3 }">Modifiers</span>
              <span class="border-right"></span>
              <span class="profile-tab-btn" @click="activetab = 4"
                :class="{ 'active-table-profile': activetab === 4 }">Settings</span>
            </div>
          </div>
        </el-col>
      </el-row>
      <el-col :xs="8" :sm="6" :md="6" :lg="3" :xl="4" class="padding__none">
        <div class="grid-content bg-purple-light">
          <div class="demo-input-suffix" v-if="activetab === 1">
            <el-button @click="openAddItemDialogue" class="user-add">
              <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
              Add New Item
            </el-button>
            <addItems :dialogVisible="addItemDialogVisible" @cancel-dialog="closeAddItemDialogue" />
          </div>
          <div class="demo-input-suffix" v-if="activetab === 2">
            <!-- <el-button @click="openAddGroupDialogue" class="user-add">
                            <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
                            Add New Group
                        </el-button> -->
            <el-button @click="addDialogVisible = true" class="goal-module-add">
              <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
              Add New Group
            </el-button>
            <addGroup :dialogTitle="dialogTitle" @saveGoalTime="saveNewGoalTime()" @cancel-dialog="saveNewGoalTime"
              v-if="addDialogVisible" />
            <!-- <addGroup :dialogVisible="addGroupDialogVisible" @cancel-dialog="closeAddGroupDialogue" /> -->
          </div>
          <div class="demo-input-suffix" v-if="activetab === 3">
            <el-button @click="openAddModifierDialogue" class="user-add">
              <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
              Add New Modifier
            </el-button>
            <addModifier :dialogVisible="addModifierDialogVisible" @cancel-dialog="closeAddModifierDialogue" />
          </div>
        </div>
      </el-col>
    </div>

    <!-- Data shown according to selected tab -->
    <el-row style="width: 100%;">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
        <div v-show="activetab === 1" class="tabcontent-profiile">
          <MenuItems />
        </div>
        <div v-if="activetab === 2" class="tabcontent-profiile">
          <MenuGroups />
        </div>
        <div v-if="activetab === 3" class="tabcontent-profiile">
          <MenuModifiers />
        </div>
        <div v-if="activetab === 4" class="tabcontent-profiile">
          <setting />
        </div>
        <!-- Add other tab content here -->
      </el-col>
    </el-row>
  </el-container>
</template>
<script>
import MenuItems from "./menu-items/index.vue";
import MenuGroups from "./menu-groups/index.vue";
import MenuModifiers from "./menu-modifiers/index.vue";
import setting from "./setting/index.vue";

import addItems from "./menu-items/addItems.vue";
import addGroup from "./menu-groups/addGroup.vue";
import addModifier from "./menu-modifiers/addModifier.vue";

export default {
  components: {
    MenuItems,
    MenuGroups,
    MenuModifiers,
    setting,
    addItems,
    addGroup,
    addModifier,
  },
  data() {
    return {
      activetab: 1,
      dialogVisible: false,
      addItemDialogVisible: false,
      addGroupDialogVisible: false,
      addModifierDialogVisible: false,
      addDialogVisible: false,
    };
  },
  mounted() {
    this.$store.dispatch("foodbev/getSetupData");

  },

  methods: {
    saveNewGoalTime() {
      this.addDialogVisible = false;
    },
    openAddItemDialogue() {
      this.addItemDialogVisible = true;
    },
    closeAddItemDialogue() {
      this.addItemDialogVisible = false;
    },
    // openAddGroupDialogue() {
    //     this.addGroupDialogVisible = true;
    //     this.dialogVisible = true;
    // },
    closeAddGroupDialogue() {
      this.addGroupDialogVisible = false;
      this.dialogVisible = false;
    },
    openAddModifierDialogue() {
      this.addModifierDialogVisible = true;
    },
    closeAddModifierDialogue() {
      this.addModifierDialogVisible = false;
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
  width: 310px;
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
</style>
