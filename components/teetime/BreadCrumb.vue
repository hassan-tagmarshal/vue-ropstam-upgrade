<template>
  <!-- BreadCrumbs  Start -->
  <div>
    <b-row class="p-3 align-breadcrumb-head">
      <b-col md="6" lg="6" sm="6" col="6">
        <h4 class="text-light">TEE TIMES</h4>
      </b-col>
      <b-col md="6" lg="6" sm="6" col="6">
        <template v-if="shotgun == 'isShotgun'">
          <b-breadcrumb :items="shotgunItems" class="custom-breadcrumb justify-content-end"></b-breadcrumb>
        </template>
        <template v-else>
          <b-breadcrumb :items="items" class="custom-breadcrumb justify-content-end"></b-breadcrumb>
        </template>
      </b-col>
    </b-row>
  </div>
  <!-- BreadCrumbs  Ends -->
</template>

<script>
export default {
  props: {
    shotgun: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      items: [
        {
          text: '',
          href: '#',
        },
        {
          text: 'Administrator',
          href: '#',
        },
        {
          text: 'Tee Times',
          href: '#',
        },
      ],
      shotgunItems: [
        {
          text: 'Starter',
          href: '#',
        },
        {
          text: 'Tee Times',
          href: '#',
        },
      ],
    }
  },
  mounted() {
    let courses = localStorage.getItem('undefinedactiveCourse')

    this.items[0].text = courses

  },
  methods: {},
}
</script>
<style scoped>
.custom-breadcrumb {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style-type: none;
}

.custom-breadcrumb li {
  display: flex;
  align-items: center;
  margin: 5px;
  padding: 0;
}
</style>
