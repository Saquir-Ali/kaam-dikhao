import React from 'react'

const HowItWorks = () => {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20 px-6">
    {" "}
    <h2 className="text-4xl font-bold text-center text-slate-800 mb-16">
      {" "}
      Get Your Portfolio Live in 3 Easy Steps
    </h2>
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
      <div className="how-card transform transition-transform duration-300 hover:scale-105">
        <div className="step-number">1</div>
        <h3 className="step-title">Choose a Template</h3>
        <p className="step-text">
          Browse our curated collection of modern portfolio designs and
          select one that fits your style.
        </p>
      </div>

      <div className="how-card transform transition-transform duration-300 hover:scale-105">
        <div className="step-number">2</div>
        <h3 className="step-title">Customize Your Info</h3>
        <p className="step-text">
          Add your details, links, projects, and profile with our
          easy-to-use editor.
        </p>
      </div>

      <div className="how-card transform transition-transform duration-300 hover:scale-105">
        <div className="step-number">3</div>
        <h3 className="step-title">Share Your Portfolio</h3>
        <p className="step-text">
          Get a live link instantly. Share it with recruiters, friends, or
          on social media.
        </p>
      </div>
    </div>
  </section>
  )
}

export default HowItWorks
