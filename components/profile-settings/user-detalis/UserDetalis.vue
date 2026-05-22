<template>
  <div class="el-dialog-cutome usermanagement-table mt-3">
    <div v-if="loading" class="user-details-loader">
      <WhiteLoaderIcon />
    </div>
    <el-form :model="userData" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm">
      <p class="user-title-box">Basic Info</p>
      <div class="user-details-border m-2">
        <el-row :gutter="10" class="align-conditions border-condition">
          <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="8" class="flex-item-input">
            <div class="grid-content bg-purple user-name">First Name</div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="14">
            <div class="grid-content bg-purple-light">
              <el-form-item prop="firstname" class="w-100 user-fix">
                <el-input
                  type="text"
                  minlength="5"
                  maxlength="80"
                  placeholder="Enter Firstname"
                  v-model="userData.firstname"
                  class="user-edit-input w-100"
                  @focus="handleFocusOnInput('firstname-edit')"
                  @blur="handleBlurOnInput('firstname-edit')"
                  ref="firstname-input">
                </el-input>
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="2" class="flex-item-input-edit">
            <div class="grid-content bg-purple edit-table" ref="firstname-edit" @click.stop="handleClickOnButton('firstname-edit', 'firstname-input', 'name', userData.firstname)">Edit </div>
          </el-col>
        </el-row>

        <el-row :gutter="10" class="align-conditions border-condition">
          <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="8" class="flex-item-input">
            <div class="grid-content bg-purple user-name">Last Name</div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="14">
            <div class="grid-content bg-purple-light">
              <el-form-item prop="lastname" class="w-100 user-fix">
                <el-input
                  type="text"
                  minlength="5"
                  maxlength="80"
                  v-model="userData.lastname"
                  placeholder="Enter Lastname"
                  class="user-edit-input w-100"
                  @focus="handleFocusOnInput('lastname-edit')"
                  @blur="handleBlurOnInput('lastname-edit')"
                  ref="lastname-input">
                </el-input>
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="2" class="flex-item-input-edit">
            <div class="grid-content bg-purple edit-table" ref="lastname-edit" @click.stop="handleClickOnButton('lastname-edit', 'lastname-input', 'surname', userData.lastname)">Edit </div>
          </el-col>
        </el-row>

        <el-row :gutter="10" class="align-conditions border-condition-name">
          <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="8" class="flex-item-input">
            <div class="grid-content bg-purple user-name">Username</div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="14">
            <div class="grid-content bg-purple-light">
              <el-form-item prop="username" class="w-100 user-fix">
                <el-input
                  type="text"
                  minlength="5"
                  maxlength="80"
                  v-model="userData.username"
                  @focus="handleFocusOnInput('username-edit')"
                  @blur="handleBlurOnInput('username-edit')"
                  ref="username-input"
                  placeholder="Enter Username"
                  class="user-edit-input w-100">
                </el-input>
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="2" class="flex-item-input-edit">
            <div class="grid-content bg-purple edit-table" ref="username-edit" @click.stop="handleClickOnButton('username-edit', 'username-input', 'username', userData.username)">Edit </div>
          </el-col>
        </el-row>
      </div>

      <p class="user-title-box">Contact Info</p>
      <div class="user-details-border m-2">
        <el-row :gutter="10" class="align-conditions border-condition">
          <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="8" class="flex-item-input">
            <div class="grid-content bg-purple user-name">Email</div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="14">
            <div class="grid-content bg-purple-light">
              <el-form-item prop="email" class="w-100 user-fix">
                <el-input type="email" v-model="userData.email" @focus="handleFocusOnInput('email-edit')" @blur="handleBlurOnInput('email-edit')" ref="email-input" minlength="5" maxlength="120" placeholder="Enter Email" class="user-edit-input w-100">
                </el-input>
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="2" class="flex-item-input-edit">
            <div class="grid-content bg-purple edit-table" ref="email-edit" @click.stop="handleClickOnButton('email-edit', 'email-input', 'email', userData.email)">Edit</div>
          </el-col>
        </el-row>

        <el-row :gutter="10" class="align-conditions border-condition-name">
          <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="8" class="flex-item-input">
            <div class="grid-content bg-purple user-name">Phone</div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="14">
            <div class="grid-content bg-purple-light">
              <el-form-item prop="phone" class="w-100 user-fix">
                <PhoneValidator 
                  @validation-changed="handleValidation" 
                  @focus="handleFocusOnInput('phone-edit')"
                  @blur="handleBlurOnInput('phone-edit')"
                  :edit-mode="true"
                  :initial-phone="userData.phone"
                  ref="phoneValidator"
                />
                <!-- <div class="d-flex">

                  <el-input
                    type="text"
                    @input="handleInput"
                    maxlength="10"
                    placeholder="e.g. xxx-xxxx-xxx"
                    @focus="handleFocusOnInput('phone-edit')"
                    @blur="handleBlurOnInput('phone-edit')"
                    ref="phone-input"
                    v-model="userData.phone"
                    class="user-edit-input-number phone-number-input w-100">
                  </el-input>
                </div> -->
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="2" class="flex-item-input-edit">
            <div class="grid-content bg-purple edit-table" ref="phone-edit" @click.stop="handleClickOnButton('phone-edit', 'phoneValidator', 'phone', userData.phone)">Edit</div>
          </el-col>
        </el-row>
      </div>

      <p class="user-title-box">System Info</p>
      <div class="user-details-border m-2">
        <el-row :gutter="10" class="align-conditions border-condition pb-1">
          <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="8" class="flex-item-input">
            <div class="grid-content bg-purple user-name">Role</div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="14">
            <div class="grid-content bg-purple-light">
              <el-form-item>
                <el-select v-model="userData.role" placeholder="Admin" @click.native="toggleText" ref="role-input" :class="{ 'select-active': isSelectActive }">
                  <el-option v-for="item in allRoles" :key="item.name" :value="item.name">{{ item.name }}</el-option>
                </el-select>
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="2" class="flex-item-input-edit">
            <div class="grid-content bg-purple edit-table" v-if="isTextToggled" @click.stop="toggleText(), updateUserData('role', userData.role)" :style="isTextToggled ? toggleTextStyle : {}">Save</div>
            <div class="grid-content bg-purple edit-table" v-else @click="toggleText" :style="isTextToggled ? toggleTextStyle : {}">Edit</div>
          </el-col>
        </el-row>

        <el-row :gutter="10" class="align-conditions password-field border-condition-name">
          <el-col :xs="24" :sm="24" :md="6" :lg="6" :xl="8" class="flex-item-input">
            <div class="grid-content bg-purple user-name">Password</div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="15" :lg="15" :xl="14">
            <div class="grid-content bg-purple-light">
              <el-form-item class="w-100 user-fix">
                <el-input
                  type="password"
                  minlength="5"
                  maxlength="80"
                  placeholder="Enter Password"
                  @focus="handleFocusOnInput('password-edit')"
                  @blur="handleBlurOnInput('password-edit')"
                  ref="password-input"
                  v-model="userData.password"
                  class="user-edit-input w-100">
                </el-input>
              </el-form-item>
            </div>
          </el-col>
          <el-col :xs="24" :sm="24" :md="3" :lg="3" :xl="2" class="flex-item-input-edit">
            <div class="grid-content bg-purple edit-table" ref="password-edit" @click.stop="handleClickOnButton('password-edit', 'password-input', 'password', userData.password)">Edit </div>
          </el-col>
        </el-row>
      </div>
    </el-form>
  </div>
