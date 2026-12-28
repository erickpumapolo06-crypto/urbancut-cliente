
/* =========================================
   CONFIGURACIÓN INICIAL
========================================= */

const mobileQuery = window.matchMedia('(max-width: 760px)');

let currentStep = 'service';

let selectedService = {
    id: 'classic',
    name: 'Corte clásico',
    price: 20,
    duration: 45
};

let selectedDate = null;
let selectedTime = null;

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

const stepOrder = ['service', 'date', 'time', 'summary'];

const stepElements = {
    service: document.querySelectorAll('.booking-card')[0],
    date: document.querySelectorAll('.booking-card')[1],
    time: document.querySelectorAll('.booking-card')[2],
    summary: document.querySelectorAll('.booking-card')[3]
};


/* =========================================
   NAVEGACIÓN ENTRE PASOS
========================================= */

function showMobileStep(step) {

    if (!stepOrder.includes(step)) {
        return;
    }

    currentStep = step;

    stepOrder.forEach((stepName) => {

        const element = stepElements[stepName];

        if (!element) return;

        element.style.display = stepName === currentStep ? 'block' : 'none';

    });

    const currentCard = stepElements[currentStep];

    if (currentCard) {

        currentCard.scrollIntoView({
            behavior: 'smooth',
            block: mobileQuery.matches ? 'start' : 'nearest'
        });

    }

}


function goToNextStep(step) {

    if (!validateStep(currentStep)) {
        return;
    }

    showMobileStep(step);

}


function validateStep(step) {

    if (step === 'service') {

        if (!selectedService) {
            alert('Selecciona un servicio para continuar.');
            return false;
        }

    }

    if (step === 'date') {

        if (!selectedDate) {
            alert('Selecciona una fecha para continuar.');
            return false;
        }

    }

    if (step === 'time') {

        if (!selectedTime) {
            alert('Selecciona un horario para continuar.');
            return false;
        }

    }

    return true;

}


/* =========================================
   BOTONES CONTINUAR
========================================= */

document.querySelectorAll('.booking-next').forEach((button) => {

    button.addEventListener('click', () => {

        const nextStep = button.dataset.next;

        goToNextStep(nextStep);

        updateSummary();

    });

});


/* =========================================
   SELECCIÓN DE SERVICIOS
========================================= */

const serviceButtons = document.querySelectorAll('.booking-service');

serviceButtons.forEach((button) => {

    button.addEventListener('click', () => {

        serviceButtons.forEach((item) => {
            item.classList.remove('selected');
        });

        button.classList.add('selected');

        selectedService = {
            id: button.dataset.service,
            name: button.dataset.name,
            price: Number(button.dataset.price),
            duration: Number(button.dataset.duration)
        };

        updateSummary();

    });

});


/* =========================================
   SELECCIÓN DESDE CATÁLOGO
========================================= */

const catalogCards = document.querySelectorAll('.service-card');

catalogCards.forEach((card) => {

    card.addEventListener('click', () => {

        const serviceId = card.dataset.service;

        const matchingButton = document.querySelector(
            `.booking-service[data-service="${serviceId}"]`
        );

        if (matchingButton) {

            matchingButton.click();

            document.querySelector('#reservar').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            showMobileStep('service');

        }

    });

});


/* =========================================
   CALENDARIO
========================================= */

const calendarDays = document.getElementById('calendarDays');
const calendarMonth = document.getElementById('calendarMonth');

const previousMonthButton = document.getElementById('previousMonth');
const nextMonthButton = document.getElementById('nextMonth');


