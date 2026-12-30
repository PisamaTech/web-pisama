"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "Siempre todo impecable! Estoy en Pisama desde el 2021 y mi experiencia con el espacio es sumamente positiva. Destaco y valoro mucho el empeño que Gastón le pone en mejorar y agilizar las gestiones de los diferentes espacios lo que hacen que Pisama se diferencie de otros lugares!",
    name: "Nicolás Michel",
    initials: "NM",
    title: "Psicólogo · desde 2021 en Espacio Pisama",
    reviewUrl: "https://maps.app.goo.gl/TDjBeJFyiPTLcfyg9",
  },
  {
    quote:
      "Alquilé consultorio en Espacio Pisama durante tres años y mi experiencia fue sumamente positiva... es un espacio ideal para profesionales de la psicología: los consultorios son amplios, cómodos y están muy bien cuidados. Gastón y Ginanina siempre con la mejor disposición a la hora de gestionar el espacio, y también destaco el clima de respeto y colaboración entre colegas que en espacios compartidos es fundamental. Para mí fue una muy linda experiencia. Lo recomiendo totalmente.",
    name: "Noelia Prates Nuñez",
    initials: "NP",
    title: "Psicóloga · 3 años en Espacio Pisama",
    reviewUrl: "https://maps.app.goo.gl/uy8iBMA21BAqBSQp9",
  },
  {
    quote:
      "Excelente lugar para trabajar en un ambiente limpio y ordenado. Muy prolijo. Además, y esto es lo que más me gusta: total autonomía para ingresar y salir. Con un sistema que es muy cómodo tanto para reservar como para ingresar al lugar. Lo recomiendo",
    name: "Carla F",
    initials: "CF",
    title: "desde marzo de 2026 en Espacio Pisama",
    reviewUrl: "https://maps.app.goo.gl/2LHWTih5YwpoALgG9",
  },
  {
    quote:
      "Estuve trabajando ahí año y medio y recomiendo muchísimo. Gastón es super atento y ampliamente receptivo a las sugerencias. Siempre todo está super ordenado y pensado, desde los pañuelitos, la música en la sala de espera y los espacios limpios.\nHay varios psicólogos usando los espacios y la buena onda y ambiente de cooperación siempre están, siendo la clínica un espacio tan solitario, está bueno vernos y tener la potencialidad de compartir.\nPor otro lado, a efectos prácticos, considero que una de las cosas más positivas que tiene es que tenés tu propio usuario web y vos misma te vas agendando consultas semanalmente, borrando o re-agendado según vas hablando con tus pacientes, sin la necesidad de estar hablando con un intermediario para que te haga las modificaciones. Junto con esto, tenés tu código personal y entrás y salís del espacio sin necesidad de que haya alguien abriéndote.",
    name: "Laura Gaitan",
    initials: "LG",
    title: "Año y medio en Espacio Pisama",
    reviewUrl:
      "https://www.google.com/maps/contrib/107964262785558869711/reviews?hl=es-419",
  },
  {
    quote:
      "Este espacio es un excelente lugar para trabajar.\nEs un ambiente tranquilo y siempre limpio.\nGaston es atento y siempre está abierto a recibir cualquier sugerencia y a disposición para resolver cualquier inquietud.",
    name: "Lic. Valentina Xavier",
    initials: "VX",
    title: "Profesional en Espacio Pisama",
    reviewUrl:
      "https://www.google.com/maps/contrib/100652305223555920190/reviews?hl=es-419",
  },
];

