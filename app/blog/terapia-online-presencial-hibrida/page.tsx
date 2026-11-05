import { Card, CardBody } from "@heroui/card";
import { Metadata } from "next";
import Link from "next/link";
import {
  FaBalanceScale,
  FaCalendarAlt,
  FaCheckCircle,
  FaDoorOpen,
  FaLaptop,
} from "react-icons/fa";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title:
    "Terapia online, presencial o híbrida: cómo combinarlas en tu práctica en 2026 | Espacio Pisama",
  description:
    "Cuándo conviene la consulta presencial, cuándo la online y cómo armar un esquema híbrido sostenible: criterios por paciente, encuadre, agenda semanal y costos para profesionales independientes.",
  keywords: [
    "terapia online o presencial",
    "consulta híbrida psicología",
    "modalidad híbrida terapeutas",
    "atención online profesionales salud",
    "terapia presencial ventajas",
    "consultorio por hora modalidad híbrida",
    "encuadre terapia online",
    "psicólogo online uruguay 2026",
  ],
  alternates: {
    canonical: "/blog/terapia-online-presencial-hibrida",
  },
  openGraph: {
    title:
      "Terapia online, presencial o híbrida: cómo combinarlas en tu práctica en 2026",
    description:
      "Criterios para elegir la modalidad de cada consulta y pasos prácticos para armar un esquema híbrido sostenible.",
    type: "article",
    publishedTime: "2026-11-05T00:00:00Z",
    authors: ["Espacio PISAMA"],
  },
};

