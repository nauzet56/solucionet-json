function cargarProyectos() {
    const datosJSON = `[
        {"nombre": "Web Corporativa", "tecnologia": "HTML/CSS", "estado": "Terminado"},
        {"nombre": "Tienda Online", "tecnologia": "JavaScript", "estado": "En proceso"},
        {"nombre": "App Gestión", "tecnologia": "Angular", "estado": "Pruebas"}
    ]`;

    const proyectos = JSON.parse(datosJSON);
    const contenedor = document.getElementById('lista-proyectos');
    
    contenedor.innerHTML = '';

    proyectos.forEach(proy => {
        const div = document.createElement('div');
        div.className = 'card-proyecto';
        div.innerHTML = `
            <h3>${proy.nombre}</h3>
            <p><strong>Tecnología:</strong> ${proy.tecnologia}</p>
            <p><strong>Estado:</strong> ${proy.estado}</p>
        `;
        contenedor.appendChild(div);
    });
}
