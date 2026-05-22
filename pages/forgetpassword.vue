<template>
<div class="bg-img">
    <el-row :gutter="20" class="row-login ">
        <el-col :span="16" class="npn login-width">
            <el-card class="el-card-login" shadow="hover">
                <div>
                    <div class="liner-blocker-login">
                        <img src="~@/assests/img/line-blocker.png" alt="" style="width:100%; height: 100%"> &nbsp; <img src="~@/assests/img/qoute-mark-up.png" alt="">&nbsp; <img src="~@/assests/img/line-blocker.png" alt="" style="width:100%; height: 100%">
                    </div>
                    <p class="qoute-text">We can see what’s going on, on the course, at a glance. <span class="qoute-text-highlighted">This has impacted efficiency, the guest
                            experience </span> and our day-to-day operations.
                    </p>
                    <div class="liner-blocker-login">
                        <img src="~@/assests/img/line-blocker.png" alt="" style="width:100%; height: 100%"> &nbsp; <img src="~@/assests/img/quote-mark-down.png" alt="">&nbsp; <img src="~@/assests/img/line-blocker.png" alt="" style="width:100%; height: 100%">
                    </div>
                    <div class="login-blocker">
                        <p class="login-blocker-font">
                            <span class="login-blocker-font-head">Matt Barksdale</span> <br /> Resort Head Golf Professional <br />
                            Pinehurst Resort and Country Club
                        </p> &nbsp; &nbsp; &nbsp; &nbsp;
                        <img src="~@/assests/img/login-blocker-img.png" alt="">
                    </div>
                </div>
            </el-card>
        </el-col>
        <el-col :span="8" style="padding:0px !important; margin: 0px !important; background: rgba(0, 0, 0, 0.7); height: 100vh;" class="card-login-details">
            <div class="login-icon">
                <img src="~@/assests/img/tagmarshal-icon.png" class="logo-tagmarshals" alt="">
            </div>
            <div class="forget-form-padding" v-if="loginForm">
                <div class="login-heading">
                    <h2>Trouble logging in?</h2>
                    <p>Enter your email and we’ll send you a link to get back into your account</p>
                </div>
                <el-form class="login-form" :model="model" :rules="rules" ref="form" @submit.native.prevent="forgetPassword">
                    <el-form-item prop="username">
                        <label for="send-link" class="el-form-item__label font-forget">Send link to:</label>
                        <el-input v-model="model.email" placeholder="Email" prefix-icon="fas fa-user" id="login-form-input">
                        </el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button :loading="loading" class="login-button" type="primary" native-type="submit" block>Send Login
                            Link
                        </el-button>
                        <div class="login-password">
                            <NuxtLink to="login">Back to Login</NuxtLink>
                        </div>
                    </el-form-item>
                </el-form>
            </div>
            <Contact @my-event="myButtonEventHandler" />
        </el-col>
    </el-row>
</div>
</template>

<script>
import Contact from '~/components/sign-forms/Contact.vue';
import "~/assests/css/sign-forms.css";
export default {
    name: "forgetpassword",
    auth: false,
    data() {
        return {

            loginForm: true,
            validCredentials: {
                email: "teetime@teetime.com",
            },
            model: {
                email: "",
            },
            loading: false,
            rules: {
                email: [{
                    required: true,
                    message: "Email is required for verification",
                    trigger: "blur"
                }, ],
            }
        };
    },
    methods: {
        myButtonEventHandler() {
            this.loginForm = !this.loginForm;
        },
        async forgetPassword() {
            let valid = await this.$refs.form.validate();
            if (!valid) {
                return;
            }
            if (!this.model.email) {
                this.$message.error("Please enter a valid email address.");
                return;
            }

            const url = `/forgotPassword/${this.model.email.trim()}`;
            try {
                this.loading = true;
                const response = await this.$axios.$post(url);                
                this.$message.success(response.message || "Password reset link sent to your email");
            } catch (error) {
                let errorMessage = "Failed to send reset link";

                if (error.response) {
                    const responseData = error.response.data || {};

                    if (typeof responseData.message === 'string') {
                        errorMessage = responseData.message;
                    } 
                    else if (typeof responseData === 'string' && responseData) {
                        errorMessage = responseData;
                    } 
                    else if (responseData.errors && typeof responseData.errors === 'object') {
                        errorMessage = Object.values(responseData.errors)
                            .flat()
                            .filter(msg => msg)
                            .join(", ");
                    } 
                    else {
                        errorMessage = `Request failed with status ${error.response.status || 'unknown'}`;
                    }
                } 
                else if (error.request) {
                    errorMessage = "Network error - please check your connection";
                } 
                else {
                    errorMessage = error.message || "Unknown error occurred";
                }

                console.error("Password reset error:", error);
                this.$message.error(errorMessage);
            }
            finally {
                this.loading = false;
            }
        }
    },
    components: {
        Contact
    }
};
</script>
