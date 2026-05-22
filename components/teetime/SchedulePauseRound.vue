<template>
  <div v-if="dialogVisible" class="pause-popover-root">
    <div class="pause-popover-backdrop" @click="closeDialog"></div>

    <div
      class="pause-popover"
      :style="popoverStyle"
      ref="popover"
      @click.stop
    >
      <!-- Header -->
      <div class="pause-popover-header">
        <h2>{{ headerText }}</h2>
      </div>

      <div class="pause-popover-divider"></div>

      <!-- Time Picker Body -->
      <div class="pause-popover-body">
        <div class="time-picker-wrapper">
          <!-- Hours -->
          <div class="time-column">
            <button class="arrow-btn" @click="incrementHours" aria-label="Increase hours">
              <svg width="20" height="12" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 12L12 2L22 12" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>

            <input
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              maxlength="2"
              class="time-display"
              :value="formattedHours"
              @focus="onHoursFocus"
              @input="onHoursInput"
              @blur="onHoursBlur"
              @keydown="onHoursKeydown"
              aria-label="Hours"
            />

            <button class="arrow-btn" @click="decrementHours" aria-label="Decrease hours">
              <svg width="20" height="12" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2L12 12L22 2" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>

          <!-- Colon Separator -->
          <div class="time-separator">
            <span class="colon-dot"></span>
            <span class="colon-dot"></span>
          </div>

          <!-- Minutes -->
          <div class="time-column">
            <button class="arrow-btn" @click="incrementMinutes" aria-label="Increase minutes">
              <svg width="20" height="12" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 12L12 2L22 12" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>

            <input
              type="text"
              inputmode="numeric"
              pattern="[0-9]*"
              maxlength="2"
              class="time-display"
              :value="formattedMinutes"
              @focus="onMinutesFocus"
              @input="onMinutesInput"
              @blur="onMinutesBlur"
              @keydown="onMinutesKeydown"
              aria-label="Minutes"
            />

            <button class="arrow-btn" @click="decrementMinutes" aria-label="Decrease minutes">
              <svg width="20" height="12" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 2L12 12L22 2" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div class="pause-popover-divider"></div>

      <div class="pause-popover-footer">
        <b-button variant="success" class="confirm-btn" @click="confirm">
          CONFIRM
        </b-button>
        <b-button variant="secondary" class="cancel-btn" @click="closeDialog">
          CANCEL
        </b-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SchedulePauseRound',
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
    initialTime: {
      type: String,
      default: null,
    },
    anchorSelector: {
      type: String,
      default: '.tagmarshal-green',
    },
    isPaused: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      hours: 11,
      minutes: 31,
      popoverStyle: {
        top: '0px',
        left: '0px',
        visibility: 'hidden',
      },
    }
  },
  computed: {
    formattedHours() {
      return String(this.hours).padStart(2, '0')
    },
    formattedMinutes() {
      return String(this.minutes).padStart(2, '0')
    },
    resumeTime() {
      return `${this.formattedHours}:${this.formattedMinutes}`
    },
    headerText() {
      return this.isPaused
        ? 'WHAT TIME WILL PLAY RESUME?'
        : 'WHAT TIME WILL PLAY PAUSE?'
    },
  },
  watch: {
    dialogVisible(val) {
      if (val) {
        this.initializeTime()
        this.$nextTick(() => {
          this.positionPopover()
          window.addEventListener('resize', this.positionPopover)
          window.addEventListener('scroll', this.positionPopover, true)
        })
      } else {
        window.removeEventListener('resize', this.positionPopover)
        window.removeEventListener('scroll', this.positionPopover, true)
      }
    },
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.positionPopover)
    window.removeEventListener('scroll', this.positionPopover, true)
  },
  methods: {
    initializeTime() {
      if (this.initialTime && /^\d{1,2}:\d{2}$/.test(this.initialTime)) {
        const [h, m] = this.initialTime.split(':').map(Number)
        this.hours = h
        this.minutes = m
      } else {
        const now = new Date()
        now.setMinutes(now.getMinutes() + 30)
        this.hours = now.getHours()
        this.minutes = now.getMinutes()
      }
    },
    positionPopover() {
      const anchor = document.querySelector(this.anchorSelector)
      const popover = this.$refs.popover
      if (!anchor || !popover) return

      const anchorRect = anchor.getBoundingClientRect()
      const popoverRect = popover.getBoundingClientRect()
      const overlap = 6

      let left = anchorRect.left + anchorRect.width / 2 - popoverRect.width / 2

      const minLeft = 12
      const maxLeft = window.innerWidth - popoverRect.width - 12
      if (left < minLeft) left = minLeft
      if (left > maxLeft) left = maxLeft

      const top = anchorRect.top - popoverRect.height + overlap

      this.popoverStyle = {
        top: `${top + 150}px`,
        left: `${left}px`,
        visibility: 'visible',
      }
    },
    incrementHours() {
      this.hours = (this.hours + 1) % 24
    },
    decrementHours() {
      this.hours = (this.hours - 1 + 24) % 24
    },
    incrementMinutes() {
      this.minutes = (this.minutes + 1) % 60
    },
    decrementMinutes() {
      this.minutes = (this.minutes - 1 + 60) % 60
    },

    // -------- Hours input handlers --------
    onHoursFocus(e) {
      e.target.select()
    },
    onHoursInput(e) {
      // Strip non-digits and clamp length
      let raw = e.target.value.replace(/\D/g, '').slice(0, 2)

      if (raw === '') {
        // Allow temporary empty state while typing; don't update model yet
        e.target.value = ''
        return
      }

      let num = parseInt(raw, 10)
      if (isNaN(num)) num = 0
      if (num > 23) num = 23

      this.hours = num
      // Reflect sanitized value back into the field (without forcing pad while typing)
      e.target.value = raw
    },
    onHoursBlur(e) {
      const raw = e.target.value.replace(/\D/g, '')
      if (raw === '') {
        // Restore to current model value if user left it empty
        e.target.value = this.formattedHours
        return
      }
      let num = parseInt(raw, 10)
      if (isNaN(num) || num < 0) num = 0
      if (num > 23) num = 23
      this.hours = num
      e.target.value = this.formattedHours
    },
    onHoursKeydown(e) {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        this.incrementHours()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        this.decrementHours()
      } else if (e.key === 'Enter') {
        e.preventDefault()
        e.target.blur()
      }
    },

    // -------- Minutes input handlers --------
    onMinutesFocus(e) {
      e.target.select()
    },
    onMinutesInput(e) {
      let raw = e.target.value.replace(/\D/g, '').slice(0, 2)

      if (raw === '') {
        e.target.value = ''
        return
      }

      let num = parseInt(raw, 10)
      if (isNaN(num)) num = 0
      if (num > 59) num = 59

      this.minutes = num
      e.target.value = raw
    },
    onMinutesBlur(e) {
      const raw = e.target.value.replace(/\D/g, '')
      if (raw === '') {
        e.target.value = this.formattedMinutes
        return
      }
      let num = parseInt(raw, 10)
      if (isNaN(num) || num < 0) num = 0
      if (num > 59) num = 59
      this.minutes = num
      e.target.value = this.formattedMinutes
    },
    onMinutesKeydown(e) {
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        this.incrementMinutes()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        this.decrementMinutes()
      } else if (e.key === 'Enter') {
        e.preventDefault()
        e.target.blur()
      }
    },

    confirm() {
      this.$emit('confirm', {
        hours: this.hours,
        minutes: this.minutes,
        time: this.resumeTime,
      })
      this.$emit('closeDialog')
    },
    closeDialog() {
      this.$emit('closeDialog')
    },
  },
}
</script>

