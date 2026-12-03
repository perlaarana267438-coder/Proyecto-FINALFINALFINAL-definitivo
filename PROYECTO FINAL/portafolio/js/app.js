const urlApi = "https://portfolio-api-three-black.vercel.app/api/v1";
const itsonId = "267438";

//letras q se escriben solas
new TypeIt("#texto-animado", {
    strings: ["Marina Arana", "Desarrolladora Web", "Creadora Digital"],
    speed: 75,
    breakLines: false,
    loop: true
}).go();

//confeti kawaiiiiii uwu
document.getElementById("btn-magia").addEventListener("click", () => {
    confetti({
        particleCount: 100,
        spread: 100,
        colors: ["#ff85a2", "#ffc2d1", "#ffe5ec", "#ff6b8b"]
    });
});

//traer proyects del api
const contenedorProyectos = document.getElementById("contenedor-proyectos");

async function cargarProyectosPublicos() {
    try {
        const respuesta = await fetch(`${urlApi}/publicProjects/${itsonId}`);

        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los proyectos");
        }

        const datos = await respuesta.json();
        const proyectos = Array.isArray(datos) ? datos : (datos.projects || datos.data || []);

        mostrarProyectos(proyectos);
    } catch (error) {
        contenedorProyectos.innerHTML = `<p class="mensaje-carga">Ocurrió un error al cargar los proyectos: ${error.message}</p>`;
    }
}

//pintar las targetas en la pantalla
function mostrarProyectos(proyectos) {
    if (!proyectos || proyectos.length === 0) {
        contenedorProyectos.innerHTML = `
            <div class="mensaje-carga">
                <h3>Aún no hay proyectos públicos ♡</h3>
                <p>Agrega proyectos desde tu Backoffice para que aparezcan aquí.</p>
            </div>
        `;
        return;
    }

    contenedorProyectos.innerHTML = proyectos.map(proyecto => {
        const foto = Array.isArray(proyecto.images) && proyecto.images.length > 0
            ? proyecto.images[0]
            : proyecto.image;

        const techs = Array.isArray(proyecto.technologies)
            ? proyecto.technologies
            : (proyecto.technologies ? proyecto.technologies.split(",") : []);

        return `
            <article class="tarjeta-proyecto">
                <div>
                    ${foto 
                        ? `<img src="${foto}" alt="${proyecto.title}" class="foto-proyecto">` 
                        : `<div class="sin-foto">♡</div>`
                    }
                    <div class="info-proyecto">
                        <h3>${proyecto.title}</h3>
                        <p>${proyecto.description}</p>
                        <div class="etiquetas">
                            ${techs.map(t => `<span class="etiqueta">${t.trim()}</span>`).join("")}
                        </div>
                    </div>
                </div>
                <div class="pie-tarjeta">
                    ${proyecto.repository ? `<a href="${proyecto.repository}" target="_blank" class="link-repo">Ver código en GitHub →</a>` : ""}
                </div>
            </article>
        `;
    }).join("");
}

cargarProyectosPublicos();