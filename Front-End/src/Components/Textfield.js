import React from "react";

function Textfield(props) {
  return (
    <>
      <input
        type="text"
        name={props.title}
        placeholder={`Enter ${props.title} Please...`}
        onChange={props.change}
        value={props.value}
      />
    </>
  );
}

export default Textfield;
