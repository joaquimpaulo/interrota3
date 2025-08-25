// src/pages/TicketDetails.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const TicketDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const purchase =
    location.state?.purchase ||
    JSON.parse(localStorage.getItem("purchase"));

  if (!purchase) {
    return (
      <div className="max-w-lg mx-auto mt-20 p-6 bg-white rounded-2xl shadow-lg text-center">
        <p className="text-black text-lg font-medium">
          Nenhum dado encontrado. Volte e preencha a compra.
        </p>
      </div>
    );
  }

  const handleProceed = () => {
    localStorage.setItem("ticket", JSON.stringify(purchase));
    navigate("/payment");
  };

  return (
    <div className="max-w-lg mx-auto mt-20 p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-8 text-center text-black">
        Detalhes do Bilhete
      </h2>

      <div className="space-y-5">
        {[
          { label: "Nome", value: purchase.passengerName },
          { label: "BI/Passaporte", value: purchase.idNumber },
          { label: "Companhia", value: purchase.company },
          { label: "Origem", value: purchase.departure },
          { label: "Destino", value: purchase.destination },
          { label: "Data", value: purchase.date },
          { label: "Quantidade", value: purchase.quantity },
          { label: "Total", value: `${purchase.total} MZN`, strong: true },
        ].map((item, index) => (
          <div key={index}>
            <label className="block text-sm font-semibold text-gray-700">
              {item.label}
            </label>
            <p
              className={`text-black ${
                item.strong ? "font-bold text-lg" : "font-medium"
              }`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={handleProceed}
        className="w-full mt-8 bg-[#27A614] text-white py-3 px-4 rounded-2xl shadow-md hover:bg-[#1E7A10] transition"
      >
        Confirmar e Prosseguir para Pagamento
      </button>
    </div>
  );
};

export default TicketDetails;
