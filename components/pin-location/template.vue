<template>
  <div class="top-div">
    <div class="template-container" v-show="isEdit == false">
      <div class="template-head">
        <span>Template</span>
      </div>
      <div class="templates-table" ref="tableWrapper" @scroll="onScroll()">

        <el-table :data="allTemplates" style="width: 100%" height="500" stripe @sort-change="handleSortChange"
          close-on-click-modal="true" :modal-append-to-body="true">

          <el-table-column prop="name" sortable label="Name" width="30px" :sort-orders="['ascending', 'descending']">

            <template slot-scope="scope">
              <span class="dot" :style="{ backgroundColor: scope.row.color }"></span>
              <span>{{ scope.row.name }}</span>
            </template>
          </el-table-column>

          <el-table-column label="Action" width="13px">
            <template v-slot="scope">
              <div class="schedule-edit" @click="openDialog(scope.row)">•••</div>
            </template>
          </el-table-column>
        </el-table>
        <!-- DIALOGUE BOX -->
        <el-dialog :visible.sync="dialogVisible" width="30%" @close="dialogVisible = false">
          <div class="dialog-actions">
            <div class="dialouge-edit">
              <button @click="editTemplate(selectedTemplate)">Edit</button>
            </div>
            <div class="dialouge-duplicate">
              <button @click="duplicateTemplate">Duplicate</button>
            </div>
            <div class="dialouge-delete">
              <button style="color: #E93939" @click="openConfirmDelete">Delete</button>
            </div>
          </div>
        </el-dialog>
        <!-- DELETE DIALOGUE BOX -->
        <el-dialog :visible.sync="deleteConfirmVisible" width="30%" @close="deleteConfirmVisible = false">
          <div class="dialog-actions">
            <p style="padding-top: 20px; color: white; word-break: keep-all; overflow-wrap: break-word;">Are you sure you want to delete this template? This will also delete any schedules associated with this template</p>
            <div class="dialouge-delete d-flex" style="width: -webkit-fill-available;">
              <button style="color: #E93939" @click="deleteTemplate">Delete</button>
              <button style="color: #fff" @click="deleteConfirmVisible = false; dialogVisible = false">Cancel</button>
            </div>
          </div>
        </el-dialog>
      </div>
      <div class="button-case">
        <button class="add-template-btn" @click="addTemplate">
          <i class="el-icon-circle-plus-outline"></i> Add Template
        </button>
      </div>

    </div>

    <!-- MAP AND PIN SECTION -->
    <div class="map-container">
      <templateMap v-if="isEdit == true" @save-template="handleSaveTemplate" :name="selectedTemplate.name" :selectedTemplateId="selectedTemplateId"
        :color="selectedTemplate.color" :selectedPins="selectedPins"/>
    </div>


  </div>

</template>

