function encoder(phrase) {
  let encoded = phrase

  // 1. vowels → numbers
  const map = {
    a: "4",
    e: "3",
    i: "1",
    o: "0",
    u: "5"
  };

  encoded = encoded
    .split("")
    .map(char => map[char] || char)
    .join("");

  // 2. spaces → $
  encoded = encoded.replace(/ /g, "$");

  // 3. reverse string
  encoded = encoded.split("").reverse().join("");

  return encoded;
}

module.exports = encoder;