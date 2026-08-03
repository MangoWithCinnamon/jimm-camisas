import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBLZ2_Xd8VEVYQHXcR6i_khnCuzdiO0O2g",
  authDomain: "camisas-jimm.firebaseapp.com",
  databaseURL: "https://camisas-jimm-default-rtdb.firebaseio.com",
  projectId: "camisas-jimm",
  storageBucket: "camisas-jimm.firebasestorage.app",
  messagingSenderId: "984598707060",
  appId: "1:984598707060:web:791c6206fbbb0609938a21"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const gradeNumeros = document.getElementById('grade-numeros');
const TOTAL_NUMEROS = 99; // Escolha até que número a turma pode pegar

// 1. Criar a grade de números na tela
for (let i = 1; i <= TOTAL_NUMEROS; i++) {
  const btn = document.createElement('div');
  btn.classList.add('numero-btn');
  btn.innerText = i;
  btn.id = `num-${i}`;
  
  // Ação de clicar no número
  btn.addEventListener('click', () => tentarReservar(i, btn));
  gradeNumeros.appendChild(btn);
}

// 2. Escutar o banco de dados em tempo real
const bancoRef = ref(db, 'camisas-jimm');
onValue(bancoRef, (snapshot) => {
  const dados = snapshot.val();
  
  if (dados) {
    Object.keys(dados).forEach(numero => {
      const btn = document.getElementById(`num-${numero}`);
      if (btn) {
        btn.classList.add('reservado');
        btn.innerText = 'X'; // O número some e vira um X
      }
    });
  }
});

// 3. Função para salvar a escolha
function tentarReservar(numero, btn) {
  if (btn.classList.contains('reservado')) {
    alert('Ops! Alguém já pegou esse número. Escolha outro! 🏃‍♂️');
    return;
  }

  const nome = document.getElementById('nome').value;
  const apelido = document.getElementById('apelido').value;
  const tamanho = document.getElementById('tamanho').value;

  if (!nome || !apelido || !tamanho) {
    alert('Preencha seu Nome, Apelido e Tamanho antes de clicar no número!');
    return;
  }

  if (confirm(`Tem certeza que quer o número ${numero}?`)) {
    // Salva no banco
    set(ref(db, `camisas-jimm/${numero}`), {
      nome: nome,
      apelido: apelido,
      tamanho: tamanho
    }).then(() => {
      alert(`Feito! Número ${numero} garantido para ${apelido}! 🎉`);
      // Limpa os campos após salvar
      document.getElementById('nome').value = '';
      document.getElementById('apelido').value = '';
      document.getElementById('tamanho').value = '';
    }).catch(erro => {
      alert('Deu um erro! Tente de novo.');
      console.log(erro);
    });
  }
}