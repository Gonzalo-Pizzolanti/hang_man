import { getWord } from "./random/index.ts";

let errors = 0;

const UNIQUE_CHARS: Set<string> = new Set([]);

const MAX_AVAILABLE_ERRORS = 4 as const;

const FOUND_CHARS: Set<string> = new Set([]);
const INVALID_CHARS: Set<string> = new Set([]);

function mapCurrentWord(word: string, foundChars: Set<string> = new Set()) {
   const secretWord: string = Array.from(word)
      .map((char: string) => {
         return foundChars.has(char) ? char : "_ ";
      })
      .join("");

   return secretWord;
}

function guess(): string {
   const question = "Guess a character: ";
   let userInput: string | null = prompt(question);

   while (userInput?.length !== 1 || userInput === " ") {
      console.warn("That is an invalid character, try again.");
      userInput = prompt(question);
   }

   return userInput;
}

function wordHasCharacter(word: string, char: string) {
   return word.includes(char);
}

function exit(input: string) {
   const identifier = "exit" as const;

   return input === identifier;
}

const hasReachMaxError = () => INVALID_CHARS.size === MAX_AVAILABLE_ERRORS;

function loop(word: string, currentWord: string) {
   let maxErrors: boolean = hasReachMaxError();
   let wordCompleted = false;

   while (!maxErrors && !wordCompleted) {
      const input: string = guess();

      if (exit(input)) {
         console.log("Game ended :(");
         console.log("Bye bye.");
         break;
      }

      if (wordHasCharacter(word, input)) {
         FOUND_CHARS.add(input);
         currentWord = mapCurrentWord(word, FOUND_CHARS);
      } else {
         INVALID_CHARS.add(input);
         errors++;
      }

      maxErrors = hasReachMaxError();
      wordCompleted = UNIQUE_CHARS.size === FOUND_CHARS.size;

      console.log(currentWord, "\n");

      // console.log(`Word: ${word}`);
      console.log(`Guessed: ${input}`);
      console.log(
         `Invalid Characters: ${Array.from(INVALID_CHARS)
            .map((char) => char)
            .join(" ")}`,
      );
      console.log("Errors: ", INVALID_CHARS.size);
   }

   if (maxErrors) {
      console.log("\n", "You reached the max amount of errors available.");
      console.log(`The WORD was: ${word}`);
      console.log("\n", "You are a failure :)");
   }

   if (wordCompleted) {
      console.log("You won!!");
      console.log(`The WORD was: ${word}`);
   }
}

function pre() {
   console.log("\n");
   console.log("Hi!, you are playing: Hang Man Game!");
}

(async function game() {
   const word: string = await getWord();
   const currentWord: string = mapCurrentWord(word);

   Array.from(word).forEach((char: string) => {
      UNIQUE_CHARS.add(char);
   });

   pre();
   loop(word, currentWord);
})();
