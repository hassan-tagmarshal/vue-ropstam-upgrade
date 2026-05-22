<template>
  <div class="add-user-block">
    <!-- Details Dialog Box Start -->
    <el-dialog title="Basic Info" :visible.sync="dialogVisible" @close="closeDialogue" width="40%" class="detail-dialog-box detail-dialog-box-add usermanagement-table">
      <el-form ref="formData" :model="formData" :rules="formRules" label-width="120px" class="demo-ruleForm" autocomplete="off">
        <div class="user-details-border m-2">
          <el-row :gutter="10" class="align-conditions border-condition">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name your-class">First Name</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="name" class="w-100 user-fix">
                  <el-input type="text" minlength="5" maxlength="20" placeholder="Enter Firstname" v-model="formData.name" class="user-edit-input w-100" ref="firstname-input"> </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit"> </el-col>
          </el-row>

          <el-row :gutter="10" class="align-conditions border-condition">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Last Name</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="surname" class="w-100 user-fix">
                  <el-input type="text" minlength="5" maxlength="20" v-model="formData.surname" placeholder="Enter Lastname" class="user-edit-input w-100" ref="lastname-input"> </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit"> </el-col>
          </el-row>
          <el-row :gutter="10" class="align-conditions border-condition-name">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Role</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item class="w-100 mb-0 user-fix" prop="role">
                  <el-select v-model="formData.role" placeholder="Select Role" class="input-active w-100" @click.native="toggleText" @visible-change="resetText" :class="{ 'select-active': isSelectActive }">
                    <el-option v-for="item in allRoles" :value="item.name">{{ item.name }}</el-option>
                  </el-select>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit"> </el-col>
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
                  <el-input type="email" ref="email-input" placeholder="Enter Email" v-model="formData.email" class="user-edit-input w-100"> </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit"> </el-col>
          </el-row>
          <el-row :gutter="10" class="align-conditions border-condition-name">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Phone</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <PhoneValidator 
                  @validation-changed="handleValidation" 
                  :edit-mode="true"
                  :initial-phone="formData.phone"
                  ref="phoneValidator"
                />
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit"> </el-col>
          </el-row>
        </div>

        <p class="user-title-box">System Info</p>
        <div class="user-details-border m-2">
          <el-row :gutter="10" class="align-conditions border-condition">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Username</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="username" class="w-100 user-fix">
                  <el-input type="text" minlength="5" maxlength="40" v-model="formData.username" ref="username-input" placeholder="Enter Username" class="user-edit-input w-100"> </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit"> </el-col>
          </el-row>

          <el-row :gutter="10" class="align-conditions border-condition-name">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Password</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="password" class="w-100 user-fix">
                  <el-input type="password" minlength="5" maxlength="20" placeholder="Enter Password" ref="password-input" v-model="formData.password" class="user-edit-input w-100"> </el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit"> </el-col>
          </el-row>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @type="primary" @click=";(dialogVisible = true), addUser($event), submitForm()" class="user-add-dialogue">
          <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
          Add User
        </el-button>
      </span>
    </el-dialog>
    <!-- Details Dialog Box End -->
    <!-- Duplicate User Dialog Box Start -->
    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showDuplicateUserDialog" width="20%">
      <span class="delete-text">This username or email address already exists. Please use another.</span>
      <span slot="footer" class="dialog-footer">
        <span class="me-4 goaltime-cancel" @click="closeDuplicateUserDialog">Cancel</span>
      </span>
    </el-dialog>
    <!-- Duplicate User Dialog Box End -->
  </div>
</template>

<script>
/* Import the CSS file using the import statement */
import '@/assests/css/usermanagement.css'
import PhoneValidator from './PhoneValidator.vue'

