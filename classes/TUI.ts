import { Error } from "./Error";

export class TUI {
   private static lineBreak = "\n" as const;

   private static log(content: string): void {
      return console.log(content);
   }

   static announcer = {
      start: () =>
         this.log(
            this.lineBreak.concat("Hi!, you are playing: Hang Man Game!"),
         ),
      error: {
         number: () => this.log(`Errors: ${Error.counter}`),
         characters: () =>
            this.log(`Invalid characters: ${Error.invalidCharacters}`),
         input: () =>
            this.log(
               "That is not a valid character."
                  .concat(this.lineBreak)
                  .concat("Try again."),
            ),
      },
   };

   static exit() {
      this.log("Exit.");
   }
}
