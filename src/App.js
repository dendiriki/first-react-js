import logo from './logo.svg';
import "./App.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="logo">
                    Dendi<span>.dev</span>
                </div>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#contact">Contact</a>
                </div>
            </div>
        </nav>
    );
}

function Header() {
    return (
        <header id="home" className="hero">
            <div className="hero-content">
                <p className="greeting">Hello, I'm Dendi 👋</p>

                <h1>
                    I'm learning to become a
                    <span> better programmer.</span>
                </h1>

                <p className="hero-description">
                    Currently learning web development, React,
                    JavaScript, and improving my programming skills
                    step by step.
                </p>

                <a href="#skills" className="hero-button">
                    Explore My Skills
                </a>
            </div>
        </header>
    );
}

function About() {
    return (
        <section id="about" className="section about">
            <div className="section-container">
                <p className="section-label">ABOUT ME</p>

                <h2>Learning. Building. Improving.</h2>

                <p className="section-description">
                    Saya sedang membangun kemampuan programming secara
                    bertahap. Saya percaya bahwa memahami dasar dengan
                    baik jauh lebih penting daripada terburu-buru
                    mempelajari teknologi yang terlalu banyak.
                </p>
            </div>
        </section>
    );
}

function Skills() {
    return (
        <section id="skills" className="section skills">
            <div className="section-container">
                <p className="section-label">MY SKILLS</p>

                <h2>Technologies I'm Learning</h2>

                <div className="skills-grid">
                    <div className="skill-card">
                        <div className="skill-icon">JS</div>
                        <h3>JavaScript</h3>
                        <p>
                            Learning the fundamentals of modern
                            JavaScript.
                        </p>
                    </div>

                    <div className="skill-card">
                        <div className="skill-icon">⚛</div>
                        <h3>React</h3>
                        <p>
                            Learning components, props, state,
                            and modern React.
                        </p>
                    </div>

                    <div className="skill-card">
                        <div className="skill-icon">PHP</div>
                        <h3>PHP</h3>
                        <p>
                            Building web applications and learning
                            backend development.
                        </p>
                    </div>

                    <div className="skill-card">
                        <div className="skill-icon">SQL</div>
                        <h3>SQL</h3>
                        <p>
                            Working with databases and managing
                            application data.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Contact() {
    return (
        <section id="contact" className="section contact">
            <div className="section-container contact-box">
                <p className="section-label">CONTACT</p>

                <h2>Let's build something together.</h2>

                <p>
                    This website will grow as my programming skills
                    grow.
                </p>

                <a
                    href="mailto:dendi@example.com"
                    className="contact-button"
                >
                    Send Me an Email
                </a>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="footer">
            <p>© 2026 Dendi. All rights reserved.</p>

            <p>
                Built while learning React.
            </p>
        </footer>
    );
}

function App() {
    return (
        <div className="app">
            <Navbar />

            <main>
                <Header />
                <About />
                <Skills />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

export default App;