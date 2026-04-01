import type { ICard } from "./cardsInfo";

interface CardProps extends ICard {
  destaque?: boolean;
}

export function Card(props: CardProps) {
  return (
    <div className={`card ${props.raridade} ${props.destaque ? "vencedor" : ""}`}>
      <img src={props.image} alt={props.name} />
      <h2>{props.name}</h2>
      <ul>
        <li>Mordida: {props.mordida}</li>
        <li>Velocidade: {props.velocidade}</li>
        <li>Peso: {props.peso}</li>
        <li>Tamanho: {props.tamanho}</li>
      </ul>
      <span className="raridade">{props.raridade}</span>
    </div>
  );
}