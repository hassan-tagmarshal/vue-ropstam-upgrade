<template>
  <div class="interaction-main">
    <el-row :gutter="10" class="h-100">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="h-100">
        <div class="table-wrapper time-schedule-wrap order-status">
          <div class="kitchen header-text">
            <p style="font-weight: 700">Menu Items</p>
          </div>
        </div>
      </el-col>
    </el-row>

    <div class="table-wrapper time-schedule-wrap">
      <!-- History Table Starts -->
      <el-table class="goaltime-data-table pb-3 px-2" :data="this.getItems" @sort-change="handleSortChange"
        style="width: 100%; height: 100%; padding-bottom: 4rem" max-height="420" stripe
        v-loading="this.$store.getters['foodbev/loading']" element-loading-background="rgba(0, 0, 0, 0.8)"
        :row-class-name="tableRowClassName">
        <el-table-column prop="active" label="Active" width="70px" class="tag-fixed-column text-center" sortable
          :sort-orders="['ascending', 'descending', null]">
          <template slot="header" slot-scope="scope">
            <span style="display: flex; justify-content: space-between; width: 100%">{{ scope.column.label }}</span>
            <img ref="rowRef" style="margin-right: 20px !important" class="margin-left-arrow"
              src="~@/assests/icons/arrow-interactions.svg" alt="" :class="[
                isRotateClassApply == 'active'
                  ? 'rotate-arrow-accending'
                  : 'rotate-arrow-decending',
              ]" />
          </template>
          <template slot-scope="scope">
            <label class="switch text-center">
              <input :id="scope.row.id" :checked="scope.row.active" type="checkbox"
                @change="updateStatus(scope.row.id, scope.row.active)" />
              <span class="slider round text-center">
                <span class="switch-button-tee-on" v-if="scope.row.active">On</span>
                <span class="switch-button-tee-off" v-else>Off</span>
              </span>
            </label>
          </template>
        </el-table-column>
        <el-table-column prop="name" sortable label="Name" width="125px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span style="display: flex; justify-content: space-between; width: 100%">{{ scope.column.label }}</span>
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow" :class="[
              isRotateClassApply == 'name'
                ? 'rotate-arrow-accending'
                : 'rotate-arrow-decending',
            ]" />
          </template>
        </el-table-column>
        <el-table-column prop="group" sortable label="Group" width="120px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span style="display: flex; justify-content: space-between; width: 100%">{{ scope.column.label }}</span>
            <img ref="rowRef" class="margin-left-arrow" src="~@/assests/icons/arrow-interactions.svg" alt="" :class="[
              isRotateClassApply == 'group'
                ? 'rotate-arrow-accending'
                : 'rotate-arrow-decending',
            ]" />
          </template>
        </el-table-column>

        <el-table-column label="Base Price" sortable width="100px" prop="price"
          :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span style="display: flex; justify-content: space-between; width: 100%">{{
              scope.column.label }}</span>
            <img ref="rowRef" class="margin-left-arrow" src="~@/assests/icons/arrow-interactions.svg" alt="" :class="[
              isRotateClassApply == 'price'
                ? 'rotate-arrow-accending'
                : 'rotate-arrow-decending',
            ]" />
          </template>
        </el-table-column>

        <el-table-column label="Description" sortable width="250px" prop="description"
          :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span class="active-days" style="display: flex; justify-content: space-between; width: 100%">{{
              scope.column.label }}</span>
            <img ref="rowRef" class="margin-left-arrow" src="~@/assests/icons/arrow-interactions.svg" alt="" :class="[
              isRotateClassApply == 'price'
                ? 'rotate-arrow-accending'
                : 'rotate-arrow-decending',
            ]" />
          </template>
        </el-table-column>
        <el-table-column prop="action" label="Action" width="130px" :sort-orders="['ascending', 'descending']">
          <template slot="header" slot-scope="scope">
            <span>{{ scope.column.label }} </span>
          </template>
          <template slot-scope="scope">
            <div class="action-container">
              <span class="action-edit" style="color: #89bf40; cursor: pointer"
                @click="openEditDialog(scope.row)">Edit</span>
              <span class="action-duplicate" @click="openDuplicateDialog(scope.row)">Duplicate</span>
              <span type="text" size="small" class="delete-interaction-btn" prop="id">
              </span>
              <img src="~@/assests/icons/delete-icon.svg" @click="openDeleteConfirmation(scope.row)" alt="Delete"
                class="delete-icon" />
            </div>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination ref="customeSelector" class="history-table mb-2" :total="totalRecords"
        :current-page.sync="currentPage" @current-change="handlePaginationChange" :page-size="pageSize"
        :page-sizes="[10, 50, 100, 200, 300, 400]" @size-change="handleSizeChange($event, data)"
        layout=" prev, pager, next, sizes">
      </el-pagination>
      <edit-item :dialog-visible="dialogVisible" :edit-item-id.sync="editItemId" @cancel-dialog="dialogVisible = false"
        @item-updated="fetchData()" />
      <duplicate-item :duplicate-visible="duplicateVisible" :duplicate-item-id.sync="duplicateItemId"
        @cancel-dialog="duplicateVisible = false" @item-duplicated="fetchData()" />
      <!-- <add-items @item-added="refreshData" /> -->
      <!--------- DELETE Confirmation Dialog --------->
      <el-dialog class="delete-dialog" title="Delete Item" :visible.sync="deleteConfirmation" width="31.5%"
        height="30%">
        <span class="delete-text">Are you sure you want to delete this Item?
        </span>
        <span slot="footer" class="dialog-footer">
          <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
            <el-button class="goaltime-delete" :disabled="isDeleting" @click="deleteItem">
              <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon pe-2" />
              Delete
            </el-button>
            <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
          </div>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { ElButton, ElDialog } from "element-ui";
