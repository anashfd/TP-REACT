import { useEffect, useState } from "react";

export default function Chrono() {
  const [secondes, setSecondes] = useState(0);

  useEffect(() => {
    console.log("Chrono: demarrage intervalle");
    const id = setInterval(() => {
      setSecondes((prev) => prev + 1);
    }, 1000);

    return () => {
      console.log("Chrono: nettoyage intervalle");
      clearInterval(id);
    };
  }, []);

  return <p>Temps ecoule : {secondes}s</p>;
}