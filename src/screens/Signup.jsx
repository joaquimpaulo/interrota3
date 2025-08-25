import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase"; // ajuste conforme o seu projeto

const Signup = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    familyContact: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  // Validações simples
  const validateContact = (c) => /^[89]\d{8}$/.test(c);
  const validateEmail = (e) => e.length > 0 && e.includes("@");

  const handleSignup = async () => {
    const newErrors = {};

    if (!form.name) newErrors.name = t("signup.errors.name");
    if (!validateEmail(form.email)) newErrors.email = t("signup.errors.invalidEmail");
    if (!validateContact(form.contact)) newErrors.contact = t("signup.errors.contact");
    if (!form.address) newErrors.address = t("signup.errors.address");
    if (!validateContact(form.familyContact)) newErrors.familyContact = t("signup.errors.familyContact");
    if (!form.password || form.password.length < 6) newErrors.password = t("signup.errors.weakPassword");

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setMessage({ type: "", text: "" });
      return;
    }

    setLoading(true);

    try {
      // Criar usuário no Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const user = userCredential.user;

      // Salvar dados adicionais no Firestore
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: form.name,
        email: form.email,
        contact: form.contact,
        address: form.address,
        familyContact: form.familyContact,
        createdAt: serverTimestamp(),
      });

      setMessage({ type: "success", text: t("signup.success") });

      // Redireciona para o menu principal
      setTimeout(() => navigate("/mainmenu"), 1000);
    } catch (error) {
      console.error("Erro no signup:", error);

      let text = t("signup.errors.invalid"); // fallback genérico

      // Tratamento de erros do Firebase
   switch (error.code) {
  case "auth/email-already-in-use":
    text = t("signup.errors.emailInUse");
    break;
  case "auth/weak-password":
    text = t("signup.errors.weakPassword");
    break;
  case "auth/invalid-email":
    text = t("signup.errors.invalidEmail");
    break;
  default:
    text = t("signup.errors.invalid");
}


      setMessage({ type: "error", text });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-[95px] px-4 pb-12 bg-white text-black font-sfpro">
      <div className="max-w-lg mx-auto bg-white p-6 space-y-5 rounded-md shadow-md">
        <h2 className="text-2xl font-bold text-center">{t("signup.title")}</h2>

        {/** Campos do formulário */}
        {["name", "email", "contact", "address", "familyContact", "password"].map((field) => (
          <div key={field}>
            <label className="block mb-1 font-medium">{t(`signup.${field}`)}</label>
            <input
              id={field}
              type={field === "password" ? "password" : "text"}
              value={form[field]}
              onChange={handleChange}
              placeholder={t(`signup.placeholders.${field}`)}
              className={`w-full p-3 border border-[#27A614] rounded-md text-black ${
                errors[field] ? "border-red-500" : ""
              }`}
            />
            {errors[field] && <p className="text-red-600 text-sm mt-1">{errors[field]}</p>}
          </div>
        ))}

        {/** Mensagem de sucesso ou erro */}
        {message.text && (
          <div
            role="alert"
            className={`p-3 rounded-lg text-sm font-medium ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-700 text-white"
            }`}
          >
            {message.text}
          </div>
        )}

        {/** Botões */}
        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={handleSignup}
            disabled={loading}
            className="bg-[#0A7307] text-white py-2 rounded-md hover:bg-[#27A614] transition"
          >
            {loading ? t("signup.loading") : t("signup.continue")}
          </button>
          <button
            onClick={() => navigate("/")}
            className="bg-gray-200 text-black py-2 rounded-md hover:bg-gray-300 transition"
          >
            {t("signup.back")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;
