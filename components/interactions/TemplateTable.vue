<template>
  <!-- Template Table Starts  -->
  <div class="template-table interaction-table">
    <div class="template-main">
      <el-row class="template-row">
        <form>
          <el-col :xs="24" :sm="24" :md="18" :lg="20">
            <div class="grid-content bg-purple-dark">
              <div class="form-group">
                <p class="template-heading">New Template</p>
                <el-input placeholder="Start typing" class="interaction-add-input" v-model="data.note"></el-input>
              </div>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="6" :lg="4">
            <div class="grid-content bg-purple-dark add-template-button">
              <el-button @click="createMarshalNoteTemplate()" type="success" class="button-template-vinput" :disabled="!data.note"><img src="~@/assests/icons/add.png" alt="" class="add-icon-template" /> Add New Template</el-button>
            </div>
          </el-col>
        </form>
      </el-row>
    </div>
    <div class="table-overflow-template">
      <el-table :data="displayData" :default-sort="{ prop: 'note', order: 'descending' }" class="interaction-table-height template-table" style="width: 100%" stripe>
        <el-table-column prop="note" label="Marshals Note" width="850px" sortable>
          <template #default="{ row }" v-if="templateUpdate.note != ''">
            <div v-if="templateUpdate.id == row.id">
              <el-input placeholder="Start typing" v-if="templateUpdate.note != '' && templateUpdate.id == row.id" class="interaction-add-input" v-model="templateUpdate.note"> </el-input>
            </div>
            <template v-else>
              {{ row.note }}
            </template>
          </template>
        </el-table-column>

        <el-table-column label="Action" width="70" fixed="right" class="fixed-column-history">
          <template slot-scope="scope">
            <el-button v-if="templateUpdate.note != '' && templateUpdate.id == scope.row.id" @click="updateMarshalNoteTemplate()" type="text" size="small" class="interaction-round"> Update </el-button>
            <el-button v-else type="text" size="small" class="interaction-round" @click="editMarshalNoteTemplate(scope.$index, scope.row)"> Edit </el-button>
          </template>
        </el-table-column>
        <el-table-column label="" width="55px" fixed="right" class="fixed-column-history">
          <template slot-scope="scope">
            <el-button type="text" size="small" class="delete-interaction-btn" prop="id" @click="showDeleteConfirmation(scope.$index, scope.row)">
              <!-- <img src="~@/assests/icons/delete-icon.png" alt="" class="img-fluid" /> -->
              <ImgSvg :imgSrc="'~@/assests/icons/delete-icon.svg'" :hover-img-src="'~@/assests/icons/delete-icon.svg'" />
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <el-dialog :visible.sync="dialogVisible" width="30%" custom-class="delete-history-dialog">
      <template>
        <div class="dialog-title">
          <img src="~@/assests/icons/delete-icon.svg" class="delete-icon" />
          <span class="title-text-history-tooltip">Are you sure?</span>
        </div>
      </template>
      <span class="text-tooltip-interaction" style="color: #ffffff">Deleting this template will remove it from the template library.</span>
      <template #footer>
        <span class="dialog-footer">
          <el-button class="delete-interaction-tooltip" @click="deleteHistoryConfirmation">
            <img src="~@/assests/icons/delete-icon.svg" class="delete-button-icon" />
            Delete
          </el-button>

          <el-button class="cancel-interaction-tooltip" @click="dialogVisible = false"> Cancel </el-button>
        </span>
      </template>
    </el-dialog>

    <!-- End Interactions Content -->
    <el-row :gutter="10" class="interaction-row">
      <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="template-table"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page.sync="currentPage2"
            :page-sizes="[10, 50, 100, 200, 300, 400]"
            :page-size="pageSize"
            layout=" prev, pager, next"
            :total="totalSize">
          </el-pagination>
        </div>
      </el-col>
    </el-row>
  </div>
  <!-- Template Table End  -->
</template>

<script>
import { ref, reactive } from 'vue'
import ImgSvg from './SvgImg.vue'

