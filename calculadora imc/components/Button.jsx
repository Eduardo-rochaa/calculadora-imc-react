import "./Button.css";

const Button = (props) => {
  const { id, text, onClick } = props;

  return (
    <button id={id} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
