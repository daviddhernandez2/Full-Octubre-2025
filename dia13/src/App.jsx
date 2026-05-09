// src/App.jsx

import SliderDesdeCero from "../components/SliderDesdeCero.jsx";


const sliderImages = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&q=80",
  "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=1200&q=80",
];

const carouselImages = [
  "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800&q=80",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80",
];

const menuItems = [
  { label: "Inicio", href: "#" },
  {
    label: "Ropa",
    href: "#",
    children: [
      { label: "Sudaderas", href: "#sudaderas" },
      { label: "Camisetas", href: "#camisetas" },
      { label: "Pantalones", href: "#pantalones" },
    ],
  },
  { label: "Atletas", href: "#atletas" },
  { label: "Contacto", href: "#contacto" },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* MENÚ DESDE 0 */}
      <MenuDesdeCero items={menuItems} />

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        {/* SLIDER DESDE 0 */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Slider desde 0
          </h2>
          <SliderDesdeCero images={sliderImages} />
        </section>

        {/* CARROUSEL DESDE 0 */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">
            Carrousel desde 0
          </h2>
          <CarouselDesdeCero images={carouselImages} visibleCount={3} />
        </section>

        {/* SLIDER / CARROUSEL / MENÚ DE TERCEROS (NIVEL 3) */}
        <section className="space-y-8">
          <h2 className="text-2xl font-semibold mb-4">
            Ejemplos con librerías externas
          </h2>

          <div>
            <h3 className="text-lg font-medium mb-2">
              Slider de terceros (Swiper)
            </h3>
            <SwiperSlider images={sliderImages} />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">
              Carrousel de terceros (react-multi-carousel)
            </h3>
            <ReactMultiCarouselDemo images={carouselImages} />
          </div>

          <div>
            <h3 className="text-lg font-medium mb-2">
              Menú de terceros (headlessui)
            </h3>
            <HeadlessMenuDemo />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;