<template>
  <div class="usermanagement-table tabcontent">
    <!-- Usermanagement Table Starts -->
    <!-- {{ users.users }} -->
    <!-- {{  searchOption}} -->
    <p class="table-title">User Management {{  isRotateClassApply }}</p>

    <el-table
      v-loading="isLoading"
      element-loading-background="rgba(0, 0, 0, 0.8)"
      :data="users.users" :sort-orders="['ascending', 'descending']" max-height="500"
      class="table-sty"
      style="width: 100%;" stripe @sort-change="handleSortChange" :fullscreen="isMobile">

      <el-table-column prop="username" show-overflow-tooltip label="User Name" :width="isMobile ? '150px' : '250px'" class="tag-fixed-column text-center" sortable="custom" fixed :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'username' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>

      <el-table-column prop="name" show-overflow-tooltip sortable="custom" label="First Name" :min-width="160" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'name' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="surname" show-overflow-tooltip sortable="custom" label="Last Name" :min-width="160" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'surname' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>
      <el-table-column prop="role.name" show-overflow-tooltip sortable="custom" label="Role" :min-width="160" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'role.name' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>

      <el-table-column prop="lastSeen" show-overflow-tooltip sortable="custom" label="Last Seen" :min-width="160" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'lastSeen' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
      </el-table-column>

      <el-table-column prop="training" show-overflow-tooltip sortable="custom" label="Training" :min-width="160" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span>{{ scope.column.label }} <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'training' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" /></span>
        </template>
        <template slot-scope="scope">
          <!-- <span :style="{ color: scope.row.color }">{{ scope.row.training }} <img src="~@/assests/icons/usermanagement-badge.svg" alt="" v-show="scope.row.training == 'Complete' ? true : false" /></span> -->
        </template>
      </el-table-column>

      <el-table-column prop="permission" show-overflow-tooltip label="Permissions" :min-width="160" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'permission' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" style="display: none"
          /></span>
        </template>
        <template slot-scope="scope">
          <span :style="scope.row.training" class="button-visible-dialog" @click="openPermissionsDialog(scope.row)"> Edit </span>
        </template>
      </el-table-column>

      <el-table-column prop="details" show-overflow-tooltip label="Details" :min-width="150" :sort-orders="['ascending', 'descending']">
        <template slot="header" slot-scope="scope">
          <span
            >{{ scope.column.label }}
            <img ref="rowRef" src="~@/assests/icons/arrow-interactions.svg" alt="" class="margin-left-arrow arrow-img" :class="[isRotateClassApply == 'details' ? 'rotate-arrow-accending' : 'rotate-arrow-decending']" style="display: none"
          /></span>
        </template>

        <template slot-scope="scope">
          <span :style="scope.row.training" @click="openDetailDialog(scope.row)" class="button-visible-dialog"> Edit</span>
          <img src="~@/assests/icons/delete-icon.svg" @click="setDeleteData(scope.row)" alt="Delete" class="delete-icon-user" />
        </template>
      </el-table-column>
    </el-table>

    <!-- Details Dialog Box Start -->
    <!-- <p style="color: wheat;">{{ editingUserData }}</p> -->
    <el-dialog title="Basic Info" :visible.sync="detailDialogVisible" width="40%" class="detail-dialog-box" @close="resetAllButtonTexts">
      <el-form :model="editingUserData" :rules="rules" ref="editingUserData" label-width="120px" class="demo-ruleForm">
        <div class="user-details-border m-2">
          <el-row :gutter="10" class="align-conditions border-condition">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">First Name</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="name" class="w-100 user-fix">
                  <el-input
                    type="text"
                    minlength="5"
                    maxlength="20"
                    placeholder="Enter Firstname"
                    v-model="editingUserData.name"
                    class="user-edit-input w-100"
                    @focus="handleFocusOnInput('firstname-edit')"
                    @blur="handleBlurOnInput('firstname-edit')"
                    @input="handleInput('name')"
                    ref="firstname-input">
                  </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
              <div class="grid-content bg-purple edit-table" ref="firstname-edit" @click.stop="handleClickOnButton('firstname-edit', 'firstname-input', 'name', editingUserData.name, editingUserData.id)">Edit</div>
            </el-col>
          </el-row>

          <el-row :gutter="10" class="align-conditions border-condition">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Last Name</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="surname" class="w-100 user-fix">
                  <el-input
                    type="text"
                    minlength="5"
                    maxlength="20"
                    v-model="editingUserData.surname"
                    placeholder="Enter Lastname"
                    class="user-edit-input w-100"
                    @focus="handleFocusOnInput('lastname-edit')"
                    @blur="handleBlurOnInput('lastname-edit')"
                    @input="handleInput('surname')"
                    ref="lastname-input">
                  </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
              <div class="grid-content bg-purple edit-table" ref="lastname-edit" @click.stop="handleClickOnButton('lastname-edit', 'lastname-input', 'surname', editingUserData.surname, editingUserData.id)">Edit</div>
            </el-col>
          </el-row>

          <el-row :gutter="10" class="align-conditions border-condition-name">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Username</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="username" class="w-100 user-fix">
                  <el-input
                    type="text"
                    minlength="5"
                    maxlength="20"
                    v-model="editingUserData.username"
                    @focus="handleFocusOnInput('username-edit')"
                    @blur="handleBlurOnInput('username-edit')"
                    @input="handleInput('username')"
                    ref="username-input"
                    placeholder="Enter Username"
                    class="user-edit-input w-100">
                  </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
              <div class="grid-content bg-purple edit-table" ref="username-edit" @click.stop="handleClickOnButton('username-edit', 'username-input', 'username', editingUserData.username, editingUserData.id)">Edit</div>
            </el-col>
          </el-row>
        </div>

        <p class="user-title-box">Contact Info</p>
        <div class="user-details-border m-2">
          <el-row :gutter="10" class="align-conditions border-condition">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Email</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="email" class="w-100 user-fix">
                  <el-input
                    type="email"
                    @focus="handleFocusOnInput('email-edit')"
                    @blur="handleBlurOnInput('email-edit')"
                    @input="handleInput('email')"
                    ref="email-input"
                    placeholder="Enter Email"
                    v-model="editingUserData.email"
                    class="user-edit-input w-100">
                  </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
              <div class="grid-content bg-purple edit-table" ref="email-edit" @click.stop="handleClickOnButton('email-edit', 'email-input', 'email', editingUserData.email, editingUserData.id)">Edit</div>
            </el-col>
          </el-row>

          <el-row :gutter="10" class="align-conditions border-condition-name">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Phone</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                 <PhoneValidator 
                    @validation-changed="handlePhoneValidation" 
                    @changeEditMode="isPhoneEditMode = true"
                    :edit-mode="isPhoneEditMode"
                    :initial-phone="editingUserData.phone"
                    ref="phoneValidator"
                    :show-debug-info="false"
                  />
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
              <div 
                class="grid-content bg-purple edit-table" 
                ref="phone-edit" 
                @click.stop="handlePhoneEditClick"
              >
                {{ phoneEditButtonText }}
              </div>
            </el-col>
          </el-row>
        </div>

        <p class="user-title-box">System Info</p>
        <div class="user-details-border m-2">
          <el-row :gutter="10" class="align-conditions border-condition">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Role</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="role" class="w-100 mb-0 user-fix">
                  <el-select v-model="editingUserData.role" placeholder="Admin" @change="handleRoleChange" :class="{ 'select-active': isSelectActive }">
                    <el-option v-for="item in allRoles" :value="item.name">{{ item.name }}</el-option>
                  </el-select>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
              <div class="grid-content bg-purple edit-table" 
                @click.stop="handleClickOnRoleSave" 
                :style="isTextToggled ? toggleTextStyle : {}">
                {{ isTextToggled ? 'Save' : 'Edit' }}
              </div>
            </el-col>
          </el-row>

          <el-row :gutter="10" class="align-conditions border-condition-name">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Password</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="password" class="w-100 user-fix">
                  <el-input
                    type="password"
                    minlength="5"
                    maxlength="20"
                    placeholder="Enter Password"
                    @focus="handleFocusOnInput('password-edit')"
                    @blur="handleBlurOnInput('password-edit')"
                    @input="handleInput('password')"
                    ref="password-input"
                    v-model="editingUserData.password"
                    class="user-edit-input w-100">
                  </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
              <div class="grid-content bg-purple edit-table" ref="password-edit"
                @click="handleClickOnButton('password-edit', 'password-input', 'password', editingUserData.password, editingUserData.id)">Edit</div>
            </el-col>
          </el-row>
        </div>
      </el-form>
    </el-dialog>
    <!-- Details Dialog Box End -->

    <!-- Permission Dialog Box Start -->
    <el-dialog :title="dialogTitle" :visible.sync="permissionDialogVisible" width="75%" class="permission-dialog">
      <span class="permission-small">Permissions</span>
      <div class="permission-course">
        <p class="m-0 ps-2"> <img :src="flagPermission" class="pe-1" /> Course Access </p>

        <div class="user-info-border m-2">
          <el-row :gutter="10" class="align-conditions">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
              <div class="grid-content bg-purple user-name d-flex flex-wrap pb-2">
                <span v-for="course in allPermissions" :key="course.id" class="permission-button" :class="{ 'selected-course': course.active }" @click="updateCourse(course)">
                  <img v-if="course.active" :src="permissionTick" alt="" />
                  {{ course.courseName }}
                </span>
              </div>
            </el-col>
          </el-row>
        </div>
        <!-- {{ course.active }} -->
        <!-- Section to display permissions -->
        <div v-if="selectDivs" class="border-user-top p-2">
          <el-row :gutter="10" class="align-conditions permission-conditions">
            <div v-for="course in selectedCourses" :key="course.id" class="grid-content bg-purple user-name w-100 mb-3">
              <el-col
                :xs="24"
                :sm="24"
                :md="24"
                :lg="24"
                :xl="24"
                class="pb-2 course-heading user-info-border-table"
                :class="{ 'expand-row-permission': expandedCourses.includes(course.id), 'collapse-row-permission': !expandedCourses.includes(course.id) }">
                <div class="d-flex w-100 foothills-title justify-content-between" @click="toggleCourseCollapse(course.id)">
                  {{ course.courseName }}
                  <img src="@/assests/icons/arrow-down.svg" alt="" :class="{ 'arrow-up': expandedCourses.includes(course.id) }" />
                </div>
              </el-col>

              <div :class="{ hidden: !expandedCourses.includes(course.id) }">
                <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="course-border-inside">
                  <div class="permission-headings">
                    <div v-for="role in course.roles" :key="role.name" class="grid-content bg-purple user-name border-condition-foothills">
                      <p class="d-flex align-items-center permission-main-text">
                        <img src="@/assests/icons/management-user.svg" alt="" class="pe-2" />
                        {{ role.name }}
                        Permissions
                      </p>

                      <el-row :gutter="10" class="align-conditions permission-settings">
                        <el-col :xs="24" :sm="24" :md="3" :lg="2" :xl="2">
                          <div class="usermanagement-switch">
                            <label class="switch">
                              <input ref="AdministratorPermissions" type="checkbox" @change="toggleRolePermissions(role, $event, course.id)" :checked="areAllPermissionsActive(role, course.id)" />
                              <span class="slider round text-center">
                                <span class="switch-button-tee" ref="on_span">All</span>
                                <span class="switch-button-tee" ref="off_span">None</span>
                              </span>
                            </label>
                          </div>
                        </el-col>

                        <el-col :xs="24" :sm="24" :md="21" :lg="22" :xl="22">
                          <div class="d-flex flex-wrap display-permission">
                            <span
                              v-for="permission in role.permissions"
                              :key="permission.id" class="permission-button"
                              :class="{ 'selected-course': isPermissionActiveInCorresponding(role.name, permission.id, permission.active, course.id, $event), 'disabled-permission': !permission.courseActive }"
                              @click="permission.courseActive ? togglePermissionSelection(role.name, permission.id, permission.active, course.id, $event) : null"
                            >
                              <img v-if="permission.courseActive ? isPermissionActiveInCorresponding(role.name, permission.id, permission.active, course.id, $event) : null" :src="permissionTick" alt="" />
                              {{ permission.name }}
                            </span>
                          </div>
                        </el-col>
                      </el-row>
                    </div>
                  </div>
                </el-col>
              </div>
            </div>
          </el-row>
        </div>
      </div>

      <span slot="footer" class="dialog-footer">
        <el-button @click=";(permissionDialogVisible = false), (selectedUser = '')" class="cancel-usermanagement-tooltip">Cancel</el-button>
        <el-button type="primary" class="update-usermanagement-tooltip" @click="updatePermissions()">Update Permissions</el-button>
      </span>
    </el-dialog>
    <!-- Permission Dialog Box End -->

    <!-- Delete User Dialog -->
    <el-dialog class="delete-dialog" title="Delete User" :visible.sync="deleteConfirmation" width="32%" height="30%">
      <span class="delete-text">Are you sure you want to delete this User?</span>
      <span slot="footer" class="dialog-footer">
        <div class="d-flex justify-content-between align-items-center delete-dialog-buttons">
          <el-button @click="confirmDelete(deleteData)" class="goaltime-delete" :disabled="isDeleting">
            <img :src="require('@/assests/icons/delete-icon.svg')" alt="Delete Icon" class="delete-icon" />
            Delete
          </el-button>
          <span class="me-4 goaltime-cancel" @click="deleteConfirmation = false">Cancel</span>
        </div>
      </span>
    </el-dialog>
    <!-- Delete User Dialog -->

    <!-- Usermanagement Table Ends -->

    <!-- Pagination Table -->
    <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24">
      <el-row :gutter="10" class="interaction-row">
        <div class="block">
          <el-pagination
            ref="customeSelector"
            class="history-table"
            @size-change="handleSizeChange"
            :pager-count="4"
            @current-change="handleCurrentChange"
            :current-page.sync="users.page"
            :page-sizes="[10, 50, 100, 200, 300, 400]"
            :page-size="pageSize"
            layout=" prev, pager, next, sizes"
            :total="users.total">
          </el-pagination>
        </div>
      </el-row>
    </el-col>
    <!-- Pagination Table Ends -->
  </div>
