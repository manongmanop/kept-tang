
import { ref } from 'vue'

const STORAGE_KEY = 'kept_transactions'

// โหลดข้อมูลจาก localStorage
function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.error('Cannot load transactions:', error)
    return []
  }
}

// ใช้ ref กลางร่วมกันทุกหน้า
const transactions = ref(loadTransactions())

// เก็บรายการลง localStorage
function persistTransactions() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(transactions.value)
    )
  } catch (error) {
    console.error('Cannot save transactions:', error)
  }
}

// สร้างวันที่สำหรับแสดงผล
function formatDateLabel(dateString) {
  const date = new Date(`${dateString}T00:00:00`)

  return new Intl.DateTimeFormat('th-TH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function formatMonth(dateString) {
  const date = new Date(`${dateString}T00:00:00`)

  return new Intl.DateTimeFormat('th-TH', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

// เพิ่มรายการใหม่
function addTransaction(data) {
  const transaction = {
    id: globalThis.crypto?.randomUUID?.()
  || `transaction-${Date.now()}`,

    title: data.title.trim(),
    amount: Number(data.amount),
    type: data.type,
    category: data.category,
    date: data.date,
    time: data.time,
    method: data.method,

    dateLabel: formatDateLabel(data.date),
    month: data.date.slice(0, 7),

    createdAt: new Date().toISOString(),
  }

  transactions.value.unshift(transaction)

  persistTransactions()

  return transaction
}
// แก้ไขรายการ
function updateTransaction(id, payload) {
  const index = transactions.value.findIndex(
    item => item.id === id
  )

  if (index === -1) return false

  const updatedTransaction = {
    ...transactions.value[index],
    ...payload,
  }

  // อัปเดตข้อมูลวันที่เมื่อมีการแก้ไขวันที่
  if (payload.date) {
    updatedTransaction.dateLabel = formatDateLabel(payload.date)
    updatedTransaction.month = payload.date.slice(0, 7)
  }

  transactions.value[index] = updatedTransaction

  persistTransactions()

  return true
}

// ลบรายการ
function deleteTransactions(ids) {
  const idSet = new Set(ids)

  transactions.value = transactions.value.filter(
    item => !idSet.has(item.id)
  )

  persistTransactions()
}

export function useTransactions() {
  return {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransactions,
  }
}
