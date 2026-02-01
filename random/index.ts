function getRandomNumber(max: number): number {
   const min = 0;
   const normalizer: number = Math.random(); // Value between 0 and 1.

   return Math.floor(normalizer * (max - min) + min);
}

export async function getWord(): Promise<string> {
   const words: Array<string> = await wordsService()
   const index: number = getRandomNumber(words.length);

   return words[index];
}

function wordsService(): Promise<Array<string>> {
   const listOfWords = [
      "cat",
      "dog",
      "ball",
      "doll",
      "turtle",
      "bird",
      "lion",
      "kraken",
   ]

   return new Promise(() => listOfWords)
}
