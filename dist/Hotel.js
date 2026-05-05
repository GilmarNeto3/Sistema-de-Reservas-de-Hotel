"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hotel = void 0;
class Hotel {
    constructor() {
        this.reservas = [];
    }
    // Registrar reserva
    registrarReserva(reserva) {
        const existe = this.reservas.find(r => r.numeroQuarto === reserva.numeroQuarto);
        if (existe) {
            console.log("Erro: Quarto já está reservado.");
            return;
        }
        this.reservas.push(reserva);
        console.log(`Reserva realizada para o quarto ${reserva.numeroQuarto}.`);
    }
    // Cancelar reserva
    cancelarReserva(numeroQuarto) {
        const index = this.reservas.findIndex(r => r.numeroQuarto === numeroQuarto);
        if (index === -1) {
            console.log("Erro: Reserva não encontrada.");
            return;
        }
        this.reservas.splice(index, 1);
        console.log(`Reserva do quarto ${numeroQuarto} cancelada.`);
    }
    // Consultar status
    consultarStatusQuarto(numeroQuarto) {
        const reserva = this.reservas.find(r => r.numeroQuarto === numeroQuarto);
        if (reserva) {
            return "Reservado";
        }
        return "Disponível";
    }
}
exports.Hotel = Hotel;
