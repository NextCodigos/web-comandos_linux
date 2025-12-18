// URLs de los recursos
const resources = {
  commands: "https://phoenixnap.com/kb/bash-commands",
  course: "https://territoriohacker.com/bash-ejercicios-de-bash-scripting/",
  exercises:
    "https://www.apuntesinformaticafp.com/actividades/ejercicios_consola_unix.html",
};

// Nombres de los recursos para mostrar
const resourceNames = {
  commands: "Hoja de Comandos Bash",
  course: "Curso con Ejercicios Resueltos",
  exercises: "100 Ejercicios de Consola",
};

// Elementos del modal
const modal = document.getElementById("confirmModal");
const modalText = document.getElementById("modalText");
const cancelBtn = document.getElementById("cancelBtn");
const confirmBtn = document.getElementById("confirmBtn");

// Variable para almacenar la URL a la que vamos a redirigir
let targetUrl = "";

// Función para visitar un recurso (se llama desde los botones)
function visitResource(resourceType) {
  targetUrl = resources[resourceType];

  // Configurar texto del modal
  modalText.textContent = `Serás redirigido a: ${resourceNames[resourceType]}.`;

  // Mostrar modal
  modal.style.display = "flex";
}

// Configurar eventos de los botones del modal
cancelBtn.addEventListener("click", function () {
  modal.style.display = "none";
  targetUrl = "";
});

confirmBtn.addEventListener("click", function () {
  if (targetUrl) {
    // Abrir en una nueva pestaña
    window.open(targetUrl, "_blank");
    modal.style.display = "none";
    targetUrl = "";

    // Opcional: mostrar mensaje de confirmación
    showNotification(
      `Abriendo ${
        resourceNames[
          Object.keys(resources).find((key) => resources[key] === targetUrl)
        ]
      } en nueva pestaña`
    );
  }
});

// Cerrar modal al hacer clic fuera del contenido
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
    targetUrl = "";
  }
});

// Función para mostrar notificación temporal
function showNotification(message) {
  // Crear elemento de notificación
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(79, 195, 247, 0.9);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 1001;
        font-family: 'Roboto Mono', monospace;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        animation: slideIn 0.3s ease-out;
    `;

  // Agregar al documento
  document.body.appendChild(notification);

  // Remover después de 3 segundos
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Añadir estilos para las animaciones de notificación
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Efecto de escritura en el terminal
const commands = [
  "ls -la",
  "grep 'error' log.txt",
  "chmod +x script.sh",
  "find . -name '*.js'",
  "ps aux | grep node",
  "tar -czf backup.tar.gz /ruta/directorio",
  "ssh usuario@servidor",
  "git status",
  "sudo apt update && sudo apt upgrade",
];

let currentCommand = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseBetweenCommands = 1500;

function typeCommand() {
  const terminalBody = document.querySelector(".terminal-body");
  const cursorLine = terminalBody.querySelector(".cursor").parentNode;

  if (!isDeleting && charIndex <= commands[currentCommand].length) {
    // Escribiendo
    cursorLine.innerHTML = `<span class="prompt">$</span> ${commands[
      currentCommand
    ].substring(0, charIndex)}<span class="cursor">▋</span>`;
    charIndex++;
    setTimeout(typeCommand, typingSpeed);
  } else if (isDeleting && charIndex >= 0) {
    // Borrando
    cursorLine.innerHTML = `<span class="prompt">$</span> ${commands[
      currentCommand
    ].substring(0, charIndex)}<span class="cursor">▋</span>`;
    charIndex--;
    setTimeout(typeCommand, deletingSpeed);
  } else {
    // Cambiar entre escribir y borrar
    isDeleting = !isDeleting;

    if (!isDeleting) {
      // Pasar al siguiente comando
      currentCommand = (currentCommand + 1) % commands.length;
    }

    setTimeout(typeCommand, pauseBetweenCommands);
  }
}

// Iniciar el efecto de escritura cuando la página cargue
window.addEventListener("DOMContentLoaded", () => {
  setTimeout(typeCommand, 1000);

  // Añadir efecto de entrada a las tarjetas
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
      card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 300 + index * 200);
  });
});

// Añadir efecto de consola interactiva
document
  .querySelector(".terminal-preview")
  .addEventListener("click", function () {
    this.style.transform = "scale(0.98)";
    setTimeout(() => {
      this.style.transform = "scale(1)";
    }, 150);
  });
