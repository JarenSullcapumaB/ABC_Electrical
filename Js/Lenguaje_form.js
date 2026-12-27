// Lenguaje_form.js
// ===============================
// TRADUCCIONES
// ===============================

const translations = {
    en: {
        title: "Electrical Information Form",
        headerTitle: "Client and Property Information Form",
        headerDesc: "Please fill in the details to request the service quote.",
        contactLegend: "Contact Information",
        clientName: "Client Name:",
        date: "Date:",
        time: "Preferred Time:",
        mobile: "Mobile Number:",
        email: "Email Address:",
        addressLegend: "Address Details",
        mailingAddress: "Mailing Address:",
        city: "City:",
        state: "State/Province:",
        zip: "Zip Code:",
        propertyLegend: "Property and Electrical Information",
        propertyType: "Type of Property:",
        singleFamily: "Single-Family Home",
        multiFamily: "Multi-Family Dwelling",
        floors: "Number of Floors:",
        oneStory: "One-Story House",
        twoStory: "Two-Story House",
        panelLocation: "Location of Electrical Panel:",
        selectLocation: "Select location",
        basement: "Basement",
        garage: "Garage",
        firstFloor: "First Floor",
        serviceSize: "Electrical Service Size (Amperage):",
        selectAmperage: "Select amperage",
        amp100: "100amp",
        amp150: "150amp",
        amp200: "200amp",
        amp300: "300amp",
        amp400: "400amp",
        submit: "Submit Request"
    },
    es: {
        title: "Formulario de Información Eléctrica",
        headerTitle: "Formulario de Información del Cliente y Propiedad",
        headerDesc: "Por favor, complete los detalles para solicitar la cotización del servicio.",
        contactLegend: "Información de Contacto",
        clientName: "Nombre del Cliente:",
        date: "Fecha:",
        time: "Hora Preferida:",
        mobile: "Número de Celular:",
        email: "Dirección de Correo Electrónico:",
        addressLegend: "Detalles de la Dirección",
        mailingAddress: "Dirección Postal:",
        city: "Ciudad:",
        state: "Estado/Provincia:",
        zip: "Código Postal:",
        propertyLegend: "Información de la Propiedad y Eléctrica",
        propertyType: "Tipo de Propiedad:",
        singleFamily: "Casa Unifamiliar",
        multiFamily: "Vivienda Multifamiliar",
        floors: "Número de Pisos:",
        oneStory: "Casa de Un Piso",
        twoStory: "Casa de Dos Pisos",
        panelLocation: "Ubicación del Panel Eléctrico:",
        selectLocation: "Seleccionar ubicación",
        basement: "Sótano",
        garage: "Garaje",
        firstFloor: "Primera Planta",
        serviceSize: "Tamaño del Servicio Eléctrico (Amperaje):",
        selectAmperage: "Seleccionar amperaje",
        amp100: "100amp",
        amp150: "150amp",
        amp200: "200amp",
        amp300: "300amp",
        amp400: "400amp",
        submit: "Enviar Solicitud"
    }
};

// ===============================
// FUNCIÓN CAMBIO DE IDIOMA
// ===============================
function changeLanguage(lang) {
    document.documentElement.lang = lang;
    document.title = translations[lang].title;

    // Header
    document.querySelector('.header h1').textContent = translations[lang].headerTitle;
    document.querySelector('.header p').textContent = translations[lang].headerDesc;

    // Fieldsets
    document.querySelector('.fieldset-contact legend').textContent = translations[lang].contactLegend;
    document.querySelector('.fieldset-address legend').textContent = translations[lang].addressLegend;
    document.querySelector('.fieldset-options legend').textContent = translations[lang].propertyLegend;

    // Labels
    document.querySelector('label[for="nombre_cliente"]').textContent = translations[lang].clientName;
    document.querySelector('label[for="fecha"]').textContent = translations[lang].date;
    document.querySelector('label[for="hora"]').textContent = translations[lang].time;
    document.querySelector('label[for="celular"]').textContent = translations[lang].mobile;
    document.querySelector('label[for="email"]').textContent = translations[lang].email;
    document.querySelector('label[for="direccion"]').textContent = translations[lang].mailingAddress;
    document.querySelector('label[for="ciudad"]').textContent = translations[lang].city;
    document.querySelector('label[for="estado"]').textContent = translations[lang].state;
    document.querySelector('label[for="codigo_postal"]').textContent = translations[lang].zip;

    // Radios
    document.querySelector('label[for="unifamiliar"]').textContent = translations[lang].singleFamily;
    document.querySelector('label[for="multifamiliar"]').textContent = translations[lang].multiFamily;
    document.querySelector('label[for="un_piso"]').textContent = translations[lang].oneStory;
    document.querySelector('label[for="dos_pisos"]').textContent = translations[lang].twoStory;
    

    // Labels generales (block-label)
    const blockLabels = document.querySelectorAll('.block-label');
    if (blockLabels[0]) blockLabels[0].textContent = translations[lang].propertyType;
    if (blockLabels[1]) blockLabels[1].textContent = translations[lang].floors;

    // Selects
    document.querySelector('label[for="ubicacion_panel"]').textContent = translations[lang].panelLocation;
    const panelSelect = document.getElementById('ubicacion_panel');
    panelSelect.options[0].text = translations[lang].selectLocation;
    panelSelect.options[1].text = translations[lang].basement;
    panelSelect.options[2].text = translations[lang].garage;
    panelSelect.options[3].text = translations[lang].firstFloor;

    document.querySelector('label[for="tamano_servicio"]').textContent = translations[lang].serviceSize;
    const serviceSelect = document.getElementById('tamano_servicio');
    serviceSelect.options[0].text = translations[lang].selectAmperage;
    serviceSelect.options[1].text = translations[lang].amp100;
    serviceSelect.options[2].text = translations[lang].amp150;
    serviceSelect.options[3].text = translations[lang].amp200;
    serviceSelect.options[4].text = translations[lang].amp300;
    serviceSelect.options[5].text = translations[lang].amp400;

    // Botón submit (SOLO TEXTO)
    document.querySelector('.submit-button').textContent = translations[lang].submit;
}

// ===============================
// TOGGLE IDIOMA
// ===============================
document.getElementById('lang-switch').addEventListener('change', function () {
    const lang = this.checked ? 'es' : 'en';
    changeLanguage(lang);
});

// ===============================
// INICIALIZAR
// ===============================
changeLanguage('en');