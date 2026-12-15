import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ForgotPasswordView from '../views/ForgotPasswordView.vue'
import DashboardView from '../views/DashboardView.vue'
import HomeView from '../views/HomeView.vue'
import TransactionsView from '../views/TransactionView.vue'
import AddTransactionView from '../views/AddTransactionView.vue'
import CategoriesView from '../views/CategoriesView.vue'
import BudgetView from '../views/BudgetView.vue'
import BudgetEditView from '../views/BudgetEditView.vue'
import AccountsManageView from '../views/AccountsManageView.vue'
import AccountCreateView from '../views/AccountCreateView.vue'
import AccountEditView from '../views/AccountEditView.vue'
import ReportsView from '../views/ReportsView.vue'
import ScanSlipView from '../views/ScanSlipView.vue'
import VoiceRecordView from '../views/VoiceRecordView.vue'
import SettingView from '../views/SettingView.vue'
import EditProfileView from '../views/EditProfileView.vue'
import ChangePasswordView from '../views/ChangePasswordView.vue'
import CurrencySettingView from '../views/CurrencySettingView.vue'
import DateFormatView from '../views/DateFormatView.vue'

const routes = [
    {
        path: '/',
        name: 'login',
        component: LoginView,
    },
    {
        path: '/register',
        name: 'register',
        component: RegisterView,
    },
    {
        path: '/forgot-password',
        name: 'forgot-password',
        component: ForgotPasswordView,
    },
    {
        path: '/dashboard',
        name: 'dashboard',
        component: DashboardView,
    },
    {
        path: '/home',
        name: 'home',
        component: HomeView,
    },
    {
        path: '/transactions',
        name: 'transactions',
        component: TransactionsView,
    },
    {
        path: '/transactions/add',
        name: 'transaction-add',
        component: AddTransactionView,
    },
    {
        path: '/categories',
        name: 'categories',
        component: CategoriesView,
    },
    {
        path: '/budget',
        name: 'budget',
        component: BudgetView,
    },
    {
        path: '/budget/edit',
        name: 'budget-edit',
        component: BudgetEditView,
    },
    {
        path: '/accounts',
        name: 'accounts-manage',
        component: AccountsManageView,
    },
    {
        path: '/accounts/add',
        name: 'accounts-add',
        component: AccountCreateView,
    },
    {
        path: '/accounts/:id/edit',
        name: 'accounts-edit',
        component: AccountEditView,
    },
    {
        path: '/reports',
        name: 'reports',
        component: ReportsView,
    },
    {
        path: '/scan-slip',
        name: 'scan-slip',
        component: ScanSlipView,
    },
    {
        path: '/voice-record',
        name: 'voice-record',
        component: VoiceRecordView,
    },
    {
        path: '/setting',
        name: 'setting',
        component: SettingView,
    },
    {
        path: '/setting/profile',
        name: 'edit-profile',
        component: EditProfileView,
    },
    {
        path: '/setting/change-password',
        name: 'change-password',
        component: ChangePasswordView,
    },
    {
        path: '/currency-setting',
        name: 'currency-setting',
        component: CurrencySettingView,
    },
    {
        path: '/date-format',
        name: 'date-format',
        component: DateFormatView,
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router