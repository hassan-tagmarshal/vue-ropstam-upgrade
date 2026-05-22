<template lang="">
  <div>
    <!-- <nuxt-link v-if="$auth.loggedIn" to="/dashboard">Dashboard</nuxt-link>
    <nuxt-link v-else to="/login"></nuxt-link> -->
    <nuxt />
  </div>
</template>
<script>
export default {}
</script>

<style>
div * {
  user-select: none !important;
}
.el-input:active {
  border: none !important;
}

.el-pagination .el-select .el-input .el-input__inner {
  -webkit-user-select: none !important; /* Safari */
  -ms-user-select: none !important; /* IE 10 and IE 11 */
  user-select: none !important; /* Standard syntax */
}
</style>
