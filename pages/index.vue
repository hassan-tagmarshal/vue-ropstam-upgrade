<template>
  <div>
    <mainmenu />
  </div>
</template>

<script>
import mainmenu from './mainmenu.vue'
export default {
  head() {
    return {
      title: 'Tagmarshal Dashboard',
    }
  },
  components: {
    mainmenu,
  },
}
</script>