export default {
  async mounted() {
    this.handleTable()
    // this.$nextTick(()=>{
    //         this.$refs.customeSelector.$children[3]
    //        // document.querySelector('.el-input__inner').value = `${10}`
    //        this.$refs.customeSelector.$children[0].$children[0].$children[0].$refs.input.value = `${10}`
    //         document.querySelectorAll('.el-select-dropdown__item').forEach(cur=>{cur.childNodes[0].innerHTML = cur.childNodes[0].innerHTML.split('/')[0] })
    //     })
  },
  computed: {
    getInteractionsDates() {
      return this.$store.getters['interactions/getTemplateList']
    },
    displayData() {
      if (!this.getInteractionsDates || this.getInteractionsDates.length === 0) return []
      return this.getInteractionsDates.slice(this.pageSize * this.page - this.pageSize, this.pageSize * this.page)
    },
  },
  data() {
    return {
      input: '',
      data: reactive({
        note: '',
      }),
      templateUpdate: reactive({
        id: '',
        note: '',
      }),
      page: 1,
      pageSize: 10,
      totalSize: 10,
      customeSelector: '',
      dialogVisible: false,
      deleteIndex: null,
      deleteRow: null,
    }
  },
  methods: {
    formatter(row, column) {
      return row.noteTime
    },
    // ------------------------Create New Template-----------------------------
    async createMarshalNoteTemplate() {
      await this.$store.dispatch('interactions/saveMarshalNoteTemplate', this.data)
      this.data.note = ''
      await this.reload()
      this.$vToastify.success('Template Created Successfully!')
    },
    // ------------------------Delete Template-----------------------------
    async deleteMarshalNoteTemplate(index, row) {
      await this.$store.dispatch('interactions/deleteMarshalNoteTemplate', row.id)
      this.data.note = ''
      this.templateUpdate.id = ''
      this.templateUpdate.note = ''
      await this.reload()
      this.$vToastify.success('Template Deleted Successfully!')
    },
    // -----------------------Delete Confirmation----------------------
    handleClose(done) {
      this.$confirm('Are you sure to close this dialog?')
        .then(() => {
          done()
        })
        .catch(() => {})
    },
    showDeleteConfirmation(index, row) {
      this.deleteIndex = index
      this.deleteRow = row
      this.dialogVisible = true
    },
    deleteHistoryConfirmation() {
      const index = this.deleteIndex
      const row = this.deleteRow

      this.dialogVisible = false
      this.deleteMarshalNoteTemplate(index, row)
    },
    // ------------------------Edit Template-----------------------------
    async editMarshalNoteTemplate(index, row) {
      this.filterMarshalNoteTemplate(index, row)
    },
    // ------------------------Update Template-----------------------------
    async updateMarshalNoteTemplate(index, row) {
      await this.$store.dispatch('interactions/updateMarshalNoteTemplate', this.templateUpdate)
      this.templateUpdate.id = ''
      this.templateUpdate.note = ''
      await this.reload()
      this.$vToastify.success('Template Updated Successfully!')
    },
    // ------------------------Filter Out The Template To Edit it-----------------------------
    async filterMarshalNoteTemplate(index, row) {
      this.templateUpdate.id = row.id
      this.templateUpdate.note = row.note
      this.reload()
    },
    // ------------------------Refresh The Table-----------------------------
    async reload() {
      await this.$store.dispatch('interactions/saveTemplatesList')
      this.totalSize = this.getInteractionsDates ? this.getInteractionsDates.length : 0
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(val) {
      this.page = val
      this.totalSize = this.getInteractionsDates ? this.getInteractionsDates.length : 0
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleSizeChange(val) {
      this.pageSize = val
      this.totalSize = this.getInteractionsDates ? this.getInteractionsDates.length : 0
    },
    // -----------------------ON PAGE LOAD SIZE HANDLER-------------------------
    handleTable() {
      this.pageSize = 10
      this.totalSize = this.getInteractionsDates ? this.getInteractionsDates.length : 0
    },
  },
  components: {
    ImgSvg,
  },
}
</script>
<style scoped>
.el-button.is-disabled {
  background-color: #6d6d6d !important;
  color: #ffffff !important;
  border: 0px !important;
  opacity: 0.5;
}
</style>
