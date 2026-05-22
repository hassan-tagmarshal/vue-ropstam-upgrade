<template>
    <div class="caddie-table">
        <!-- Caddie Table Starts -->
        <div class="table-container">
            <!-- <p style="color: white;">{{ caddieData }}</p> -->
            <el-table 
                v-loading="isLoading"
                element-loading-background="rgba(0, 0, 0, 0.8)"
                :data="caddieData" :default-sort="{ prop: 'tag', order: 'descending' }" style="width: 100%" stripe
                @sort-change="handleSortChange" :fullscreen="isMobile" :row-class-name="hovered - row">
                <el-table-column prop="email" label="Email" width="70px" class=" text-center flexible-column" sortable
                    :sort-orders="['ascending', 'descending']">
                    <template slot="header" slot-scope="scope">
                        <span class="caddie-cell-first">{{ scope.column.label }} <img ref="rowRef"
                                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                                :class="[isRotateClassApply == 'email' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
                    </template>
                </el-table-column>

                <el-table-column prop="firstname" sortable label="First Name" width="70px"
                    :sort-orders="['ascending', 'descending']">
                    <template slot="header" slot-scope="scope">
                        <span class="caddie-cell">{{ scope.column.label }} <img ref="rowRef"
                                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                                :class="[isRotateClassApply == 'firstname' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
                    </template>
                </el-table-column>
                <el-table-column prop="lastname" sortable label="Last Name" width="70px"
                    :sort-orders="['ascending', 'descending']">
                    <template slot="header" slot-scope="scope">
                        <span class="caddie-cell">{{ scope.column.label }} <img ref="rowRef"
                                src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow"
                                :class="[isRotateClassApply == 'lastname' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
                    </template>
                </el-table-column>

                <el-table-column label="Action" width="20px">
                    <template slot="header" slot-scope="scope">
                        <span>{{ scope.column.label }} </span>
                    </template>
                    <template slot-scope="scope">
                        <div class="action-container">
                            <span class="caddie-view">
                                <el-button type="text" size="small" class="interaction-round">
                                    <NuxtLink :to="{
                                        path: '/caddie-profile/' + scope.row.id,
                                        query: {
                                            name: scope.row.name,
                                            surname: scope.row.surname
                                        }
                                    }" target="_blank">View</NuxtLink>
                                </el-button>
                            </span>
                            <span type="text" size="small" class="delete-interaction-btn" prop="id"> </span>
                            <img src="../../assests/icons/delete-icon.svg" @click="openDialog(scope.row.id)"
                                alt="Delete" class="delete-caddie-btn" />

                        </div>
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <!-- Caddie Table Ends -->


        <!-- Pagination Table Start -->
        <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
            <el-row :gutter="10" class="interaction-row">
                <div class="block">
                    <el-pagination ref="customeSelector" class="history-table" @size-change="handleSizeChange"
                        @current-change="handleCurrentChange" :pager-count="4" v-model="currentPage"
                        :page-sizes="[10, 50, 100, 200, 300, 400]" :page-size="pageSize"
                        layout=" prev, pager, next, sizes" :total="totalSize">
                    </el-pagination>
                </div>
            </el-row>
        </el-col>
        <!-- Pagination Table Ends -->


        <!--------- DELETE Confirmation Dialog --------->
        <el-dialog class="delete-dialog" title="Delete Caddie" :visible.sync="deleteConfirmation" width="31.5%"
            height="30%">
            <span class="delete-text">Are you sure you want to delete this Caddie?
                <p>Historical assignment will be maintained, but the Caddie will no longer have access to your course.
                </p>
            </span>
            <span slot="footer" class="dialog-footer">
                <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
                    <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
                    <el-button class="goaltime-delete" :disabled="isDeleting" @click="deleteCaddie()">
                        <img :src="require('@/assests/icons/delete-icon.svg')" alt="Save Icon" class="save-icon pe-2" />
                        Delete
                    </el-button>

                </div>
            </span>
        </el-dialog>

    </div>
</template>

<script>
import '../../assests/css/usermanagement.css'
import { debounce } from 'lodash'

