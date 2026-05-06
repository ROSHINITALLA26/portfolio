import Head from 'next/head'
import styles from '@/styles/Home.module.css'

export default function Home() {
  return (
    <>
      <Head>
        <title>Talla Roshini | Portfolio</title>

        <meta
          name="description"
          content="Portfolio of Talla Roshini"
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />
      </Head>

      <main className={styles.main}>

        {/* NAVBAR */}
        <nav className={styles.navbar}>

          <div className={styles.logo}>
            TR
          </div>

          <ul className={styles.navLinks}>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="mailto:roshinitalla26@gmail.com">Contact</a></li>
          </ul>

          <div className={styles.socials}>
            <a
              href="https://github.com/ROSHINITALLA26"
              target="_blank"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/roshini-talla-503202322"
              target="_blank"
            >
              LinkedIn
            </a>
          </div>

        </nav>

        {/* HERO SECTION */}
        <section id="home" className={styles.hero}>

          <div className={styles.heroContent}>

            <h1>
              Turning Ideas Into
              <br />
              Reality With Code.
            </h1>

            <p>
              Passionate Computer Science student focused on
              Full Stack Development, AI, and scalable web
              applications. Building impactful software solutions
              with modern technologies.
            </p>

            <div className={styles.buttons}>

              <a
                href="mailto:roshinitalla26@gmail.com"
                className={styles.contactBtn}
              >
                Contact
              </a>

            </div>

          </div>

        </section>

        {/* SKILLS */}
        <section id="about" className={styles.section}>
          <h2>Skills</h2>

          <div className={styles.cards}>

            <div className={styles.card}>
              <h3>Languages</h3>
              <p>Python, Java, C, JavaScript</p>
            </div>

            <div className={styles.card}>
              <h3>Frontend</h3>
              <p>ReactJS, NextJS, HTML, CSS</p>
            </div>

            <div className={styles.card}>
              <h3>Backend</h3>
              <p>REST APIs, MySQL, SQL</p>
            </div>

          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className={styles.section}>
          <h2>Projects</h2>

          <div className={styles.cards}>

            <div className={styles.card}>
              <h3>AIRA</h3>

              <p>
                AI-powered career companion with resume analysis
                and recommendation systems.
              </p>
            </div>

            <div className={styles.card}>
              <h3>Smart Attendance</h3>

              <p>
                Face recognition attendance system using OpenCV
                and machine learning.
              </p>
            </div>

            <div className={styles.card}>
              <h3>Trend Forecasting</h3>

              <p>
                Predictive analytics and sentiment-based alert
                system using APIs.
              </p>
            </div>

          </div>
        </section>

      </main>
    </>
  )
}