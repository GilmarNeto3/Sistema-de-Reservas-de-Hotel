import { Reserva } from "./Reserva";

export class Hotel {
    private reservas: Reserva[] = [];

    // Registrar reserva
    public registrarReserva(reserva: Reserva): void {
        const existe = this.reservas.find(r => r.numeroQuarto === reserva.numeroQuarto);

        if (existe) {
            console.log("Erro: Quarto já está reservado.");
            return;
        }

        this.reservas.push(reserva);
        console.log(`Reserva realizada para o quarto ${reserva.numeroQuarto}.`);
    }

    // Cancelar reserva
    public cancelarReserva(numeroQuarto: number): void {
        const index = this.reservas.findIndex(r => r.numeroQuarto === numeroQuarto);

        if (index === -1) {
            console.log("Erro: Reserva não encontrada.");
            return;
        }

        this.reservas.splice(index, 1);
        console.log(`Reserva do quarto ${numeroQuarto} cancelada.`);
    }

    // Consultar status
    public consultarStatusQuarto(numeroQuarto: number): string {
        const reserva = this.reservas.find(r => r.numeroQuarto === numeroQuarto);

        if (reserva) {
            return "Reservado";
        }

        return "Disponível";
    }
}