import Image from "next/image";
import styles from "./page.module.css";
import fs from "fs";
import path from "path";
import ScreenshotGallery from "../components/ScreenshotGallery";
import DownloadButton from "../components/DownloadButton";

// Function to get images from the public directory
async function getScreenshots() {
  const imageDir = path.join(process.cwd(), "public", "image");
  try {
    const files = await fs.promises.readdir(imageDir);
    // Filter for image files
    const imageFiles = files.filter((file) =>
      /\.(jpg|jpeg|png|webp)$/i.test(file)
    );
    return imageFiles.map((file) => `/image/${file}`);
  } catch (error) {
    console.error("Error reading image directory:", error);
    return [];
  }
}

export default async function Home() {
  const screenshots = await getScreenshots();

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logoContainer}>
            <Image
              src="/logo.png"
              alt="Lume Logo"
              width={40}
              height={40}
              className={styles.logo}
            />
            <span className={styles.brandName}>Lume</span>
          </div>
          <nav className={styles.nav}>
            <a href="#features" className={styles.navLink}>
              Recursos
            </a>
            <DownloadButton className={styles.navButton}>
              Baixar App
            </DownloadButton>
          </nav>
        </div>
      </header>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>
              ✨ 100% Gratuito • Pensado para TDAH 🧠
            </div>
            <h1 className={styles.title}>
              Organize sua vida.
              <br />
              <span className={styles.highlight}>Evolua seu nível.</span>
            </h1>
            <p className={styles.subtitle}>
              Lume une organização pessoal, financeiro e gamificação para manter
              seu cérebro engajado. Transforme tarefas em dopamina e conquiste
              seus objetivos.
            </p>

            <div className={styles.ctaGroup}>
              <DownloadButton className={styles.buttonPrimary}>
                Download para Android
              </DownloadButton>
              {/* <button className={styles.buttonSecondary}>Ver em Ação</button> */}
            </div>

            <div className={styles.trustBadges}>
              <span>+Produtividade,</span>
              <span>Gamificado,</span>
              <span>Financeiro.</span>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.showcase}>
        <div
          className={styles.container}
          style={{ overflow: "hidden", padding: 0, maxWidth: "100%" }}
        >
          {/* Componente Cliente que cuida do Drag e Lightbox */}
          <ScreenshotGallery images={screenshots} />
        </div>
      </section>
      <section id="features" className={styles.features}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Por que usar o Lume?</h2>
            <p className={styles.sectionSubtitle}>
              Mais do que uma lista de tarefas. Um sistema completo para sua
              evolução pessoal.
            </p>
          </div>

          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>🎮</div>
              <h3 className={styles.featureTitle}>Gamificação Real</h3>
              <p className={styles.featureText}>
                Ganhe XP a cada tarefa concluída. Suba de nível, desbloqueie
                conquistas e torne a produtividade viciante (no bom sentido).
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>🔔</div>
              <h3 className={styles.featureTitle}>Rotina Blindada</h3>
              <p className={styles.featureText}>
                Notificações inteligentes que persistem mesmo se você reiniciar
                o celular. Alarmes de 24h, 30m e &quot;Na Hora&quot; para você
                nunca esquecer.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>💰</div>
              <h3 className={styles.featureTitle}>Controle Financeiro</h3>
              <p className={styles.featureText}>
                Registre receitas e despesas vinculado às suas tarefas. Saiba
                exatamente para onde vai seu dinheiro.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.iconWrapper}>🌙</div>
              <h3 className={styles.featureTitle}>Modo Escuro & Estilo</h3>
              <p className={styles.featureText}>
                Interface moderna, pensada no conforto visual. Escolha entre
                temas Claro e Escuro com um toque.
              </p>
            </div>
          </div>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>
            &copy; {new Date().getFullYear()} Lume. Desenvolvido por Saulo
            Pavanello.
          </p>
        </div>
      </footer>
    </main>
  );
}
