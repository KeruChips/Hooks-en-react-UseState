import React from "react";
const Boton = ({label, onClick}) => {
  return (
    <div>
        <button onClick={onClick}>{label}</button>
    </div>
  );
};
 
export default Boton;
 
 