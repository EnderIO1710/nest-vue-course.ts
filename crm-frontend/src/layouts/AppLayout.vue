<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <header>
    <nav class="bg-gray-950 px-4 p-2 lg:px-6 py-2.5">
      <div class="flex flex-wrap justify-between items-center mx-auto ">
        <router-link :to="{ name: 'home' }" class="flex items-center">
          <img src="https://flowbite.com/docs/images/logo.svg" alt="chat logo" class="mr-3 h-6 sm:h-9">
          <span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white">CRMFin</span>
        </router-link>

        <div class="justify-between items-center w-full lg:flex lg:flex-auto lg:w-auto lg:px-10">
          <ul class="flex flex-col mt-4 lg:flex-row lg:space-x-8 lg:mt-0 font-medium">
            <li>
              <router-link active-class="text-white" to="/aboutauthor" class="text-gray-400 hover:text-white block py-2 pr-4 pl-3 lg:p-0">Об авторе</router-link>
            </li>
            <li>
              <router-link active-class="text-white" to="/about" class="text-gray-400 hover:text-white block py-2 pr-4 pl-3 lg:p-0">О проекте</router-link>
            </li>
            <li>
              <router-link active-class="text-white" :to="{ name: 'crmfin' }" class="text-gray-400 hover:text-white block py-2 pr-4 pl-3 lg:p-0">CRM</router-link>
            </li>
          </ul>
        </div>

        <div class="flex items-center">
          <div class="relative inline-flex  group">
            <div
              class="absolute transitiona-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt">
            </div>
            <router-link :to="{ name: 'userauth'}" role="button" class="relative inline-flex items-center justify-center px-4 py-2  font-medium text-white transition-all duration-200 bg-gray-900 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">LogIn</router-link>
          </div>
        </div>
      </div>
    </nav>
  </header>
  <main class="h-screen">
    <slot name="main"></slot>
  </main>
</template>

<style scoped></style>
