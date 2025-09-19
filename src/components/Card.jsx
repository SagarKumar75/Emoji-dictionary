export const Card = ({ item }) => {
  const { emoji, name } = item;

  return (
    <div className="p-6 bg-gray-200">
      <h1> Emoji : {emoji}</h1>
      <h1> Name : {name}</h1>
    </div>
  );
};
