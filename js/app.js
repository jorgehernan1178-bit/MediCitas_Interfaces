
// MEDICITAS - FUNCIONES GENERALES

function obtenerFechaHoy() {
    const hoy = new Date();

    return hoy.getFullYear() + "-" +
        String(hoy.getMonth() + 1).padStart(2, "0") + "-" +
        String(hoy.getDate()).padStart(2, "0");
}

function configurarFechaMinima(id, fechaMinima) {
    const campo = document.getElementById(id);

    if (campo) {
        campo.min = fechaMinima;
    }
}

configurarFechaMinima("appointmentDate", obtenerFechaHoy());
configurarFechaMinima("consultDate", "");

const fechaNacimiento = document.getElementById("fechaPaciente");
if (fechaNacimiento) {
    fechaNacimiento.max = obtenerFechaHoy();
}


// Mostrar mensajes con alertas de Bootstrap
function mostrarMensaje(contenedor, texto, tipo = "success") {
    // Crear el modal solamente una vez
    let modal = document.getElementById("mediCitasModal");

    if (!modal) {
        modal = document.createElement("div");

        modal.id = "mediCitasModal";
        modal.className = "modal fade";
        modal.tabIndex = -1;
        modal.setAttribute("aria-hidden", "true");

        modal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 shadow">

                    <div class="modal-header border-0 pb-0">
                        <button type="button"
                                class="btn-close ms-auto"
                                data-bs-dismiss="modal"
                                aria-label="Cerrar">
                        </button>
                    </div>

                    <div class="modal-body text-center px-4 pb-4">

                        <div id="modalIcon"
                            class="mb-3"
                            style="font-size: 3rem;">
                        </div>

                        <h5 id="modalTitle" class="fw-bold mb-2"></h5>

                        <p id="modalText"
                        class="text-muted mb-4">
                        </p>

                        <button type="button"
                                class="btn btn-primary px-4"
                                data-bs-dismiss="modal">
                            Aceptar
                        </button>

                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    const icon = modal.querySelector("#modalIcon");
    const title = modal.querySelector("#modalTitle");
    const message = modal.querySelector("#modalText");

    // Configurar el contenido según el tipo de mensaje
    const configuracion = {
        success: {
            icono: "✓",
            titulo: "¡Operación exitosa!",
            color: "text-success"
        },
        danger: {
            icono: "✕",
            titulo: "Ha ocurrido un error",
            color: "text-danger"
        },
        warning: {
            icono: "!",
            titulo: "Atención",
            color: "text-warning"
        },
        info: {
            icono: "i",
            titulo: "Información",
            color: "text-primary"
        }
    };

    const config = configuracion[tipo] || configuracion.info;

    icon.textContent = config.icono;
    icon.className = `mb-3 fw-bold ${config.color}`;
    title.textContent = config.titulo;
    message.textContent = texto;

    // Mostrar ventana emergente
    const ventana = bootstrap.Modal.getOrCreateInstance(modal);
    ventana.show();
}



// =====================================================
// INICIO DE SESIÓN
// =====================================================

// Mostrar u ocultar contraseña

const mostrar = document.getElementById("mostrar");

if (mostrar) {
    mostrar.addEventListener("change", function () {
        const password = document.getElementById("password");

        if (password) {
            password.type = this.checked ? "text" : "password";
        }
    });
}


// Validación del formulario de inicio de sesión

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const correo = document.getElementById("correo").value.trim();
        const password = document.getElementById("password").value;
        const mensaje = document.getElementById("mensaje");

        if (!correo || !password) {
            mostrarMensaje(
                mensaje,
                "Completa todos los campos.",
                "danger"
            );
            return;
        }

        mostrarMensaje(
            mensaje,
            "Ingreso exitoso. Bienvenido a MediCitas.",
            "success"
        );

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1000);
    });
}


// Recuperación de contraseña (demostración)

const recuperar = document.getElementById("recuperar");

if (recuperar) {
    recuperar.addEventListener("click", function (e) {
        e.preventDefault();

        mostrarMensaje(
            document.getElementById("mensaje"),
            "La recuperación de contraseña estará disponible en una próxima integración.",
            "info"
        );
    });
}


// =====================================================
// REGISTRO DE PACIENTES
// =====================================================

const patientForm = document.getElementById("patientForm");

if (patientForm) {
    patientForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombrePaciente").value.trim();
        const documento = document.getElementById("documentoPaciente").value.trim();
        const correo = document.getElementById("correoPaciente").value.trim();
        const telefono = document.getElementById("telefonoPaciente").value.trim();
        const tabla = document.getElementById("patientTable");
        const mensaje = document.getElementById("patientMessage");

        if (!tabla) return;

        if (!/^[0-9]{6,15}$/.test(documento)) {
            mostrarMensaje(
                mensaje,
                "El documento debe contener entre 6 y 15 números.",
                "warning"
            );
            return;
        }

        if (!/^[0-9]{7,10}$/.test(telefono)) {
            mostrarMensaje(
                mensaje,
                "El teléfono debe contener entre 7 y 10 números.",
                "warning"
            );
            return;
        }

        const existe = Array.from(tabla.rows).some(
            fila => fila.cells[1]?.textContent.trim() === documento
        );

        if (existe) {
            mostrarMensaje(
                mensaje,
                "Este documento ya se encuentra registrado.",
                "warning"
            );
            return;
        }

        const nuevaFila = tabla.insertRow();

        [nombre, documento, correo, telefono].forEach(dato => {
            const celda = nuevaFila.insertCell();
            celda.textContent = dato;
        });

        actualizarContador();

        mostrarMensaje(
            mensaje,
            "Paciente registrado correctamente en esta demostración.",
            "success"
        );

        patientForm.reset();
    });
}


