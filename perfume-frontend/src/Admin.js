import { useState, useEffect } from "react";
import axios from "axios";

function Admin() {

  const [perfumes, setPerfumes] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/perfumes")
      .then(res => setPerfumes(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h1>Admin </h1>

      <ul>
        {perfumes.map(p => (
          <li key={p.id}>{p.name} - ${p.price}</li>
        ))}
      </ul>

    </div>
  );
}

export default Admin;
