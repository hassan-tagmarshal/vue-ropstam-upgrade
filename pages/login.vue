<template>
  <div class="bg-img-slide" ref="bgImage">
    <el-row :gutter="20" class="row-login">
      <el-col :span="16" class="npn login-width">
        <Carousel
      :perPage="1"
      :autoplay="true"
      :autoplayTimeout=10000
      v-model="currentSlideIndex"
      :speed=2000
      :loop="true"
      class="custom-carousel"
      paginationColor="#ffffff"
      paginationActiveColor="#89BF40"
      ref="carousel"
    >
      <slide v-for="(testimonial, index) in testimonials" :key="index">
        <el-card class="el-card-login" shadow="hover">
          <div>
            <div class="liner-blocker-login">
              <img src="@/assests/img/line-blocker.png" alt="" />&nbsp;
              <img src="@/assests/img/qoute-mark-up.png" alt="" />&nbsp;
              <img src="@/assests/img/line-blocker.png" alt="" />
            </div>
            <p class="qoute-text">{{ testimonial.quote }}
              <span class="qoute-text-highlighted">{{ testimonial.highlight }}</span>
            </p>
            <div class="liner-blocker-login">
              <img src="@/assests/img/line-blocker.png" alt="" />&nbsp;
              <img src="@/assests/img/quote-mark-down.png" alt="" />&nbsp;
              <img src="@/assests/img/line-blocker.png" alt="" />
            </div>
            <div class="login-blocker">
              <p class="login-blocker-font">
                <span class="login-blocker-font-head">{{ testimonial.name }}</span><br>
                {{ testimonial.title }}<br>
                {{ testimonial.organization }}
              </p>
              &nbsp; &nbsp; &nbsp; &nbsp;
              <img :src="require(`@/assests/logos/${testimonial.image}`)" class="logo-small"  alt="" />
            </div>
          </div>
        </el-card>
      </slide>
    </Carousel>
      </el-col>
      <el-col :span="8" class="card-login-details">
        <div class="login-icon">
          <img src="~@/assests/img/tagmarshal-icon.png" class="logo-tagmarshals" alt="" />
        </div>
        <div class="login-form-padding" v-if="loginForm">
          <div class="login-heading">
            <h2>Welcome Back </h2>
            <p>Enter your credentials to access your profile</p>
          </div>
          <el-form class="login-form" ref="loginFormValidate" @submit.native.prevent="onSubmit">
            <el-form-item>
              <label for="password" class="el-form-item__label form-label">Username</label>
              <el-input v-model="form.email" placeholder="Start typing" prefix-icon="fas fa-user" id="login-form-input"> </el-input>
              <small class="text-danger">{{ errors.username }}</small>
            </el-form-item>
            <el-form-item>
              <div class="forgot-password">
                <NuxtLink to="forgotpassword">Forgot password?</NuxtLink>
                <label for="password" class="el-form-item__label form-label">Password</label>
              </div>
              <el-input v-model="form.password" placeholder="Start typing" type="password" id="login-form-input" prefix-icon="fas fa-lock"></el-input>
              <small class="text-danger">{{ errors.password }}</small>
            </el-form-item>
            <el-switch v-model="modalSwitch" class="switch-login" active-text="off" inactive-text="on" active-color="#89BF40" inactive-color="#4a4a4a"> </el-switch>
            &nbsp; <span class="remember-login"> Remember me</span>
            <el-form-item>
              <el-button :loading="loading" class="login-button" type="primary" native-type="submit" block>Login </el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-col>
    </el-row>
  </div>
</template>



<script>
import { Carousel, Slide } from 'vue-carousel';
import { ref, reactive, onMounted, computed, watchEffect } from 'vue';
import VueSlickCarousel from 'vue-slick-carousel';
import '~/assests/css/sign-forms.css'
import 'vue-slick-carousel/dist/vue-slick-carousel-theme.css'
import 'vue-slick-carousel/dist/vue-slick-carousel.css'

