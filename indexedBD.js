//toda accion en indexedDb se hace con transacciones 
const IDBRequest=indexedDB.open("tareaDB",2) //abre O crea la base de datos y devuelve un objeto IDBrequest
let db;//refencia a la base de datos

IDBRequest.addEventListener("upgradeneeded", () => { //si es nueva base o nueva version 
   db = IDBRequest.result;//referencia a la base 
  db.createObjectStore("Tareas", { //se crea la tabla
    autoIncrement: true  });//claves generadas automaticamente
});
IDBRequest.addEventListener("success", () => {//cuando se abre correctamente
  db = IDBRequest.result;//refencia
  console.log("Base de datos lista");
});

// Añadir objeto a IndexedDB
const añadirObjeto = (objeto, contacto) => {
  const IDBtransaction = db.transaction("Tareas", "readwrite");
  const objectStore = IDBtransaction.objectStore("Tareas");
  const request = objectStore.add(objeto);

  request.onsuccess = (e) => {
    const id = e.target.result; 
    contacto.dataset.id = id; 
    console.log("tarea añadido correctamente con id:", id);
  };

  IDBtransaction.addEventListener("complete", () => {
    console.log("Transacción completada");
  });
};

//leer tareas
const leerTarea=()=>{
    db=IDBRequest.result;
    const  IDBtransaction=db.transaction("Tareas","readonly");
    const objectStore=IDBtransaction.objectStore("Tareas");
    const cursor=objectStore.openCursor();
    cursor.addEventListener("success",()=>{
        if(cursor.result){
            console.log(cursor.result.value);
            cursor.result.continue()
        }else console.log("todas las tareas fueron leidas")
    })
}  
//eliminar tareas 
const eliminarTarea = key => {
  const IDBtransaction = db.transaction("Tareas", "readwrite");//abro transaccion en tareas con readwrite
  const objectStore = IDBtransaction.objectStore("Tareas");//Referencia de objectStore
  objectStore.delete(key);//eliminar objeto a la tabla
    IDBtransaction.addEventListener("complete",()=>{
    console.log("tarea eliminada correctamente")

  })
}; 
