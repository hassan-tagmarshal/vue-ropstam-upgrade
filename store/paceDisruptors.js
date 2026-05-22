import { processPaceDisruptorsData, formatDataForCsvExport } from '~/utils/pace-disruptors'

export const state = () => ({
  paceDisruptorsData: null,
  processedData: null,
  isLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 0,
  totalRecords: 0
})

export const getters = {
  getPaceDisruptorsData: (state) => state.processedData || state.paceDisruptorsData,
  getRawPaceDisruptorsData: (state) => state.paceDisruptorsData,
  getIsLoading: (state) => state.isLoading,
  getError: (state) => state.error,
  getCurrentPage: (state) => state.currentPage,
  getTotalPages: (state) => state.totalPages,
  getTotalRecords: (state) => state.totalRecords
}

export const mutations = {
  setPaceDisruptorsData(state, data) {
    state.paceDisruptorsData = data.data
    state.processedData = processPaceDisruptorsData(data.data)
    state.currentPage = data.currentPage
    state.totalPages = data.pages
    state.totalRecords = data.records
  },
  setIsLoading(state, isLoading) {
    state.isLoading = isLoading
  },
  setError(state, error) {
    state.error = error
  },
  resetPaceDisruptorsState(state) {
    state.paceDisruptorsData = null
    state.processedData = null
    state.isLoading = false
    state.error = null
  }
}

export const actions = {
  async fetchPaceDisruptors({ commit }, payload) {
    commit("setIsLoading", true)
    commit("resetPaceDisruptorsState")
    
    try {
      const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/pacedisruptors/`
      const response = await this.$axios.$get(url, { params: payload })
      
      commit("setPaceDisruptorsData", response)
    } catch (error) {
      console.error("Error fetching pace disruptors data:", error)
      commit("setError", error.message || "Failed to fetch pace disruptors data")
    } finally {
      commit("setIsLoading", false)
    }
  },
  
  async exportPaceDisruptorsCsv({ commit }, payload) {
    try {
      const url = `${this.$auth.$storage.getLocalStorage("baseUrl")}/pacedisruptors/`
      
      // Build params matching the Postman example
      const params = {
        startDate: payload.startDate,
        endDate: payload.endDate,
        sort: payload.sort || 'recovery.time+asc',
        page: payload.page || 1,
        records: payload.records || 10,
        action: 'export'
      }
      
      // Add searchString if provided
      if (payload.searchString) {
        params.searchString = payload.searchString
      }
      
      console.log('CSV Export - Request params:', params)
      
      // API returns CSV string directly, not JSON
      const response = await this.$axios.$get(url, { params })
      
      console.log('CSV Export - API response type:', typeof response)
      console.log('CSV Export - API response:', response)
      
      // Check if response is a string (CSV format)
      if (typeof response === 'string') {
        console.log('CSV Export - Response is CSV string')
        return response
      }
      
      // If response is JSON, process it
      const dataToProcess = response.data || response
      console.log('CSV Export - Data to process:', dataToProcess)
      
      const processedData = processPaceDisruptorsData(dataToProcess)
      console.log('CSV Export - Processed data:', processedData)
      
      const csvData = formatDataForCsvExport(processedData)
      console.log('CSV Export - Final CSV data:', csvData)
      
      return csvData
    } catch (error) {
      console.error("Error exporting pace disruptors data:", error)
      commit("setError", error.message || "Failed to export pace disruptors data")
      return null
    }
  }
}
