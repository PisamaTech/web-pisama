import { Metadata } from "next";
import Link from "next/link";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";

const slug = "cuantos-pacientes-cubrir-costo-consultorio";
const pageTitle =
  "¿Cuántos pacientes necesitas para cubrir el costo del consultorio?";
const pageDescription =
  "Calcula cuántas sesiones pagan tu consultorio en Montevideo: fórmula simple, ejemplos con precios reales por hora y comparación con un alquiler fijo.";

export const metadata: Metadata = {
  title: "¿Cuántos pacientes necesitas para pagar el consultorio?",
  description: pageDescription,
  keywords: [
    "cuántos pacientes necesito para cubrir el consultorio",
    "costo consultorio montevideo",
    "alquiler consultorio por hora precio",
    "punto de equilibrio consultorio",
    "rentabilidad consulta psicología uruguay",
  ],
  alternates: {
    canonical: `/blog/${slug}`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "article",
    publishedTime: "2026-12-25T00:00:00Z",
    authors: ["Gastón Campo"],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: pageTitle,
  description: pageDescription,
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  mainEntityOfPage: `${siteConfig.url}/blog/${slug}`,
  author: {
    "@type": "Person",
    name: "Gastón Campo",
    url: `${siteConfig.url}/sobre-nosotros`,
  },
  publisher: {
    "@type": "Organization",
    name: "Espacio PISAMA",
    url: siteConfig.url,
  },
};

// Sesiones calculadas con un honorario de ejemplo de $1.500, redondeadas hacia arriba.
const weeklyCosts = [
  {
    hours: 4,
    standard: "$800",
    standardSessions: 1,
    premium: "$1.000",
    premiumSessions: 1,
  },
  {
    hours: 8,
    standard: "$1.440",
    standardSessions: 1,
    premium: "$1.840",
    premiumSessions: 2,
  },
  {
    hours: 12,
    standard: "$1.920",
    standardSessions: 2,
    premium: "$2.520",
    premiumSessions: 2,
  },
  {
    hours: 16,
    standard: "$2.240",
    standardSessions: 2,
    premium: "$3.040",
    premiumSessions: 3,
  },
  {
    hours: 20,
    standard: "$2.400",
    standardSessions: 2,
    premium: "$3.400",
    premiumSessions: 3,
  },
];

const linkClass =
  "text-secondary-500 font-semibold hover:text-secondary-400 hover:underline";
const h2Class = "text-3xl font-bold text-primary mb-6";
const h3Class = "text-xl font-semibold text-primary mb-2";
const pClass = "text-foreground/90 mb-4";
const boxClass = "bg-content2 rounded-lg p-6 mb-6";
const thClass = "p-3 text-left font-semibold text-primary";
const tdClass = "p-3 text-foreground/90";

export default function CuantosPacientesPage() {
  const breadcrumbItems = [
    { name: "Inicio", url: siteConfig.url },
    { name: "Blog", url: `${siteConfig.url}/blog` },
    {
      name: "Cuántos pacientes necesitas",
      url: `${siteConfig.url}/blog/${slug}`,
    },
  ];

  return (
    <>
      <BreadcrumbSchema items={breadcrumbItems} />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        type="application/ld+json"
      />
      <section className="bg-content4 w-full">
        <div className="container mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </section>

      <article className="py-16">
        <div className="container max-w-4xl mx-auto px-4">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              {pageTitle}
            </h1>
            <p className="text-xl text-foreground/80 mb-4">
              Si alquilas por hora, menos de los que imaginas: con 4 horas
              semanales, una sola sesión puede pagar el consultorio de toda la
              semana. Aquí tienes las cuentas para hacerlas con tus números.
            </p>
            <p className="text-sm text-foreground/60">
              Por Gastón Campo, psicólogo y fundador de Espacio PISAMA · 25 de
              diciembre, 2026
            </p>
          </header>

          <section className="mb-12">
            <p className={pClass}>
              Atender por tu cuenta da vértigo, y buena parte de ese vértigo es
              económico: ¿y si alquilo un consultorio y no lleno la agenda? Es
              una duda razonable, y se responde con una división.
            </p>
            <p className={pClass}>
              Todos los precios están en pesos uruguayos. Para los ejemplos uso
              un honorario de <strong>$1.500 por sesión</strong>. No es una
              recomendación, solo un número para calcular. Si todavía no
              definiste el tuyo, empieza por la guía sobre{" "}
              <Link
                className={linkClass}
                href="/blog/como-fijar-tarifas-psicologo-uruguay"
              >
                cómo fijar tus tarifas
              </Link>
              .
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2Class}>La cuenta básica</h2>
            <div className={boxClass}>
              <p className="text-lg font-semibold text-primary">
                Costo del consultorio ÷ lo que cobras por sesión = sesiones que
                necesitas para cubrirlo
              </p>
            </div>
            <p className={pClass}>
              Redondea siempre hacia arriba, porque no existe media sesión. Lo
              importante es qué pones en la primera parte de la cuenta: con un
              alquiler fijo, ese costo es el mismo atiendas a dos personas o a
              veinte. Con un alquiler por hora, depende de las horas que
              reservas.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2Class}>
              Cuántas sesiones cubren tu semana si alquilas por hora
            </h2>
            <p className={pClass}>
              En Espacio PISAMA la hora cuesta $220 en un consultorio Estándar y
              $270 en uno Premium. A partir de 4 horas semanales baja $20, y
              sigue bajando $20 por cada 4 horas más, hasta llegar a $120 y
              $170. El descuento se aplica a todas las horas de esa semana.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-content2">
                    <th className={thClass}>Horas por semana</th>
                    <th className={thClass}>Costo Estándar</th>
                    <th className={thClass}>Sesiones que lo cubren</th>
                    <th className={thClass}>Costo Premium</th>
                    <th className={thClass}>Sesiones que lo cubren</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyCosts.map((row) => (
                    <tr key={row.hours} className="border-b border-content4">
                      <td className={tdClass}>{row.hours}</td>
                      <td className={tdClass}>{row.standard}</td>
                      <td className={tdClass}>{row.standardSessions}</td>
                      <td className={tdClass}>{row.premium}</td>
                      <td className={tdClass}>{row.premiumSessions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-foreground/60 mb-6">
              Costo por semana. Sesiones calculadas a $1.500 cada una y
              redondeadas hacia arriba.
            </p>
            <p className={pClass}>
              Con 8 horas en un consultorio Estándar pagas $1.440 por semana. Si
              las ocupas todas, la primera sesión cubre el espacio y las otras
              siete quedan para el resto de tus gastos y tu ingreso.
            </p>
            <p className={pClass}>
              ¿Y si recién empiezas y tienes un solo paciente? Reservas una hora
              y pagas $220. No hay mínimo de horas ni contrato. Puedes ver todos
              los tramos en la{" "}
              <Link className={linkClass} href="/precios">
                página de precios
              </Link>
              .
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2Class}>La misma cuenta con un alquiler fijo</h2>
            <p className={pClass}>
              Supongamos un consultorio de $20.000 por mes, sin contar luz,
              internet, limpieza ni muebles. A $1.500 por sesión, necesitas{" "}
              <strong>14 sesiones al mes</strong> solo para pagar el alquiler.
            </p>
            <p className={pClass}>
              Si atiendes 4 horas por semana, son 16 sesiones al mes: te quedan
              dos después de pagar el espacio. Con esas mismas 4 horas en un
              consultorio Estándar por hora, pagas $3.200 al mes (contando
              cuatro semanas) y lo cubres con 3 sesiones. Te quedan 13.
            </p>
            <p className={pClass}>
              El alquiler fijo también tiene su lugar. Puede convenirte si
              atiendes a tiempo completo, si compartes el gasto con colegas o si
              necesitas un espacio decorado y equipado a tu manera. Lo comparo en
              detalle en{" "}
              <Link
                className={linkClass}
                href="/blog/consultorio-propio-vs-alquiler-por-hora"
              >
                consultorio propio vs. alquiler por hora
              </Link>
              .
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2Class}>
              Cubrir el consultorio no es lo mismo que vivir de la consulta
            </h2>
            <p className={pClass}>
              El espacio es solo uno de tus gastos. También están los aportes,
              los impuestos, la supervisión, la formación y quizás un contador.
              Para saber cuántas sesiones necesitas de verdad, usa esta versión:
            </p>
            <div className={boxClass}>
              <p className="text-lg font-semibold text-primary">
                (Otros gastos del mes + lo que quieres ganar) ÷ (honorario −
                costo de la hora de consultorio) = sesiones al mes
              </p>
            </div>
            <p className={pClass}>
              Dos ejemplos, con $12.000 de otros gastos mensuales y un
              consultorio Estándar:
            </p>
            <ul className="space-y-3 mb-6 text-foreground/90 list-disc pl-6">
              <li>
                <strong>Para no perder dinero:</strong> con pocas horas
                semanales pagas $220 la hora, así que cada sesión te deja
                $1.280. Necesitas 10 sesiones al mes, entre 2 y 3 por semana.
              </li>
              <li>
                <strong>Para ganar $40.000:</strong> con 10 horas semanales la
                hora baja a $180 y cada sesión te deja $1.320. Necesitas 40
                sesiones al mes, unas 10 por semana.
              </li>
            </ul>
            <p className={pClass}>
              Los impuestos y aportes cambian según tu situación. Consulta con
              un contador cuánto poner en «otros gastos» antes de tomar
              decisiones con este resultado.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2Class}>Tres cosas que mueven el resultado</h2>

            <h3 className={h3Class}>1. Las horas que reservas y no usas</h3>
            <p className={pClass}>
              Si reservas 4 horas y atiendes 3, pagas $800 igual, y cada sesión
              pasa a costarte unos $267 de consultorio en lugar de $200. Cuando
              empiezas, conviene reservar a medida que confirmas pacientes.
            </p>

            <h3 className={h3Class}>2. Las cancelaciones</h3>
            <p className={pClass}>
              En PISAMA cancelas sin costo con más de 24 horas de anticipación.
              Si es con menos, la hora se factura, pero puedes reagendarla
              dentro de los 6 días siguientes a la reserva original. Ayuda mucho
              acordar con tus pacientes una política parecida desde la primera
              entrevista. Aquí está la{" "}
              <Link
                className={linkClass}
                href="/guia-de-uso/politica-de-cancelacion"
              >
                política de cancelación completa
              </Link>
              .
            </p>

            <h3 className={h3Class}>3. Cómo repartes tus horas</h3>
            <p className={pClass}>
              El descuento se calcula de lunes a domingo, sobre el total de
              horas de la semana. Siete horas en Estándar cuestan $1.400 y ocho
              cuestan $1.440: ese octavo paciente suma solo $40 a tu costo. Si
              atiendes a alguien cada quince días, prueba ubicarlo en la semana
              que te acerque al siguiente tramo.
            </p>
          </section>

          <section className="mb-12">
            <h2 className={h2Class}>Haz tu propia cuenta</h2>
            <ol className="space-y-3 mb-6 text-foreground/90 list-decimal pl-6">
              <li>Anota cuánto cobras por sesión.</li>
              <li>
                Cuenta las horas que ocuparías esta semana con los pacientes que
                ya tienes, no con los que esperas tener.
              </li>
              <li>
                Multiplica esas horas por el precio del tramo que te
                corresponde.
              </li>
              <li>
                Divide ese costo entre tu honorario y redondea hacia arriba.
              </li>
              <li>
                Repite la cuenta con tus otros gastos y con lo que quieres
                ganar.
              </li>
            </ol>
            <p className={pClass}>
              Si el número final te parece alto, el siguiente paso es trabajar
              en cómo llegar a más personas. Para eso escribí{" "}
              <Link
                className={linkClass}
                href="/blog/10-estrategias-conseguir-primeros-pacientes"
              >
                10 estrategias para conseguir tus primeros pacientes
              </Link>
              .
            </p>
          </section>

          <section className="bg-content2 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Empieza con las horas que ya tienes ocupadas
            </h2>
            <p className="text-foreground/90 mb-6">
              Reservas desde la app, sin contrato ni mínimo de horas, y pagas
              solo lo que reservas. Estamos en Parque Rodó, todos los días de 7 a
              23.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                className="bg-secondary text-white font-semibold rounded-lg px-6 py-3"
                href="/disponibilidad"
              >
                Ver horarios disponibles
              </Link>
              <Link
                className="border border-secondary text-secondary font-semibold rounded-lg px-6 py-3"
                href="/consultorios"
              >
                Conocer los consultorios
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
