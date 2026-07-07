// Placeholder JSON persistence adapter for future file-backed storage.
export class JsonStore {
  constructor(filePath = null) {
    this.filePath = filePath;
  }
}
