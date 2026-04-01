import { useState } from "react";
import "./App.css";
import { cartas } from "./cardsInfo";
import { Card } from "./Card";

const randomNumber = (min: number, max: number) =>
  Math.round(Math.random() * (max - min) + min);

function App() {
  const [carta1, setCarta1] = useState(cartas[0]);
  const [carta2, setCarta2] = useState(cartas[1]);
  const [modoGaleria, setModoGaleria] = useState(false);
  const [pontos1, setPontos1] = useState(0);
  const [pontos2, setPontos2] = useState(0);
  const [mensagem, setMensagem] = useState("");

  function sortear() {
    let index1 = randomNumber(0, cartas.length - 1);
    let index2 = randomNumber(0, cartas.length - 1);

    while (index1 === index2) {
      index2 = randomNumber(0, cartas.length - 1);
    }

    const novaCarta1 = cartas[index1];
    const novaCarta2 = cartas[index2];

    setCarta1(novaCarta1);
    setCarta2(novaCarta2);

    if (novaCarta1.mordida > novaCarta2.mordida) {
      setPontos1((p) => p + 1);
      setMensagem(`${novaCarta1.name} venceu! Mordida mais forte (${novaCarta1.mordida})`);
    } else if (novaCarta2.mordida > novaCarta1.mordida) {
      setPontos2((p) => p + 1);
      setMensagem(`${novaCarta2.name} venceu! Mordida mais forte (${novaCarta2.mordida})`);
    } else {
      setMensagem("Empate!");
    }
  }

  return (
    <div>
      <header>
        <h1>React Trunfo - Animais</h1>
        <p>Jogador 1: {pontos1} | Jogador 2: {pontos2}</p>
      </header>

      <div className="botoes-modo">
        <button onClick={() => setModoGaleria(false)}>Modo Duelo</button>
        <button onClick={() => setModoGaleria(true)}>Modo Galeria</button>
      </div>

      {modoGaleria ? (
        <div className="galeria">
          {cartas.map((carta, index) => (
            <Card key={index} {...carta} />
          ))}
        </div>
      ) : (
        <>
          <div className="arena">
            <Card {...carta1} destaque={carta1.mordida > carta2.mordida} />
            <Card {...carta2} destaque={carta2.mordida > carta1.mordida} />
          </div>

          <button className="sortear" onClick={sortear}>
            Sortear Cartas
          </button>

          {mensagem && <h2 className="resultado">{mensagem}</h2>}
        </>
      )}
    </div>
  );
}

export default App;