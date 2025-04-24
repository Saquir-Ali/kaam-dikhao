import React from 'react'
import { Link } from "react-router-dom";
import heroImg from "../../assets/hero-image5.png";

const HeroSection = () => {
    return (
        <section className="hero-section flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 min-h-[calc(100vh-4rem)]">
            <div className="hero-text text-center md:text-left">
                <h1 className="hero-heading animate-fadeInUp">
                    Create <span>Stunning</span> Portfolios <br /> In Just Minutes 🚀
                </h1>
                <p className="hero-subtext animate-fadeInUp animation-delay-200">
                    Choose from professional templates, customize with ease, and get
                    your portfolio live instantly. Perfect for students and freshers!
                </p>
                <div className="mt-8 animate-fadeInUp animation-delay-400">
                    <Link to="/templates">
                        <button className="hero-btn inline-block">Get Started Now</button>
                    </Link>
                </div>
            </div>
            <img
                src={heroImg}
                alt="Portfolio Preview"
                className="hero-image w-full max-w-md lg:max-w-lg xl:max-w-xl mt-8 md:mt-0 rounded-xl shadow-2xl transform transition-transform duration-500 hover:scale-105 animate-fadeInUp animation-delay-600"
            />
        </section>
    )
}

export default HeroSection
