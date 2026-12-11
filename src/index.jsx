import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { I18nextProvider, initReactI18next } from "react-i18next";
import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";
import "aos/dist/aos.css";
import App from "./App";

i18n
    .use(HttpBackend)
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        backend: {
            loadPath: "/locales/{{lng}}.json",
        },
        // Langues disponibles : "fr-FR" devient "fr", "en-US" devient "en"
        supportedLngs: ["en", "fr"],
        fallbackLng: "en",
        interpolation: {
            escapeValue: false,
        },
    });

// Met à jour la langue de la page et la méta description à chaque changement de langue
i18n.on("languageChanged", () => {
    document.documentElement.lang = i18n.resolvedLanguage;
    const description = i18n.t("meta.description");
    document
        .querySelectorAll(
            'meta[name="description"], meta[property="og:description"]',
        )
        .forEach((meta) => meta.setAttribute("content", description));
});

const root = createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <I18nextProvider i18n={i18n}>
            <App />
        </I18nextProvider>
    </React.StrictMode>
);