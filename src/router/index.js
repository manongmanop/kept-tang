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
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router