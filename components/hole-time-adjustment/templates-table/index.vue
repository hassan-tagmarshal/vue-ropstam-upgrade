<template>
  <div class="">
    <div class="usermanagement-table tabcontent">
      <div class="px-2">
        <el-row :gutter="10" class="table-header h-100 header-text" style="
            margin: 0px;
            color: white;
            height: 100px;
            padding: 5px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          ">
          <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="h-100"
            style="margin: 0px; color: white; height: 100px; padding: 10px">
            <div class="table-wrapper time-schedule-wrap order-status">
              <div class="kitchen">
                <p style="font-weight: 700">Templates</p>
              </div>
            </div>
          </el-col>
          <el-col :xs="8" :sm="6" :md="6" :lg="3" :xl="4" class="padding__none">
            <div class="grid-content bg-purple-light" style="width: 100%">
              <div class="demo-input-suffix">
                <NuxtLink class="" to="/add-template" style="color: #89bf40; cursor: pointer; text-decoration: none">
                  <el-button class="user-add">
                    <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
                    Add New
                  </el-button>
                </NuxtLink>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
      <el-table class="pb-4 p-1" element-loading-background="rgba(0, 0, 0, 0.8)" @sort-change="handleSortChange"
        v-loading="this.$store.getters['holeTimeAdjustment/loading']" max-height="450" :data="templates"
        style="width: 100%" stripe>
        <!-- Name -->
        <el-table-column show-overflow-tooltip prop="name" label="Name" :min-width="200" sortable
          :sort-orders="['ascending', 'descending', null]">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}
              <img ref="rowRef" style="margin-right: 20px !important" class="margin-left-arrow"
                src="~@/assests/icons/arrow-interactions.svg" alt="" :class="[
                  isRotateClassApply === 'name'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
                ]" />
            </span>
          </template>
          <template slot-scope="scope">
            <div class="">
              <span>
                <p>{{ scope.row.name }}</p>
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- Assigned -->
        <el-table-column show-overflow-tooltip prop="assigned" label="Assigned" :min-width="250" sortable
          :sort-orders="['ascending', 'descending', null]">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }}
              <img ref="rowRef" style="margin-right: 20px !important" class="margin-left-arrow"
                src="~@/assests/icons/arrow-interactions.svg" alt="" :class="[
                  isRotateClassApply === 'assigned'
                    ? 'rotate-arrow-accending'
                    : 'rotate-arrow-decending',
                ]" /></span>
          </template>
          <template slot-scope="scope">
            <div class="assigned-item">
              <span>
                <p v-for="assigned in scope.row.assignedTo" :key="assigned.id">
                  {{ assigned.name }}
                </p>
              </span>
            </div>
          </template>
        </el-table-column>

        <!-- Action -->
        <el-table-column show-overflow-tooltip sortable="custom" :min-width="100">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container" style="justify-content: center; gap: 10px">
              <NuxtLink class="link-btn" :to="`/edit-template/${scope.row.id}`" :style="{
                color: scope.row.editable ? '#89bf40' : '#ccc',
                cursor: scope.row.editable ? 'pointer' : 'not-allowed',
                textDecoration: 'none',
              }" :class="{ 'disabled-link': !scope.row.editable }" :aria-disabled="!scope.row.editable"
                :tabindex="scope.row.editable ? 0 : -1" @click.prevent="!scope.row.editable && $event.preventDefault()">
                Edit
              </NuxtLink>
              <span style="margin-left: 6px; cursor: pointer" @click="duplicateTemplateId(scope.row.id)">
                <img src="../../../assests/img/duplicated-icon.svg" alt="" />
              </span>
              <span style="margin-left: 6px; cursor: pointer">
                <img src="@/assests/img/delete-svg.svg" @click="setDeleteData(scope.row)" alt="Delete" />
              </span>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- Delete Template Dialog -->
      <el-dialog class="delete-dialog" title="Delete Template" :visible.sync="deleteConfirmation" width="32%" height="30%">
        <span class="delete-text">Are you sure you want to delete this Template?</span>
        <span slot="footer" class="dialog-footer">
          <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
            <el-button @click="confirmDelete(deleteData)" class="goaltime-delete" :disabled="isDeleting">
              <img :src="require('@/assests/icons/delete-icon.svg')" alt="Delete Icon" class="delete-icon" />
              <span>Delete</span>
            </el-button>
            <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
          </div>
        </span>
      </el-dialog>
    </div>
    <div class="block mb-3">
      <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
        :current-page.sync="currentPage" :page-sizes="[10, 50, 100, 150]" :page-size="10"
        layout="sizes, prev, pager, next" :total="totalRecords">
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { ElButton, ElDialog } from "element-ui";
// import editAdjucement from "../edit-adjustment";
export default {
  //   components: { editAdjucement },
  data() {
    return {
      isRotateClassApply: "",
      isLoading: true,
      //Pagination
      totalRecords: 0,
      currentPage: 1,
      pageSize: 10,
      sortColumn: "",
      sortOrder: "",
      deleteConfirmation: false,
      deleteData: '',
      isDelete: false,
    };
  },
  computed: {
    templates() {
      return this.$store.getters["holeTimeAdjustment/getTempates"];
    },
  },
  mounted() {
    this.getTemplates();
    console.log('Template component')
  },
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

    //Get Templates
    async getTemplates() {
      try {
        const res = await this.$store.dispatch(
          "holeTimeAdjustment/fetchTemplates",
          {
            pageNumber: this.currentPage,
            recordsPerPage: this.pageSize,
            sortColumn: this.sortColumn,
            sortOrder: this.sortOrder,
          }
        );
        this.totalRecords = res.records;
      } catch (e) {
        console.error(e);
      }
    },
    handleSortChange(obj) {
      if (obj.order) {
        this.sortColumn = obj.prop;
        this.sortOrder = obj.order === "ascending" ? "asc" : "desc";
        console.log('column', this.sortColumn)
        console.log('order', this.sortOrder)
      } else {
        this.sortColumn = "";
        this.sortOrder = "";
      }
      this.getTemplates();
    },
    handleSizeChange(val) {
      this.pageSize = val;
      this.getTemplates(); // Fetch new data based on the new page size
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getTemplates(); // Fetch new data based on the new page number
    },
    //Duplicate Template
    async duplicateTemplateId(id) {
      try {
        const res = await this.$axios.$get(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/holetimes/templates/${id}`
        );
        // Pass the fetched data to duplicateSelectedTemplate
        this.duplicateSelectedTemplate(res);
      } catch (e) {
        console.error(e);
      }
    },

    incrementNameSuffix (name) {
      const regex = /\((\d+)\)$/; // Regex to find a number in parentheses at the end
      const match = name.match(regex);

      if (match) {
        // If there's a match, increment the number
        const number = parseInt(match[1], 10) + 1;
        return name.replace(regex, `(${number})`);
      } else {
        // If no match, append (1) to the name
        return `${name} (1)`;
      }
    },

    async duplicateSelectedTemplate(originalData) {
      try {
        // Function to increment the number in parentheses at the end of the name
        const formattedHoleData = originalData.holes.map(item => {
          return {
            times: item.times,
            section: item.sectionNumber,
            startAddition: item.startAddition,
            endAddition: item.endAddition,
            rawTimeFront: item.rawTimeFront,
            rawTimeBack: item.rawTimeBack,
          };
        });

        // Clone the original data and modify the name
        const duplicatedData = {
          lastNineStart: originalData.lastNineStart,
          name: this.incrementNameSuffix(originalData.name),
          holes: formattedHoleData,
        };

        // Send the duplicated data back to the server
        const res = await this.$axios.$post(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/holetimes/templates`,
          duplicatedData
        );
        this.$vToastify.success(res.message);

        this.getTemplates();
      } catch (e) {
        console.error(e);
      }
    },
    editTemplate(id) {
      // Any additional logic you want to perform when the "Edit" button is clicked
      console.log("Editing template with ID:", id);
    },
    //-------------DELETE RECORD CONFIRMATION--------------
    async confirmDelete(id) {
      this.deleteConfirmation = false
      this.isDelete = true
      await this.removeTemplateById(id)
    },

    //-------------DELETE RECORD SELECTION-----------------
    setDeleteData(row) {
      this.deleteData = row.id
      this.deleteConfirmation = true
    },

    //--------------DELETE TEMPLATE------------------------
    async removeTemplateById(id) {
      if (!this.isDelete) {
        return
      }
      try {
        this.$vToastify.removeToast()
        const response = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/holetimes/templates/${id}`);
        if (response.message) {
          this.$vToastify.success(response?.message || 'Template deleted successfully.')
          await this.getTemplates()
        }
      } catch (error) {
        this.$vToastify.error("An error occurred while deleting the template.");
        console.error('Error confirming selections:', error);
      } finally {
        this.deleteConfirmation = false
      }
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
  border-right: 1px solid #dcdfe6 !important;
  /* Adjust the color to match your design */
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

::v-deep .margin-left-arrow {
  width: 14px !important;
  height: 14px !important;
  object-fit: contain;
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

:v-deep .disabled-link {
  pointer-events: none;
  color: #ccc;
  /* or any color you prefer for disabled state */
}

::v-deep .el-pagination .el-pager .number.active {
  background-color: #89bf40 !important; /* Your green color */
  color: white !important;
  border-color: #89bf40 !important;
  border-radius: 50% !important;
}

::v-deep .el-pagination .el-pager .number:hover {
  color: #89bf40 !important;
}

.goaltime-delete {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
:deep .delete-dialog .el-dialog {
    height: auto;
    width: 500px;
    background-color: #222222;
    font-family: "Roboto";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    border-radius: 8px !important;
}
:deep .delete-dialog .el-dialog .el-dialog__header .el-dialog__title {
    color: #FFF;
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 10px;
}
.delete-dialog .delete-text {
    margin-left: 10px;
}
.delete-icon {
  margin: 0;
}
@media screen and (max-width: 991px) and (min-width: 400px) {
  ::v-deep .el-pagination span:not([class*="suffix"]) {
    position: relative !important;
    top: 0 !important;
    left: inherit !important;
    right: inherit !important;
  }
}
</style>
