import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, serverTimestamp } from "firebase/firestore";


// 🔑 Configuração do Firebase (usa a tua do firebaseConfig.js)
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBzwV15ZBbyGSHbk3UZ9dW4ZZQQhkuLVFk",
  authDomain: "mais-facil-app.firebaseapp.com",
  projectId: "mais-facil-app",
  storageBucket: "mais-facil-app.firebasestorage.app",
  messagingSenderId: "1034809355689",
  appId: "1:1034809355689:web:ed8b50c2fa83e6d8a5e8b8",
  measurementId: "G-92ZTQ1Z6KW"
};

// Inicializa
const app = initializeApp(firebaseConfig);

// Serviços principais
// export const auth = getAuth(app);
export const db = getFirestore(app);

// Lista de usuários de exemplo
const users = [
  {
    uid: "user1",
    name: "Natalino Queba",
    phone: "+258853294316",
    email: "natalino@example.com",
    password: "senha123"
  },
  {
    uid: "user2",
    name: "Maria Silva",
    phone: "+258840000001",
    email: "maria@example.com",
    password: "senha456"
  },
  {
    uid: "user3",
    name: "João Pedro",
    phone: "+258840000002",
    email: "joao@example.com",
    password: "senha789"
  },
  {
    uid: "user4",
    name: "Ana Costa",
    phone: "+258840000003",
    email: "ana@example.com",
    password: "senha321"
  },
  {
    uid: "user5",
    name: "Carlos Mendes",
    phone: "+258840000004",
    email: "carlos@example.com",
    password: "senha654"
  }
];

async function seedUsers() {
  try {
    for (const user of users) {
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: user.name,
        phone: user.phone,
        email: user.email,
        password: user.password, // para teste; em produção use hashing
        createdAt: serverTimestamp()
      });
      console.log(`✅ Usuário ${user.name} adicionado!`);
    }
    console.log("🔥 Todos os usuários foram adicionados!");
  } catch (error) {
    console.error("Erro ao criar usuários:", error);
  }
}

seedUsers();