</template>

<script>
import { ElButton, ElDialog } from 'element-ui'
import flagPermission from '@/assests/icons/flag-permission.svg'
import permissionTick from '@/assests/icons/permission-tick.svg'
import { debounce } from 'lodash'
import PhoneValidator from './PhoneValidator.vue'
import CountryCodes from '@/assests/countrycodes.json'
import { truncate } from '@turf/turf'

export default {
  name: 'UserTable',
  components: {
    flagPermission,
    permissionTick,
    PhoneValidator
  },
  props: {
    searchOption: {
      type: String,
      default: ''
    },
    newAddUser: {
      type: Object,
    }
  },
  watch: {
    searchOption: {
      handler(nValue,oldValue){
        this.performSearch()
      },
      deep:true
    },
    newAddUser : {
      handler(nValue){
        if(nValue){
          this.getAllUsers();

        }
      }
    }

  },
  data() {
    return {
      users:[],
      isRotateClassApply: "",
      allRoles: '',
      userPhone: '',
      selectedUser: '',
      deleteData: '',
      deleteConfirmation: false,
      isDelete: '',
      isDeleting: false,
      allPermissions: [],
      correspondingPermissions:[],
      selectedCourses: [],
      selectedPermissions: {
        externalId: null,
        permissions: [],
      },
      switchPayload:'',
      selectDivs: true,
      expandedCourses: [],
      isTextToggled: false,
      isMobile: false,
      isSelectActive: false,
      currentPage: 1,
      pageSize: 10,
      page: 1,
      pages: 1,
      total: 0,
      totalSize: 0,
      dropDownWidth: 100,
      customeSelector: '',
      currentSortParam: 'username+desc',
      permissionTick: permissionTick,
      detailDialogVisible: false,
      permissionDialogVisible: false,
      dialogTitle: '',
      updatedData: [],
      editingUserData: {
        role: {
          id: null,
          phone: '',
          name: '',
        },
        password: '',

      },
      allCheckBoxes: [],
      userAllCheckBoxes: [],
      selectedDropDownValue: 'Select Role',
      flagPermission: flagPermission,
      rules: {
        name: [
          {
            required: true,
            message: 'Please Enter Your First Name',
            trigger: ['blur', 'input'],
          },
          {
            min: 1,
            max: 20,
            message: 'Length should be minimum to 20',
            trigger: ['blur', 'input'],
          },
        ],

        surname: [ // Change from 'lastName' to 'surname'
          {
            required: true,
            message: 'Please Enter Your Last Name',
            trigger: ['blur', 'input'],
          },
          {
            min: 1,
            max: 20,
            message: 'Length should be minimum to 20',
            trigger: ['blur', 'input'],
          },
        ],

        username: [ // Change from 'userName' to 'username'
          {
            required: true,
            message: 'Please Enter Your User Name',
            trigger: ['blur', 'input'],
          },
          { validator: this.validateUsername, trigger: ['blur', 'input'] },
        ],

        email: [
          {
            required: true,
            message: 'Please Enter Your Email',
            trigger: ['blur', 'input'],
          },
          {
            type: 'email',
            message: 'Please enter a valid email address',
            trigger: [['blur', 'input'], 'change'],
          },
        ],

        phone: [ // Change from 'number' to 'phone'
          {
            required: true,
            message: 'Please Enter Your Phone Number',
            trigger: ['blur', 'input'],
          },
          { validator: this.validatePhoneNumber, trigger: ['blur', 'input'] },
        ],

        password: [
          { required: true, message: 'Please Enter Password', trigger: ['blur', 'input'] },
          { validator: this.validatePassword, trigger: ['blur', 'input'] },
        ],
        
        role: [
          {
            required: true,
            message: 'Please select Role',
            trigger: 'change',
          },
        ],
      },
      isLoading: true,
      countryData: CountryCodes,
      isPhoneEditMode: false,
      originalPhoneValue: '',
    }
  },

  mounted() {
    this.getAllUsers('')
    this.getAllRoles()
    this.pagintionDropdown()
    this.checkMobileStatus()
    // Listen for window resize events to update isMobile
    window.addEventListener('resize', this.checkMobileStatus)
  },
  created() {
    this.updatedData = this.allUsers
  },
  methods: {
    handlePhoneValidation(validationData) {
      this.editingUserData.phone = validationData;
    },
    async handlePhoneEditClick() {
      if (this.isPhoneEditMode) {
        await this.savePhoneNumber();
      } else {
        this.enablePhoneEditing();
      }
    },
    enablePhoneEditing() {
      this.isPhoneEditMode = true;
      this.originalPhoneValue = this.editingUserData.phone;
      
      if (this.$refs.phoneValidator && this.$refs.phoneValidator.$refs['phone-input']) {
        this.$nextTick(() => {
          this.$refs.phoneValidator.$refs['phone-input'].focus();
        });
      }
    },
    async savePhoneNumber() {
      if (this.$refs.phoneValidator) {
        const validationResult = this.$refs.phoneValidator.phoneNumber
        
        if (validationResult !== '') {
          await this.updateUserData('phone', validationResult, this.editingUserData.id);
          
          this.isPhoneEditMode = false;
        } else {
          this.$vToastify.error('Please enter a valid phone number');
        }
      }
    },
    cancelPhoneEditing() {
      this.isPhoneEditMode = false;
      this.editingUserData.phone = this.originalPhoneValue;
      
    },

     async openDetailDialog(row) {
      const payload = row.id;
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getUserById/${payload}`);
        res.id = row.id;
        
        if (res.phone) {
          // If the phone number doesn't have the __ separator I add it
          if (!res.phone.includes('__') && res.phone.startsWith('+')) {
            res.phone = this.addPhoneSeparator(res.phone);
          }
        }
        
        this.editingUserData = res;
        this.detailDialogVisible = true;
        
        this.isPhoneEditMode = false;
        
        this.$nextTick(() => {
          this.resetAllButtonTexts();
        });
        
      } catch (err) {
        console.error('Error opening detail dialog:', err);
      }
    },

    addPhoneSeparator(phoneNumber) {
      for (const code of this.sortedDialCodes) {
        if (phoneNumber.startsWith(code)) {
          const remainingNumber = phoneNumber.substring(code.length);
          return `${code}__${remainingNumber}`;
        }
      }
      return phoneNumber;
    },

    async updateUserData(field, value, id) {
      let data = {
        externalId: id,
        fieldName: field,
        fieldValue: value,
      };

      if (field === 'phone') {
        data.fieldValue = this.formatPhoneForAPI(value);
      }

      try {
        this.$vToastify.removeToast();
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postUpdateUserProfile`, data);
        this.$vToastify.success('Updated Successfully!');
        this.detailDialogVisible = false;
        
        const updateData = { [field]: field === 'phone' ? data.fieldValue : value };
        this.updateList(id, updateData);
      } catch (err) {
        console.error('Error updating user data:', err);
        // Reset phone editing on error
        if (field === 'phone') {
          this.cancelPhoneEditing();
        }
      }
    },

    formatPhoneForAPI(phoneNumber) {
      if (!phoneNumber) return '';
      
      if (phoneNumber.includes('__')) {
        return phoneNumber;
      }
      
      if (phoneNumber.startsWith('+')) {
        return this.addPhoneSeparator(phoneNumber);
      }
      
      // If we can't determine the format, return as is
      return phoneNumber;
    },


    performSearch() {
      this.debouncedSearch()
    },
    debouncedSearch: debounce(function () {
      this.users.page = 1
      this.page = 1
      this.getAllUsers(this.searchOption)
    }, 900),
    //---------------GET ALL USERS------------------
    async getAllUsers(searchText, sortParam = this.currentSortParam) {
      this.isLoading = true
      const pageSize = this.pageSize;
      const page = this.users.page;
      const payLoad = {
        search: searchText
      }
      const queryParams = new URLSearchParams({
        records: pageSize.toString(),
        page: page.toString(),
        sort: sortParam
      })
      const url = `${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getAllUsers?${queryParams.toString()}`
      try {
        const res = await this.$axios.$post(url, payLoad)
        this.users = res
      } catch (err) {}
      finally{
        this.isLoading = false
      }
    },
    checkMobileStatus() {
      this.isMobile = window.innerWidth < 600
    },
    handleRoleChange() {
      this.isTextToggled = true;
      this.isSelectActive = true;
    },
    handleClickOnRoleSave() {
      if (!this.isTextToggled) {
        this.isTextToggled = true;
        this.isSelectActive = true;
      } else {
        const refButton = 'role-edit';
        const refInput = 'role-input';
        const field = 'role';
        const value = this.editingUserData.role;
        const id = this.editingUserData.id;
        this.handleClickOnRoleButton(refButton, refInput, field, value, id);
        this.isTextToggled = false;
        this.isSelectActive = false;
      }
  },

    resetText() {
      this.isTextToggled = !this.isTextToggled
    },
    //--------------DELETE CONFIRMATION----------------
    async confirmDelete(id) {
      this.deleteConfirmation = false
      this.isDelete = true
      await this.removeUserById(id)
    },
    //-------------DELETE RECORD SELECTION--------------
    setDeleteData(row) {
      this.deleteData = row.id
      this.deleteConfirmation = true
    },
    //--------------DELETE USER----------------
    async removeUserById(id) {
      if (!this.isDelete) {
        return
      }
      try {
          this.$vToastify.removeToast()
          const res = await this.$axios.$delete(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/${id}`)
          if (res.message == "User was deleted successfully.") {
              this.$vToastify.success('User deleted successfully.')
              const index = this.users.users.findIndex(user => user.id === id);
              if (index !== -1) {
                this.users.users.splice(index, 1);
              }
          }
          } catch (err) {
          } finally {
              this.deleteConfirmation = false
      }
    },
    // async openDetailDialog(row) {
    //   const payload = row.id
    //   try {
    //     const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getUserById/${payload}`)
    //     res.id = row.id
    //     this.editingUserData = res

    //     this.detailDialogVisible = true
    //   } catch (err) {}
    // },

    handleInput(fieldName) {
      this.$refs.editingUserData.validateField(fieldName)
    },
    handleCommand(value) {
      this.selectedDropDownValue = value
    },

    handleFocusOnInput(name) {
      this.$refs[name].innerText = 'Save'
    },
    handleBlurOnInput(name) {
      this.previousButtonIdName = name
    },
    resetAllButtonTexts() {
      const buttonRefs = ['firstname-edit', 'lastname-edit', 'username-edit', 'email-edit', 'password-edit'];
      buttonRefs.forEach(refName => {
        if (this.$refs[refName]) {
          this.$refs[refName].innerText = 'Edit';
        }
      });
      this.isTextToggled = false;
      this.isSelectActive = false;
      if (this.$refs.editingUserData) {
        this.$refs.editingUserData.clearValidate();
      }
    },
    submitForm() {
      this.$refs.editingUserData.validate((valid) => {
        if (valid) {
        }
        // else {
        //   this.dialogVisible = false;
        // }
      })
    },
    //------------------TOGGLE DIV COLLAPSE--------------------
    toggleCourseCollapse(courseId) {
      const index = this.expandedCourses.indexOf(courseId)
      if (index === -1) {
        this.expandedCourses.push(courseId)
      } else {
        this.expandedCourses.splice(index, 1)
      }
    },
    //------------------UPDATE USER COURSE--------------------
    async updateCourse(course) {
      course.active = !course.active
      const coursePermissions = this.allPermissions.map((c) => ({
        courseId: c.id,
        active: c.active,
      }))

      const payload = {
        externalId: this.selectedUser,
        coursePermissions,
      }

      try {
        this.$vToastify.removeToast()
        const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postUserCoursePermissions`, payload)
        if (response.message === 'User course permissions were successfully updated.') {
          this.$vToastify.success('Course Status Updated!')
        }
      } catch (error) {
        course.active = !course.active
      }
    },
    //------------------UPDATE USER PERMISSIONS--------------------
    async openPermissionsDialog(row) {
      this.selectedPermissions = { externalId: null, permissions: [] }
      this.allPermissions = []
      this.selectedCourses = []
      let Payload = row.id
      this.selectedUser = row.id
      this.dialogTitle = row.username
      this.permissionDialogVisible = true
      try {
        const res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getAllUserPermissions/${Payload}`)
        this.allPermissions = res

        // add courseId to each permission
        this.correspondingPermissions = res.map(course => ({
          id: course.id,
          courseName: course.courseName,
          active: course.active,
          roles: course.roles.map(role => ({
            name: role.name,
            permissions: role.permissions.map(permission => ({
              id: permission.id,
              active: permission.active,
              name: permission.name,
              courseId: course.id,
              courseActive: permission.courseActive,
            })),
          })),
        }))
        // Push all courses to selectedCourses
        this.selectedCourses = res.map((course) => ({
          ...course,
          expanded: false,
        }))
      } catch (err) {}
    },
    areAllPermissionsActive(role, courseId) {
      const course = this.correspondingPermissions.find(c => c.id === courseId);
      if (!course) return false;
      const roleInCourse = course.roles.find(r => r.name === role.name);
      if (!roleInCourse) return false;
      // Check if all permissions in the role are active
      return roleInCourse.permissions.every(permission => permission.active);
    },
    async updatePermissions() {

      const allPermissions = this.correspondingPermissions.map((course) => {
        const perms = course.roles.map((role) => {
          return role.permissions.map((permission) => ({
            permission_id: permission.id,
            active: permission.active,
            courseId: course.id,
          }))
        })
        return {
          externalId: this.selectedUser,
          permissions: perms.flat(),
        }
      });

      const perms = allPermissions.flatMap((course) => course.permissions.map((permission) => ({
        permission_id: permission.permission_id,
        active: permission.active,
        courseId: permission.courseId,
      })))
      const payload = {externalId: this.selectedUser, permissions: perms};
      try {
        this.$vToastify.removeToast()
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postUpdateUserPermissions`, payload)
        if (res.message === 'Successfully updated user permissions .') {
          this.$vToastify.success('Permissions Updated Successfully!')
        }
      } catch (err) {}
      this.permissionDialogVisible = false
      this.expandedCourses = []
    },
    //------------------HANDLE PERMISSIONS SELECT/DE-SELECT--------------------
    // selectCourse(course) {
    //   const existingCourse = this.selectedCourses.find((selectedCourse) => selectedCourse.courseName === course.courseName)
    //   if (!existingCourse) {
    //     this.selectedCourses.push({ ...course })
    //   } else {
    //     this.selectedCourses = this.selectedCourses.filter((selectedCourse) => selectedCourse.courseName !== course.courseName)
    //   }
    //   this.selectDivs = this.selectedCourses.length > 0
    // },

    togglePermissionSelection(roleName, permissionId, permissionActive, courseId, $event) {
      /*
      const permissionIndex = this.selectedPermissions.permissions.findIndex((p) => p.permission_id === permission.id && p.courseId === courseId)
      permission.active = !permission.active;
      this.selectedPermissions.externalId = this.selectedUser;
      if (permissionIndex === -1) {
        this.selectedPermissions.permissions.push({ permission_id: permission.id, active: permission.active, courseId: courseId });
      } else {
        // this will undo the previous selection
        this.selectedPermissions.permissions[permissionIndex] = { permission_id: permission.id, active: permission.active, courseId: courseId }
      }
      */

      const permissions = this.correspondingPermissions;
      permissions.forEach(course => {
        if (course.id === courseId) {
          course.roles.forEach(role => {
            if (role.name === roleName) {
              role.permissions.forEach(permission => {
                if (permission.id === permissionId) {
                  permission.active = !permission.active;
                }
              });
            }
          });
        }
      });
      this.correspondingPermissions = permissions; // force re-render

    },

    toggleRolePermissions(role, $event, courseId) {
      const roleName = role.name

      if ($event.target.checked) {
        // Reset all permissions to true
        const permissions = this.correspondingPermissions;
        permissions.forEach(course => {
          if (course.id === courseId) {
            course.roles.forEach(role => {
              if (role.name === roleName) {
                role.permissions.forEach(permission => {
                  if (permission.courseActive) {
                    permission.active = true;
                  }
                });
              }
            });
          }
        });
        this.correspondingPermissions = permissions; // force re-render
      } else {
        /*
        this.correspondingPermissions = this.correspondingPermissions.find(c => c.id === courseId).roles.map((correspondingRole) => {
          if (correspondingRole.name === roleName) {
            correspondingRole.permissions.forEach((p) => {
            p.active = false;
            // Manually update the class when permission is turned off
            this.updatePermissionClass(p, correspondingRole);
          })
          return correspondingRole
          }
          return correspondingRole
        })
        */
        // set all permissions to false
        const permissions = this.correspondingPermissions;
        permissions.forEach(course => {
          if (course.id === courseId) {
            course.roles.forEach(role => {
              if (role.name === roleName) {
                role.permissions.forEach(permission => {
                  permission.active = false;
                });
              }
            });
          }
        });
        this.correspondingPermissions = permissions; // force re-render
      }
      const payload = {
        externalId: this.selectedUser,
        permissions: this.correspondingPermissions.find(c => c.id === courseId).roles
          .flatMap((correspondingRole) =>
            correspondingRole.permissions.map((p) => ({
              permission_id: p.id,
              active: p.active,
              courseId: p.courseId,
            }))
          ),
      }
      this.switchPayload = payload
    },
    updatePermissionClass(permission, role) {
      const permissionButton = document.getElementById(`permission-${role.name}-${permission.id}`);
      if (permissionButton) {
        permissionButton.classList.remove('selected-course');
      }
    },
    togglePermissionTick(roleName, permissionId, permissionActive, $event){
      return permissionActive;
    },
    isPermissionActiveInCorresponding(roleName, permissionId, permissionActive, courseId, $event) {
      // called when we check the toggle for the role
      const correspondingRole = this.correspondingPermissions.find((c) => c.id === courseId).roles.find((r) => r.name === roleName)
      return correspondingRole ? correspondingRole.permissions.some((p) => p.id === permissionId && p.active) : false
      return permissionActive;
      const inActive = permissionActive;
      this.correspondingPermissions.find(c => c.id === courseId).roles.forEach((correspondingRole) => {
        if (correspondingRole.name === roleName) {
          correspondingRole.permissions.forEach((p) => {
            if (p.id === permissionId) {
              //p.active = $event.target.checked;
              // Manually update the class when permission is turned on
              //this.updatePermissionClass(p, correspondingRole);
            }
          })
        }
      })
      //return permissionActive;
      //const correspondingRole = this.correspondingPermissions.find((r) => r.name === roleName)
      //return correspondingRole ? correspondingRole.permissions.some((p) => p.id === permissionId && p.active) : false
    },
    async handleClickOnRoleButton(refButton, refInput, field, value, id) {
      // alert('handleClickOnRoleButton')
      if (refButton && refInput) {
        await this.updateUserData(field, value, id)
      }

    },

  async handleClickOnButton(refButton, refInput, field, value, id) {
    const isBoolean = this.previousButtonIdName == refButton
    if (this.$refs[refButton].innerText == 'Save') {
      this.$refs[refButton].innerText = 'Edit'
      if (field === 'password' && (!value || value.trim() === '')) {
        this.$vToastify.error('Password cannot be empty')
        this.previousButtonIdName = false
        return
      }
      await this.updateUserData(field, value, id)
    } else if (this.$refs[refButton].innerText == 'Edit' && !isBoolean) {
      this.$refs[refButton].innerText = 'Save'
      if (refButton != 'role-edit' && refButton != 'password-edit') {  // Add password-edit here
        this.$refs[refInput].focus()
      }
    }
    if (this.$refs[refButton].innerText == 'Edit' && isBoolean) {
      await this.updateUserData(field, value, id)
    }
    this.previousButtonIdName = false
  },
    initialTableData() {
      const initialData = this.allUsers.slice(0, this.pageSize)
      return
    },
    //------------------UPDATE USER DATA--------------------
    // async updateUserData(field, value, id) {
    //   let data = {
    //     externalId: id,
    //     fieldName: field,
    //     fieldValue: value,
    //   }
    //   console.log('updateUserData', data);
    //   try {
    //     this.$vToastify.removeToast()
    //     const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postUpdateUserProfile`, data)
    //     this.$vToastify.success('Updated Successfully!')
    //     this.detailDialogVisible = false
    //     this.updateList(id, { [field]: value })
    //   } catch (err) {}
    // },
    updateList(id, updatedData) {
      const userIndex = this.users.users.findIndex((user) => user.id === id)
      if (userIndex !== -1) {
        this.$set(this.users.users, userIndex, { ...this.users.users[userIndex], ...updatedData })
      }
    },
    //------------------GET ALL ROLES--------------------
    async getAllRoles() {
      try {
        this.allRoles = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getAllRoles`)
      } catch (err) {}
    },

    handleSortChange(obj) {
      const prop = obj.prop
      const order = obj.order === 'ascending' ? 'asc' : 'desc'
      this.isRotateClassApply = obj.order == 'ascending' ? obj.prop : ''
      let modifiedProp = prop
      if (prop === 'role.name') {
        modifiedProp = 'role'
      }
      const sortParam = `${modifiedProp}+${order}`
      this.currentSortParam = sortParam
      this.getAllUsers('', sortParam)
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleCurrentChange(val) {
      this.page = val
      this.getAllUsers('')
    },
    // -----------------------TABLE SIZE AND PAGES HANDLER----------------------
    handleSizeChange(val) {
      this.pageSize = val
      this.currentPage = 1
      this.pagintionDropdown()
      this.getAllUsers('')
    },
    //--------------PAGINATION DROPDOWN------------------
    pagintionDropdown() {
      this.$nextTick(() => {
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
    // setTotalSize(arrayData) {
    //   this.totalSize = arrayData ? arrayData.length : 0
    // },
    //----------PAGINATE TABLE DATA--------------------
    tableData() {
      let count = this.page * this.pageSize
      let from = count - this.pageSize
      if (this.pageSize > 10) {
        return this.allUsers.slice(0, this.pageSize)
      } else if (count > 10) {
        return this.allUsers.slice(from, count)
      } else if (count <= 10) {
        return this.allUsers.slice(0, count)
      }
    },

    validateUsername(rule, value, callback) {
    if (!value) {
      callback(new Error('Username is required'));
    } else if (value.length < 3) {
      callback(new Error('Username must be at least 3 characters'));
    } else if (value.length > 20) {
      callback(new Error('Username must be less than 20 characters'));
    } else {
      callback();
    }
  },

  validatePhoneNumber(rule, value, callback) {
    // This can be simple since PhoneValidator handles the real validation
    if (!value) {
      callback(new Error('Phone number is required'));
    } else {
      callback();
    }
  },

  validatePassword(rule, value, callback) {
    if (!value) {
      callback(new Error('Password is required'));
    } else if (value.length < 6) {
      callback(new Error('Password must be at least 6 characters'));
    } else if (value.length > 20) {
      callback(new Error('Password must be less than 20 characters'));
    } else {
      callback();
    }
  },

    phoneEditButtonText() {
      return this.isPhoneEditMode ? 'Save' : 'Edit';
    },

    sortedDialCodes() {
      return this.countryData.map(country => country.dialCode)
        .sort((a, b) => b.length - a.length);
    }
  },

}
</script>
<style scoped>
::v-deep .el-table .cell {
  text-decoration: none !important;
  text-transform:none !important;
}
.delete-icon-user {
  margin-left: 80px;
  padding-bottom: 5px;
  cursor: pointer;
}
.fixed-column-history .btn {
  background-color: transparent !important;
}
::v-deep .el-table__fixed {
  margin-bottom: 0px !important;
}
::v-deep .el-pager li.active {
  background: #4a4a4a;
  border-radius: 4px;
}

::v-deep .el-pagination .el-select .el-input {
  width: 64px;
}
.selected-course {
  background-color: #89bf40 !important;
}
.disabled-permission {
  color: #4a4a4a !important;
}

.margin-left-arrow {
  margin-left: auto !important;
}

.rotate-arrow-accending {
  transform: rotate(0deg);
}

.rotate-arrow-decending {
  transform: rotate(180deg);
}

.foothills {
  transform: rotate(-180deg);
  transition: ease-in-out 0.1s !important;
}

.foothills-title > img {
  width: 20px !important;
  cursor: pointer !important;
}

::v-deep .swith-dialog .el-switch__core {
  margin-bottom: 7px;
  height: 18px;
}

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

.switch input:checked + .slider {
  background-color: #89bf40;
}

.switch input:checked + .slider:before {
  -webkit-transform: translateX(26px) !important;
  -ms-transform: translateX(26px) !important;
  transform: translateX(26px) !important;
}

.switch .slider:before {
  position: absolute;
  content: '';
  height: 24px;
  width: 24px;
  left: 0px;
  bottom: 6px;
  background-color: #fff;
  transition: 0.4s;
}

.switch .slider.round {
  border-radius: 34px;
  width: auto !important;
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

/* Country Selector */

::v-deep .vue-country-select .current {
  height: 38px !important;
  background-color: #3f3e3e !important;
}

::v-deep .vue-country-select .current:focus {
  box-shadow: none !important;
}

::v-deep .vue-country-select .dropdown:hover {
  background-color: #3f3e3e !important;
}
::v-deep .vue-country-select .dropdown {
  background-color: #3f3e3e !important;
  border-radius: 4px 0px 0px 4px !important;
}
::v-deep .vue-country-select {
  height: 38px !important;
  border: none !important;
  background-color: #4a4a4a !important;
  margin-right: 1px !important;
  border-radius: 4px 0px 0px 4px !important;
}

::v-deep .vue-country-select .dropdown.open {
  background: #3f3e3e !important;
}

::v-deep .vue-country-select .dropdown-list {
  background-color: #353535 !important;
  width: auto !important;
  border: none !important;
}

::v-deep .vue-country-select .dropdown-item .highlighted {
  background-color: green !important;
}

::v-deep .vue-country-select .country-code {
  color: #ffff;
  font-family: Roboto;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  /* display: flex; */
  width: max-content;
}

::v-deep .vue-country-select .dropdown-arrow {
  padding-left: 5px !important;
}

::v-deep .vue-country-select:focus-within {
  box-shadow: none !important;
}

::v-deep .vue-country-select .dropdown-item.highlighted {
  background-color: #3f3e3e !important;
}

::v-deep .input-active .el-input input {
  width: 100% !important;
  background: #4a4a4a !important;
}

::v-deep .select-active .el-input input {
  border: 1px solid #89bf40 !important;
}

:deep(.el-table--enable-row-transition .el-table__body td.el-table__cell:first-child .cell) {
  text-overflow: ellipsis;
  overflow: hidden;
  width: 255px;
  height: auto;
  white-space: nowrap;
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
    color: #fff;
}

.goaltime-delete {
    background: #353535 !important;
    border-radius: 4px !important;
    border: none !important;
    padding: 10px 4px !important;
}

.goaltime-delete  {
    font-family: "Roboto";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    /* line-height: 140%; */
    text-align: center;
    color: #ffffff;
    padding: 10px 20px !important;
    display: flex;
    align-items: center;
    align-content: center;
}
.goaltime-delete > span > img {
    padding-right: 10px;
}

.goaltime-delete > span {
  display: flex;
}


.goaltime-cancel {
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

.table-title {
  color: #fff;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 700;
  margin: 0px 10px !important;
  padding: 10px 5px;
  border-bottom: 0.5px solid #4A4A4A;
}


/* Vertical Scrollbar */
::v-deep .el-table--scrollable-y .el-table__body-wrapper::-webkit-scrollbar {
  width: 8px !important;
  /* height: 3px !important; */
}

/* Move only tbody View cell (not header cell) so that horizontal scrollbar could be seen */
::v-deep .el-table .el-table__row td:last-child {
    right: 8px;
}

@media screen and (max-width: 991px) and (min-width: 350px) {

  :deep .delete-dialog .el-dialog {
    width: 80% !important;
}
::v-deep .el-table__fixed {
  margin-bottom: 10px !important;
}

}
@media screen and (max-width: 1480px) and (min-width: 992px) {

::v-deep .el-table__fixed {
margin-bottom: 10px !important;
}

}
</style>
