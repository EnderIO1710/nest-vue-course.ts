<script setup>
import { reactive, ref } from 'vue'
import  axios  from 'axios';

const visible = ref(true)

const registerFormData = reactive({
  username: '',
  password: '',
  email: ''
});

const loginFormData = reactive({
  email: '',
  password: '',
});


const signIn = () => {
  axios({
    method: 'post',
    url: 'http://127.0.0.1:9999/auth/login/',
    data: {
      email: loginFormData.email,
      password: loginFormData.password
    }
  }).then(e=>{
    console.log(e.data.data.username)
    localStorage.accessToken = e.data.data.accessToken
  })
}
const signUp = () => {
  axios({
    method: 'post',
    url: 'http://127.0.0.1:9999/auth/register/',
    data: {
      username: registerFormData.username,
      email: registerFormData.email,
      password: registerFormData.password
    }
  }).then(e=>{
    console.log(e)
  })
}



</script>

<template>
  
  <div class="flex min-h-9/12 flex-1 flex-col justify-center px-6 py-12 lg:px-8">

    <h1 class="mt-10 text-center text-4xl text-gray-400">Welcome to CRM Finance</h1>
    
    <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">

      <div class="flex justify-between items-center">
        <button  @click="visible=true" class="pr-2 font-semibold text-indigo-400 hover:text-indigo-300">SignIn</button>
        <button @click="visible=false" class="font-semibold text-indigo-400 hover:text-indigo-300">SignUp</button>
      </div>

      <form v-if="visible" @submit.prevent="signIn" class="space-y-6" action="#" method="POST">
        
        <div>
          <div class="mt-2">
            <input 
              v-model="loginFormData.email" 
              type="text" name="email" 
              id="email" 
              placeholder="Имя пользователя" 
              autocomplete="email" 
              required 
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" 
            />
          </div>
        </div>

        <div>
          <div class="mt-2">
            <input 
              v-model="loginFormData.password" 
              type="password" 
              id="password" 
              autocomplete="current-password" 
              required 
              placeholder="Введите пароль" 
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" 
            />
          </div>
        </div>

        <div>
          <button type="submit" class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Sign in</button>
        </div>

      </form>

      <form v-else @submit.prevent="signUp" class="space-y-6" action="#" method="POST">
        
        <div>
          <div class="mt-2">
            <input 
              v-model="registerFormData.username"  
              type="text" 
              name="username" 
              id="username" 
              placeholder="Имя пользователя" 
              autocomplete="username" 
              required 
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" 
            />
          </div>
        </div>

        <div>
          <div class="mt-2">
            <input 
              v-model="registerFormData.password" 
              type="password" 
              id="password" 
              autocomplete="current-password" 
              required 
              placeholder="Введите пароль" 
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" 
            />
          </div>
        </div>

          <div>
          <div class="mt-2">
            <input 
              v-model="registerFormData.email" 
              type="email" 
              id="email" 
              autocomplete="email" 
              required 
              placeholder="Введите почту" 
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" 
            />
          </div>
        </div>

        <div>
          <button type="submit" class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Sign in</button>
        </div>

      </form>

    </div>
  </div>

</template>