<script>
import { mapGetters, mapMutations } from "vuex";
import templateMap from './templateOlMap.vue';
export default {

  components: {
    templateMap
  },
  data() {
    return {
      templates: [],
      allTemplates: [],
      emptyRows: 4,
      isEdit: false,
      dialogVisible: false,
      deleteConfirmVisible: false,
      selectedTemplate: {},
      selectedIndex: null,
      selectedPins: [],
      selectedTemplateId: null,
      page: 1,
      recordsPerPage: 5,
      totalPages: 0,
      isLoading: false,  // Number of records to fetch per page
    };
  },
  mounted() {
    this.getAllTemplates()
  },
  computed: {
    ...mapGetters('pinlocation', ['getTemplatesData']),

  },
  methods: {
    ...mapMutations('pinlocation', ['setGettingAllTemplates']),

    async getAllTemplates() {

      if (this.isLoading || (this.page > this.totalPages && this.totalPages !== 0)) return;
      this.isLoading = true;
      try {
        let res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations/templates?records=${this.recordsPerPage}&page=${this.page}`)
        if (this.totalPages === 0) {
                this.totalPages = res.pages;
            }
        this.allTemplates = [...this.allTemplates, ...res.data];
        this.setGettingAllTemplates(this.allTemplates);
        this.page += 1;
      } catch (error) {
        console.error(error)
      }finally {
        this.isLoading  = false;
      }
    },
    onScroll() {
      const container = this.$refs.tableWrapper;
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 10) {
        this.getAllTemplates();
      }
    },
    openDialog(template) {
      this.selectedTemplate = template;
      this.selectedIndex = template.id;
      this.dialogVisible = true;
    },
    async editTemplate(template) {
      try {
        let res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations/templates/${template.id}`);
        var data = res;

        const pinData = data.pins.map(pin => ({
                holeId: pin.holeId,
                hole: pin.hole,
                front: pin.front,
                center: pin.center,
                back: pin.back,
                pin: pin.pin
            }));
        this.selectedPins = pinData;
        this.selectedTemplateId = template.id
      } catch (error) {
        return this.$vToastify.error(error.message);
      }
      this.selectedTemplate = { ...template };
      this.isEdit = !this.isEdit;
      this.dialogVisible = false;
    },
    addTemplate() {
      this.isEdit = !this.isEdit;
      this.selectedTemplate = { name: '', color: '' };
    },
    duplicateTemplate() {
        const baseName = this.extractBaseName(this.selectedTemplate.name);

        // Check the count of existing duplicates with (n) format
        const duplicateCount = this.getDuplicateCount(baseName);
        const newName = `${baseName} (${duplicateCount + 1})`;

        // Create the new template
        const newTemplate = {
            name: newName,
            color: this.selectedTemplate.color
        };

        // Find the index of the original and insert the duplicate directly after it
        const originalIndex = this.allTemplates.findIndex(template => template.id === this.selectedTemplate.id);
        if (originalIndex !== -1) {
            this.allTemplates.splice(originalIndex + 1, 0, newTemplate);
        }

        // Set `selectedTemplate` to the duplicated template values and navigate to `templateMap`
        this.selectedTemplate = { ...newTemplate };
        this.isEdit = true;
        this.dialogVisible = false;
    },
    extractBaseName(name) {
        const regex = /(.*?)(\s\(\d+\))?$/;
        const match = name.match(regex);
        return match ? match[1].trim() : name;
    },
    getDuplicateCount(baseName) {
        // Count duplicates by filtering names with the base name and a numbered suffix pattern
        return this.allTemplates.filter(template => {
            const regex = new RegExp(`^${baseName} \\(\\d+\\)$`);
            return regex.test(template.name);
        }).length;
    },
    viewDetails() {
    },
    confirmAction() {
      this.dialogVisible = false;
    },
    openConfirmDelete() {
      this.deleteConfirmVisible = true;
    },
    async deleteTemplate() {
      const templateId = this.selectedTemplate.id;
      this.dialogVisible = false;
      this.deleteConfirmVisible = false;
      try {
        await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/pinlocations/templates/${templateId}`)
        this.$vToastify.success('Template and associated Schedule deleted successfully');

        // Remove the template from the list
        // const index = this.allTemplates.findIndex(template => template.id === templateId);
        // if (index !== -1) {
        //   this.allTemplates.splice(index, 1);
        // }

        this.allTemplates = this.allTemplates.filter(template => template.id !== templateId);
      } catch (error) {
        console.error('Error deleting template:', error);
      }
    },
    handleSaveTemplate() {
      this.isEdit = false;
      this.page = 1;
      this.allTemplates = [];
      this.getAllTemplates();
    }
  }
};
</script>

<style scoped>
.top-div {

  /* display: flex;
flex-direction: column; */
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  height: auto;
  width: 400px;
  margin: 0px 45px;
  background: #222222;
  padding: 10px 10px;
}

.template-head {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-weight: 500;
  padding: 12px 2px;
  border-bottom: #4A4A4A 0.5px solid;
}

.templates-table {
  width: 100%;
  border-spacing: 0;
  margin-top: 10px;
    /* background: #222222;
    box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.25); */
    border-radius: 0px 0px 10px 10px;
    padding: 0px 5px;
    height: 300px;
    overflow: auto;
}

.templates-table th,
.templates-table td {
  text-align: left;
  color: #fff;
  font-family: Roboto;
  font-size: 14px;
  font-weight: 400;
  padding: 8px;
  border-bottom: #4a4a4a 0.5px solid;
}

.templates-table th {
  font-weight: 500;
}

.templates-table .dot {
  height: 8px;
  width: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 8px;
}

.templates-table .dot.orange {
  background-color: #EF8D3C;
}
.templates-table .dot.yellow {
  background-color: #F5CC38;
}
.templates-table .dot.green {
  background-color: #85B148;
}

.templates-table .dot.blue {
  background-color: #3B89C5;
}
.templates-table .dot.purple {
  background-color: #A940BE;
}

.templates-table .dot.red {
  background-color: #D33935;
}
.templates-table .dot.gray {
  background-color: #A3A3A3;
}
.templates-table .dot.white {
  background-color: #FFFFFF;
}
.templates-table .dot.lightgreen {
  background-color: #C2F877;
}
.action-btn {
  background: none;
  border: none;
  color: #fff;
  font-size: 18px;
  cursor: pointer;
}

.add-template-btn {
  width: auto;
  background-color: #89BF40;
  color: white;
  padding: 10px 30px;
  border: none;
  border-radius: 5px;
  font-size: 14px;
  cursor: pointer;
  margin-top: 23px;
}

.add-template-btn:hover {
  background-color: #89BF40;
}

::v-deep .templates-table .el-dialog__wrapper .el-dialog {
  background: #222222;
  border-radius: 10px;
  margin-top: 35vh !important;
  width: 20% !important;
  margin-left: 150px;
}

::v-deep .templates-table .el-dialog__wrapper .el-dialog__body {
  padding: 3px 8px;
}

.dialog-actions {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  /* margin-top: 20px; */
  align-items: flex-start;
}

.dialouge-duplicate {
  border-bottom: 0.5px solid #4A4A4A;
  width: 100%;
}

.dialouge-edit {
  border-bottom: 0.5px solid #4A4A4A;
  width: 100%;
}

.dialog-actions .dialouge-delete button {
  width: 100%;
  color: '#E9E9E9';
}

.dialog-actions button {
  background-color: #222222;
  color: #fff;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px !important;
}

/* .dialog-actions button:hover {
  background-color: #555;
} */

.dialog-footer {
  text-align: right;
}

.button-case {
  display: flex;
  justify-content: flex-end;
}
.templates-table::-webkit-scrollbar {
        width: 4px !important;
        height: 9px !important;
        background: #000000;
}
@media (max-width: 768px) {
  .top-div {
    /* display: flex; */
    /* flex-direction: column; */
    /* align-items: center; */
    justify-content: flex-start;
    height: auto;
    width: -webkit-fill-available;
    margin: 5% 0% 0% 0%;
    background: #222222;
    border-radius: 10px;
    padding: 10px 10px;

  }

  .templates-table {
    width: 100%;
  }
  .templates-table::-webkit-scrollbar {
        width: 4px !important;
        height: 9px !important;
        background: #000000;
}
  .template-head {
    color: #fff;
    font-family: Roboto;
    font-size: 16px;
    font-weight: 400;
    font-weight: 500;
    padding: 12px 2px;
    border-bottom: #4A4A4A 0.5px solid;
  }

  ::v-deep .templates-table .el-dialog__wrapper .el-dialog {
    background: #222222;
    border-radius: 10px;
    margin-top: 30vh !important;
    width: 60% !important;
    margin-left: 80px;
  }

}
</style>
