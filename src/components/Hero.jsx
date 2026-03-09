import { Button } from "@/components/ui/button";
import Slider from "react-slick";
import { Circle } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";



const slides = [
  {
    title: "Discover the Latest Trends",
    subtitle: "Shop the best deals from top brands today.",
    image: "/images/slide1.jpg",
  },
  {
    title: "Upgrade Your Style",
    subtitle: "Exclusive collections just for you.",
    image: "/images/slide2.jpg",
  },
  {
    title: "Summer Sale is Here",
    subtitle: "Get up to 50% off on select items.",
    image: "/images/slide6.jpg",
  },
];

// Custom Arrows
function NextArrow({ onClick }) {
  return (
    <div
      className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg transition"
      onClick={onClick}
    >
        <ChevronRight className="text-black text-2xl" />
    </div>
  );
}

function PrevArrow({ onClick }) {
  return (
    <div
      className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg transition"
      onClick={onClick}
    >
        <ChevronLeft className="text-black text-2xl" />
    </div>
  );
}

export default function HeroCarousel() {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    fade: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 6000,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    appendDots: (dots) => (
      <div>
        <ul className="flex justify-center gap-3 absolute bottom-8 w-full">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <Circle className="text-white opacity-50 hover:opacity-100 text-sm cursor-pointer transition" />
    ),
  };

  return (
    <section className="relative w-full">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div
              className="relative w-full flex justify-center items-center bg-cover bg-center min-h-[60vh] sm:min-h-[70vh] md:min-h-[75vh]"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-black/60"></div>

              <motion.div
                className="relative z-20 text-center px-4 max-w-4xl flex flex-col items-center justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-white drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl mb-6 text-white/90 drop-shadow-md">
                  {slide.subtitle}
                </p>
                <Button onClick={() => navigate('/shop')} className="bg-white text-blue-950 hover:bg-gray-100 px-8 py-3 rounded-lg shadow-lg transition-all transform hover:scale-105">
                  Shop Now
                </Button>
              </motion.div>



              {/* Floating Decorative Circles */}
              <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-blue-500/30 blur-3xl animate-pulse"></div>
              <div className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-pink-500/20 blur-2xl animate-pulse"></div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