export default function TerapiaOnlinePresencialHibridaPage() {
  const breadcrumbItems = [
    {
      name: "Inicio",
      url: siteConfig.url,
    },
    {
      name: "Blog",
      url: `${siteConfig.url}/blog`,
    },
    {
      name: "Terapia online, presencial o híbrida",
      url: `${siteConfig.url}/blog/terapia-online-presencial-hibrida`,
    },
  ];

  return (
    <>
      <BreadcrumbSchema items={breadcrumbItems} />
      <section className="bg-content4 w-full">
        <div className="container mx-auto max-w-7xl px-4 py-3">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
      </section>

      <article className="py-16">
        <div className="container max-w-4xl mx-auto px-4">
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Terapia online, presencial o híbrida: cómo combinarlas en tu
              práctica en 2026
            </h1>
            <p className="text-xl text-foreground/80 mb-4">
              La pregunta ya no es si atender online o en persona, sino qué
              modalidad conviene a cada consulta y cómo organizar una agenda que
              combine ambas sin perder calidad ni encuadre.
            </p>
            <div className="flex gap-4 text-sm text-foreground/60">
              <time dateTime="2026-11-05">5 de noviembre, 2026</time>
              <span>•</span>
              <span>9 min de lectura</span>
            </div>
          </header>

          {/* Introducción */}
          <section className="mb-12">
            <p className="text-lg text-foreground/90 mb-4 leading-relaxed">
              Durante años, la atención online fue vista como un recurso de
              emergencia. Hoy forma parte de la práctica habitual de muchos
              psicólogos, coaches, nutricionistas y otros profesionales de la
              salud. Al mismo tiempo, buena parte de los consultantes sigue
              prefiriendo el encuentro en persona, y algunas disciplinas
              simplemente no pueden ejercerse a distancia.
            </p>
            <p className="text-lg text-foreground/90 mb-4 leading-relaxed">
              Entre ambos extremos aparece la modalidad híbrida: una práctica
              que combina sesiones presenciales y online según las necesidades
              de cada persona y de cada etapa del proceso.
            </p>
            <p className="text-lg text-foreground/90 mb-4 leading-relaxed">
              Combinar modalidades no consiste en ofrecer todo a todos. Requiere
              criterios claros, un encuadre explícito y una agenda pensada para
              que el cambio de formato no se convierta en desorden.
            </p>
          </section>

          {/* 1. No es una u otra */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6">
              1. No es una modalidad u otra: es la adecuada para cada caso
            </h2>
            <p className="text-foreground/90 mb-4 leading-relaxed">
              Pensar la modalidad como una elección única para toda la práctica
              suele llevar a dos errores. Quien trabaja solo de forma presencial
              puede perder consultantes que viven lejos o tienen horarios
              difíciles. Quien trabaja solo online puede quedarse sin
              herramientas cuando un proceso necesita la presencia física.
            </p>
            <p className="text-foreground/90 mb-4 leading-relaxed">
              Un enfoque más útil es preguntarse, para cada consulta, qué
              modalidad sostiene mejor el trabajo. La respuesta puede cambiar a
              lo largo del tiempo: un proceso que empieza en persona puede
              continuar online durante una mudanza, y uno que comenzó a
              distancia puede beneficiarse de algunos encuentros presenciales.
            </p>
            <Card className="bg-primary/5 border-l-4 border-primary">
              <CardBody className="p-6">
                <p className="text-foreground/90 leading-relaxed">
                  <strong>
                    La modalidad es una herramienta del encuadre, no una
                    preferencia de comodidad. Se elige en función del proceso.
                  </strong>
                </p>
              </CardBody>
            </Card>
          </section>

          {/* 2. Lo que aporta la presencialidad */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
              <FaDoorOpen className="text-secondary-500" />
              2. Lo que aporta la consulta presencial
            </h2>
            <p className="text-foreground/90 mb-6 leading-relaxed">
              El encuentro en persona ofrece condiciones difíciles de replicar
              frente a una pantalla:
            </p>
            <Card className="bg-content2 mb-6">
              <CardBody className="p-6">
                <ul className="space-y-3 text-sm text-foreground/90">
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Un espacio neutral y protegido:</strong> el
                      consultante sale de su casa y entra a un lugar pensado
                      para la consulta, sin interrupciones ni oídos cercanos.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Lenguaje no verbal completo:</strong> postura,
                      silencios, gestos y movimientos que la cámara recorta o
                      la conexión demora.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Un ritual de entrada y salida:</strong> el
                      traslado, la sala de espera y el regreso ayudan a abrir y
                      cerrar la sesión.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Situaciones que lo requieren:</strong> primeras
                      entrevistas, trabajo con niños, parejas o familias,
                      momentos de crisis y disciplinas corporales como la
                      fisioterapia o el masaje terapéutico.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Separación entre casa y trabajo:</strong> también
                      para el profesional, que deja de atender desde el mismo
                      lugar donde vive.
                    </span>
                  </li>
                </ul>
              </CardBody>
            </Card>
            <p className="text-foreground/90 leading-relaxed">
              Su principal costo es logístico: traslados para ambas partes,
              horarios más rígidos y, para el profesional, la necesidad de
              contar con un espacio adecuado.
            </p>
          </section>

          {/* 3. Lo que aporta la atención online */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
              <FaLaptop className="text-secondary-500" />
              3. Lo que aporta la atención online
            </h2>
            <p className="text-foreground/90 mb-4 leading-relaxed">
              La consulta online amplía el alcance de la práctica. Permite
              atender a personas que viven en otras ciudades o en el exterior,
              sostener procesos durante viajes o cambios de rutina, y ofrecer
              horarios que serían difíciles de cubrir con traslados de por
              medio.
            </p>
            <p className="text-foreground/90 mb-6 leading-relaxed">
              También tiene límites que conviene conocer antes de proponerla:
            </p>
            <Card className="bg-content2 mb-6">
              <CardBody className="p-6">
                <ul className="space-y-3 text-sm text-foreground/90">
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Privacidad del consultante:</strong> no todas las
                      personas tienen en su casa un lugar donde hablar sin ser
                      escuchadas.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Dependencia de la tecnología:</strong> cortes de
                      conexión, mala calidad de audio o dispositivos
                      compartidos pueden interrumpir momentos importantes.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Manejo de situaciones de riesgo:</strong> a
                      distancia es más difícil intervenir si la persona atraviesa
                      una crisis durante la sesión.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Desgaste del profesional:</strong> muchas horas
                      seguidas frente a la pantalla, desde el mismo escritorio,
                      cansan de una forma distinta.
                    </span>
                  </li>
                </ul>
              </CardBody>
            </Card>
            <p className="text-foreground/90 leading-relaxed">
              Por eso, antes de ofrecer atención online, conviene revisar las
              recomendaciones de tu colegio o asociación profesional y la
              normativa vigente para tu disciplina.
            </p>
          </section>

          {/* 4. Cómo decidir caso a caso */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
              <FaBalanceScale className="text-secondary-500" />
              4. Cómo decidir la modalidad caso a caso
            </h2>
            <p className="text-foreground/90 mb-6 leading-relaxed">
              No hay una regla universal, pero algunas preguntas ayudan a
              ordenar la decisión:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm text-left border border-content4 rounded-lg">
                <thead className="bg-primary/10 text-primary">
                  <tr>
                    <th className="p-4">Criterio</th>
                    <th className="p-4">Suele favorecer lo presencial</th>
                    <th className="p-4">Suele permitir lo online</th>
                  </tr>
                </thead>
                <tbody className="text-foreground/90">
                  <tr className="border-t border-content4">
                    <td className="p-4 font-semibold">Etapa del proceso</td>
                    <td className="p-4">Primeras entrevistas y evaluación</td>
                    <td className="p-4">
                      Procesos consolidados y seguimientos
                    </td>
                  </tr>
                  <tr className="border-t border-content4">
                    <td className="p-4 font-semibold">Tipo de consulta</td>
                    <td className="p-4">
                      Niños, parejas, familias o trabajo corporal
                    </td>
                    <td className="p-4">
                      Consultas individuales basadas en la palabra
                    </td>
                  </tr>
                  <tr className="border-t border-content4">
                    <td className="p-4 font-semibold">Situación actual</td>
                    <td className="p-4">Crisis o riesgo</td>
                    <td className="p-4">Estabilidad y autonomía</td>
                  </tr>
                  <tr className="border-t border-content4">
                    <td className="p-4 font-semibold">Entorno del paciente</td>
                    <td className="p-4">Sin un lugar privado en su casa</td>
                    <td className="p-4">
                      Espacio privado y conexión confiable
                    </td>
                  </tr>
                  <tr className="border-t border-content4">
                    <td className="p-4 font-semibold">Distancia y horarios</td>
                    <td className="p-4">Vive o trabaja cerca</td>
                    <td className="p-4">Vive lejos o viaja con frecuencia</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-foreground/90 leading-relaxed">
              La preferencia del consultante también cuenta, pero no decide
              sola. Alguien puede pedir sesiones online por comodidad cuando en
              realidad necesita salir de su casa para hablar con libertad.
              Conversar sobre esto forma parte del trabajo.
            </p>
          </section>

          {/* 5. Cómo armar un esquema híbrido */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6 flex items-center gap-3">
              <FaCalendarAlt className="text-secondary-500" />
              5. Cómo armar una agenda híbrida sostenible
            </h2>
            <p className="text-foreground/90 mb-4 leading-relaxed">
              El error más común es mezclar modalidades sin un orden: una sesión
              online a las 10, una presencial a las 11 en otro barrio y otra
              online a las 12. El resultado son traslados apurados y sesiones
              que empiezan tarde.
            </p>
            <p className="text-foreground/90 mb-6 leading-relaxed">
              Funciona mejor agrupar la atención presencial en bloques fijos y
              dejar el resto de la semana para la atención online:
            </p>
            <Card className="bg-content2 mb-6">
              <CardBody className="p-6">
                <h3 className="text-xl font-semibold text-primary mb-4">
                  Ejemplo de semana híbrida
                </h3>
                <ul className="space-y-3 text-sm text-foreground/90">
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Martes y jueves, de 14 a 20:</strong> atención
                      presencial en consultorio. Primeras entrevistas,
                      parejas y procesos que lo requieren.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Lunes y miércoles por la mañana:</strong>{" "}
                      atención online para consultantes que viven lejos o
                      prefieren ese formato.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <FaCheckCircle className="text-secondary-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      <strong>Viernes:</strong> supervisión, formación, tareas
                      administrativas o un margen para reprogramaciones.
                    </span>
                  </li>
                </ul>
              </CardBody>
            </Card>
            <p className="text-foreground/90 mb-4 leading-relaxed">
              Con un esquema así, el espacio físico solo se necesita en las
              horas presenciales. Por eso el alquiler de consultorios por hora
              se adapta bien a la modalidad híbrida: se paga por el tiempo que
              realmente se usa, sin cargar con el costo fijo de un consultorio
              que queda vacío los días online.
            </p>
            <Card className="bg-content2 mb-6">
              <CardBody className="p-6">
                <p className="text-sm text-foreground/90 leading-relaxed">
                  En Espacio Pisama, los bloques presenciales estables pueden
                  asegurarse con una{" "}
                  <Link
                    href="/guia-de-uso/tipos-de-reserva"
                    className="text-secondary-500 hover:underline font-semibold"
                  >
                    reserva fija
                  </Link>
                  , y las consultas que surgen fuera de ese horario pueden
                  cubrirse con reservas eventuales. Además, los{" "}
                  <Link
                    href="/guia-de-uso/facturacion-y-descuentos"
                    className="text-secondary-500 hover:underline font-semibold"
                  >
                    descuentos por volumen semanal
                  </Link>{" "}
                  premian concentrar las horas presenciales en la misma
                  semana.
                </p>
              </CardBody>
            </Card>
            <p className="text-foreground/90 leading-relaxed">
              Si dudas entre alquilar por hora o tener un espacio propio, en{" "}
              <Link
                href="/blog/consultorio-propio-vs-alquiler-por-hora"
                className="text-secondary-500 hover:underline font-semibold"
              >
                esta comparativa
              </Link>{" "}
              analizamos los costos de cada opción.
            </p>
          </section>

          {/* 6. Encuadre */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6">
              6. Un encuadre claro para ambas modalidades
            </h2>
            <p className="text-foreground/90 mb-6 leading-relaxed">
              Cuando un mismo proceso puede alternar entre formatos, las reglas
              tienen que estar acordadas desde el inicio. Conviene dejar en
              claro:
            </p>
            <Card className="bg-content2 mb-6">
              <CardBody className="p-6">
                <ol className="space-y-4 text-sm text-foreground/90">
                  <li className="flex items-start gap-3">
                    <span className="bg-secondary-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      1
                    </span>
                    <span>
                      <strong>Cuál es la modalidad habitual:</strong> y en qué
                      situaciones puede cambiarse, con cuánta anticipación y
                      quién lo propone.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-secondary-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      2
                    </span>
                    <span>
                      <strong>Honorarios y cancelaciones:</strong> si el valor
                      es el mismo en ambos formatos y si la política de
                      cancelación aplica igual.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-secondary-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      3
                    </span>
                    <span>
                      <strong>Condiciones para la sesión online:</strong> un
                      lugar privado, auriculares si hace falta y evitar
                      conectarse desde el transporte o el trabajo.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-secondary-500 text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0">
                      4
                    </span>
                    <span>
                      <strong>Qué hacer si se corta la conexión:</strong> por
                      ejemplo, reintentar durante cinco minutos y, si no se
                      logra, continuar por teléfono o reprogramar.
                    </span>
                  </li>
                </ol>
              </CardBody>
            </Card>
            <p className="text-foreground/90 mb-4 leading-relaxed">
              En la atención online, la plataforma también forma parte del
              encuadre. Elige una herramienta que proteja la confidencialidad,
              evita grabar las sesiones y no uses grupos de mensajería para
              intercambiar información clínica.
            </p>
            <Card className="bg-primary/5 border-l-4 border-primary">
              <CardBody className="p-6">
                <p className="text-foreground/90 leading-relaxed">
                  <strong>
                    Un cambio de modalidad acordado de antemano es parte del
                    proceso. Un cambio improvisado a último momento suele
                    vivirse como una interrupción.
                  </strong>
                </p>
              </CardBody>
            </Card>
          </section>

          {/* 7. Cuidar al profesional */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-6">
              7. La modalidad también afecta al profesional
            </h2>
            <p className="text-foreground/90 mb-4 leading-relaxed">
              Atender exclusivamente desde casa puede parecer cómodo al
              principio, pero con el tiempo desdibuja los límites entre la vida
              personal y el trabajo. Muchos profesionales notan que extrañan el
              contacto con colegas y la sensación de &quot;ir a trabajar&quot;.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Los días presenciales en un espacio compartido ayudan a recuperar
              esa rutina y abren oportunidades de encuentro con otros
              profesionales, algo que desarrollamos en el artículo sobre{" "}
              <Link
                href="/blog/redes-derivacion-profesionales"
                className="text-secondary-500 hover:underline font-semibold"
              >
                redes de derivación
              </Link>
              . Una agenda híbrida bien armada no solo cuida a los
              consultantes: también protege la energía de quien atiende.
            </p>
          </section>

          {/* 8. Cierre */}
          <section className="mb-12">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-primary mb-4">
                8. Elegir con criterio, no por inercia
              </h2>
              <p className="text-foreground/90 mb-4 leading-relaxed">
                La modalidad híbrida no es una moda ni una solución para todo.
                Es una forma de adaptar la práctica a las necesidades reales de
                cada consultante, con reglas claras y una agenda que no
                dependa de la improvisación.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                Un buen primer paso es revisar la agenda actual: qué consultas
                se beneficiarían del encuentro presencial, cuáles podrían
                sostenerse a distancia y qué bloques de la semana conviene
                reservar para cada formato.
              </p>
            </div>
          </section>

          {/* Artículos Relacionados */}
          <section className="border-t border-content4 pt-8">
            <h2 className="text-2xl font-bold text-primary mb-6">
              Artículos Relacionados
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link
                href="/blog/consultorio-propio-vs-alquiler-por-hora"
                className="block group"
              >
                <Card className="hover:shadow-lg transition-all">
                  <CardBody className="p-6">
                    <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">
                      Consultorio Propio vs. Alquiler por Hora: ¿Qué Conviene?
                    </h3>
                    <p className="text-sm text-foreground/70">
                      Comparativa de costos, ventajas y desventajas de cada
                      opción.
                    </p>
                  </CardBody>
                </Card>
              </Link>
              <Link
                href="/blog/como-fijar-tarifas-psicologo-uruguay"
                className="block group"
              >
                <Card className="hover:shadow-lg transition-all">
                  <CardBody className="p-6">
                    <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">
                      Cómo Fijar tus Tarifas como Profesional Independiente
                    </h3>
                    <p className="text-sm text-foreground/70">
                      Fórmulas de cálculo y estrategias para establecer
                      honorarios justos y rentables.
                    </p>
                  </CardBody>
                </Card>
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
