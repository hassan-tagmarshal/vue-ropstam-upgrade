<template>
    <div id="groupTrackedGraph"></div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
    mounted() {
        this.renderChart()
        this.$root.$on('handleFullscreenClickTracked', this.handleFullscreenClickTracked);
    },
    beforeDestroy() {
        this.$root.$off('handleFullscreenClickTracked', this.handleFullscreenClickTracked);
    },
    computed: {
        ...mapGetters('analytics', ['getGroupsTrackedData']),

    },
    watch: {
        getGroupsTrackedData: {
            handler(newValue) {
                if (newValue && newValue.groupSizes) {
                    this.renderChart()
                    this.$forceUpdate()
                }
            },

        },
    },
    methods: {
        renderChart() {
            const data = this.getGroupsTrackedData
            if (!data || !data.groupSizes) {
                console.error('Data or groupSizes not available')
                return
            }
            const container = document.getElementById('groupTrackedGraph')
            if (!container) {
                console.error('groupTrackedGraph container not found when rendering chart')
                return
            }
            const chartData = this.getChartData()
            console.log('Chart data:', chartData)

            const options = this.generateChartOptions(chartData)
            console.log('Chart options:', options)

            Highcharts.chart(container, options)

        },

        getChartData() {
            const data = this.getGroupsTrackedData;
            if (!data || !data.groupSizes) return [];

            return Object.entries(data.groupSizes).map(([key, value]) => ({
                name: key,
                y: value.percentage || 0,
                color: '#89BF40',
                opacity: value.opacity ,
            }));
        },
        generateChartOptions(data) {
            console.log('Generating chart options with data:', data);
            const exportIconURL = require('@/assests/icons/export-chart-icon.svg')
            return {
                chart: {
                    type: 'pie',
                    backgroundColor: 'transparent',
                    borderWidth: 0,
                    borderRadius: 0,
                    animation: {
                        duration: 1000,
                    },
                     renderTo: 'groupTrackedGraph', // Assuming 'renderTo' property
                },
                title: {
                    text: '',
                },
                plotOptions: {
                    pie: {
                        borderWidth: 3,
                        borderColor: '#353535',
                        innerSize: '50%',
                        borderRadius: 2,
                        dataLabels: [{
                            enabled: false,
                            // distance: 15,
                            format: '{point.name}'
                        }, {
                            enabled: true,
                            distance: '-25%',
                            filter: {
                                property: 'percentage',
                                operator: '>',
                                value: 5
                            },
                            format: '{point.y:.1f}%',
                            style: {
                                color: "#FFF",
                                fontFamily: "Roboto",
                                fontSize: "10px",
                                fontStyle: "normal",
                                fontWeight: "400",
                                textOutline: '0px contrast',
                                opacity: 2
                            },
                        }]
                    },
                },
                tooltip: {
                    enabled: false,
                },
                series: [{
                    name: 'Browsers',
                    colorByPoint: true,
                    data: data,
                }],
                exporting: {
                    enabled: false,
                    buttons: {
                        contextButton: {
                            menuItems: ['viewFullscreen'],
                            symbol: `url(${exportIconURL})`
                        }
                    }
                },

            };
        },
        handleFullscreenClickTracked() {

            const chart = Highcharts.charts.find(chart => chart.renderTo === 'groupTrackedGraph');
            if (chart) {
                chart.fullscreen.toggle();
            }
        },
    },

}
</script>

<style scoped>
#groupTrackedGraph {
    width: 100%;
    height: 176px;
    margin: 0;
    padding: 0;
}

::v-deep .highcharts-credits {
    visibility: hidden;
}

.highcharts-button-box {
    display: none !important;
    /* Hide the Highcharts button box */
}

@media only screen and (min-width: 350px) and (max-width: 991px) {
    #groupTrackedGraph {
        width: auto;
    }

}
</style>