function renderCalendar() {

    if (!calendarDays || !calendarMonth) return;

    calendarDays.innerHTML = '';

    const monthNames = [
        'Enero',
        'Febrero',
        'Marzo',
        'Abril',
        'Mayo',
        'Junio',
        'Julio',
        'Agosto',
        'Septiembre',
        'Octubre',
        'Noviembre',
        'Diciembre'
    ];

    calendarMonth.textContent =
        `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(
        currentYear,
        currentMonth,
        1
    ).getDay();

    const daysInMonth = new Date(
        currentYear,
        currentMonth + 1,
        0
    ).getDate();

    const offset = firstDay === 0 ? 6 : firstDay - 1;

    for (let i = 0; i < offset; i++) {

        const empty = document.createElement('div');

        empty.className = 'calendar-day empty';

        calendarDays.appendChild(empty);

    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    for (let day = 1; day <= daysInMonth; day++) {

        const date = new Date(
            currentYear,
            currentMonth,
            day
        );

        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'calendar-day';
        button.textContent = day;

        const isPast = date < today;

        const isTuesday = date.getDay() === 2;

        if (isPast || isTuesday) {

            button.disabled = true;

        }

        if (
            selectedDate &&
            selectedDate.getFullYear() === currentYear &&
            selectedDate.getMonth() === currentMonth &&
            selectedDate.getDate() === day
        ) {

            button.classList.add('selected');

        }

        button.addEventListener('click', () => {

            if (button.disabled) return;

            selectedDate = new Date(
                currentYear,
                currentMonth,
                day
            );

            selectedTime = null;

            document.querySelectorAll('.time-option').forEach((item) => {
                item.classList.remove('selected');
            });

            renderCalendar();
            updateSummary();

        });

        calendarDays.appendChild(button);

    }

}


previousMonthButton?.addEventListener('click', () => {

    currentMonth--;

    if (currentMonth < 0) {

        currentMonth = 11;
        currentYear--;

    }

    renderCalendar();

});


nextMonthButton?.addEventListener('click', () => {

    currentMonth++;

    if (currentMonth > 11) {

        currentMonth = 0;
        currentYear++;

    }

    renderCalendar();

});


/* =========================================
   SELECCIÓN DE HORARIOS
========================================= */

const timeOptions = document.querySelectorAll('.time-option');

timeOptions.forEach((button) => {

    button.addEventListener('click', () => {

        timeOptions.forEach((item) => {
            item.classList.remove('selected');
        });

        button.classList.add('selected');

        selectedTime = button.textContent.trim();

        updateSummary();

    });

});


/* =========================================
   ACTUALIZAR RESUMEN
========================================= */

function updateSummary() {

    const summaryService = document.getElementById('summaryService');
    const summaryDate = document.getElementById('summaryDate');
    const summaryTime = document.getElementById('summaryTime');
    const summaryPrice = document.getElementById('summaryPrice');

    if (summaryService) {
        summaryService.textContent = selectedService.name;
    }

    if (summaryDate) {

        if (selectedDate) {

            summaryDate.textContent =
                selectedDate.toLocaleDateString('es-PE', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                });

        } else {

            summaryDate.textContent = 'Selecciona una fecha';

        }

    }

    if (summaryTime) {

        summaryTime.textContent =
            selectedTime || 'Selecciona una hora';

    }

    if (summaryPrice) {

        summaryPrice.textContent =
            `S/ ${selectedService.price}`;

    }

}


/* =========================================
   BOTÓN WHATSAPP
========================================= */

const whatsappButton = document.getElementById('whatsappButton');

whatsappButton?.addEventListener('click', () => {

    if (!selectedService || !selectedDate || !selectedTime) {

        alert('Completa todos los pasos antes de continuar.');

        return;

    }

    const dateText = selectedDate.toLocaleDateString('es-PE');

    const message =
        `Hola, quiero reservar una cita en UrbanCut.%0A%0A` +
        `Servicio: ${encodeURIComponent(selectedService.name)}%0A` +
        `Fecha: ${encodeURIComponent(dateText)}%0A` +
        `Hora: ${encodeURIComponent(selectedTime)}%0A` +
        `Precio: S/ ${selectedService.price}%0A%0A` +
        `Quiero confirmar mi reserva.`;

    /*
       IMPORTANTE:
       Reemplaza el número de ejemplo por el número real
       de WhatsApp de la barbería, incluyendo el código de país.
    */

    const phoneNumber = '51999999999';

    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${message}`;

    window.open(whatsappURL, '_blank');

});


/* =========================================
   MENÚ MÓVIL
========================================= */

const menuToggle = document.getElementById('menuToggle');
const navigation = document.querySelector('.navigation');

menuToggle?.addEventListener('click', () => {

    navigation?.classList.toggle('active');

});


navigation?.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

        navigation.classList.remove('active');

    });

});


/* =========================================
   DISEÑO RESPONSIVE
========================================= */

function updateResponsiveLayout() {

    showMobileStep(currentStep);

}


mobileQuery.addEventListener('change', () => {

    updateResponsiveLayout();

});


/* =========================================
   INICIALIZACIÓN
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    renderCalendar();

    updateSummary();

    updateResponsiveLayout();

});
