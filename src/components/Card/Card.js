import "./Card.css";

export default function Card({
  text,
  color,
  color2,
  single,
  icon: Icon,
  value,
  islinear = false,
  isFirst = false,
  isSecond = false,
}) {
  return (
    <div
      className={`card ${isFirst ? "firstCard" : ""} 
 ${isSecond ? "secondCard" : ""}
 ${islinear ? "linearcard" : ""} `}
    >
      <div className="leftcard">
        <Icon className="cardicon" />
        <h6>{text} </h6>
      </div>

      <span className="rightcard">{value}</span>
    </div>
  );
}
