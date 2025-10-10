import { createRouter, createWebHashHistory } from 'vue-router'
import CrmVehicle from '../components/CrmVehicle.vue'
import CrmTax from '../components/CrmTax.vue'
import CrmLicense from '../components/CrmLicense.vue'
import Home from '../components/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/vehicle',
    name: 'Vehicle',
    component: CrmVehicle
  },
  {
    path: '/tax',
    name: 'Tax',
    component: CrmTax
  },
  {
    path: '/license',
    name: 'License',
    component: CrmLicense
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router