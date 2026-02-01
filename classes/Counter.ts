export class Counter {
   private _value: number;

   private constructor(value: number) {
      this._value = value;
   }

   public static create(value: number = 0) {
      return new Counter(value);
   }

   get value(): number {
      return this._value;
   }

   public increment({ times }: { times: number }) {
      this._value = this._value + times;
   }

   public decrement() {
      this._value--;
   }
}
