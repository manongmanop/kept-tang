
export function usePassword() {
  async function changePassword(payload) {
    if (!payload.currentPassword || !payload.newPassword) {
      return {
        success: false,
        message: 'กรุณากรอกข้อมูลให้ครบถ้วน',
      }
    }

    // TODO:
    // เชื่อมต่อ API สำหรับเปลี่ยนรหัสผ่าน
    // ตัวอย่าง:
    // await api.put('/auth/change-password', payload)

    return {
      success: false,
      message: 'ยังไม่ได้เชื่อมต่อระบบเปลี่ยนรหัสผ่าน กรุณาเชื่อมต่อ Backend ก่อน',
    }
  }

  return {
    changePassword,
  }
}
