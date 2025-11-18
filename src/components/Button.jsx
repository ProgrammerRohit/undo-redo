const Button = ({ onclick, disabled, children }) => {
  return (
    <>
      <button onClick={onclick} disabled={disabled}>{children}</button>
    </>
  );
};

export default Button;