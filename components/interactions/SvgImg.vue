<template>
  <!--i will do this dynamic leter on-->
  <span @mouseover="isMouseHover = true" @mouseleave="isMouseHover = false">
    <img src="~@/assests/icons/delete-icon.svg" alt="" class="img-fluid" v-show="!isMouseHover" />
    <img src="~@/assests/icons/hover-delete-icon.svg" alt="" class="img-fluid" v-show="isMouseHover" />
  </span>
</template>

<script>
export default {
  data() {
    return {
      isMouseHover: false,
    }
  },
  props: {
    imgSrc: {
      type: String,
      default: '',
    },
    hoverImgSrc: {
      type: String,
      default: '',
    },
  },
}
</script>
<style scoped></style>
