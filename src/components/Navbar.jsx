import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

const sampleNotifications = [
  "Promoção: 20% de desconto na Nagi hoje!",
  "Citlink: Nova rota Maputo ↔ Nampula disponível.",
  "Nagi: Viagem extra às 18h com lugares limitados.",
  "Citlink: Promoção de fim de semana - compre 1 leve 2.",
  "Nagi: Desconto especial para estudantes na rota Nampula ↔ Maputo.",
  "Citlink: Rota expressa adicionada às 14h.",
  "Nagi: Últimos assentos disponíveis para amanhã.",
  "Citlink: Promoção de Natal - 15% de desconto em todas as rotas.",
  "Nagi: Serviço VIP agora disponível em Maputo.",
  "Citlink: Check-in online habilitado para sua próxima viagem.",
  "Nagi: Nova campanha de fidelidade com recompensas incríveis.",
  "Citlink: Alerta: Mudança de horário na rota Maputo ↔ Nampula."
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState({
    name: "Usuário",
    profileImage: "/images/profile.png",
  });

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const showBackArrow = location.pathname !== "/mainmenu";

  // Carregar dados do usuário do Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const docRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUser({
              name: docSnap.data().name || "Usuário",
              profileImage: docSnap.data().profileImage || "/images/profile.png",
            });
          }
        } catch (error) {
          console.error("Erro ao carregar dados do usuário:", error);
        }
      } else {
        setUser({ name: "Usuário", profileImage: "/images/profile.png" });
      }
    });

    return () => unsubscribe();
  }, []);

  // Simulador de notificações dinâmicas
  useEffect(() => {
    const generateNotifications = () => {
      const numberOfNotifications = Math.floor(Math.random() * 6) + 1; // 1 a 6 notificações
      const shuffled = [...sampleNotifications].sort(() => 0.5 - Math.random());
      setNotifications(shuffled.slice(0, numberOfNotifications));
    };

    generateNotifications(); // gera inicialmente

    const interval = setInterval(() => {
      generateNotifications();
    }, 10000); // a cada 10 segundos atualiza

    return () => clearInterval(interval);
  }, []);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  return (
    <nav
      className="
        w-full fixed top-0 left-0 z-50
        bg-white/60 backdrop-blur-md
        border-b border-[#27A614]/20
        shadow-lg
        px-4 py-3
        flex justify-between items-center
        font-sfpro text-[#0A7307]
      "
      style={{
        fontFamily: "'SF Pro Text', 'San Francisco', system-ui, sans-serif",
      }}
    >
      <div className="flex items-center gap-3">
        {showBackArrow && (
          <button
            onClick={() => navigate(-1)}
            className="text-[#0A7307] hover:opacity-80 transition duration-300"
            aria-label="Voltar"
          >
            ←
          </button>
        )}

        <Link
          to="/profile"
          className="flex items-center gap-2 hover:opacity-80 transition duration-300"
          aria-label="Perfil"
        >
          <img
            src={user.profileImage || "/images/profile.png"}
            alt="Perfil"
            className="h-8 w-8 rounded-full object-cover"
          />
          <span className="font-medium">{user.name}</span>
        </Link>
      </div>

      <div className="relative">
        <button
          onClick={toggleNotifications}
          className="relative p-2 rounded-full bg-white/50 hover:bg-white transition shadow-md"
          aria-label="Notificações"
        >
          🔔
          {notifications.length > 0 && (
            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
              {notifications.length}
            </span>
          )}
        </button>

        {showNotifications && (
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
            {notifications.length === 0 ? (
              <p className="p-4 text-gray-500 text-sm text-center">
                Sem novas notificações
              </p>
            ) : (
              <ul>
                {notifications.map((note, index) => (
                  <li
                    key={index}
                    className="p-3 border-b border-gray-100 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
