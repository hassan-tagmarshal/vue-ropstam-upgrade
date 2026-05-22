<template>
  <div class="add-user-block">
    <!-- Details Dialog Box Start -->
    <el-dialog title="Add Caddie" :visible.sync="dialogVisible" @close="closeDialogue" width="40%" class="detail-dialog-box detail-dialog-box-add usermanagement-table">
      <el-form ref="formDataCaddie" :model="formData" :rules="formRules" label-width="120px" class="demo-ruleForm" autocomplete="off">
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
            <!-- <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
                <div class="grid-content bg-purple edit-table" ref="firstname-edit" @click.stop="handleClickOnButton('firstname-edit', 'firstname-input')">Edit</div>
              </el-col> -->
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
            <!-- <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
                <div class="grid-content bg-purple edit-table" ref="lastname-edit" @click.stop="handleClickOnButton('lastname-edit', 'lastname-input')">Edit</div>
              </el-col> -->
          </el-row>
          <el-row :gutter="10" class="align-conditions border-condition-name">
            <el-col :xs="24" :sm="24" :md="24" :lg="6" :xl="8" class="flex-item-input">
              <div class="grid-content bg-purple user-name">Email</div>
            </el-col>
            <el-col :xs="24" :sm="24" :md="24" :lg="15" :xl="14">
              <div class="grid-content bg-purple-light">
                <el-form-item prop="email" class="w-100 user-fix">
                  <el-input type="email" ref="email-input" minlength="5" maxlength="40" placeholder="Enter Email" v-model="formData.email" class="user-edit-input w-100"> </el-input>
                </el-form-item>
              </div>
            </el-col>
            <!-- <el-col :xs="24" :sm="24" :md="24" :lg="3" :xl="2" class="flex-item-input-edit">
                <div class="grid-content bg-purple edit-table" ref="email-edit" @click.stop="handleClickOnButton('email-edit', 'email-input')">Edit</div>
              </el-col> -->
          </el-row>
        </div>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <span class="me-4 goaltime-cancel" @click="cancelClicked">Cancel</span>

        <el-button @type="primary" @click="submitForm()" class="user-add-dialogue">
          <img :src="require('@/assests/icons/add.svg')" alt="Save Icon" class="save-icon" />
          Save Profile & Send Invite
        </el-button>
      </span>
    </el-dialog>
    <!-- Details Dialog Box End -->
    <!-- Duplicate User Dialog Box Start -->
    <el-dialog class="delete-dialog" title="Please Note" :visible.sync="showDuplicateUserDialog" width="20%">
      <span class="delete-text">This Caddie info already exists.</span>
      <span slot="footer" class="dialog-footer">
        <span class="me-4 goaltime-cancel" @click="showDuplicateUserDialog = false">Cancel</span>
      </span>
    </el-dialog>
    <!-- Duplicate User Dialog Box End -->
  </div>
</template>

<script>
/* Import the CSS file using the import statement */
import '@/assests/css/usermanagement.css'

export default {
  data() {
    return {
      allRoles: '',
      isTextToggled: false,
      selectedDropDownValue: 'Select Role',
      dropDownWidth: 100,
      showDuplicateUserDialog: false,
      formData: {
        name: '',
        surname: '',
        email: '',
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

        phone: [
          { required: true, message: 'Please Enter Your Phone Number', trigger: ['blur', 'input'] },
          { validator: this.validatePhoneNumber, trigger: ['blur', 'input'] },
        ],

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
    toggleText() {
      this.isTextToggled = !this.isTextToggled
      this.isSelectActive = !this.isSelectActive
    },

    resetText() {
      this.isTextToggled = !this.isTextToggled
    },
    cancelClicked() {
      this.$emit('cancel-dialog')
    },

    handleInput(fieldName) {
      this.$refs.formDataCaddie.validateField(fieldName)
    },

    //------------------RESET DATA---------------------
    resetData() {
      let data = {
        name: '',
        surname: '',
        email: '',
      }
      this.formData = data
    },
    submitForm() {
      this.$refs.formDataCaddie.validate(async (valid) => {
        if (valid) {
          const payload = {
            name: this.formData.name,
            surname: this.formData.surname,
            email: this.formData.email,
          }
          try {
            this.$vToastify.removeToast()
            const response = await this.$axios.$post(`${this.$auth.$storage.getLocalStorage('baseUrl')}/caddietag`, payload)

            this.$emit('caddieAdded', { ...payload, id: response.id })
            this.$vToastify.success('Caddie Added Successfully!')
            this.resetData()
            this.closeDialogue()
            this.$emit('cancel-dialog')
          } catch (err) {
            const errorMsg = err.response.data
            this.$vToastify.error(errorMsg?.message || 'Failed to add caddie. Please try again later.')
          }
        }
      })
    },
    closeDialogue() {
      this.$emit('cancel-dialog')
    },
    duplicateUserDialog() {
      this.showDuplicateUserDialog = true
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
    },
    // handleFocusOnInput(name) {
    //   this.$refs[name].innerText = 'Save'
    // },
    // handleBlurOnInput(name) {
    //   this.$refs[name].innerText = 'Edit'
    //   this.previousButtonIdName = name
    // },
    // handleClickOnButton(refButton, refInput) {
    //   const isBoolean = this.previousButtonIdName == refButton
    //   if (this.$refs[refButton].innerText == 'Save') {
    //     this.$refs[refButton].innerText = 'Edit'
    //     this.$refs[refInput].blur()
    //   } else if (this.$refs[refButton].innerText == 'Edit' && !isBoolean) {
    //     this.$refs[refButton].innerText = 'Save'
    //     this.$refs[refInput].focus()
    //   }
    //   this.previousButtonIdName = false
    // },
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

::v-deep .vue-country-select .dropdown-item.highlighted {
  background-color: #3f3e3e !important;
}

::v-deep .delete-dialog .el-dialog__body {
  word-break: keep-all !important;
}
</style>
