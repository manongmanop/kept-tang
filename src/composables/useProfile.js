
import { ref } from 'vue'

const STORAGE_KEY = 'kept_profile'

const defaultProfile = {
  name: 'นุ่น สุขใจ',
  email: 'nun@example.com',
  phone: '081-234-5678',
  avatar: '',
}

function loadProfile() {
  try {
    const savedProfile = localStorage.getItem(STORAGE_KEY)

    if (!savedProfile) {
      return { ...defaultProfile }
    }

    return {
      ...defaultProfile,
      ...JSON.parse(savedProfile),
    }
  } catch (error) {
    console.error('Load profile failed:', error)
    return { ...defaultProfile }
  }
}

// Shared state
const profile = ref(loadProfile())

function updateProfile(payload) {
  const updatedProfile = {
    ...profile.value,
    ...payload,
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedProfile),
    )

    profile.value = updatedProfile
    return true
  } catch (error) {
    console.error('Save profile failed:', error)
    return false
  }
}

function resetProfile() {
  profile.value = { ...defaultProfile }

  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Reset profile failed:', error)
    return false
  }
}

export function useProfile() {
  return {
    profile,
    updateProfile,
    resetProfile,
  }
}