export default {
    props: {
        newCaddie: Object,
        searchOption: String
    },
    watch: {
        newCaddie: {
            handler(newCaddie) {
                if (newCaddie) {
                    this.caddieData.push(newCaddie);
                }
            },
            deep: true,
        },
        searchOption: function (newSearchOption) {
            this.performSearch()
        },
    },

    data() {
        return {
            caddieData: [],
            caddieId: '',
            deleteConfirmation: false,
            selectedUser: '',
            selectDivs: true,
            currentPage: 1,
            pageSize: 10,
            totalSize: 0,
            isTextToggled: false,
            isMobile: false,
            isSelectActive: false,
            dropDownWidth: 100,
            customeSelector: '',
            detailDialogVisible: false,
            dialogTitle: '',
            selectedDropDownValue: 'Select Role',
            foothills: false,
            isLoading: true,
        }
    },

    mounted() {
        this.getAllCaddies()
        this.pagintionDropdown()
    },
    created() {

    },
    methods: {
        //---------------------GET ALL CADDIES------------------------
        async getAllCaddies() {
            const payload = {
                page: this.currentPage,
                records: this.pageSize,
                searchString: this.searchOption
            }
            this.isLoading = true
            try {
                const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/caddietag/search`, payload)
                this.caddieData = response.caddies
                this.totalSize = response.totalRecords
            } catch (err) { }
            finally{
                this.isLoading = false
            }
        },
        //--------------DELETE CONFIRMATION----------------       
        openDialog(id) {
            this.deleteConfirmation = true
            this.caddieId = id
        },
        //--------------DELETE GOALTIME----------------
        async deleteCaddie() {
            try {
                const id = this.caddieId;
                this.$vToastify.removeToast()
                const res = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/caddietag/deleteCaddie/${id}`)
                if (res.message) {
                    this.$vToastify.success(res.message)
                    // Remove the deleted caddie from the caddieData array
                    const caddieIndex = this.caddieData.findIndex(caddie => caddie.id === id);
                    if (caddieIndex !== -1) {
                        this.caddieData.splice(caddieIndex, 1);
                    }
                }
            } catch (err) {
            } finally {
                this.deleteConfirmation = false
            }
        },
        //---------------SEARCH CADDIE------------------
        performSearch() {
            this.debouncedSearch()
        },
        debouncedSearch: debounce(function () {
            this.currentPage = 1;
            this.getAllCaddies(this.searchOption);
        }, 800),

        toggleText() {
            this.isTextToggled = !this.isTextToggled
            this.isSelectActive = !this.isSelectActive
        },

        resetText() {
            this.isTextToggled = !this.isTextToggled
        },

        handleSortChange(obj) {
            this.isRotateClassApply = obj.order == 'ascending' ? obj.prop : ''
        },
        // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
        handleCurrentChange(newPage) {
            this.currentPage = newPage
            this.getAllCaddies()
        },
        // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
        handleSizeChange(newPageSize) {
            this.pageSize = newPageSize;
            this.currentPage = 1
            this.pagintionDropdown()
            this.getAllCaddies()
        },

        //--------------PAGINATION DROPDOWN------------------
        pagintionDropdown() {
            this.$nextTick(() => {
                console.log(this.$refs.customeSelector)
                this.$refs.customeSelector.$children[3].$children[0].$children[0].$refs.input.value = `${this.pageSize}`
                document.querySelectorAll('.el-select-dropdown__item').forEach((cur) => {
                    if (cur.childNodes[0].innerHTML != undefined) {
                        cur.childNodes[0].innerHTML = cur.childNodes[0].innerHTML.split('/')[0]
                    }
                })
            })
        },
    },
    computed: {

    },
    components: {

    },

}
</script>
<style scoped>
@media screen and (max-width: 991px) and (min-width: 350px) {
    ::v-deep.caddie-table .el-table .cell .caddie-cell-first[data-v-789b1ba1] {
        width: 80% !important;
    }

    ::v-deep.caddie-table .el-table__body-wrapper.is-scrolling-none {
        overflow: auto;
    }

    ::v-deep.caddie-table .el-table__body-wrapper.is-scrolling-none::-webkit-scrollbar {
        height: 0px !important;
    }

}