</template>
<script>
import '../../../assests/css/usermanagement.css';
import PhoneValidator from '@/components/user-management/PhoneValidator.vue';
import WhiteLoaderIcon from "~/components/svgs/WhiteLoaderIcon";

export default {
  name: 'UserDetalis',
  components: {
    PhoneValidator,
    WhiteLoaderIcon
  },

  data() {
    return {
      allRoles: '',
      isTextToggled: false,
      userData: {
        firstname: '',
        lastname: '',
        username: '',
        email: '',
        phone: '',
        role: '',
        password: '',
      },
      loading: false,
      contactInformation: [{ email: 'testing@gmail.com', phone: '111222222' }],
      systemInformation: [{ password: '1312313' }],
      previousButtonIdName: '',
      dropDownWidth: 100,
      selectedDropDownValue: 'Admin',
      isDropDownEditing: false,
      showErrorMessage: false,
      showPhoneErrorMessage: false,

      ruleForm: {
        firstName: '',
        lastName: '',
        userName: '',
        email: '',
        number: '',
        password: '',
        region: '',
      },

      rules: {
        firstName: [
          {
            required: true,
            message: 'Please Enter Your First Name',
            trigger: 'blur',
          },
          {
            min: 1,
            max: 20,
            message: 'Length should be minimum to 20',
            trigger: 'blur',
          },
        ],

        lastName: [
          {
            required: false,
            message: 'Please Enter Your Last Name',
            trigger: 'blur',
          },
          {
            min: 1,
            max: 20,
            message: 'Length should be minimum to 20',
            trigger: 'blur',
          },
        ],

        userName: [
          {
            required: true,
            message: 'Are you sure you would like to Edit your Usernames?',
            trigger: 'blur',
          },
          { validator: this.validateUsername, trigger: 'blur' },
        ],

        email: [
          {
            required: true,
            message: 'Please Enter Your Email',
            trigger: 'blur',
          },
          {
            type: 'email',
            message: 'Please enter a valid email address',
            trigger: ['blur', 'change'],
          },
          // Add more validation rules for the email if needed
        ],

        number: [
          {
            required: true,
            message: 'Please Enter Your Phone Number',
            trigger: 'blur',
          },
          { validator: this.validatePhoneNumber, trigger: 'blur' },
        ],

        password: [
          { required: false, message: 'Are you sure you would like to Edit your Usernames?', trigger: 'blur' },
          { validator: this.validatePassword, trigger: 'blur' },
        ],
        region: [
          {
            required: true,
            message: 'Please select Activity zone',
            trigger: 'change',
          },
        ],
      },
    }
  },
  mounted() {
    document.addEventListener('click', (e) => {
      e.stopPropagation()
      this.previousButtonIdName = ''
    })
    this.getUserData()
    this.getAllRoles()
  },
  computed: {
    editButtonText() {
      return this.isDropDownEditing ? 'Save' : 'Edit'
    },
  },
  methods: {
    //------------------GET USER DATA----------------------
    async getUserData() {
      try {
        this.loading = true;
        let res = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getUserById`)
        this.userData.firstname = res.name
        this.userData.lastname = res.surname
        this.userData.username = res.username
        this.userData.email = res.email
        this.userData.phone = res.phone
        this.userData.role = res.role
        this.userData.password = ''
        this.loading = false;
      } catch (err) {
        this.loading = false;
      }
    },
    //------------------UPDATE USER DATA--------------------
    async updateUserData(field, value) {
      let data = {
        fieldName: field,
        fieldValue: value,
      }
      try {
        const res = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postUpdateUserProfile`, data)
        this.successMsg(field)
      } catch (err) {}
    },
    //---------------SUCCESS TOAST--------------------
    successMsg(field) {
      let fieldName = ''
      if (field == 'name') {
        fieldName = 'First Name'
      } else if (field == 'surname') {
        fieldName = 'Last Name'
      } else if (field == 'username') {
        fieldName = 'User Name'
      } else if (field == 'email') {
        fieldName = 'Email'
      } else if (field == 'phone') {
        fieldName = 'Phone'
      } else if (field == 'role') {
        fieldName = 'Role'
      } else if (field == 'password') {
        fieldName = 'Password'
      }
      this.$vToastify.success(fieldName + ' Edited Successfully!')
    },
    //------------------GET ALL ROLES--------------------
    async getAllRoles() {
      try {
        this.allRoles = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getAllRoles`)
      } catch (err) {}
    },

    toggleText() {
      this.isTextToggled = !this.isTextToggled
      this.isSelectActive = !this.isSelectActive
    },

    resetText() {
      this.isTextToggled = !this.isTextToggled
    },

    handleInput() {
      const regex = /^\d*$/
      if (!regex.test(this.userData.phone)) {
        this.userData.phone = this.userData.phone.replace(/[^\d]/g, '')
      }
    },
    handleValidation(validationData) {
      this.userData.phone = validationData;
    },
    handleCommand(command) {
      this.selectedDropDownValue = command
      this.isDropDownEditing = false
    },
    handleDropDownVisibleChange(visible) {
      if (!visible) {
        this.isDropDownEditing = false
      }
    },
    handleDropDownVisibleChange(visible) {
      if (!visible) {
        this.isDropDownEditing = false
      }
    },

    calculateWidthForDropDwon(event) {
      this.isDropDownEditing = true
      this.dropDownWidth = event.target.clientWidth > 50 ? event.target.clientWidth : event.target.parentElement.clientWidth
      this.dropDownWidth += event.target.tagName == 'BUTTON' ? 0 : 35
    },
    handleFocusOnInput(name) {
      this.$refs[name].innerText = 'Save'
    },
    handleBlurOnInput(name) {
      this.$refs[name].innerText = 'Edit'
      this.previousButtonIdName = name
    },
    //------------------VALIDATIONS---------------------
    validateEmail() {
      const email = this.contactInformation[0].email
      const isValidEmail = this.isValidEmail(email)
      if (!isValidEmail) {
        this.showErrorMessage = !isValidEmail
      }
    },
    //--------------PHONE VALIDATION----------------------
    validatePhoneNumber(rule, value, callback) {
      const phoneRegex = /^\d{10}$/
      if (phoneRegex.test(value)) {
        callback()
      } else {
        callback(new Error('Please enter a valid phone number (e.g. xxx-xxx-xxxx)'))
      }
    },

    //---------------USERNAME VALIDATION------------------
    validateUsername(rule, value, callback) {
      const usernameRegex = /^[a-zA-Z]+$/
      if (usernameRegex.test(value)) {
        callback()
      } else {
        callback(new Error('Username can only contain letters (alphabets).'))
      }
    },

    //------------------PASSWORD VALIDATION---------------------
    validatePassword(rule, value, callback) {
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
      if (passwordRegex.test(value)) {
        callback()
      } else {
        callback(new Error('Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one digit.'))
      }
    },

    // Submission for validation
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
        } else {
          return false
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
    },

    isValidEmail(email) {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
      return emailRegex.test(email)
    },
    validatePhoneNumber() {
      const phone = this.contactInformation[0].phone
      const isValidPhoneNumber = this.isValidPhoneNumber(phone)
      if (!isValidPhoneNumber) {
        this.showPhoneErrorMessage = !isValidPhoneNumber
      }
    },
    isValidPhoneNumber(phone) {
      const phoneRegex = /^[0-9+]+$/
      return phoneRegex.test(phone)
    },
    async handleClickOnButton(refButton, refInput, field, value) {
      const isBoolean = this.previousButtonIdName == refButton
      if (this.$refs[refButton].innerText == 'Save') {
        this.$refs[refButton].innerText = 'Edit'
        if (refButton != 'role-edit') {
          this.$refs[refInput]?.blur()
        } else {
          await this.updateUserData(field, value)
        }
      } else if (this.$refs[refButton].innerText == 'Edit' && !isBoolean) {
        this.$refs[refButton].innerText = 'Save'
        if (refButton != 'role-edit') {
          this.$refs[refInput].focus()
        }
      }
      if (this.$refs[refButton].innerText == 'Edit' && isBoolean) {
        await this.updateUserData(field, value)
      }
      this.previousButtonIdName = false
    },
  },
}
</script>

<style scoped>
::v-deep .el-select {
  width: 100% !important;
}

::v-deep .el-input__inner {
  min-height: 38px !important;
  background: #3f3e3e !important;
}

::v-deep .el-form-item__content {
  margin-left: 0px !important;
}

.error-message {
  color: red;
  font-size: 12px;
  margin-top: 5px;
}

.border_div {
  border-top: 0.5px solid #6d6d6d !important;
  max-width: 485px;
  margin: 11px 0px;
}

.drop_down_height_width {
  width: 100%;
  min-height: 38px;
  outline-color: #3f3e3e;
}

.el-button:hover,
.el-button:focus {
  background-color: #3f3e3e;
}

.el-button--primary {
  background-color: #3f3e3e;
  border-color: #3f3e3e;
}

.el-dropdown-selfdefine span {
  display: flex !important;
  justify-content: space-between !important;
}

.el-button {
  padding: 2px 17px !important;
}

.transformed_icon {
  transform: rotate(90deg);
}

.el-dropdown {
  width: 100%;
}

/* ::v-deep .el-input__inner:hover{
  border-color: #3F3E3E;
}; */

:deep(.el-input__inner:hover) {
  border-color: #3f3e3e;
}

input.el-input__inner {
  border: 1px solid #3f3e3e;
}

.dropdown_width {
  background-color: #3f3e3e;
  border: 0.5px solid #6d6d6d;
}

.el-dropdown-menu__item {
  color: #ffffff !important;
}

.el-dropdown-menu__item:not(.is-disabled):hover {
  background-color: #6d6d6d !important;
}

/* :deep() {
  border-top-color: #3f3e3e !important;
} */

/* :focus-visible {
  outline: unset !important;
} */
.drop_down_height_width:focus {
  border: 1px solid #89bf40;
}

.fixed-column-history .btn {
  background-color: transparent !important;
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

/* Chrome, Safari, Edge, Opera */
::v-deep .usermanagement-table .phone-number-input input::-webkit-outer-spin-button,
::v-deep .usermanagement-table .phone-number-input input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
  margin: 0 !important;
}

/* Firefox */
::v-deep .usermanagement-table .phone-number-input input[type='number'] {
  -moz-appearance: textfield !important;
}

.usermanagement-table .border-condition {
  align-items: center !important;
}

.usermanagement-table .border-condition-name {
  align-items: center !important;
}

::v-deep .select-active .el-input input {
  border: 1px solid #89bf40 !important;
}

.user-details-loader {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  background: black;
  opacity: 0.5;
  width:550px;
  height:100%;
  z-index: 10;
}
/* @media screen and (max-width: 1199px) and (min-width: 992px){ 
.usermanagement-table .border-condition {
    flex-direction: column !important;
}

.usermanagement-table .border-condition-name {
    flex-direction: column !important;
}

} */
</style>
