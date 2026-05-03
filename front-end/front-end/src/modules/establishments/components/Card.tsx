export const Card = ({ item }: any) => {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>{item.address}</p>
      <p>💰 {item.average_check}</p>
    </div>
  );
};