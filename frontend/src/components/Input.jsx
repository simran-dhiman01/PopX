import React from "react";

const Input = ({
  label,
  type = "text",
  placeholder,
  required = false,
  name,
  value,
  onChange,
}) => {
  return (
    <fieldset className="border border-gray-300 rounded-lg px-3 py-1 focus-within:border-purple-600">
      <legend className="text-[13px] rubik-regular text-[#6C25FF] pl-1 pr-2">
        {label} {required && <span className="text-red-500">*</span>}
      </legend>
      <input
        className="w-full rubik-regular outline-none border-0 placeholder-gray-400 text-[15px] pb-1"
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
      />
    </fieldset>
  );
};

export default Input;

