<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

onMounted(() => {
  // Al entrar al dashboard protegido, forzamos a traer la data del usuario de Laravel
  auth.fetchUser()
})
</script>

<template>
  <div class="card">
    <h2>Bienvenido al Dashboard 🛡️</h2>
    <p class="subtitle">Esta es una zona segura. Si puedes ver esto, tu token de Sanctum funciona correctamente.</p>
    
    <div class="user-info" v-if="auth.user">
      <h3>Tus Datos Perfil:</h3>
      <ul>
        <li><strong>ID de Usuario:</strong> {{ auth.user.id }}</li>
        <li><strong>Nombre Registrado:</strong> {{ auth.user.name }}</li>
        <li><strong>Correo:</strong> {{ auth.user.email }}</li>
        <li><strong>Miembro desde:</strong> {{ new Date(auth.user.created_at).toLocaleDateString() }}</li>
      </ul>
    </div>
    <div v-else class="loading">
      <p>Cargando datos seguros...</p>
    </div>
  </div>
</template>

<style scoped>
h2 { color: #10b981; margin-top: 0; }
.subtitle { color: #6b7280; font-size: 1.1rem; }
.user-info { margin-top: 2rem; background-color: #f9fafb; padding: 1.5rem; border-radius: 8px; border: 1px solid #e5e7eb; }
.user-info h3 { margin-top: 0; color: #374151;}
.user-info ul { list-style: none; padding: 0; margin: 0; }
.user-info li { margin-bottom: 0.75rem; font-size: 1.1rem; color: #4b5563;}
.user-info strong { color: #111827; }
.loading { margin-top: 2rem; color: #6b7280; font-style: italic;}
</style>