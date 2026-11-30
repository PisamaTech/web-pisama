import { supabase } from "./supabaseClient"; // Asume que ya tienes este archivo

// TIPADO: Definimos la estructura del evento que nuestro calendario entenderá
export interface CalendarEvent {
  title: string;
  start: Date;
  end: Date;
  resourceId?: number; // El ID del consultorio, como número
  type: "Fija" | "Eventual"; // El tipo de reserva para los colores
}

interface DateRange {
  start: Date;
  end: Date;
}

// Fila que devuelve la RPC get_public_availability
interface ReservaPublica {
  start_time: string;
  end_time: string;
  consultorio_id: number;
  tipo_reserva: string;
}

// La función que obtiene y transforma las reservas
export const getReservas = async (
  dateRange: DateRange
): Promise<CalendarEvent[]> => {
  // Leemos la disponibilidad a través de la RPC pública. La tabla "reservas"
  // ya no es legible con la clave pública (RLS); la función solo expone
  // horario, consultorio y tipo de las reservas activas o utilizadas.
  const { data, error } = await supabase.rpc("get_public_availability", {
    p_start: dateRange.start.toISOString(),
    p_end: dateRange.end.toISOString(),
  });

  if (error || !data) {
    console.error("Error al obtener la disponibilidad:", error);

    return []; // Devolvemos un array vacío si hay un error
  }

  // Si todo va bien, transformamos los datos al formato que necesita react-big-calendar
  const formattedEvents: CalendarEvent[] = (data as ReservaPublica[]).map((reserva) => ({
    title: reserva.tipo_reserva === "Fija" ? "Fija" : "Eventual",
    start: new Date(reserva.start_time),
    end: new Date(reserva.end_time),
    resourceId: reserva.consultorio_id,
    type: reserva.tipo_reserva === "Fija" ? "Fija" : "Eventual",
  }));

  return formattedEvents;
};
