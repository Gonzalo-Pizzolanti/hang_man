import { not } from "../utils/not";

interface Char {
   char: string;
   count: number;
   indexes: Array<number>;
}

export class Word {
   private _value: string;
   private dictionary: Record<string, Char>;

   private constructor(value: string) {
      this._value = value;
      this.dictionary = this.createDictionary();
   }

   set value(newValue: string) {
      this._value = newValue;
   }

   get value() {
      return this._value;
   }

   static create(value: string) {
      return new Word(value);
   }

   public length() {
      return this.value.length;
   }

   public has(character: string) {
      return character in this.dictionary;
   }

   public *iteration() {
      let counter: number = 0;

      while (counter < this.length()) {
         const char: string = this.value[counter];

         yield { char, index: counter };
         counter++;
      }
   }

   private createDictionary(): Record<string, Char> {
      return Array.from(this.iteration()).reduce(
         (dictionary, { char, index }) => {
            dictionary[char] = {
               char,
               count: (dictionary[char]?.count ?? 0) + 1,
               indexes: [...(dictionary[char]?.indexes ?? []), index],
            };

            return dictionary;
         },
         {} as Record<string, Char>,
      );
   }

   public count(character: string) {
      if (not(character in this.dictionary)) return 0;

      return this.dictionary[character].count;
   }

   public isUnique(character: string) {
      return this.count(character) === 1;
   }

   public *getIndex(character: string): Generator<number> {
      if (not(character in this.dictionary)) return -1;

      let counter = 0;
      const indexes: Array<number> = this.dictionary[character].indexes;

      while (counter < indexes.length) {
         yield indexes[counter];

         counter++;
      }
   }

   public equals(other: Word) {
      return this.value === other.value;
   }

   public toLowerCase(): Word {
      return new Word(this.value.toLowerCase());
   }

   public toUpperCase(): Word {
      return new Word(this.value.toUpperCase());
   }

   public toCapitalize(): Word {
      const [head, ...tail] = this.value;

      return new Word(head.toUpperCase() + tail.join(""));
   }

   public toReverse(): Word {
      return new Word(
         Array.from(this.value)
            .reduce((acc, char, index, arr) => {
               acc[arr.length - index] = char;

               return acc;
            }, Array(this.value.length))
            .join(""),
      );
   }

   *[Symbol.iterator]() {
      for (const character of Object.values(this.dictionary)) yield character;
   }
}
