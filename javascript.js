//drag & drop + indexedDB

const btnAgregar=document.getElementById("btnAgregar");
const inputTarea=document.getElementById("nuevaTarea");
const columnaPendiente=document.querySelector(".columna.pendiente")

//Boton para agregar la tarea 
btnAgregar.addEventListener("click",()=>{
    const texto=inputTarea.value.trim();
    if(texto!=="") {
        crearTarea(texto);
    }
    else{
        alert("Ingrese la tarea")
    }
})

//funcion para agregar tarea
function crearTarea(texto){
    const tarea=document.createElement("div");
    tarea.classList.add("tarea");
    tarea.setAttribute("draggable","true");
    tarea.textContent=texto;
    const btnEliminar=document.createElement("button");
    btnEliminar.classList.add("eliminar")
    btnEliminar.textContent="❌";
    tarea.appendChild(btnEliminar)
    columnaPendiente.appendChild(tarea);
    añadirObjeto({texto},tarea)//creo un objeto texto con el valor del input y tarea es el div
    //limpia input
    inputTarea.value="";  
    //eliminar tarea 
    btnEliminar.addEventListener("click",()=>{
       const id=parseInt(tarea.dataset.id) 
        eliminarTarea(id)
        tarea.remove();

    })
} 

//agrego drag & drop
let tareasArrastrada=null; //vacia 

document.addEventListener("dragstart",e=>{
    if(e.target.classList.contains("tarea")){ //comprobamos si el elemento a arrastar tiene la clase tarea
        tareasArrastrada=e.target;//tareaArrestrada va a ser igual al el evento que se este arrastrando
        e.dataTransfer.effectAllowed="move";//mueve el elemento 
    }
}); 
//necesario para poder hacer drop en las columnas
document.querySelectorAll(".columna").forEach(columna=>{ //a cada columna le doy eventos
    columna.addEventListener("dragover",e=>{
        e.preventDefault();//permite hacer el drop 
    })

    columna.addEventListener("drop",e=>{
        if(tareasArrastrada){
            columna.appendChild(tareasArrastrada)
            tareasArrastrada=null //despues del drop vuelve a esta vacio
        }


    })

})


