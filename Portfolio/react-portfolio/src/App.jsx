import About from "./sections/About";
import Hobbies from "./sections/Hobbies";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Services from "./sections/Services";
import Toolkit from "./sections/Toolkit";
import Projects from "./sections/Projects";
import Navigation from "./components/Navigation";

export default function App() {
    return (
        <div className="portfolio-layout">
            <a className="skip-link" href="#content">Skip to portfolio content</a>
            <aside className="profile-sidebar" aria-label="About Me"><About /></aside>
            <main id="content" className="content-pane" tabIndex={-1} aria-label="Portfolio content">
                <Navigation />
                <section id="hobbies" aria-label="Hobbies and interests"><Hobbies /></section>
                <section id="experience" aria-label="Experience and skills"><Experience /></section>
                <section id="education" aria-label="Education"><Education /></section>
                <section id="services" aria-label="Services"><Services /></section>
                <section id="toolkit" aria-label="Toolkit"><Toolkit /></section>
                <section id="projects" aria-label="Projects"><Projects /></section>
            </main>
        </div>
    );
}
