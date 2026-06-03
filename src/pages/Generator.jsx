import { useState, useEffect, useCallback } from "react";

function Generator() {
  const [length, setLength] = useState(8);
  const [randomString, setRandomString] = useState("");
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateString = useCallback(() => {
    let chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (includeNumbers) {
      chars += "0123456789";
    }

    if (includeSymbols) {
      chars += "!@#$%^&*()_+";
    }

    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setRandomString(result);
  }, [length, includeNumbers, includeSymbols]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  const copyText = () => {
    navigator.clipboard.writeText(randomString);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6">
        Random String Generator
      </h1>

      <input
        type="text"
        value={randomString}
        readOnly
        className="w-full border p-3 rounded mb-4"
      />

      <label className="block mb-2">
        Length: {length}
      </label>

      <input
        type="range"
        min="4"
        max="30"
        value={length}
        onChange={(e) =>
          setLength(Number(e.target.value))
        }
        className="w-full mb-4"
      />

      <div className="mb-4 flex gap-4">
        <label>
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={() =>
              setIncludeNumbers(!includeNumbers)
            }
          />{" "}
          Numbers
        </label>

        <label>
          <input
            type="checkbox"
            checked={includeSymbols}
            onChange={() =>
              setIncludeSymbols(!includeSymbols)
            }
          />{" "}
          Symbols
        </label>
      </div>

      <div className="flex gap-3">
        <button
          onClick={generateString}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
        >
          Generate
        </button>

        <button
          onClick={copyText}
          className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 transition"
        >
          Copy
        </button>
      </div>

      {copied && (
        <p className="text-green-600 mt-3 font-medium">
          Copied Successfully!
        </p>
      )}
    </div>
  );
}

export default Generator;