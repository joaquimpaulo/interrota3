import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { app } from "../firebase"; 

const paymentMethods = [
  { id: "Mpesa", image: "/images/mpesa.png" },
  { id: "Emola", image: "/images/emola.png" },
  { id: "Millennium IZI", image: "/images/izi.png" },
];

const Payment = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const auth = getAuth(app);
  const db = getFirestore(app);

  const [method, setMethod] = useState(localStorage.getItem("selectedPayment") || "");
  const [message, setMessage] = useState({ type: "", text: "" });

  const handlePayment = async () => {
    if (!method) {
      setMessage({ type: "error", text: t("payment.error") });
      return;
    }

    try {
      // Recuperar ticket e user
      const pendingTicket = JSON.parse(localStorage.getItem("pendingTicket"));
      const user = auth.currentUser;

      if (!pendingTicket || !user) {
        setMessage({ type: "error", text: t("payment.noTicketOrUser") });
        return;
      }

      // Atualizar ticket com método de pagamento
      const fullTicket = {
        ...pendingTicket,
        paymentMethod: method,
        createdAt: new Date().toISOString(),
        userId: user.uid,
      };

      // Atualizar localStorage
      localStorage.setItem("selectedPayment", method);
      localStorage.setItem("lastTicket", JSON.stringify(fullTicket));

      // Salvar no Firestore
      const userTicketsRef = collection(db, "tickets");
      await addDoc(userTicketsRef, fullTicket);

      setMessage({ type: "success", text: t("payment.success") });

      setTimeout(() => {
        navigate("/payment-success");
      }, 1000);
    } catch (err) {
      console.error("Erro ao salvar ticket:", err);
      setMessage({ type: "error", text: t("payment.errorFirestore") });
    }
  };

  return (
    <div className="min-h-screen pt-[80px] px-4 pb-12 bg-white flex justify-center items-start">
      <div className="w-full max-w-xl bg-white/30 backdrop-blur-md text-[#0A7307] rounded-xl shadow-xl p-6 border border-[#27A614]/30 space-y-4">
        <h2 className="text-2xl font-bold text-center text-black">
          {t("payment.title")}
        </h2>

        <div className="grid grid-cols-3 gap-4 mt-6">
          {paymentMethods.map((option) => (
            <div
              key={option.id}
              onClick={() => setMethod(option.id)}
              className={`cursor-pointer p-1 rounded-lg border-2 shadow-md ${
                method === option.id ? "border-[#27A614]" : "border-transparent"
              } hover:scale-105 transition-transform`}
            >
              <img
                src={option.image}
                alt={option.id}
                className="w-full h-full object-contain mx-auto rounded-lg"
              />
            </div>
          ))}
        </div>

        {message.text && (
          <div
            className={`p-3 rounded-md text-sm font-medium ${
              message.type === "error"
                ? "bg-red-100 text-red-700"
                : "bg-[#A2D99A] text-[#0A7307]"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="flex flex-col gap-2 mt-6">
          <button
            onClick={handlePayment}
            className="bg-[#27A614] text-white py-2 rounded-md hover:bg-[#1F8B0F] transition shadow"
          >
            {t("payment.pay")}
          </button>
          <button
            onClick={() => navigate("/ticket-details")}
            className="bg-white/60 text-[#0A7307] py-2 rounded-md hover:bg-white border border-[#27A614]/30 transition"
          >
            {t("payment.back")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
