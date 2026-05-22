const state = {
  tableData: [], // Stores the table data fetched from the API
  fromDate: null, // Stores the starting date for filtering data
  toDate: null, // Stores the ending date for filtering data
  totalRecords: 0, // Stores the total number of records
  isLoading: false // Indicates whether data is currently being loaded
}

const getters = {
  tableData: (state) => state.tableData.data, // Getter for tableData
  entryFields: (state) => state.tableData?.dataEntryFields, // Getter for tableData
  fromDate: (state) => state.fromDate, // Getter for fromDate
  toDate: (state) => state.toDate, // Getter for toDate
  totalRecords: (state) => state.totalRecords, // Getter for totalRecords
  isLoading: (state) => state.isLoading // Getter for isLoading
}

const actions = {

  // async exportCSV({ state }, { from, to, page, records, sort }) {
  //     try {
  //       // Construct the export URL with the provided parameters
  //       const exportUrl = `${this.$auth.$storage.getLocalStorage('baseUrl')}/players/experience-tracker/${from}/${to}?action=export&records=${records}&page=${page}&sort=${sort}`;

  //       // Make the API request to export the CSV
  //       const response = await this.$axios.$get(exportUrl, {
  //         responseType: 'blob', // Set response type to blob for file download
  //       });

  //       // Create a blob from the response and download it
  //       const url = window.URL.createObjectURL(new Blob([response]));
  //       const link = document.createElement('a');
  //       link.href = url;
  //       link.setAttribute('download', `experience-tracker-${from}-to-${to}.csv`);
  //       document.body.appendChild(link);
  //       link.click();
  //       link.remove();
  //     } catch (error) {
  //       console.error('Error exporting CSV:', error);
  //     }
  //   },
  // Fetch table data based on date range, page number, and records per page
  async fetchTABLEDATA({ commit, state }, { from = state.fromDate, to = state.toDate, page = 1, records, sort = 'date asc', action }) {
    try {
      commit('SET_LOADING', true); // Set loading state to true before fetching data
      const response = await this.$axios.$get(
        `${this.$auth.$storage.getLocalStorage('baseUrl')}/players/experience-tracker/${from}/${to}`,
        { params: { page, records, sort } }
      );
      commit('SET_LOADING', false);
      commit('SET_FROMDATE', from);
      commit('SET_TODATE', to);
      if (action === 'export') {
        // Handle export action if needed
        return response; // Return the response for further processing
      } 
      commit('SET_TABLEDATA', response);
      commit('SET_RECORDS', response.totalRecords);
       // Set loading state to false after fetching data
      return response;
    } catch (error) {
      commit('SET_LOADING', false);
      console.error('Error fetching table data:', error);
    }
  },

  
}

const mutations = {
  SET_TABLEDATA(state, data) {
    state.tableData = data; // Sets the tableData in the state
  },
  SET_FROMDATE(state, fromDate) {
    state.fromDate = fromDate; // Sets the fromDate in the state
  },
  SET_TODATE(state, toDate) {
    state.toDate = toDate; // Sets the toDate in the state
  },
  SET_RECORDS(state, records) {
    state.totalRecords = records; // Sets the totalRecords in the state
  },
  SET_LOADING(state, isLoading) {
    state.isLoading = isLoading; // Sets the loading state
  }
}

export default {
  state,
  mutations,
  actions,
  getters,
}