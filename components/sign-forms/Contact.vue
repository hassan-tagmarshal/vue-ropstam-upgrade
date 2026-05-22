<template>
  <div class="login-icon-contact">
    <!-- Contact Form Modal -->
    <div v-if="!isHidden" class="contact-ped">
      <div class="login-form-padding-contact">
        <div class="login-heading">
          <div class="login-support">
            <h2>Contact support</h2>
            <span v-on:click="isHidden = !isHidden" @click="buttonClickHandler"><img src="~@/assests/img/close-contact.png" alt="" /></span>
          </div>

          <p>How can we help you?</p>
        </div>

        <small v-if="message.message">
          <ul>
            <li class="text-white bg-success rounded p-2">{{ message.message }}</li>
          </ul>
        </small>
        <small v-if="this.validationErrors">
          <ul class="text-danger mt-0 pt-0">
            <li v-for="(item, index) in this.validationErrors" :key="index"
              ><small>{{ item }}</small></li
            >
          </ul>
        </small>

        <form class="el-form login-form">
          <div class="el-form-item is-success is-required">
            <div class="el-form-item__content">
              <label for="query" class="el-form-item__label form-label">Query Type</label>
              <div class="el-input el-input--prefix">
                <el-select v-model="form.queryType" class="w-100 query-select" placeholder="Select" size="large">
                  <el-option class="query-items" v-for="item in queryTypes" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </div>
            </div>
          </div>
          <div class="el-form-item is-success is-required">
            <div class="el-form-item__content">
              <div class="description"> <label for="description" class="el-form-item__label form-label">Description of Query</label></div>
              <div class="el-input el-input--prefix">
                <el-input type="textarea" :rows="2" placeholder="Start typing" v-model="form.description" class="text-area-contact"> </el-input>
              </div>
            </div>
          </div>
          <el-row>
            <el-col :span="12">
              <div class="grid-content bg-purple device-number-input">
                <div class="el-form-item__content"
                  ><label for="device-type" class="el-form-item__label form-label">Device Type</label>
                  <div class="el-input el-input--prefix">
                    <el-select v-model="form.deviceType" class="w-100 query-select" placeholder="Select" size="large">
                      <el-option class="query-items" v-for="item in deviceTypes" :key="item.value" :label="item.label" :value="item.value" />
                    </el-select>
                  </div>
                </div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="grid-content bg-purple">
                <div class="el-form-item__content"
                  ><label for="device-number" class="el-form-item__label form-label">Device Number</label>
                  <div class="el-input el-input--prefix query-select">
                    <el-input type="number" placeholder="Start typing.." v-model="form.deviceNumber"></el-input>
                  </div>
                </div>
              </div>
            </el-col>
          </el-row>
          <div class="grid-content bg-purple">
            <div class="el-form-item__content">
              <div class="el-input el-input--prefix">
                <el-upload class="upload-demo" ref="upload" action="https://jsonplaceholder.typicode.com/posts/" :auto-upload="false" :limit="1" :on-exceed="handleExceed" :file-list="fileList">
                  <p class="upload-contact" slot="trigger" @click="submitUpload">
                    <img src="~@/assests/img/files-upload.png" alt="" />
                    Click to upload
                  </p>
                </el-upload>
              </div>
            </div>
          </div>
          <el-button class="submit-contact" @click="submitUpload()">Submit</el-button>
        </form>
      </div>
    </div>
    <!-- Contact Form Modal -->

    <!-- Contact Form  -->
    <p class="contact-details" v-on:click="isHidden = !isHidden" @click="buttonClickHandler"> <img src="~@/assests/img/contact-user.png" alt="" /> &nbsp; Contact Support </p>
    <!-- Contact Form  -->
  </div>
</template>

<script>
import { reactive } from 'vue'
import { useContactSupport } from '../../composables/useContactSupport'

export default {
  name: 'Contact',

  setup() {
    const { validationErrors, message, submitContactSupport } = useContactSupport()
    return {
      validationErrors,
      message,
      submitContactSupport,
    }
  },
  data: () => ({
    form: reactive({
      subject: 'Developer Tests',
      queryType: '',
      description: '',
      deviceType: '',
      deviceNumber: '',
    }),

    isHidden: true,
    fileList: [
      {
        name: 'Test Upload',
        url: 'https://fuss10.elemecdn.com/3/63/4e7f3a15429bfda99bce42a18cdd1jpeg.jpeg?imageMogr2/thumbnail/360x360/format/webp/quality/100',
      },
    ],

    queryTypes: [
      {
        value: 'Billing Query',
        label: 'Billing Query',
      },
      {
        value: 'General Info Request',
        label: 'General Info Request',
      },
      {
        value: 'Hardware Query',
        label: 'Hardware Query',
      },
      {
        value: 'I am a Tagmarshal Employee',
        label: 'I am a Tagmarshal Employee',
      },
      {
        value: 'Reporting or Training Request',
        label: 'Reporting or Training Request',
      },
      {
        value: 'System Adjustment Request',
        label: 'System Adjustment Request',
      },
      {
        value: 'System Query',
        label: 'System Query',
      },
    ],

    deviceTypes: [
      {
        value: '2Way 7 Inch or 10 Inch Device',
        label: '2Way 7 Inch or 10 Inch Device',
      },
      {
        value: '2Way 8 Inch Device',
        label: '2Way 8 Inch Device',
      },
      {
        value: '2Way Handheld device',
        label: '2Way Handheld device',
      },
      {
        value: 'Classic Cart',
        label: 'Classic Cart',
      },
      {
        value: 'Classic Cart with Buzzer',
        label: 'Classic Cart with Buzzer',
      },
      {
        value: 'Classic Walking Tag',
        label: 'Classic Walking Tag',
      },
      {
        value: 'Marshal Tablets',
        label: 'Marshal Tablets',
      },
      {
        value: 'N/A',
        label: 'N/A',
      },
    ],
  }),

  methods: {
    async submitUpload() {
      let res = await this.submitContactSupport(this.form)
      this.validationErrors = await res
      await console.log(this.validationErrors)
    },
    buttonClickHandler() {
      this.$emit('my-event')
    },
    handleExceed(files, fileList) {
      this.$message.warning(`You cannot add more than ${files.length} file`)
    },
  },
}
</script>

<style>
.el-scrollbar__bar {
  opacity: 1 !important;
}
</style>
