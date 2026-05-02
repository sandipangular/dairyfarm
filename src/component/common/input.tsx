const InputElement = (props:any) => {
  const {type, placeholder, name, className, value, onChange, id} = props;
  return (
    <>
      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        className={className}
        value={value}
      />
    </>
  );
};

export default InputElement
