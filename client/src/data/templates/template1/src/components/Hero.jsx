const Hero = ({ name, title, bio }) => (
    <section id="about" className="py-20 bg-gray-50 text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-slate-800">{name}</h1>
        <h2 className="text-xl text-slate-600 mt-2">{title}</h2>
        <p className="mt-4 text-slate-700">{bio}</p>
      </div>
    </section>
  );
  
  export default Hero;
  