import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
// import Results from './components/Results';
import HowToStart from './components/HowToStart';
import Footer from './components/Footer';
import Features from './components/Feature';
import OnlineCoaching from './components/OnlineCoaching';

function App() {
    return (
        <div className="landing-page font-sans antialiased">
            <Header />
            <main>
                <Hero />
                <About />
                <WhyChooseUs />
                <Features />
                <OnlineCoaching />
                {/* <Results /> */}
                <HowToStart />
            </main>
            <Footer />
        </div>
    );
}

export default App;
