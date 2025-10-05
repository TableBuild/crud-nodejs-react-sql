
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  //estados para el formulario
  const [nombre, setNombre]= useState ("");
  const [edad, setEdad]= useState (0);
  const [pais, setPais]= useState ("");
  const [cargo, setCargo]= useState ("");
  const [anios, setAnios]= useState ("");

  //estados para lista de empleados
  const [registros, setRegistros]= useState ([]);

  //estados para saber si estamos editando
  const [editIndex, setIndex]= useState (null);

  //cargar empleados al iniciar
  useEffect(() => {
    cargarEmpleados();
  }, []);

  //funcón para cargar empleados desde el backend
  const cargarEmpleados = async () => {
    try{
      const response = await fetch('http//:localhost:3001/empleados');
      const data = await response.json();
      setRegistros(data);
    } catch (error) {
      alert('error al cargar empleados')
    }
  };

  //función para actualizar o guardar empleados
  const registrardatos = async () => {
    e.preventDefault();

    if (editIndex !== null) {
      //actualizar un empleado existente
      try{
      const empleado = registros[editIndex]; 
      const response = await fetch(`http//:localhost:3001/empleados/${empleado.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'aplication/json' },
      body: JSON.stringify({ nombre, edad, pais, cargo, anios})

    });

    if(response.ok){
      const nuevosRegistros = [...registros];
      nuevosRegistros[editIndex] = {...empleado, nombre, edad, pais, cargo, anios};
      setRegistros(nuevosRegistros);
      setEditIndex(null);
      alert('empleado actualizado correctamente');
    } else {
      alert('error al actualizar al empleado');
    }
  } catch (error) {
     alert('error de conexión al actualizar');
  }
  } else {
    //crear un nuevo empleado
    try {
      const response = await fetch('http//:localhost:3001/empleados',{
      method: 'POST',
      headers: { 'Content-Type': 'aplication/json' },
      body: JSON.stringify({ nombre, edad, pais, cargo, anios})
    });

    const data = await response.json();
    if (response.ok) {
      setRegistros([...registros, data]);
      alert('empleado guardado correctamente');
    } else {
      alert('error al guardar el empleado');
    }
  } catch (error) {
    alert('error de conexión');
  }

}

    //limpiar formulario
    setNombre("");
    setEdad(0);
    setPais("");
    setCargo("");
    setAnios(0);

export default App;