<style scoped>
.pause-popover-root {
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
}

.pause-popover-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  background: transparent;
}

.pause-popover {
  position: fixed;
  background-color: #2f2f2f;
  border-radius: 6px;
  width: 280px;
  max-width: calc(100vw - 24px);
  padding: 12px 14px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6);
  color: #fff;
  pointer-events: auto;
  border: 1px solid #444;
}

.pause-popover-header h2 {
  color: #fff;
  font-family: Roboto, sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin: 0 0 8px 0;
}

.pause-popover-divider {
  height: 1px;
  background-color: #555;
  margin: 0 -14px;
}

.pause-popover-body {
  padding: 12px 0;
}

.time-picker-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.time-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.arrow-btn {
  width: 90px;
  height: 24px;
  background-color: transparent;
  border: 1.5px solid #6b6b6b;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  padding: 0;
}

.arrow-btn:hover {
  background-color: #3a3a3a;
  border-color: #8a8a8a;
}

.arrow-btn:active {
  background-color: #454545;
}

.time-display {
  width: 90px;
  height: 58px;
  background-color: #fff;
  color: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: Roboto, sans-serif;
  font-size: 40px;
  font-weight: 800;
  border-radius: 2px;
  user-select: text;
  line-height: 1;
  border: none;
  outline: none;
  padding: 0;
  caret-color: #000;
  -moz-appearance: textfield;
}

.time-display::-webkit-outer-spin-button,
.time-display::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.time-display:focus {
  box-shadow: 0 0 0 2px #89bf40;
}

.time-separator {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  height: 58px;
}

.colon-dot {
  width: 6px;
  height: 6px;
  background-color: #fff;
  display: block;
}

.pause-popover-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 10px;
}

.confirm-btn,
.cancel-btn {
  font-family: Roboto, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 4px;
  border: none;
}

.confirm-btn {
  background-color: #89bf40 !important;
  border-color: #89bf40 !important;
  color: #fff !important;
}

.confirm-btn:hover {
  background-color: #7aad36 !important;
  border-color: #7aad36 !important;
}

.cancel-btn {
  background-color: #6b6b6b !important;
  border-color: #6b6b6b !important;
  color: #fff !important;
}

.cancel-btn:hover {
  background-color: #7a7a7a !important;
  border-color: #7a7a7a !important;
}

/* Responsive */
@media screen and (max-width: 360px) {
  .pause-popover {
    width: 240px;
  }

  .arrow-btn,
  .time-display {
    width: 74px;
  }

  .time-display {
    height: 50px;
    font-size: 34px;
  }

  .time-separator {
    height: 50px;
  }
}
</style>