import { mapGetters } from 'vuex'
import editItem from "./editItem.vue";
import duplicateItem from "./duplicateItem.vue";
export default {
  data() {
    return {
      pageSize: 10,
      dialogVisible: false,
      duplicateVisible: false,
      deleteConfirmation: false,
      deleteData: "",
      searchString: "",
      name: "",
      page: 1,
      scope: {
        value: true,
      },
      isDeleting: false,
      isRotateClassApply: null,
      itemsData: [],
      editItemId: "",
      duplicateItemId: "",
      currency: "",
      items: [],
      currentPage: 1,
      totalRecords: 0,
      isDarkDay: false,
      // active: false,
    };
  },
  props: {
    searchOption: {
      type: String,
      default: null,
    },
    // refreshData: {
    //   type: Boolean,
    //   default: null,
    // },
  },
  watch: {
    refreshData: {
      handler(newValue, oldValue) {
        if (newValue) {
          this.$emit("reRendered");
        }
      },
    },
    getFreshItem: {
      handler(newValue, oldValue) {
        if (newValue) {
          this.fetchData()
        }
      },
    },
    searchOption: {
      handler(newValue, oldValue) { },
    },
  },
  components: {
    editItem,
    duplicateItem,
  },

  computed: {
    ...mapGetters('foodbev', ['getSetup', 'getItems', 'getFreshItem']),

    // storeitemsData() {
    //   return this.$store.getters["foodbev/getItems"];
    // },
    loading() {
      return this.$store.getters["foodbev/loading"];
    },
  },
  mounted() {
    // this.getAllItems();
    // this.fetchData();
    this.currency = this.$store.getters["foodbev/getCurrency"] ?? '$';
    this.handleSizeChange();
  },
  methods: {
    formatPrice(price) {
      return `${this.currency} ${typeof price === 'string' ? price : Number(price).toFixed(2)}`;
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleSizeChange(val = 10) {
      this.pageSize = val;
      this.pagintionDropdown();
      this.fetchData();
    },
    //--------------PAGINATION DROPDOWN------------------
    pagintionDropdown() {
      this.$nextTick(() => {
        this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`;
        document
          .querySelectorAll(".el-select-dropdown__item")
          .forEach((cur) => {
            if (cur.childNodes[0].innerHTML != undefined) {
              cur.childNodes[0].innerHTML =
                cur.childNodes[0].innerHTML.split("/")[0];
            }
          });
      });
    },
    async fetchData(pageNumber = 1) {
      let data = {
        pageNumber: pageNumber,
        perPageSize: this.pageSize,
      };
      const response = await this.$store.dispatch("foodbev/getItemsData", data);
      this.totalRecords = response.totalRecords;
      this.currentPage = parseInt(response.currentPage);

    },
    handlePaginationChange(page) {
      this.fetchData(page);
    },
    tableRowClassName({ row }) {
      if (row.active) {
        return "active-row";
      } else {
        return "inactive-row";
      }
      // return row.active ? "active-row" : "inactive-row";
    },

    getSetupData() {
      this.currency = this.getCurrency ?? '$';
    },
    //Edit dialog
    openEditDialog(row) {
      this.editItemId = row.id;
      this.dialogVisible = true;
    },
    //duplicate dialog
    openDuplicateDialog(row) {
      this.duplicateItemId = row.id;
      this.duplicateVisible = true;
    },
    async updateStatus(id, active) {
      const newState = !active;
      try {
        const res = await this.$axios.$patch(
          `${this.$auth.$storage.getLocalStorage(
            "baseUrl"
          )}/foodandbev/${id}/status`,
          { active: newState }
        );
        await this.fetchData();
        this.$vToastify.success(res.message);
      } catch (e) {
        console.error(e);
        this.$vToastify.error('Failed to update item status');
        await this.fetchData();
      }
    },

    // DELETE ITEMS
    openDeleteConfirmation(row) {
      this.deleteData = row.id;
      this.deleteConfirmation = true;
    },
    async deleteItem() {
      try {
        const res = await this.$axios.$delete(
          `${this.$auth.$storage.getLocalStorage("baseUrl")}/foodandbev/${this.deleteData
          }`
        );
        this.deleteConfirmation = false;
        this.$vToastify.success(res.message);
        this.fetchData();
      } catch (e) {
        console.error(e);
      }
    },
    //---------------- SORT CLOLUMNS ----------------------
    handleSortChange(obj) {
      this.isRotateClassApply = obj.order == "ascending" ? obj.prop : "";
    },
  },
};
</script>
<style scoped>
::v-deep .active-row .cell {
  color: #f0f9ff;
}

::v-deep .inactive-row .cell {
  color: #4a4a4a;
}

/* ::v-deep .inactive-row {
  color: #4a4a4a !important;
} */

.fixed-column-history .btn {
  background-color: transparent !important;
}

::v-deep .inactive-row-notification .cell {
  color: #646464 !important;
}

::v-deep .el-pager li.active {
  background: #4a4a4a;
  border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
  width: 64px;
}

/* .margin-left-arrow {
    margin-left: 8px;
  } */

.rotate-arrow-accending {
  transform: rotate(0deg);
}

.rotate-arrow-decending {
  transform: rotate(180deg);
}

::v-deep .rectangle .el-input__inner {
  background: #4a4a4a;
  padding: 10px 50px 10px 10px;
  gap: 9px;
  width: 220px;
  height: 40px;
  border-radius: 4px;
}

::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 7px;
  /* height: 18px; */
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch {
  position: relative;
  display: inline-block;
  width: 47px;
  height: 25px;
  color: #ffff;
}

.switch .slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #4a4a4a;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.switch-button-tee-on {
  top: 1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 27px 4px 4px !important;
}

.switch-button-tee-off {
  top: 1px !important;
  position: relative !important;
  font-size: 10px !important;
  padding: 4px 4px 4px 27px !important;
}

.switch input:checked+.slider {
  background-color: #89bf40;
}

.switch input:checked+.slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: "";
  height: 20px;
  width: 20px;
  left: 2px;
  bottom: 2.3px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: 50px;
  height: 25px !important;
}

.switch .slider.round:before {
  border-radius: 50%;
}

.switch-button-tee {
  top: 1px !important;
}

.action-duplicate {
  color: orange;
  margin-left: 10px;
  cursor: pointer;
}

.week-days-container {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.week-days-container p {
  margin-right: 5px;
  /* Adjust spacing between days as needed */
}

.action-duplicate {
  color: orange;
  margin-left: 10px;
  cursor: pointer;
}

.delete-icon {
  /* vertical-align: middle; */
  margin-left: 18px;
  /* padding-right: 10px; */
  padding-bottom: 5px;
  cursor: pointer;
}

/* Delete Dialog */

::v-deep .delete-dialog .el-dialog {
  height: auto;
  width: 500px;
  background-color: #222222;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  border-radius: 8px !important;
}

::v-deep .el-dialog__title {
  line-height: 24px;
  font-size: 18px;
  color: #303133;
}

::v-deep .delete-dialog .delete-text {
  color: #fff;
}

::v-deep .goaltime-delete {
  background: #353535 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px 4px !important;
}

::v-deep .order-status {
  background-color: #222;
  padding-inline: 15px;
  padding-top: 10px;
  border-bottom: 1px solid #4a4a4a;
  border-radius: 10px 10px 0px 0px !important;
}

::v-deep .order-status .header-text {
  display: flex;
  justify-content: space-between;
  color: white;
}

::v-deep .kitchen .switch .slider:before {
  position: absolute;
  content: "";
  height: 26px !important;
  width: 26px !important;
  left: 2px;
  bottom: 1.3px;
  background-color: #fff;
  transition: 0.4s;
}

::v-deep .kitchen .switch input:checked+.slider:before {
  transform: translateX(29px) !important;
}

::v-deep .kitchen .switch-button-tee-on {
  left: -4px;
}

::v-deep .kitchen .switch-button-tee-off {
  right: -4px;
  top: -24px;
}

::v-deep .el-table,
::v-deep .el-table__expanded-cell {
  background: #222222;
  box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25);
  border-radius: 0px 0px 10px 10px !important;
  padding: 0px 0px 0px 4px;
}

::v-deep .delete-dialog .el-dialog {
  height: auto;
  width: 500px;
  background-color: #222222;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  border-radius: 8px !important;
}

::v-deep .goaltime-delete {
  background: #353535 !important;
  border-radius: 4px !important;
  border: none !important;
  padding: 10px 4px !important;
}

::v-deep .goaltime-delete>span {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  /* line-height: 140%; */
  text-align: center;
  color: #ffffff;
  padding: 2px 20px !important;
  display: flex;
  align-items: center;
}

::v-deep .goaltime-cancel {
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  color: #89bf40;
  flex: none;
  order: 0;
  cursor: pointer;
  flex-grow: 0;
}

::v-deep .delete-dialog .el-dialog .el-dialog__header .el-dialog__title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
}

::v-deep .delete-dialog .delete-text {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  line-height: 10px;
}

::v-deep .el-loading-mask {
  position: absolute;
  z-index: 2000;
  background-color: rgba(0, 0, 0, 0.8) !important;
  margin: 0;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transition: opacity 0.3s;
}

::v-deep .el-table--scrollable-y .el-table__body-wrapper {
  overflow-y: auto !important;
}

@media only screen and (max-width: 991px) and (min-width: 350px) {

  ::v-deep .max-height-timeschedule,
  ::v-deep .el-table__body-wrapper,
  ::v-deep .table-wrapper {
    max-height: -webkit-fill-available !important;
    overflow-y: auto !important;
    height: -webkit-fill-available;
  }
}
</style>
