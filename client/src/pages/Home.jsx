import Contact from "../component/Contact";
import Footer from "../component/Footer";
import Hero from "../component/Hero";
import Project from "../component/Project";
import Services from "../component/Services";
import Techstack from "../component/TechStack";


const Home = () => {
    return (
        <div>
            <Hero />
            <Techstack />
            <Project />
            <Services />
            <Contact />
            <Footer />
        </div>
    );
};

export default Home;
