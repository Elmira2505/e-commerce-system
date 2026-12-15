export class loadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "Load Error";
  }
}

export function handleError(error: unknown): string {
  if (error instanceof loadError) {
    return `ApplicationError: ${error.message}`;
  }
  if (error instanceof Error) {
    return `Unexpected Error: ${error.message}`;
  }
  return `"An unknown error occurred."`;
}
