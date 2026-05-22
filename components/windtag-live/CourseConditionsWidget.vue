<template>
  <div class="course-conditions-widget">
    <div class="widget-card">
      <h4 class="widget-title">COURSE CONDITIONS</h4>
      <div class="widget-content">
          <!-- Weather Section -->
          <div class="weather-group">
             <div class="group-header">
               <i class="el-icon-cloudy condition-icon"></i>
                <div class="temperature">
                   <span>{{ temp }}</span>
                   <span class="unit">°{{ tempUnit }}</span>
                </div>
             </div>
             <span class="condition-text">{{ conditionText }}</span>
          </div>

          <!-- Divider -->
          <div class="divider"></div>

          <!-- Wind Section -->
          <div class="wind-group">
             <div class="group-header">
                <div class="bearing-wrapper">
                    <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="23" height="23" :style="{ transform: `rotate(${windBearing}deg)` }">
                        <path fill="white" d="M512 64L128 896l384-160 384 160L512 64z" />
                    </svg>
                </div>
                <div class="wind-speed">
                   <span>{{ windSpeed }}</span>
                   <span class="unit">{{ windUnit }}</span>
                </div>
             </div>
             <span class="bearing-text">{{ getBearingDisplay(windBearing) }}</span>
          </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CourseConditionsWidget',
  props: {
    temp: {
      type: Number,
      default: 72
    },
    tempUnit: {
      type: String,
      default: 'F'
    },
    conditionIcon: {
        type: String,
        default: require('@/assests/icons/cloudy-weather.svg') // Fallback
    },
     conditionText: {
        type: String,
        default: 'Partly Cloudy'
    },
    windSpeed: {
      type: Number,
      default: 8
    },
    windUnit: {
      type: String,
      default: 'MPH'
    },
    windBearing: {
      type: Number,
      default: 0
    },
    windBearingText: {
      type: String,
      default: 'N'
    }
  },
  methods: {
      getBearingDisplay(bearing) {
          if (bearing === null || bearing === undefined) return 'N';
          const directions = ['North', 'North East', 'East', 'South East', 'South', 'South West', 'West', 'North West'];
          const val = typeof bearing === 'string' ? parseFloat(bearing) : bearing;
          const index = Math.round(val / 45) % 8;
          const finalIndex = index < 0 ? index + 8 : index;
          return directions[finalIndex] || 'N';
      }
  }
}
</script>

<style scoped>
.course-conditions-widget {
    margin-bottom: 20px;
}

.widget-card {
    background-color: #222;
    border-radius: 8px;
    padding: 15px 20px;
    color: white;
    display: flex;
    flex-direction: column;
    overflow: hidden; /* Prevent content from slipping out */
}

.widget-title {
    font-size: 16px;
    color: #fff;
    margin-bottom: 12px;
    text-transform: uppercase;
    font-family: 'Roboto Condensed', sans-serif;
    font-weight: 400; 
    letter-spacing: 0.5px;
}

.widget-content {
    display: flex;
    align-items: center;
    width: 100%;
}

.weather-group, .wind-group {
    display: flex;
    align-items: center;
    flex: 1; /* Take up half the space each */
    justify-content: space-between;
}

.weather-group {
    margin-right: 0; /* Clear previous fixed margin */
}

.wind-group {
    margin-left: 0;
}

.group-header {
    display: flex;
    align-items: center;
}

/* Icons */
.condition-icon {
    width: 48px; /* Container size */
    height: 48px; /* Container size */
    font-size: 48px; /* Font icon size */
    margin-right: 15px; /* Restored spacing */
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Custom green circle bearing icon wrapper */
.bearing-wrapper {
    width: 32px;
    height: 32px;
    background-color: #89BF40;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 12px;
    flex-shrink: 0;
}

.bearing-wrapper i {
    color: white;
    font-size: 18px;
}

/* Temperature and Value Text */
.temperature, .wind-speed {
    font-family: 'Roboto Condensed', sans-serif;
    font-size: 42px;
    font-weight: 500;
    color: #fff;
    line-height: 1;
    display: flex;
    align-items: flex-start;
    margin-right: 15px;
    flex-shrink: 0;
}

/* Units */
.unit {
    font-size: 14px;
    color: #fff;
    margin-top: 6px;
    margin-left: 2px;
    font-weight: normal;
}

.wind-group .unit {
    margin-top: auto;
    font-size: 14px;
    margin-bottom: 6px; 
}

/* Descriptive Text */
.condition-text, .bearing-text {
    font-size: 14px;
    color: #ccc;
    font-weight: 400;
    white-space: nowrap;
}

.condition-text {
    margin-right: 15px; /* Minimal gap before divider */
}

.divider {
    height: 30px;
    width: 1px;
    background-color: #444;
    margin-left: 15px; 
    margin-right: 15px;
    flex-shrink: 0;
}

/* Mobile Responsive Adjustments */
@media (max-width: 575px) {
    .widget-card {
        padding: 15px;
    }

    .widget-title {
        font-size: 14px;
        margin-bottom: 10px;
    }

    .weather-group, .wind-group {
        flex-direction: column;
        align-items: flex-start;
        flex: 1;
    }

    .temperature, .wind-speed {
        font-size: 32px;
        margin-right: 0;
    }

    .condition-text, .bearing-text {
        font-size: 12px;
        margin-top: 5px;
    }

    .condition-text {
        margin-right: 0;
    }

    .bearing-text {
        margin-left: auto; /* Push to right on mobile wind group */
    }

    .wind-group {
        align-items: flex-end; /* Align right section contents to the right */
    }

    .divider {
        margin-right: 15px;
        margin-left: 15px;
        height: 50px;
    }
}
</style>
