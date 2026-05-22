<template>
  <div class="bg-img">
    <el-row :gutter="20" class="row-login">
      <el-col :span="16" class="npn login-width">
        <el-card class="el-card-login" shadow="hover">
          <div>
            <div class="liner-blocker-login">
              <img
                src="~@/assests/img/line-blocker.png"
                alt=""
                style="width: 100%; height: 100%"
              />
              &nbsp; <img src="~@/assests/img/qoute-mark-up.png" alt="" />&nbsp;
              <img
                src="~@/assests/img/line-blocker.png"
                alt=""
                style="width: 100%; height: 100%"
              />
            </div>
            <p class="qoute-text">
              We can see what’s going on, on the course, at a glance.
              <span class="qoute-text-highlighted"
                >This has impacted efficiency, the guest experience
              </span>
              and our day-to-day operations.
            </p>
            <div class="liner-blocker-login">
              <img
                src="~@/assests/img/line-blocker.png"
                alt=""
                style="width: 100%; height: 100%"
              />
              &nbsp;
              <img src="~@/assests/img/quote-mark-down.png" alt="" />&nbsp;
              <img
                src="~@/assests/img/line-blocker.png"
                alt=""
                style="width: 100%; height: 100%"
              />
            </div>
            <div class="login-blocker">
              <p class="login-blocker-font">
                <span class="login-blocker-font-head">Matt Barksdale</span>
                <br />
                Resort Head Golf Professional <br />
                Pinehurst Resort and Country Club
              </p>
              &nbsp; &nbsp; &nbsp; &nbsp;
              <img src="~@/assests/img/login-blocker-img.png" alt="" />
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col
        :span="8"
        style="
          padding: 0px !important;
          margin: 0px !important;
          background: rgba(0, 0, 0, 0.7);
          height: 100vh;
        "
        class="card-login-details"
      >
        <div class="login-icon">
          <img
            src="~@/assests/img/tagmarshal-icon.png"
            class="logo-tagmarshals"
            alt=""
          />
        </div>
        <div class="forget-form-padding" v-if="loginForm">
          <span
            style="float: right; color: #fff; margin-top: -5px"
            class="timer-value"
            >{{ formattedTime }}</span
          >
          <i
            style="float: right; color: #fff; margin-right: 5px"
            class="el-icon-time"
          ></i>

          <div class="login-heading">
            <h2>Reset Your Password</h2>
            <p>Be sure to include the following requirements:</p>

            <!-- Password requirement indicators -->
            <div class="req-item">
              <i
                v-show="hasMinLength"
                class="el-icon-success"
                style="color: #739c3e"
              ></i>
              <i
                v-show="!hasMinLength"
                class="el-icon-circle-close"
                style="color: #ff4d4d"
              ></i>
              <span class="password-req-text"
                >A minimum of <b>8 characters.</b></span
              >
            </div>

            <div class="req-item">
              <i
                v-show="hasUpperLower"
                class="el-icon-success"
                style="color: #739c3e"
              ></i>
              <i
                v-show="!hasUpperLower"
                class="el-icon-circle-close"
                style="color: #ff4d4d"
              ></i>
              <span class="password-req-text"
                >Have both <b>uppercase</b> and <b>lowercase letters.</b></span
              >
            </div>

            <div class="req-item">
              <i
                v-show="hasNumber"
                class="el-icon-success"
                style="color: #739c3e"
              ></i>
              <i
                v-show="!hasNumber"
                class="el-icon-circle-close"
                style="color: #ff4d4d"
              ></i>
              <span class="password-req-text"
                >Must include a <b>number.</b></span
              >
            </div>

            <div class="req-item">
              <i
                v-show="hasSpecialChar"
                class="el-icon-success"
                style="color: #739c3e"
              ></i>
              <i
                v-show="!hasSpecialChar"
                class="el-icon-circle-close"
                style="color: #ff4d4d"
              ></i>
              <span class="password-req-text"
                >Include at least one <b>special character.</b></span
              >
            </div>

            <div class="req-item">
              <i
                v-show="passwordsMatch"
                class="el-icon-success"
                style="color: #739c3e"
              ></i>
              <i
                v-show="!passwordsMatch"
                class="el-icon-circle-close"
                style="color: #ff4d4d"
              ></i>
              <span class="password-req-text">Passwords <b>match</b></span>
            </div>
          </div>
          <el-form
            class="login-form"
            :model="model"
            :rules="rules"
            ref="form"
            @submit.native.prevent="resetPassword"
            style="margin-top: 20px"
          >
            <el-form-item prop="username">
              <label
                for="send-link"
                class="el-form-item__label font-forget"
                style="padding-bottom: 5px"
              >
                New Password
              </label>
              <el-input
                v-model="model.password"
                type="password"
                show-password
                placeholder="Enter your new password"
                prefix-icon="fas fa-user"
                id="login-form-input"
                @input="validatePassword"
              />
            </el-form-item>
            <el-form-item prop="username">
              <label
                for="send-link"
                class="el-form-item__label font-forget"
                style="padding-bottom: 5px"
              >
                Confirm New Password
              </label>
              <el-input
                v-model="model.confirmPassword"
                type="password"
                show-password
                placeholder="Re-enter your new password"
                prefix-icon="fas fa-user"
                id="login-form-input"
                @input="validatePasswordMatch"
              >
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button
                :loading="loading"
                class="reset-button"
                type="primary"
                native-type="submit"
                block
                :disabled="!isPasswordValid"
                @click="handleResetPassword"
              >
                Save and Return to Login
              </el-button>
            </el-form-item>
          </el-form>
        </div>
        <Contact @my-event="myButtonEventHandler" />
      </el-col>
    </el-row>
  </div>
