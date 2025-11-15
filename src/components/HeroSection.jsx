export function HeroSection({ title, subtitle, backgroundImage }) {
  return (
    <section
      className="relative h-96 md:h-[500px] flex items-center justify-center text-center text-white fade-in-up"
      style={{
        backgroundImage: backgroundImage
          ? `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${backgroundImage})`
          : undefined,
        backgroundColor: backgroundImage ? undefined : '#1e40af',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{title}</h1>
        <p className="text-lg md:text-xl text-gray-100">{subtitle}</p>
      </div>
    </section>
  )
}
