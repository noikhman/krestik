// Настройки облака Firebase. Эти ключи не секретные: их видит любой посетитель сайта.
// Данные защищают правила доступа (firestore.rules) и семейный код в ссылке.
// Если оставить apiKey пустым, Крестик хранит всё только в браузере.
window.KRESTIK_FIREBASE = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
