import Button from "./Button";
function ButtonList() {
  return (
    <div className="flex">
      <Button name="All" />
      <Button name="Gaming" />
      <Button name="Songs" />
      <Button name="Live" />
      <Button name="Cricket" />
      <Button name="Cooking" />
      <Button name="Soccer" />
    </div>
  );
}

export default ButtonList;
