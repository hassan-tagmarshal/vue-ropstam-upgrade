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
                    <div style="text-align: center; color: #fff;">
                        <h2>Link Expired</h2>
                        <p>This password reset link has expired or is invalid. Please request a new link if needed</p>
                    </div>
                </div>
                <el-button
                    class="login-button"
                    type="primary"
                    style="height: 56px;"
                    block
                    @click="$router.push('/login')"
                >
                    Return to Login
                </el-button>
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
    name: "forgotpassword",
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
    },
    components: {
        Contact
    }
};
</script>
