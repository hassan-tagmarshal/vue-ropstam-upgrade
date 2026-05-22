<template>
  <!-- Tab-Bar Start -->
  <div>
    <b-row class="padding-row-3">
      <div>
        <b-card no-body class="card-new new-1">
          <b-tabs pills card class="addtagsmodal">
            <b-tab title="History" active>
              <!-- History Table Start -->
              <b-card-text>
                <HistoryTable />
              </b-card-text>
              <!-- History Table End -->
            </b-tab>
            <b-tab title="Templates" class="tab-color">
              <!-- Template Table Start -->
              <b-card-text>
                <TemplateTable />
              </b-card-text>
              <!-- Template Table End -->
            </b-tab>
          </b-tabs>
        </b-card>
      </div>
    </b-row>
  </div>
  <!-- Tab-Bar Ends -->
</template>

<script>
import HistoryTable from '../interactions/HistoryTable.vue'
import TemplateTable from '../interactions/TemplateTable.vue'

export default {
  computed: {},
  data() {
    return {}
  },

  components: {
    HistoryTable,
    TemplateTable,
  },
}
</script>
