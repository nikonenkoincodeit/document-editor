<template>
  <div class="login-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="login" class="label">Username:</label>
        <input
          type="text"
          id="login"
          v-model.trim="login"
          required
          placeholder="Username eingeben"
          class="input"
        />
      </div>

      <div class="form-group">
        <label for="password" class="label">Passwort:</label>
        <input
          type="password"
          id="password"
          v-model.trim="password"
          required
          placeholder="Passwort eingeben"
          class="input"
        />
      </div>

      <button type="submit" class="btn">Weiter</button>
    </form>
    <ModalApp
      :isOpen="isModalOpened"
      @modal-close="closeModal"
      name="first-modal"
    >
      <template #content
        ><h2 class="modal-title">{{ modalText }}</h2></template
      >
    </ModalApp>
  </div>
</template>
  
<script setup>
import { ref, onUnmounted } from "vue";
import ModalApp from "../components/ModalApp.vue";
import { useAuthStore } from "../stores/auth";
import { TEXT_INCORRECT_DATA_WATER } from "../constants";

const emit = defineEmits(["goToNextPage"]);

const store = useAuthStore();

const isModalOpened = ref(false);
const modalText = ref("");

const openModal = () => {
  isModalOpened.value = true;
};
const closeModal = () => {
  isModalOpened.value = false;
};

const password = ref("");
const login = ref("");

const clearForm = () => {
  login.value = "";
  password.value = "";
};

const handleSubmit = () => {
  store.updateUserData("password", password.value.toLowerCase());
  store.updateUserData("login", login.value.toLowerCase());

  if (store.isLogin) return emit("goToNextPage");

  modalText.value = TEXT_INCORRECT_DATA_WATER;
  isModalOpened.value = !store.isLogin;
  clearForm();
};

onUnmounted(() => clearForm());
</script>
  
<style scoped lang="scss">
.login-form {
  display: grid;
  align-items: center;

  padding: 20px;
  background: #fff;
  max-width: 500px;
  height: 350px;
  width: 90%;
  margin: 0 auto;


  overflow: hidden;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.3);

  z-index: 8;
}

.form-group {
  margin-bottom: 20px;
}

.label {
  display: block;
  margin-bottom: 5px;
  font-size: 18px;
  font-weight: 500;
}

.input {
  background: #eadede;
  width: 100%;
  margin-top: 10px;
  padding: 14px;
  border-radius: 10px;
  box-sizing: border-box;
  margin-bottom: 10px;
  border: 0;
  &.error {
    outline: 1px solid red;
    color: red;
    -webkit-box-shadow: 0px 0px 22px 0px rgba(255, 0, 0, 0.2);
    -moz-box-shadow: 0px 0px 22px 0px rgba(255, 0, 0, 0.2);
    box-shadow: 0px 0px 22px 0px rgba(255, 0, 0, 0.2);
  }
}

.btn {
  display: block;
  margin: 0 auto;

  padding: 15px 0;
  cursor: pointer;
  font-style: normal;
  font-weight: 600;
  font-size: 19px;
  text-align: center;
  color: #fff;
  background: #f1bf3c;
  border-radius: 10px;
  border: none;
  max-width: 280px;
  width: 100%;

  transition: .3s all ease-in-out;
}
.modal-title {
  font-size: 20px;
  font-weight: 700;
}
</style>
  