
export default function HeroSection() {
  return (
    <section className="relative h-[500px] bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=600&fit=crop')"}}>
     
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
     
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Search the <span className="text-yellow-400">Right Vehicle</span>
        </h1>
      </div>
    </section>
  );
}