import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [variablec, setconsumo] = useState([]);
   useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/comments")
      .then(response => {
        setconsumo(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);
    return (

    <div>
      <h1>Hola amikos salu2</h1>
      <h2>Lista de elementos</h2>
      <table border={2}>
        {variablec.map(vrc => (
          <tr key={vrc.postId}>
            <th>{vrc.id}</th>
            <th>{vrc.name} </th>
            <th>{vrc.email}</th>
            <th>{vrc.body}</th>
          </tr>
        ))}
      </table>
    </div >
  );
}

export default App;