// Buscador de pacientes

const buscarPaciente = document.getElementById("buscarPaciente");

if (buscarPaciente) {
    buscarPaciente.addEventListener("input", function () {
        const busqueda = this.value.toLowerCase();
        const filas = document.querySelectorAll("#patientTable tr");

        let encontrados = 0;

        filas.forEach(fila => {
            const contenido = fila.textContent.toLowerCase();
            const coincide = contenido.includes(busqueda);

            fila.style.display = coincide ? "" : "none";

            if (coincide) encontrados++;
        });

        const mensajeVacio = document.getElementById("emptyPatients");

        if (mensajeVacio) {
            mensajeVacio.classList.toggle("d-none", encontrados > 0);
        }
    });
}


// Actualizar cantidad de pacientes

function actualizarContador() {
    const tabla = document.getElementById("patientTable");
    const contador = document.getElementById("patientCount");

    if (tabla && contador) {
        const cantidad = tabla.rows.length;

        contador.textContent =
            cantidad + (cantidad === 1 ? " paciente" : " pacientes");
    }
}


// =====================================================
// REGISTRO DE MÉDICOS
// =====================================================

const doctorForm = document.getElementById("doctorForm");

if (doctorForm) {
    doctorForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("doctorName").value.trim();
        const documento = document.getElementById("doctorDocument").value.trim();
        const correo = document.getElementById("doctorEmail").value.trim();
        const telefono = document.getElementById("doctorPhone").value.trim();
        const especialidad = document.getElementById("doctorSpecialty").value;
        const estado = document.getElementById("doctorStatus").value;

        const tabla = document.getElementById("doctorTable");
        const mensaje = document.getElementById("doctorMessage");

        if (!tabla) return;

        if (!/^[0-9]{6,15}$/.test(documento)) {
            mostrarMensaje(
                mensaje,
                "El documento debe contener entre 6 y 15 números.",
                "warning"
            );
            return;
        }

        if (!/^[0-9]{7,10}$/.test(telefono)) {
            mostrarMensaje(
                mensaje,
                "El teléfono debe contener entre 7 y 10 números.",
                "warning"
            );
            return;
        }

        const existe = Array.from(tabla.rows).some(
            fila => fila.dataset.documento === documento
        );

        if (existe) {
            mostrarMensaje(
                mensaje,
                "Este médico ya está registrado.",
                "warning"
            );
            return;
        }

        const fila = tabla.insertRow();
        fila.dataset.documento = documento;

        const datos = [
            nombre,
            especialidad,
            correo
        ];

        datos.forEach(dato => {
            const celda = fila.insertCell();
            celda.textContent = dato;
        });

        const estadoCelda = fila.insertCell();
        const etiqueta = document.createElement("span");

        etiqueta.className = estado === "Disponible"
            ? "status confirmed"
            : "status pending";

        etiqueta.textContent = estado;
        estadoCelda.appendChild(etiqueta);

        mostrarMensaje(
            mensaje,
            "Médico registrado correctamente en esta demostración.",
            "success"
        );

        doctorForm.reset();
    });
}


// Buscador de médicos

const searchDoctor = document.getElementById("searchDoctor");

if (searchDoctor) {
    searchDoctor.addEventListener("input", function () {
        const busqueda = this.value.toLowerCase();
        const filas = document.querySelectorAll("#doctorTable tr");

        let encontrados = 0;

        filas.forEach(fila => {
            const coincide = fila.textContent.toLowerCase().includes(busqueda);

            fila.style.display = coincide ? "" : "none";

            if (coincide) encontrados++;
        });

        const mensajeVacio = document.getElementById("emptyDoctors");

        if (mensajeVacio) {
            mensajeVacio.classList.toggle("d-none", encontrados > 0);
        }
    });
}


// =====================================================
// PROGRAMACIÓN DE CITAS MÉDICAS
// =====================================================

