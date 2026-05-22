<template>
    <!-- BreadCrumbs  Start -->
    <div>
      <b-row class="p-3 align-breadcrumb-head">
        <b-col md="6" lg="6" sm="6" col="6">
          <h4 class="text-light">GOLF GENIUS EVENTS</h4>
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
            text: 'Administrator',
            href: '#',
          },
          {
            text: 'Golf Genius Events',
            href: '#',
          },
        ],
      }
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
  