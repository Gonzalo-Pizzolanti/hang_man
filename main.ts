import { Input } from "./classes/Input.ts";
import { Word } from "./classes/Word.ts";
import { Error } from "./classes/Error.ts";
import { TUI } from "./classes/TUI.ts";

import { exit } from "./Exit.ts";
import { getWord } from "./random/index.ts";
import { isEmpty } from "./utils/isEmpty.ts";

function TileSet(guessedWord: Array<string>): void {
   const tile = "_" as const;
   const whitespace = " " as const;

   const tileSet: string = guessedWord
      .map((char) => (isEmpty(char) ? tile : char).concat(whitespace))
      .join("");

   return console.log(tileSet);
}

// TODO: Add hints.
(async function Game() {
   const word: Word = Word.create(await getWord());
   const guessedWord: Array<string> = Array(word.length()).fill("");

   while (!Error.isMaxError()) {
      let user: string | null = prompt("Introduce character: ");

      if (!Input.isNull(user) && exit(user)) {
         TUI.exit();
         break;
      }

      while (!Input.isValid(user)) {
         TUI.announcer.error.input();
         user = prompt("Introduce character: ");
      }

      const char: string = user; // Semantics (?).

      if (word.has(char)) {
         if (word.isUnique(char)) {
            const { value: index } = word.getIndex(char).next();

            guessedWord[index] = char;
         }

         const indexes: Array<number> = Array.from(word.getIndex(char));

         indexes.forEach((index: number) => {
            guessedWord[index] = char;
         });
      } else {
         Error.add(char);
      }

      TileSet(guessedWord);
      TUI.announcer.error.number();
      TUI.announcer.error.characters();
   }
})()

