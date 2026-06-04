import { useState } from "react";
import "./Slider.css";
import CheckboxGroup from "./components/CheckboxGroup";

const App = () => {
  const [value, setValue] = useState(0);
  const min = 0;
  const max = 20;

  const percentage = ((value - min) / (max - min)) * 100;

  const [options, setOptions] = useState({
    uppercase: false,
    lowercase: false,
    numbers: false,
    symbols: false,
  });

  const [password, setPassword] = useState("P4$5W0rD!")

  // Counts how many values in the object are 'true'
  const optionsPickedCount = Object.values(options).filter(Boolean).length;

  console.log(optionsPickedCount);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  // Safeguard: Don't generate if the user hasn't selected any character types
  if (optionsPickedCount === 0) {
    alert("Please select at least one character option!");
    return;
  }

  // Generate the new password using your existing 'value' and 'options'
  const newPassword = generatePassword(value, options);

  // Set it to state! Your UI will automatically update
  setPassword(newPassword);
}

  return (
    <section className="flex flex-col items-center mt-16">
      <h1
        className="text-gray-500
text-base text-center
font-bold mb-4"
      >
        Password Generator
      </h1>

      <div className="mb-4 px-8 flex items-center justify-between  w-80 h-16 bg-zinc-800">
        <p
          className={`${password !== "P4$5W0rD!" ? "text-white" : "text-gray-200 opacity-25"}
text-xl
font-bold`}
        >
          {password}
        </p>
      </div>

      <form onSubmit={(e) => handleSubmit(e)} className="slider-container">
        <div className="slider-header">
          <span className="slider-label">Character Length</span>
          <span className="slider-value">{value}</span>
        </div>

        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="custom-slider"
          style={{ "--progress": `${percentage}%` } as React.CSSProperties}
        />

        <CheckboxGroup options={options} setOptions={setOptions} />

        <div className="flex py-5 gap-2 flex-col justify-between items-center px-3 mt-5 full  bg-zinc-900">
          <p
            className="text-gray-500
text-base
font-bold"
          >
            STRENGTH
          </p>

          <img
            src={
              optionsPickedCount === 0
                ? "./nothing.svg"
                : optionsPickedCount === 1
                ? "./tooweak.svg"
                : optionsPickedCount === 2
                ? "./weak.svg"
                : optionsPickedCount === 3
                ? "./medium.svg"
                : "./strong.svg"
            }
            alt=""
          />
        </div>

        <button className="w-full py-4 mt-5 bg-green-300" type="submit">
          GENERATE{" "}
        </button>
      </form>
    </section>
  );
};

const generatePassword = (length: number, allowedOptions) => {
  // 1. Define the character pools
  const charPools = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:',.<>?/"
  };

  let availableChars = "";
  const guaranteedChars: string[] = [];

  // 2. Build the pool based on what's set to true
  Object.keys(allowedOptions).forEach((key) => {
    const optionKey = key ;
    if (allowedOptions[optionKey]) {
      const pool = charPools[optionKey];
      availableChars += pool;
      
      // Grab at least one character from each selected pool to guarantee inclusion
      const randomIndex = Math.floor(Math.random() * pool.length);
      guaranteedChars.push(pool[randomIndex]);
    }
  });

  // Edge case: If nothing is selected, return an empty string or warning
  if (availableChars.length === 0) return "";

  // 3. Fill up the rest of the password length randomly
  const generatedPassword = [...guaranteedChars];
  const remainingLength = length - guaranteedChars.length;

  for (let i = 0; i < remainingLength; i++) {
    const randomIndex = Math.floor(Math.random() * availableChars.length);
    generatedPassword.push(availableChars[randomIndex]);
  }

  // 4. Shuffle the final array so guaranteed characters aren't always at the front
  return generatedPassword.sort(() => Math.random() - 0.5).join("");
};

export default App;
