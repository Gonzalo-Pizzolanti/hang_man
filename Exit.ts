export function exit(input: string) {
   const identifiers = ["exit", "quit", "q!"] as const;

   return identifiers.some((id: string) => id === input);
}
