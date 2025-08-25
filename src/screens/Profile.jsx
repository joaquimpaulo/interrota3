import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import FloatingNav from "../components/FloatingNav";

const Profile = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    contact: "",
    address: "",
    familyContact: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  // Carregar perfil do Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setProfile(docSnap.data());
          }
        } catch (error) {
          console.error("Erro ao carregar perfil:", error);
          setMessage({ type: "error", text: t("profile.loadError") });
        }
      } else {
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, [navigate, t]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProfile((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = async () => {
    if (
      !profile.name ||
      !/^[89]\d{8}$/.test(profile.contact) ||
      !profile.address ||
      !/^[89]\d{8}$/.test(profile.familyContact)
    ) {
      setMessage({ type: "error", text: t("profile.error") });
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      if (user) {
        await setDoc(
          doc(db, "users", user.uid),
          { ...profile, updatedAt: serverTimestamp() },
          { merge: true }
        );
        setMessage({ type: "success", text: t("profile.success") });
        setIsEditing(false); // volta para modo leitura
      }
    } catch (error) {
      console.error("Erro ao salvar perfil:", error);
      setMessage({ type: "error", text: t("profile.error") });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Erro ao deslogar:", error);
      setMessage({ type: "error", text: t("profile.logoutError") });
    }
  };

  return (
    <div className="min-h-screen max-w-lg mx-auto mt-16 bg-white text-black rounded-2xl shadow-lg p-8 space-y-6">
      <h2 className="text-3xl font-bold text-center">{t("profile.title")}</h2>

      {["name", "contact", "address", "familyContact"].map((field) => (
        <div key={field}>
          <label className="block mb-2 font-semibold">{t(`profile.${field}`)}</label>
          <input
            id={field}
            value={profile[field]}
            onChange={handleChange}
            type="text"
            readOnly={!isEditing}
            className={`w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#0A7307] ${
              isEditing ? "bg-white" : "bg-gray-100 cursor-not-allowed"
            }`}
            placeholder={t(`profile.placeholders.${field}`) || ""}
          />
        </div>
      ))}

      {message.text && (
        <div
          className={`p-3 rounded-md text-sm font-medium ${
            message.type === "error"
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="flex flex-col gap-3 mt-6">
        {isEditing ? (
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-[#0A7307] text-white py-3 rounded-md hover:bg-green-700 transition font-semibold"
          >
            {loading ? t("profile.saving") : t("profile.save")}
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 text-white py-3 rounded-md hover:bg-yellow-600 transition font-semibold"
          >
            {t("profile.edit")}
          </button>
        )}
{/* 
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-200 text-gray-800 py-3 rounded-md hover:bg-gray-300 transition font-semibold"
        >
          {t("profile.back")}
        </button> */}

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-3 rounded-md hover:bg-red-600 transition font-semibold"
        >
          {t("profile.logout")}
        </button>
      </div>

      <FloatingNav />
    </div>
  );
};

export default Profile;
