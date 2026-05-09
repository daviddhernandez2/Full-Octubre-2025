import { useLanguage } from "../../context/LanguageContext.jsx";

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="widget">
      <h3 className="widget-title">LanguageContext</h3>
      <p className="widget-label">Idioma actual</p>
      <span className="badge">
        {language === "es" ? "Español (es)" : "English (en)"}
      </span>
      <button className="btn secondary full" onClick={toggleLanguage}>
        Cambiar idioma
      </button>
      <p className="widget-caption">
        Aquí podrías traducir textos de la interfaz según el idioma.
      </p>
    </div>
  );
}