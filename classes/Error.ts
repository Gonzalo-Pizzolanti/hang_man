import { Counter } from "./Counter";

export class Error {
   private static _counter: Counter = Counter.create();
   private static _invalidCharacters: Set<string> = new Set([]);

   public static add(character: string): void {
      this._counter.increment({ times: 1 });
      this._invalidCharacters.add(character);
   }

   public static get counter(): number {
      return this._counter.value;
   }

   public static get invalidCharacters(): string {
      return Array.from(this._invalidCharacters).reduce(
         (acc, char) => acc + " " + char,
         "",
      );
   }

   public static isMaxError() {
      const MAX_ERROR = 4;

      return this._counter.value === MAX_ERROR;
   }
}
