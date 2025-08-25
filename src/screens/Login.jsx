import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase"; // ajuste o caminho conforme o seu projeto

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const validateEmail = (email) => email.length > 0 && email.includes("@");
  const validatePassword = (password) => password.length > 0;

  const handleLogin = async () => {
    const newErrors = {};
    if (!validateEmail(form.email)) newErrors.email = t("login.errors.invalidEmail");
    if (!validatePassword(form.password)) newErrors.password = t("login.errors.password");

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setMessage({ type: "", text: "" });
      return;
    }

    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, form.email, form.password);
      setMessage({ type: "success", text: t("login.success") });

      // Redireciona para o menu principal
      setTimeout(() => navigate("/mainmenu"), 1000);
    } catch (error) {
      console.error("Erro no login:", error);

      let text = t("login.errors.invalid"); // fallback genérico

      // Tratamento de erros do Firebase
      switch (error.code) {
        case "auth/user-not-found":
          text = t("login.errors.userNotFound");
          break;
        case "auth/wrong-password":
          text = t("login.errors.wrongPassword");
          break;
        case "auth/invalid-email":
          text = t("login.errors.invalidEmail");
          break;
        default:
          text = t("login.errors.invalid");
      }

      setMessage({ type: "error", text });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-[95px] px-4 pb-12 bg-white text-black font-sfpro">
      <div className="max-w-lg mx-auto bg-white p-6 space-y-5 rounded-md shadow-md">
        <h2 className="text-2xl font-bold text-center">{t("login.title")}</h2>

        {["email", "password"].map((field) => (
          <div key={field}>
            <label className="block mb-1 font-medium">{t(`login.${field}`)}</label>
            <input
              id={field}
              type={field === "password" ? "password" : "text"}
              value={form[field]}
              onChange={handleChange}
              placeholder={t(`login.placeholders.${field}`)}
              className={`w-full p-3 border border-[#27A614] rounded-md text-black ${
                errors[field] ? "border-red-500" : ""
              }`}
              autoComplete={field === "password" ? "new-password" : "off"}
            />
            {errors[field] && <p className="text-red-600 text-sm mt-1">{errors[field]}</p>}
          </div>
        ))}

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

        <div className="flex flex-col gap-2 pt-2">
          <button
            onClick={handleLogin}
            disabled={loading}
            className="bg-[#0A7307] text-white py-2 rounded-md hover:bg-[#27A614] transition"
          >
            {loading ? t("login.loading") : t("login.continue")}
          </button>
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-200 text-black py-2 rounded-md hover:bg-gray-300 transition"
          >
            {t("login.back")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