export default {
  components: {
    PhoneValidator,
  },
  data() {
    return {
      allRoles: '',
      isTextToggled: false,
      selectedDropDownValue: 'Select Role',
      dropDownWidth: 100,
      showDuplicateUserDialog: false,
      previousFormData: {},
      formData: {
        name: '',
        surname: '',
        username: '',
        email: '',
        phone: '',
        role: null,
        password: '',
      },

      formRules: {
        name: [
          { required: true, message: 'Please Enter Your First Name', trigger: ['blur', 'input'] },
          { min: 1, max: 20, message: 'Length should be minimum to 20', trigger: ['blur', 'input'] },
        ],

        surname: [
          { required: true, message: 'Please Enter Your Last Name', trigger: ['blur', 'input'] },
          { min: 1, max: 20, message: 'Length should be minimum to 20', trigger: ['blur', 'input'] },
        ],

        username: [
          { required: true, message: 'Please Enter Your User Name', trigger: ['blur', 'input'] },
          { validator: this.validateUsername, trigger: ['blur', 'input'] },
        ],

        email: [
          { required: true, message: 'Please Enter Your Email', trigger: ['blur', 'input'] },
          { type: 'email', message: 'Please enter a valid email address', trigger: [['blur', 'input'], 'change'] },
        ],

        // phone: [
        //   { required: true, message: 'Please Enter Your Phone Number', trigger: ['blur', 'input'] },
        //   { validator: this.validatePhoneNumber, trigger: ['blur', 'input'] },
        // ],

        password: [
          { required: true, message: 'Please Enter Password', trigger: ['blur', 'input'] },
          { validator: this.validatePassword, trigger: ['blur', 'input'] },
        ],
        role: [{ required: true, message: 'Select The Role', trigger: ['blur', 'input'] }],
      },
    }
  },

  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
  },
  mounted() {
    this.getAllRoles()
  },

  computed: {
    currentText: function () {
      return this.texts[this.currentTextIndex]
    },

    displayText() {
      if (this.formData.role === null) {
        return 'Save'
      }

      const selected = this.allRoles[this.formData.role]
      return selected ? selected.text : 'Edit'
    },
  },
  methods: {
    handleValidation(validationData) {
      this.formData.phone = validationData;
    },

    toggleText() {
      this.isTextToggled = !this.isTextToggled
      this.isSelectActive = !this.isSelectActive
    },

    resetText() {
      this.isTextToggled = !this.isTextToggled
    },

    //------------------ADD USER--------------------
    // async addUser(event) {
    //   event.preventDefault()
    //   const selectedRoleName = this.formData.role
    //   const selectedRole = this.allRoles.find((role) => role.name === selectedRoleName)
    //   if (selectedRole) {
    //     this.formData.role = selectedRole.id
        
    //   }
    //   let data = this.formData
    //   try {
    //     this.$vToastify.removeToast()
    //     const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postAddNewUser`, data)
    //     this.formData.role = { id: selectedRole.id, name: selectedRole.name }
    //     if (response.message === 'User name or email already exist.') {
    //       this.duplicateUserDialog()
    //     } else {
    //       const newUser = { ...this.formData }
    //       this.$emit('userAdded', newUser)
    //       this.resetData()
    //       this.closeDialogue()
    //       this.$vToastify.success('User Added Successfully!')
    //     }
    //   } catch (err) {}
    // },
    async addUser(event) {
      event.preventDefault();
      const selectedRoleName = this.formData.role;
      let data = { ...this.formData };
      
      const selectedRole = this.allRoles.find((role) => role.name === selectedRoleName);
      if (selectedRole) {
        data.role = selectedRole.id;
      }

      try {
        this.$vToastify.removeToast();
        const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/postAddNewUser`, data);
        
        if (response.message === 'User name or email already exist.') {
          this.duplicateUserDialog();
        } else {
          const newUser = { ...this.formData };
          // Ensure the emitted user also has the __ format
          newUser.phone = data.phone;
          this.$emit('userAdded', newUser);
          this.resetData();
          this.closeDialogue();
          this.$vToastify.success('User Added Successfully!');
        }
      } catch (err) {
        console.error('Error adding user:', err);
      }
    },

    duplicateUserDialog() {
      this.showDuplicateUserDialog = true
    },
    closeDuplicateUserDialog() {
      this.showDuplicateUserDialog = false
      this.formData = { ...this.previousFormData }
      this.dialogVisible = true
    },

    //------------------GET ALL ROLES--------------------
    async getAllRoles() {
      try {
        this.allRoles = await this.$axios.$get(`${this.$auth.$storage.getLocalStorage('baseUrl')}/user/getAllRoles`)
      } catch (err) {}
    },
    handleInput(fieldName) {
      this.$refs.formData.validateField(fieldName)
    },

    //------------------RESET DATA---------------------
    resetData() {
      // alert('resetData')
      this.previousFormData = { ...this.formData }
      let data = {
        name: '',
        surname: '',
        username: '',
        email: '',
        phone: '',
        role: '',
        password: '',
      }
      this.formData = data
    },
    closeDialogue() {
      this.$emit('close-dialogue')
    },
    calculateWidthForDropDwon(event) {
      this.dropDownWidth = event.target.clientWidth > 50 ? event.target.clientWidth : event.target.parentElement.clientWidth
      this.dropDownWidth += event.target.tagName == 'BUTTON' ? 0 : 35
    },
    handleCommand(value) {
      this.selectedDropDownValue = value
    },

    submitForm() {
      // this.$refs.formData.validate((valid) => {
      //   if (valid) {
      //   }

      //   else {
      //     this.formData = { ...this.previousFormData }
      //   }
      // })
      // Validate phone through the PhoneValidator component
      if (this.$refs.phoneValidator) {
        this.formData.phone = this.$refs.phoneValidator.phoneNumber;
      }

      // Continue with your existing validation logic
      this.$refs.formData.validate((valid) => {
        if (valid) {
          // Form is valid
          return
        } else {
          this.formData = { ...this.previousFormData };
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
    },
  },
}
</script>
<style scoped>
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

::v-deep .delete-dialog .el-dialog__body {
  word-break: keep-all !important;
  color: #ffff;
}
::v-deep .delete-dialog .el-dialog__title {
  color: #ffff;
}
::v-deep .delete-dialog .el-dialog {
  border-radius: 4px;
  background-color: #222222 !important;
  color: #ffff;
}
</style>
