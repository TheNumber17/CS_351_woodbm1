export function greet(name) {
  return `Hello, ${name}!`;
}

export const MODULE_OATMEAL = "Module Oatmeal";

export function processFullName(fullName) {
  fullName = fullName.trim();
  fullName = fullName || "Guest";
  const spaceIndex = fullName.indexOf(" ");
  if(spaceIndex !== -1){
    const first = fullName.slice(0, spaceIndex);
    const last = fullName.slice(spaceIndex + 1).trim();
    fullName = `${first} of House ${last}`;
  }
  return fullName;
}

export function calculateBirthYear(age) {
  const currentYear = new Date().getFullYear();
  age = Number(age);
  return (currentYear - age);
}

export function checkInRenaissance(birthYear) {
  return (birthYear >= 1300 && birthYear <= 1600);
}

export function countVowels(text){
  text = text.toLowerCase();
  let cnt = 0;
  for(let i = 0; i < text.length; i++){
    let c = text[i];
    switch(c){
      case "a":
      case "e":
      case "i":
      case "o":
      case "u":
        cnt++;
        break;
      default:
        break;
    }
  }
  return cnt;
}

export function parseFavorites(rawText) {
    rawText = rawText.trim();
    const list = rawText.split(",")
                    .map(s => s.trim())
                    .filter(s => s.length > 0);
    return list;
}