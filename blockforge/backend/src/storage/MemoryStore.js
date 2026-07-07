export class MemoryStore {
  constructor(initialState = {}) {
    this.state = initialState;
  }

  getState() {
    return this.state;
  }

  setState(nextState) {
    this.state = nextState;
  }
}
