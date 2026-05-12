// Function to decode (reverse) the string
function decode(message) {
    return message.split('').reverse().join('');
}

// Task 1: Decode the Following Reversed Messages
const msg1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
const msg2 = "!ecitcarp htiw retteb teg ll'uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
const msg3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
const msg4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

console.log("--- Task 1: Decoded Messages ---");
console.log("Message 1:", decode(msg1));
console.log("Message 2:", decode(msg2));
console.log("Message 3:", decode(msg3));
console.log("Message 4:", decode(msg4));

// Task 2: Write your own reverse messages
console.log("\n--- Task 2: My Encrypted Messages ---");

// 1. Original messages
let myInspiringMsg1 = "The best way to predict the future is to invent it.";
let myInspiringMsg2 = "Small steps lead to big results.";

// 2. Use split, reverse, and join to encrypt
let encrypted1 = myInspiringMsg1.split("").reverse().join("");
let encrypted2 = myInspiringMsg2.split("").reverse().join("");

// 3. Log the messages
console.log("Original 1:", myInspiringMsg1);
console.log("Encrypted 1:", encrypted1);
console.log("Original 2:", myInspiringMsg2);
console.log("Encrypted 2:", encrypted2);