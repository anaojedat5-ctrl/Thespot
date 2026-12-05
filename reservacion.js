"use strict";

const reservationForm = document.querySelector("#formulario-reservacion");
const reservationDate = document.querySelector("#fecha");
const reservationStatus = document.querySelector("#estado-reservacion");

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
reservationDate.min = today.toISOString().split("T")[0];

reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(reservationForm);
    const details = [
        `Nombre: ${data.get("nombre")}`,
        `Correo: ${data.get("correo")}`,
        `Teléfono: ${data.get("telefono") || "No indicado"}`,
        `Tipo de espacio: ${data.get("tipo-reserva")}`,
        `Fecha: ${data.get("fecha")}`,
        `Hora: ${data.get("hora")}`,
        `Número de personas: ${data.get("personas")}`,
        `Detalles adicionales: ${data.get("detalles") || "Ninguno"}`
    ].join("\n");
    const subject = encodeURIComponent("Solicitud de reservación - The Spot");
    const body = encodeURIComponent(details);

    reservationStatus.textContent =
        "Tu navegador intentará abrir la aplicación de correo. Revisa y envía el borrador para completar la solicitud. Si no se abre, escríbenos a";
    window.location.href = `mailto:holathespot@gmail.com?subject=${subject}&body=${body}`;
});
