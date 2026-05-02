import {} from 'react';


const Button = (props:any) => {

  const { text, onClick, className, type = "button" } = props;
  console.log("Button props:", props);
  return (
    
    <button type={type} className={className} onClick={onClick}>
      {text}
    </button>
  )
}
export default Button;