type Testimonial = (typeof testimonials)[number];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const quoteId = useId();
  const [expanded, setExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(true);

  // Solo ofrecemos "Leer más" si el texto realmente queda recortado.
  useEffect(() => {
    const el = quoteRef.current;

    if (!el || expanded) return;

    const observer = new ResizeObserver(() => {
      setIsClamped(el.scrollHeight > el.clientHeight + 1);
    });

    observer.observe(el);

    return () => observer.disconnect();
  }, [expanded]);

  return (
    <Card className="flex flex-col bg-crema-suave transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-transparent hover:border-primary/10">
      <CardHeader className="flex items-start gap-4 p-6 pb-3">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-terracotta-suave font-bold text-sm text-white">
          {testimonial.initials}
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-display text-lg font-bold text-marron-cafe leading-tight">
            {testimonial.name}
          </p>
          <p className="min-h-8 font-sans text-xs text-marron-cafe/60">
            {testimonial.title}
          </p>
          <span className="text-yellow-400 text-sm tracking-tight">★★★★★</span>
        </div>
      </CardHeader>

      <CardBody className="flex-grow px-6 pb-4 pt-2">
        <blockquote
          ref={quoteRef}
          id={quoteId}
          className={`whitespace-pre-line border-l-4 border-terracotta-suave/40 pl-4 font-sans italic text-marron-cafe/90 text-sm leading-relaxed ${
            expanded ? "" : "h-[calc(6lh)] line-clamp-6"
          }`}
        >
          &quot;{testimonial.quote}&quot;
        </blockquote>
        {/* Se oculta con "invisible" para conservar el mismo alto en todas */}
        <button
          type="button"
          aria-controls={quoteId}
          aria-expanded={expanded}
          aria-label={`${expanded ? "Leer menos" : "Leer más"} de la reseña de ${testimonial.name}`}
          className={`mt-3 self-start py-1 text-sm font-semibold text-marron-cafe underline underline-offset-4 transition-colors hover:text-terracotta-suave cursor-pointer ${
            isClamped || expanded ? "" : "invisible"
          }`}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Leer menos" : "Leer más"}
        </button>
      </CardBody>

      <CardFooter className="px-6 pb-6 pt-0">
        <a
          href={testimonial.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-marron-cafe/20 px-4 py-1.5 text-xs font-semibold text-marron-cafe/70 transition-colors hover:border-terracotta-suave hover:text-terracotta-suave"
        >
          <span className="text-yellow-400">★</span>
          Ver reseña en Google
        </a>
      </CardFooter>
    </Card>
  );
}

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);

      const scrollRatio = scrollLeft / (scrollWidth - clientWidth || 1);
      const approxIndex = Math.round(scrollRatio * (testimonials.length - 1));
      setActiveIdx(approxIndex);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      checkScroll();
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const offset = direction === "left" ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="bg-content3 py-20 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold text-primary">
            Las <span className="text-secondary">Palabras</span> de quienes
            Vivieron la Experiencia Pisama.
          </h2>
          <a
            href="https://share.google/qYPO2cOTOMcytb3NM"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-marron-cafe/60 px-4 py-1.5 text-sm text-crema-suave transition-opacity hover:opacity-80"
          >
            <span className="text-yellow-400">★</span>
            Reseñas reales de Google
          </a>
        </div>

        <div className="relative mx-auto mt-12 group">
          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            className="flex items-start gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-2 no-scrollbar"
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0 snap-center md:snap-start px-1"
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>

          {/* Navigation Controls (Arrows) */}
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-[-10px] md:left-[-16px] top-44 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-crema-suave text-marron-cafe shadow-md hover:shadow-lg border border-marron-cafe/15 transition-all hover:bg-white hover:text-primary z-10 cursor-pointer"
              aria-label="Anterior"
            >
              <FaChevronLeft size={16} />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-[-10px] md:right-[-16px] top-44 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-crema-suave text-marron-cafe shadow-md hover:shadow-lg border border-marron-cafe/15 transition-all hover:bg-white hover:text-primary z-10 cursor-pointer"
              aria-label="Siguiente"
            >
              <FaChevronRight size={16} />
            </button>
          )}
        </div>

        {/* Dots Pagination */}
        <div className="flex justify-center gap-2 mt-4 md:hidden">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (scrollRef.current) {
                  const { scrollWidth, clientWidth } = scrollRef.current;

                  scrollRef.current.scrollTo({
                    left:
                      ((scrollWidth - clientWidth) * idx) /
                      (testimonials.length - 1),
                    behavior: "smooth",
                  });
                }
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIdx === idx ? "w-6 bg-primary" : "w-2 bg-marron-cafe/30"
              }`}
              aria-label={`Ir al testimonio ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
