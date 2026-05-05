"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Reserva_1 = require("./Reserva");
const Hotel_1 = require("./Hotel");
const hotel = new Hotel_1.Hotel();
// Criar reservas
const r1 = new Reserva_1.Reserva(101, "João", new Date("2026-05-01"), new Date("2026-05-05"));
const r2 = new Reserva_1.Reserva(102, "Maria", new Date("2026-05-02"), new Date("2026-05-06"));
// Registrar reservas
hotel.registrarReserva(r1);
hotel.registrarReserva(r2);
// Cancelar uma reserva
hotel.cancelarReserva(101);
// Consultar status
const status = hotel.consultarStatusQuarto(101);
console.log(`Quarto 101: ${status}`);