.fixed-column-history .btn {
    background-color: transparent !important;
}

.caddie-table .el-table__row:hover {
    background: yellow;
}

.caddie-table {
    border-radius: 10px;
    padding: 7px;
    background: #222222;
}

.caddie-table .el-table .cell .caddie-cell {
    display: flex;
    width: 100%;
}

.caddie-table .el-table,
.caddie-table .el-table__expanded-cell {
    box-shadow: unset !important;

}

.fixed-column-history {
    position: fixed;
}

.caddie-table .el-table .cell .caddie-cell-first {
    display: flex;
    width: 94%;
}

::v-deep .el-pager li.active {
    background: #4a4a4a;
    border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
    width: 64px;
}

.margin-left-arrow {
    margin-left: auto !important;
    width: 10px !important;
}

.rotate-arrow-accending {
    transform: rotate(0deg);
}

.rotate-arrow-decending {
    transform: rotate(180deg);
}


::v-deep .el-table .el-table__body-wrapper .el-table_1_column_1 .cell {
    text-transform: lowercase;
}

::v-deep .swith-dialog .el-switch__core {
    margin-bottom: 7px;
    height: 18px;
}

/* ::v-deep .el-table td.el-table__cell div {
    text-overflow: ellipsis;
    overflow: hidden;
    width: auto;
    height: auto;
    white-space: nowrap;
} */

::v-deep .swith-dialog .el-switch__core:after {
    height: 14px;
}

::v-deep .user-fix .el-form-item__content {
    margin-left: 0px !important;
}

::v-deep .user-fix {
    margin-bottom: 0px !important;
}

::v-deep .el-form-item__error {
    position: unset !important;
    margin-bottom: 10px !important;
}

.arrow-up {
    transform: rotate(180deg);
}

.hidden {
    display: none;
}

.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.switch {
    position: relative;
    display: inline-block;
    width: 50px;
    height: 32px;
    color: #ffff;
    margin-left: 10px !important;
}

.switch .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #222222;
    -webkit-transition: 0.4s;
    transition: 0.4s;
}

.switch-button-tee {
    position: relative !important;
    font-size: 9px !important;
    font-weight: 400 !important;
    padding: 3px !important;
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
    content: '';
    height: 24px;
    width: 24px;
    left: 5px;
    bottom: 6px;
    background-color: #fff;
    transition: 0.4s;
}

.switch .slider.round {
    border-radius: 34px;
    width: 60px;
    height: 36px !important;
}

.switch .slider.round:before {
    border-radius: 50%;
}

.switch-button-tee {
    top: 3px !important;
    left: 2px !important;
}

.permission-button-foothills {
    display: block !important;
}

.permission-button-foothills-none {
    display: none !important;
}

::v-deep .input.el-input__inner {
    border: none !important;
    box-shadow: none !important;
}

::v-deep .input-active .el-input input {
    width: 100% !important;
    background: #4a4a4a !important;
}

::v-deep .select-active .el-input input {
    border: 1px solid #89bf40 !important;
}

::v-deep .el-table__fixed-body-wrapper {
    top: 50px !important;
}

.hovered-row:hover {
    background-color: red !important;
}

.table-container {
    padding-right: 4px;
    max-width: 100%;
    overflow-x: auto !important;
    height: 400px !important;
    border-radius: 4px !important;
}

::v-deep .el-table__body-wrapper.is-scrolling-none {
    overflow: auto !important;
}

.table-container::-webkit-scrollbar {
    width: 5px;
    height: 9px;
}

::v-deep .el-table__header-wrapper .el-table_1_column_3 .cell {
    border-right: 0.5px solid #4a4a4a !important;
}


::v-deep .el-table__row .el-table__cell {
    height: 20px !important;
}


::v-deep .el-table__fixed-right .el-table__fixed-body-wrapper .el-table__row .el-table__cell .cell {
    height: 23px !important;
}

@media screen and (max-width: 991px) and (min-width: 350px) {
    ::v-deep col {
        width: 300px !important;
    }
}

::V-deep .el-table .el-table__row:hover {
    background-color: #ff6600 !important;
    /* Change to the desired hover color */
}
</style>