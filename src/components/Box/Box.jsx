export default function Box({ icon, title }) {
  return (
    <div className="box">
      <img src={icon} alt="icon" />
      <div className="info">
        <h3>{title}</h3>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis,
          earum.
        </p>
      </div>
    </div>
  );
}
