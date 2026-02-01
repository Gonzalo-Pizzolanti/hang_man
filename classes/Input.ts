import { isEmpty } from "../utils/isEmpty";
import { isString } from "../utils/isString";
import { not } from "../utils/not";
import { Error } from "./Error";

export class Input {
   static isNull(input: string | null): input is null {
      return input === null;
   }

   static isValid(input: string | null): input is string {
      if (!isString(input)) return false;

      const isCharacter = (input: string) => input.length === 1;
      const alreadySelected: boolean = Error.invalidCharacters.includes(input);

      return not(isEmpty(input)) && isCharacter(input) && not(alreadySelected);
   }
}
