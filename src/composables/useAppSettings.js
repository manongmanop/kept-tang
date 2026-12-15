import { ref } from 'vue'

const STORAGE_KEY = 'kept_app_settings'

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch (error) {
    console.error('Load app settings failed:', error)
    return {}
  }
}

const savedSettings = loadSettings()

const currency = ref(savedSettings.currency || 'THB')
const dateFormat = ref(savedSettings.dateFormat || 'th-short')
const timeFormat = ref(savedSettings.timeFormat || '24')

function saveSettings() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        currency: currency.value,
        dateFormat: dateFormat.value,
        timeFormat: timeFormat.value,
      }),
    )
  } catch (error) {
    console.error('Save app settings failed:', error)
  }
}

function setCurrency(value) {
  currency.value = value
  saveSettings()
}

function setDateFormat(value) {
  dateFormat.value = value
  saveSettings()
}

function setTimeFormat(value) {
  timeFormat.value = value
  saveSettings()
}

returnSettings()

function returnSettings() {
  // ตรวจสอบค่าเริ่มต้นและค่าที่อ่านจาก localStorage
  const validCurrencies = ['THB', 'USD', 'EUR', 'JPY', 'CNY']
  const validDateFormats = [
    'th-short',
    'th-full',
    'th-numeric',
    'en-short',
    'iso',
  ]

  if (!validCurrencies.includes(currency.value)) {
    currency.value = 'THB'
  }

  if (!validDateFormats.includes(dateFormat.value)) {
    dateFormat.value = 'th-short'
  }

  if (!['12', '24'].includes(timeFormat.value)) {
    timeFormat.value = '24'
  }
}

export function useAppSettings() {
  return {
    currency,
    dateFormat,
    timeFormat,
    setCurrency,
    setDateFormat,
    setTimeFormat,
  }
}