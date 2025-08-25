// src/pages/TicketPurchase.jsx
import React, { useState, useEffect } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";

const TicketPurchase2 = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    idNumber: "",
    phone: "",
    familyContact: "",
    hasDisability: "no",
    disabilityDetails: "",
    company: "",
    departure: "Nampula",
    destination: "",
    date: "",
    quantity: 1,
    totalPrice: 0,
  });

  const [message, setMessage] = useState(null);

  const companies = {
    "Nagi Investimentos": ["Maputo", "Beira", "Quelimane"],
    "Entre Rios": ["Pemba", "Nacala", "Lichinga"],
    "Nagi Viagens": ["Tete", "Chimoio", "Inhambane"],
  };

  // atualizar preço
  useEffect(() => {
    let basePrice = 0;
    if (formData.destination) {
      if (["Maputo", "Tete", "Pemba"].includes(formData.destination)) basePrice = 1000;
      else if (["Beira", "Lichinga"].includes(formData.destination)) basePrice = 700;
      else basePrice = 500;
    }
    setFormData((prev) => ({
      ...prev,
      totalPrice: basePrice * prev.quantity,
    }));
  }, [formData.destination, formData.quantity]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.idNumber || !formData.phone || !formData.company || !formData.destination || !formData.date) {
      setMessage({ type: "error", text: "Preencha todos os campos obrigatórios!" });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    try {
      const history = JSON.parse(localStorage.getItem("ticketHistory")) || [];
      const newTicket = { ...formData, status: "pending" };
      history.push(newTicket);
      localStorage.setItem("ticketHistory", JSON.stringify(history));

      await addDoc(collection(db, "tickets"), {
        ...newTicket,
        createdAt: serverTimestamp(),
      });

      setMessage({ type: "success", text: "Bilhete registado com sucesso!" });
      setTimeout(() => {
        setMessage(null);
        navigate("/ticket-details", { state: newTicket });
      }, 2000);
    } catch (err) {
      console.error("Erro ao salvar bilhete:", err);
      setMessage({ type: "error", text: "Erro ao salvar bilhete. Tente novamente." });
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 mt-10 bg-white/30 backdrop-blur-md rounded-2xl shadow-xl border border-[#27A614]/20">
      <h2 className="text-2xl font-bold text-center text-black mb-6">Compra de Bilhete</h2>

      {message && (
        <div
          className={`p-3 mb-4 rounded-md text-sm font-medium ${
            message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-black">
        {/* Nome */}
        <div>
          <label className="block mb-1 font-medium">Nome completo</label>
          <input
            type="text"
            name="fullName"
            placeholder="Digite seu nome completo"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
            required
          />
        </div>

        {/* Nº Identificação */}
        <div>
          <label className="block mb-1 font-medium">Nº de identificação</label>
          <input
            type="text"
            name="idNumber"
            placeholder="Digite seu nº de identificação"
            value={formData.idNumber}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
            required
          />
        </div>

        {/* Telefone */}
        <div>
          <label className="block mb-1 font-medium">Telefone</label>
          <input
            type="tel"
            name="phone"
            placeholder="Digite seu telefone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
            required
          />
        </div>

        {/* Contacto Familiar */}
        <div>
          <label className="block mb-1 font-medium">Contacto familiar</label>
          <input
            type="tel"
            name="familyContact"
            placeholder="Digite o contacto de um familiar"
            value={formData.familyContact}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
          />
        </div>

        {/* Deficiência */}
        <div>
          <label className="block mb-1 font-medium">Possui deficiência?</label>
          <select
            name="hasDisability"
            value={formData.hasDisability}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
          >
            <option value="no">Não</option>
            <option value="yes">Sim</option>
          </select>
        </div>

        {formData.hasDisability === "yes" && (
          <div>
            <label className="block mb-1 font-medium">Detalhes da deficiência</label>
            <input
              type="text"
              name="disabilityDetails"
              placeholder="Descreva a deficiência"
              value={formData.disabilityDetails}
              onChange={handleChange}
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
            />
          </div>
        )}

        {/* Companhia */}
        <div>
          <label className="block mb-1 font-medium">Companhia</label>
          <select
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
            required
          >
            <option value="">Selecione a companhia</option>
            {Object.keys(companies).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Partida */}
        <div>
          <label className="block mb-1 font-medium">Partida</label>
          <input
            type="text"
            name="departure"
            value={formData.departure}
            readOnly
            className="w-full p-3 border rounded-md bg-gray-100"
          />
        </div>

        {/* Destino */}
        <div>
          <label className="block mb-1 font-medium">Destino</label>
          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
            required
            disabled={!formData.company}
          >
            <option value="">Selecione o destino</option>
            {formData.company &&
              companies[formData.company].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))
            }
          </select>
        </div>

        {/* Data */}
        <div>
          <label className="block mb-1 font-medium">Data</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
            required
          />
        </div>

        {/* Quantidade */}
        <div>
          <label className="block mb-1 font-medium">Quantidade</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="1"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#27A614]"
          />
        </div>

        {/* Total */}
        <p className="font-semibold text-black">Total: {formData.totalPrice} MT</p>

        <button
          type="submit"
          className="w-full bg-[#27A614] text-white py-3 rounded-md hover:bg-[#1F8B0F] transition shadow-md active:scale-95"
        >
          Continuar
        </button>
      </form>
    </div>
  );
};

export default TicketPurchase2;
