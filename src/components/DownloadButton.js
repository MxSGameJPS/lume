"use client";

import { useState } from "react";
import styles from "./DownloadButton.module.css";
import { FaWhatsapp, FaGooglePlay } from "react-icons/fa"; // Usando react-icons se disponível, ou fallback

export default function DownloadButton({ className, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className={className} onClick={() => setIsOpen(true)}>
        {children}
      </button>

      {isOpen && (
        <div className={styles.overlay} onClick={() => setIsOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.closeButton}
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>

            <div className={styles.icon}>🚧</div>

            <h3 className={styles.title}>Acesso Antecipado</h3>

            <p className={styles.text}>
              O <strong>Lume</strong> está atualmente em fase de{" "}
              <strong>Teste Fechado</strong> na Google Play Store.
              <br />
              <br />
              Para participar e ter acesso exclusivo, entre em contato conosco
              pelo WhatsApp.
            </p>

            <a
              href="https://wa.me/5551993392983?text=Ol%C3%A1!%20Gostaria%20de%20participar%20do%20teste%20fechado%20do%20Lume%20App."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappButton}
            >
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