const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    const appointmentTable = document.getElementById("appointmentTable");
    const appointmentMessage = document.getElementById("appointmentMessage");

    appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const patient = document.getElementById("appointmentPatient").value.trim();
        const doctor = document.getElementById("appointmentDoctor").value.trim();
        const specialty = document.getElementById("appointmentSpecialty").value;
        const date = document.getElementById("appointmentDate").value;
        const time = document.getElementById("appointmentTime").value;
        const reason = document.getElementById("appointmentReason").value.trim();
        const status = document.getElementById("appointmentStatus").value;

        if (!appointmentTable) return;

        // Validar que la fecha no sea anterior al día actual

        if (date < obtenerFechaHoy()) {
            mostrarMensaje(
                appointmentMessage,
                "No puedes programar una cita en una fecha anterior.",
                "danger"
            );
            return;
        }

        if (!reason) {
            mostrarMensaje(
                appointmentMessage,
                "Describe el motivo de la consulta.",
                "warning"
            );
            return;
        }

        const row = document.createElement("tr");

        [patient, doctor, specialty, date, time].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");

        badge.className = status === "Programada"
            ? "badge bg-success"
            : "badge bg-warning text-dark";

        badge.textContent = status;
        statusCell.appendChild(badge);
        row.appendChild(statusCell);

        appointmentTable.appendChild(row);

        appointmentForm.reset();

        mostrarMensaje(
            appointmentMessage,
            "La cita fue programada correctamente.",
            "success"
        );
    });
}


// Buscador de citas

const appointmentSearch = document.getElementById("appointmentSearch");

if (appointmentSearch) {
    appointmentSearch.addEventListener("input", function () {
        const search = this.value.toLowerCase();
        let encontrados = 0;

        document.querySelectorAll("#appointmentTable tr").forEach(row => {
            const coincide = row.textContent.toLowerCase().includes(search);
            row.style.display = coincide ? "" : "none";
            if (coincide) encontrados++;
        });

        const mensajeVacio = document.getElementById("emptyAppointments");
        if (mensajeVacio) {
            mensajeVacio.classList.toggle("d-none", encontrados > 0);
        }
    });
}



// REGISTRO DE CONSULTAS MÉDICAS
const consultationForm = document.getElementById("consultationForm");

if (consultationForm) {
    const consultationTable = document.getElementById("consultationTable");
    const consultationMessage = document.getElementById("consultationMessage");

    consultationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const patient = document.getElementById("consultPatient").value.trim();
        const doctor = document.getElementById("consultDoctor").value.trim();
        const date = document.getElementById("consultDate").value;
        const diagnosis = document.getElementById("consultDiagnosis").value.trim();
        const treatment = document.getElementById("consultTreatment").value.trim();

        if (!consultationTable) return;

        if (!diagnosis || !treatment) {
            mostrarMensaje(
                consultationMessage,
                "Completa el diagnóstico y el tratamiento.",
                "warning"
            );
            return;
        }

        const row = document.createElement("tr");

        [patient, doctor, date, diagnosis, treatment].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        consultationTable.appendChild(row);

        consultationForm.reset();

        mostrarMensaje(
            consultationMessage,
            "La consulta fue registrada correctamente.",
            "success"
        );
    });

    // Buscador de consultas

    const consultSearch = document.getElementById("consultSearch");

    if (consultSearch) {
        consultSearch.addEventListener("input", function () {
            const search = this.value.toLowerCase();
            let encontrados = 0;

            consultationTable.querySelectorAll("tr").forEach(row => {
                const coincide = row.textContent.toLowerCase().includes(search);
                row.style.display = coincide ? "" : "none";
                if (coincide) encontrados++;
            });

            const mensajeVacio = document.getElementById("emptyConsultations");
            if (mensajeVacio) {
                mensajeVacio.classList.toggle("d-none", encontrados > 0);
            }
        });
    }
}


// ADMINISTRACIÓN DE USUARIOS

const userForm = document.getElementById("userForm");

if (userForm) {
    const userTable = document.getElementById("userTable");
    const userMessage = document.getElementById("userMessage");

    userForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const role = document.getElementById("userRole").value;
        const status = document.getElementById("userStatus").value;

        if (!userTable) return;

        const exists = [...userTable.querySelectorAll("tr")].some(row =>
            row.cells[1]?.textContent.trim().toLowerCase() === email.toLowerCase()
        );

        if (exists) {
            mostrarMensaje(
                userMessage,
                "Ya existe un usuario registrado con ese correo.",
                "warning"
            );
            return;
        }

        const row = document.createElement("tr");

        [name, email, role].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const badge = document.createElement("span");

        badge.className = status === "Activo"
            ? "badge bg-success"
            : "badge bg-secondary";

        badge.textContent = status;
        statusCell.appendChild(badge);
        row.appendChild(statusCell);

        userTable.appendChild(row);

        userForm.reset();

        mostrarMensaje(
            userMessage,
            "Usuario registrado correctamente.",
            "success"
        );
    });

    // Buscador de usuarios

    const userSearch = document.getElementById("userSearch");

    if (userSearch) {
        userSearch.addEventListener("input", function () {
            const search = this.value.toLowerCase();
            let encontrados = 0;

            userTable.querySelectorAll("tr").forEach(row => {
                const coincide = row.textContent.toLowerCase().includes(search);
                row.style.display = coincide ? "" : "none";
                if (coincide) encontrados++;
            });

            const mensajeVacio = document.getElementById("emptyUsers");
            if (mensajeVacio) {
                mensajeVacio.classList.toggle("d-none", encontrados > 0);
            }
        });
    }
}