</template>

<script>
import Contact from "~/components/sign-forms/Contact.vue";
import "~/assests/css/sign-forms.css";
import { Countdown } from "element-ui";

export default {
  name: "resetpassword",
  auth: false,
  data() {
    const validatePassword = (rule, value, callback) => {
      if (!value) {
        callback(new Error("Password is required"));
      } else if (value.length < 8) {
        callback(new Error("At least 8 characters required"));
      } else if (!/[a-z]/.test(value) && !/[A-Z]/.test(value)) {
        callback(new Error("Requires both uppercase and lowercase letters"));
      } else if (!/\d/.test(value)) {
        callback(new Error("At least one number required"));
      } else if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(value)) {
        callback(new Error("At least one special character required"));
      } else if (value !== this.model.password) {
        callback(new Error("Passwords do not match"));
      } else {
        callback();
      }
    };

    const validateConfirm = (rule, value, callback) => {
      if (!value) {
        callback(new Error("Please confirm your password"));
      } else if (value !== this.model.password) {
        callback(new Error("Passwords do not match"));
      } else {
        callback();
      }
    };

    return {
      loginForm: true,
      validCredentials: {
        email: "teetime@teetime.com",
      },
      model: {
        password: "",
        confirmPassword: "",
      },
      rules: {
        password: [
          { required: true, validator: validatePassword, trigger: "blur" },
        ],
        confirmPassword: [
          { required: true, validator: validateConfirm, trigger: "blur" },
        ],
      },
      hasMinLength: false,
      hasUpperLower: false,
      hasNumber: false,
      hasSpecialChar: false,
      isPasswordValid: false,
      passwordsMatch: false,
      countdownTime: Date.now() + 5 * 60 * 1000, // 5 minutes from now
      currentTime: Date.now(),
      timerInterval: null,
    };
  },

  computed: {
    isFormValid() {
      return (
        this.hasMinLength &&
        this.hasUpperLower &&
        this.hasNumber &&
        this.hasSpecialChar &&
        this.passwordsMatch
      );
    },
    formattedTime() {
      const remaining = Math.max(0, this.countdownTime - this.currentTime);
      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      return `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    },
  },
  methods: {
    validatePassword() {
      const pwd = this.model.password;

      this.hasMinLength = pwd.length >= 8;
      this.hasUpperLower = /[a-z]/.test(pwd) && /[A-Z]/.test(pwd);
      this.hasNumber = /\d/.test(pwd);
      this.hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(pwd);

      this.isPasswordValid =
        this.hasMinLength &&
        this.hasUpperLower &&
        this.hasNumber &&
        this.hasSpecialChar &&
        this.model.password === this.model.confirmPassword;
      this.validatePasswordMatch();
      console.log("Password Valid:", this.isPasswordValid);
      console.log("Password Match:", this.passwordsMatch);
    },

    validatePasswordMatch() {
      this.passwordsMatch =
        this.model.password &&
        this.model.confirmPassword &&
        this.model.password === this.model.confirmPassword;

      this.isPasswordValid =
        this.hasMinLength &&
        this.hasUpperLower &&
        this.hasNumber &&
        this.hasSpecialChar &&
        this.passwordsMatch;
    },
    myButtonEventHandler() {
      this.loginForm = !this.loginForm;
    },
    startTimer() {
      this.timerInterval = setInterval(() => {
        this.currentTime = Date.now();
        if (this.currentTime >= this.countdownTime) {
          clearInterval(this.timerInterval);
          this.$message.warning("Your session has expired. Please start over.");
        }
      }, 1000);
    },
    stopTimer() {
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
      }
    },
    getApiErrorMessage(error) {
      if (error.response) {
        const responseData = error.response.data || {};
        if (typeof responseData.message === 'string') {
          return responseData.message;
        } else if (typeof responseData === 'string' && responseData) {
          return responseData;
        } else if (responseData.errors && typeof responseData.errors === 'object') {
          return Object.values(responseData.errors)
            .flat()
            .filter(msg => msg)
            .join(", ");
        } else {
          return `Request failed with status ${error.response.status || 'unknown'}`;
        }
      } else if (error.request) {
        return "Network error - please check your connection";
      } else {
        return error.message || "Unknown error occurred";
      }
    },
    async validateToken() {
      const token = this.$route.query.token;
      if (!token) {
        this.$message.error("Invalid or missing token");
        this.$router.push("/login");
      } else {
        const url = `/forgotPassword/reset-password/${token}`;
        localStorage.setItem('passwordResetToken', token);

        try {
          const response = await this.$axios.$get(url);
        } catch (error) {
          this.$router.push({ path: "/forgotpassword" });
          const errorMessage = this.getApiErrorMessage(error);
          this.$message.error(errorMessage);
        }
      }
    },
    async handleResetPassword() {
      const token = localStorage.getItem('passwordResetToken');
      if (!token) {
        this.$message.error("No reset token found. Please try again.");
        return;
      }
      const url = `/forgotPassword/reset-password/${token}`;
      try {
        const response = await this.$axios.$post(url, {
          password: this.model.password,
        });
        this.$message.success(response.message);
        this.$router.push("/login");
      } catch (error) {
        const errorMessage = this.getApiErrorMessage(error);
        this.$message.error(errorMessage);
        this.$router.push({ path: "/linkexpired" });
      }
    },
  },
  mounted() {
    this.startTimer();
    this.validateToken();
  },
  beforeDestroy() {
    this.stopTimer();
  },
  components: {
    Contact,
    ElCountdown: Countdown,
  },
};
</script>

<style>
.el-button--primary.is-disabled,
.el-button--primary.is-disabled:active,
.el-button--primary.is-disabled:focus,
.el-button--primary.is-disabled:hover {
  color: #fff;
  background-color: #606266;
  border-color: #606266;
  height: 36px !important;
}
.reset-button.el-button--primary:not(.is-disabled) {
  background-color: #89bf40 !important; /* Green */
  border-color: #89bf40 !important;
  color: #fff !important;
  cursor: pointer;
  height: 36px !important;
}
.reset-button.el-button--primary.is-disabled {
  background-color: #606266 !important;
  border-color: #606266 !important;
  color: #fff !important;
  cursor: not-allowed;
}
.reset-button {
  width: 100%;
  margin-top: 20px !important;
  font-family: "Roboto";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 148%;
  text-align: center;
  color: #ffffff;
  flex: none;
  order: 0;
  flex-grow: 0;
}
.password-req-text {
  color: #fff;
  font-family: inherit;
  font-size: 14px;
}
.password-req-checkbox .el-checkbox__label {
  color: #fff !important;
}
.el-checkbox__input.is-disabled + span.el-checkbox__label {
  cursor: default;
  text-wrap: auto;
}
.el-checkbox__input.is-disabled .el-checkbox__inner {
  background-color: transparent;
  border-color: #739c3e;
  cursor: default;
}
.custom-checkbox .el-checkbox__input.is-checked .el-checkbox__inner {
  border-radius: 50%;
  background-color: #89bf40;
  border-color: #89bf40;
}
.custom-checkbox .el-checkbox__inner {
  border-radius: 50%;
  background-color: transparent;
}
.custom-checkbox .el-checkbox__input.is-checked .el-checkbox__inner::after {
  border-color: #fff;
}
</style>
