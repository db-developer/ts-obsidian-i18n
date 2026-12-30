// The language of the replaced Obsidian.
let language = "en";

/**
 *  Replaces the function of Obsidian (since 1.8.7).
 */
export function getLanguage(): string {
  return language;
}

/**
 *  Sets the language for a test, without a value back to English.
 */
export function setLanguage(value: string = "en"): void {
  language = value;
}

export class Vault {
  getConfig(_key: string): string | null {
    return null;
  }
}

export class App {
  vault: Vault;
  constructor() {
    this.vault = new Vault();
  }
}

export class Plugin {
  async loadData(): Promise<any> {
    return null;
  }
}