export default {
name: 'login',
head: {
title: 'Tagmarshal Login',
},
data: function () {
return {
  testimonials:[
  {
    quote: "Tagmarshal has been such a game changer for us. We have 360-degree coverage of our golf course and we can see what the pace of play is with a glance at a screen.",
    name: "Matt Barksdale",
    title: "Director of Golf",
    organization: "Pinehurst Resort",
    image: "Pinehurst - Logo.png",
    backgroundImg: "Pinehurst-course-background.jpg"
  },
  {
    quote: "The data has allowed us to optimize tee sheet capacity and improve flow – increasing golf revenue by 85% within 3 years.",
    name: "Chip Hierlihy",
    title: "General Manager",
    organization: "Fieldstone Golf Club",
    image: "Fieldstone - Logo.png",
    backgroundImg: "Fieldstone-course-background.jpg"
  },
  {
    quote: "There’s nothing better than walking into the office and knowing exactly what’s happening on your golf course. It’s fantastic knowledge and peace of mind.",
    name: "Ryan Fountaine",
    title: "Director of Golf",
    organization: "Baltusrol Golf Club",
    image: "Baltusrol - Logo.png",
    backgroundImg: "Baltusrol-course-background.jpg"
  },
  {
    quote: "The software and all of the features have worked wonders for our operation, because it’s unlike anything that we’ve seen before.",
    name: "Matt Kloppenburg",
    title: "Director of Golf",
    organization: "Terravita Golf Club",
    image: "Terravita - Logo.png",
    backgroundImg: "Terravita-course-background.jpg"
  },
  {
    quote: "Prior to Tagmarshal, we were frustrated with being reactive to pace and flow issues. Now we can look at the system, determine pace, and be proactive.",
    name: "Kris Dennis,",
    title: "General Manager",
    organization: "Tierra Rejada Golf Course",
    image: "Tierra Rejada - Logo.png",
    backgroundImg: "Tierra-rejada-course-background.jpg"
  },
],
  loading: false,
  modalSwitch: true,
  loginForm: true,
  currentSlideIndex: 0,
  currentTestimonial: null,
  form: reactive({
    email: '',
    password: '',
    remember: true,
  }),
  errors: reactive({
    username: '',
    password: '',
  }),
}
},
watch: {
currentSlideIndex(value) {
  this.currentTestimonial = this.testimonials[value];
  this.updateBackgroundImage(this.currentTestimonial.backgroundImg);
}
},
mounted() {
  this.currentTestimonial = this.testimonials[this.currentSlideIndex];
  this.updateBackgroundImage(this.currentTestimonial.backgroundImg);
},

methods: {
myButtonEventHandler() {
  this.loginForm = !this.loginForm
},
validate() {
  this.errors.username = ''
  this.errors.password = ''
  if (!this.form.email) {
    this.errors.username = 'username is required'
  }
  if (!this.form.password) {
    this.errors.password = 'password is required'
  }
},
async onSubmit() {
  await this.validate()
  if (!this.errors.username && !this.errors.password) {
    const self = this
    this.loading = true
    this.$auth
      .loginWith('laravelSanctum', {
        data: this.form,
      })
      .then((res) => {
        console.log('Login Response:   ', res)
        this.$auth.$storage.setUniversal('user', res.data.user)
        this.$auth.$storage.setUniversal('token', res.data.token)
        this.$auth.$storage.setUniversal('loggedIn', true)
        this.$auth.$storage.setUniversal('baseUrl', res.data.baseUrl)
        this.$auth.$storage.setUniversal('userToken', res.data.userToken)
        this.$auth.$storage.setUniversal('legacyToken', res.data.legacy.token)
        this.$auth.$storage.setUniversal('legacyCourse', res.data.legacy.course)
        this.$auth.$storage.setUniversal('userCourses', res.data.userCourses)
        this.$auth.$storage.setUniversal('associates', res.data.associates ?? false)

        const userCourses = res.data.userCourses;
        const activeCourse = userCourses.find(
          (course) => course.id === res.data.user.course_id
        );
        this.$auth.$storage.setUniversal("activeCourse", activeCourse ? activeCourse.name : "");
        this.$auth.$storage.setUniversal("activeCourseLogo", activeCourse ? activeCourse.logo : "");

        this.$message.success('Login successful')
      })
      .catch((error) => {
        let errorMsg = 'Somehing went wrong'
        if (error.response && error.response.data && error.response.data.message) {
          errorMsg = error.response.data.message
        } else if (error.response && error.response.data && error.response.data.errors) {
          let msg = Object.keys(error.response.data.errors)[0]
          errorMsg = error.response.data.errors[msg][0]
        }
        this.$message.error('Username or password is invalid')
        console.log(error)
        // this.$message({
        //   showClose: true,
        //   message: errorMsg,
        //   type: 'error'
        // })
      })
      .then(() => (self.loading = false))
  }
},
updateBackgroundImage(bgImage) {
  const imageUrl = require(`~/assests/bg-images/${bgImage}`);
  if (this.$refs.bgImage) {
    this.$refs.bgImage.style.backgroundImage = `url(${imageUrl})`;
  }
},
},
components: {
Carousel,
Slide
},
}
</script>

<style scoped>

.logo-small {
width: 72px;
height: 72px;
}

.carousel {
width: 100%;
overflow: hidden;
}

.custom-carousel {
width: 100%;
overflow: hidden;
}

.el-card-login {
box-sizing: border-box;
margin: 0 auto;
}

.npn.login-width {
max-width: 100%;
}

.VueCarousel-dot {
background-color: #ccc;
width: 12px;
height: 12px;
border-radius: 50%;
}

.VueCarousel-dot--active {
background-color: #007bff;
}


.bg-img-slide {
background-repeat: no-repeat;
background-size: cover;
width: 100%;
height: 100% !important;
}
</style>
