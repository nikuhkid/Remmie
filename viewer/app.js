/* Remmie page entrance. This is a client-side gate, independent of host authentication. */
const BREACH_PASSWORD = Object.freeze({
  iterations: 600000,
  salt: '095b9fab3f8efb7dc9e5371d612b3540',
  verifier: '6cdf6607f89139811d21b2cff63b488b42262b2e228038f047dd88b59dfe7652',
});
const BREACH_BOARDS = [{"id":"RMM-01","size":6,"capacity":14,"seconds":60,"cells":["55","FF","7A","BD","55","7A","55","FF","FF","7A","7A","E9","7A","BD","E9","55","FF","BD","E9","BD","55","7A","BD","55","FF","BD","FF","7A","7A","1C","7A","1C","1C","55","55","FF"],"targets":[["55","55","FF"],["FF","55","55","7A"],["55","7A","55"],["55","55","E9","1C"],["E9","1C","7A","55"]]},{"id":"RMM-02","size":6,"capacity":14,"seconds":60,"cells":["55","E9","55","1C","FF","BD","FF","7A","BD","FF","FF","E9","55","55","FF","7A","E9","FF","BD","BD","E9","7A","55","FF","FF","7A","BD","1C","E9","FF","55","55","E9","7A","FF","E9"],"targets":[["55","BD","BD"],["BD","E9","55","FF"],["55","FF","FF"],["FF","E9","FF","1C"],["FF","1C","FF","FF"]]},{"id":"RMM-03","size":6,"capacity":14,"seconds":60,"cells":["BD","E9","FF","FF","7A","E9","1C","BD","E9","55","1C","7A","BD","1C","BD","FF","BD","E9","1C","55","7A","FF","1C","E9","1C","BD","FF","1C","1C","BD","E9","1C","BD","FF","1C","7A"],"targets":[["E9","BD","1C"],["1C","7A","FF","E9"],["FF","E9","BD"],["BD","55","1C","E9"],["1C","E9","1C","1C"]]},{"id":"RMM-04","size":6,"capacity":14,"seconds":60,"cells":["BD","BD","FF","1C","55","BD","1C","55","E9","1C","1C","7A","E9","7A","7A","E9","55","7A","FF","FF","BD","7A","55","1C","BD","FF","FF","E9","BD","E9","55","FF","E9","1C","1C","1C"],"targets":[["FF","7A","7A"],["7A","E9","FF","7A"],["FF","7A","E9"],["E9","1C","1C","55"],["1C","55","BD","E9"]]},{"id":"RMM-05","size":6,"capacity":14,"seconds":60,"cells":["1C","E9","55","E9","FF","1C","BD","BD","BD","7A","7A","BD","E9","1C","BD","7A","7A","7A","E9","BD","FF","55","E9","1C","55","FF","1C","1C","7A","1C","BD","1C","7A","7A","FF","55"],"targets":[["1C","BD","7A"],["7A","7A","BD","1C"],["BD","1C","1C"],["1C","7A","7A","1C"],["7A","1C","FF","1C"]]},{"id":"RMM-06","size":6,"capacity":14,"seconds":60,"cells":["E9","E9","BD","FF","1C","FF","1C","FF","7A","7A","55","BD","55","55","7A","55","1C","BD","55","55","7A","7A","FF","BD","BD","7A","E9","BD","1C","7A","BD","1C","E9","E9","55","FF"],"targets":[["1C","1C","7A"],["7A","E9","BD","7A"],["BD","7A","BD"],["BD","FF","55","55"],["55","55","7A","55"]]},{"id":"RMM-07","size":6,"capacity":14,"seconds":60,"cells":["1C","E9","7A","BD","1C","FF","55","E9","E9","BD","E9","FF","55","55","BD","E9","FF","E9","BD","BD","55","E9","BD","BD","7A","FF","1C","BD","E9","7A","BD","1C","7A","1C","E9","7A"],"targets":[["BD","E9","BD"],["BD","7A","1C","E9"],["1C","E9","7A"],["7A","FF","E9","E9"],["E9","E9","1C","7A"]]},{"id":"RMM-08","size":6,"capacity":14,"seconds":60,"cells":["FF","7A","FF","1C","BD","1C","BD","E9","55","FF","7A","BD","FF","E9","7A","BD","7A","1C","E9","55","1C","1C","FF","1C","1C","7A","1C","55","FF","E9","E9","55","1C","E9","E9","55"],"targets":[["FF","7A","E9"],["E9","55","FF","7A"],["FF","7A","1C"],["1C","55","E9","FF"],["E9","FF","E9","1C"]]},{"id":"RMM-09","size":6,"capacity":14,"seconds":60,"cells":["BD","FF","BD","1C","1C","1C","1C","FF","1C","E9","55","FF","BD","1C","1C","BD","FF","E9","55","55","7A","1C","1C","BD","1C","1C","55","FF","BD","E9","7A","FF","BD","BD","FF","1C"],"targets":[["1C","1C","7A"],["7A","1C","55","1C"],["55","1C","55"],["55","1C","1C","1C"],["1C","1C","FF","FF"]]},{"id":"RMM-10","size":6,"capacity":14,"seconds":60,"cells":["FF","FF","55","E9","1C","7A","1C","55","BD","55","BD","FF","1C","FF","BD","1C","FF","55","E9","E9","7A","55","E9","BD","E9","7A","FF","BD","FF","7A","1C","7A","FF","7A","1C","E9"],"targets":[["1C","FF","1C"],["1C","E9","7A","FF"],["7A","FF","55"],["55","BD","FF","7A"],["FF","7A","E9","BD"]]},{"id":"RMM-11","size":6,"capacity":14,"seconds":60,"cells":["E9","7A","FF","7A","1C","FF","BD","7A","7A","1C","E9","1C","BD","7A","FF","BD","55","55","BD","7A","FF","FF","FF","BD","1C","BD","BD","55","55","BD","1C","7A","1C","55","55","55"],"targets":[["1C","FF","FF"],["FF","7A","E9","1C"],["E9","1C","55"],["55","1C","1C","BD"],["1C","BD","BD","BD"]]},{"id":"RMM-12","size":6,"capacity":14,"seconds":60,"cells":["1C","7A","7A","BD","1C","55","7A","7A","E9","1C","1C","7A","FF","FF","55","E9","E9","FF","BD","1C","1C","FF","1C","FF","FF","55","E9","1C","BD","FF","7A","FF","E9","1C","E9","1C"],"targets":[["BD","1C","FF"],["FF","1C","E9","BD"],["E9","BD","E9"],["E9","7A","55","FF"],["55","FF","1C","55"]]},{"id":"RMM-13","size":6,"capacity":14,"seconds":60,"cells":["1C","E9","E9","7A","1C","FF","7A","1C","E9","BD","55","E9","E9","55","E9","7A","FF","1C","7A","7A","E9","BD","FF","BD","FF","FF","7A","FF","FF","55","55","7A","E9","BD","7A","1C"],"targets":[["1C","E9","7A"],["7A","BD","55","FF"],["55","FF","55"],["55","1C","7A","FF"],["7A","FF","7A","E9"]]},{"id":"RMM-14","size":6,"capacity":14,"seconds":60,"cells":["55","FF","1C","7A","BD","55","BD","55","1C","55","1C","BD","1C","E9","55","1C","BD","55","1C","FF","BD","1C","E9","55","55","7A","E9","BD","FF","E9","1C","E9","1C","1C","FF","1C"],"targets":[["55","1C","E9"],["E9","1C","BD","1C"],["BD","1C","55"],["55","55","BD","55"],["BD","55","1C","BD"]]},{"id":"RMM-15","size":6,"capacity":14,"seconds":60,"cells":["1C","7A","1C","BD","7A","1C","E9","BD","E9","55","BD","FF","55","55","E9","1C","BD","1C","E9","1C","BD","1C","E9","FF","BD","7A","BD","BD","FF","FF","1C","55","55","BD","E9","E9"],"targets":[["1C","1C","BD"],["BD","1C","1C","FF"],["1C","FF","BD"],["BD","E9","55","BD"],["55","BD","1C","FF"]]},{"id":"RMM-16","size":6,"capacity":14,"seconds":60,"cells":["55","7A","BD","7A","E9","7A","E9","FF","E9","1C","1C","E9","E9","BD","55","E9","BD","55","E9","7A","FF","FF","1C","55","BD","1C","FF","E9","55","FF","BD","E9","1C","1C","1C","BD"],"targets":[["55","E9","BD"],["BD","7A","55","7A"],["55","7A","BD"],["BD","FF","FF","1C"],["FF","1C","1C","1C"]]},{"id":"RMM-17","size":6,"capacity":14,"seconds":60,"cells":["FF","55","BD","BD","BD","1C","E9","55","7A","55","1C","1C","FF","FF","BD","BD","7A","1C","1C","FF","1C","BD","BD","BD","FF","BD","7A","7A","E9","FF","FF","FF","FF","55","55","55"],"targets":[["BD","1C","7A"],["7A","BD","55","FF"],["55","FF","BD"],["BD","55","1C","1C"],["1C","1C","FF","FF"]]},{"id":"RMM-18","size":6,"capacity":14,"seconds":60,"cells":["7A","E9","FF","BD","1C","E9","E9","E9","55","7A","55","1C","1C","E9","BD","BD","55","55","55","BD","FF","FF","FF","55","FF","55","7A","FF","BD","55","FF","55","7A","FF","FF","55"],"targets":[["E9","55","55"],["55","1C","55","1C"],["55","1C","7A"],["7A","55","FF","FF"],["FF","FF","55","BD"]]},{"id":"RMM-19","size":6,"capacity":14,"seconds":60,"cells":["FF","7A","1C","7A","FF","BD","1C","E9","1C","55","7A","E9","1C","E9","E9","7A","55","BD","1C","E9","BD","E9","E9","7A","1C","55","1C","BD","7A","BD","FF","1C","FF","FF","55","FF"],"targets":[["7A","1C","FF"],["FF","E9","7A","E9"],["7A","E9","1C"],["1C","1C","E9","55"],["E9","55","1C","FF"]]},{"id":"RMM-20","size":6,"capacity":14,"seconds":60,"cells":["BD","FF","BD","1C","55","7A","FF","BD","55","1C","55","55","55","55","FF","FF","7A","55","BD","FF","7A","1C","7A","E9","55","FF","FF","E9","55","FF","BD","BD","BD","55","1C","55"],"targets":[["FF","FF","E9"],["E9","1C","BD","BD"],["BD","BD","1C"],["1C","1C","55","7A"],["55","7A","55","55"]]}];
const BREACH_NAMES = ['ACCESS_NODE', 'DECRYPT_INDEX', 'OPEN_CHANNEL', 'OVERRIDE_ICE', 'RELEASE_LOCK'];
const BREACH_RESULT_MS = 1500;

class BreachResultPresenter {
  constructor(parts, schedule = (callback, delay) => setTimeout(callback, delay), cancel = timer => clearTimeout(timer)) {
    this.parts = parts;
    this.schedule = schedule;
    this.cancel = cancel;
    this.current = null;
  }
  get active() { return this.current !== null; }
  present(kind, detail, options = {}) {
    if (kind === 'denied' && this.current?.kind === 'granted') return Promise.resolve(false);
    if (this.current?.kind === kind) {
      if(this.parts.detail)this.parts.detail.textContent='';
      if(this.parts.next)this.parts.next.textContent='';
      if(this.parts.protocol&&options.protocol)this.parts.protocol.textContent=options.protocol;
      return this.current.promise;
    }
    if (this.current) { this.cancel(this.current.timer); this.current.resolve(false); }
    const granted = kind === 'granted';
    const {screen, shell, title, code, detail: detailElement, next} = this.parts;
    const current = {kind};
    current.promise = new Promise(resolve => { current.resolve = resolve; });
    this.current = current;
    shell.inert = true;
    screen.dataset.state = kind;
    title.textContent = granted ? 'ACCESS GRANTED' : 'ACCESS DENIED';
    if(code)code.textContent='';
    if(detailElement)detailElement.textContent='';
    if(next)next.textContent='';
    if(this.parts.protocol)this.parts.protocol.textContent=options.protocol || 'BREACH PROTOCOL';
    screen.style.setProperty('--breach-result-duration', `${BREACH_RESULT_MS}ms`);
    screen.hidden = false;
    screen.focus({preventScroll: true});
    current.timer = this.schedule(() => {
      if (this.current !== current) return;
      screen.hidden = true;
      shell.inert = false;
      this.current = null;
      current.resolve(true);
    }, BREACH_RESULT_MS);
    return current.promise;
  }
}

function breachSequenceProgress(buffer, sequence) {
  for (let start = 0; start <= buffer.length - sequence.length; start++) {
    if (sequence.every((code, offset) => buffer[start + offset] === code)) return sequence.length;
  }
  for (let length = Math.min(buffer.length, sequence.length - 1); length > 0; length--) {
    if (sequence.slice(0, length).every((code, offset) => buffer[buffer.length - length + offset] === code)) return length;
  }
  return 0;
}

class BreachPuzzle {
  constructor(board, now = () => performance.now()) {
    this.board = board;
    this.now = now;
    this.buffer = [];
    this.used = new Set();
    this.axis = 'row';
    this.line = 0;
    this.last = null;
    this.started = null;
    this.result = 'ready';
    this.reason = '';
  }
  remaining(at = this.now()) {
    return this.started === null ? this.board.seconds * 1000 : Math.max(0, this.board.seconds * 1000 - (at - this.started));
  }
  progress() { return this.board.targets.map(sequence => breachSequenceProgress(this.buffer, sequence)); }
  completed() { return this.progress().filter((length, i) => length === this.board.targets[i].length).length; }
  allowed(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.board.cells.length || this.used.has(index)) return false;
    if (!['ready', 'running'].includes(this.result)) return false;
    return this.axis === 'row' ? Math.floor(index / this.board.size) === this.line : index % this.board.size === this.line;
  }
  available() { return this.board.cells.map((_, index) => index).filter(index => this.allowed(index)); }
  tick() {
    if (this.result === 'running' && this.remaining() <= 0) { this.result = 'failed'; this.reason = 'TIME EXPIRED'; }
    return this.result;
  }
  select(index) {
    this.tick();
    if (!this.allowed(index)) return false;
    if (this.started === null) this.started = this.now();
    this.result = 'running';
    this.used.add(index);
    this.last = index;
    this.buffer.push(this.board.cells[index]);
    this.line = this.axis === 'row' ? index % this.board.size : Math.floor(index / this.board.size);
    this.axis = this.axis === 'row' ? 'column' : 'row';
    if (this.completed() === this.board.targets.length) {
      this.result = 'won';
    } else if (this.buffer.length >= this.board.capacity) {
      this.result = 'failed'; this.reason = 'BUFFER FULL';
    } else if (!this.available().length) {
      this.result = 'failed'; this.reason = 'NO AVAILABLE CELLS';
    }
    return true;
  }
}

function breachHexBytes(hex) {
  return Uint8Array.from(hex.match(/../g), pair => parseInt(pair, 16));
}

async function breachVerifyPassword(password, cryptoProvider = globalThis.crypto) {
  if (!cryptoProvider?.subtle) throw new Error('Browser password verification requires HTTPS or localhost.');
  const encoded = new TextEncoder().encode(password);
  let key;
  try { key = await cryptoProvider.subtle.importKey('raw', encoded, 'PBKDF2', false, ['deriveBits']); }
  finally { encoded.fill(0); }
  const result = new Uint8Array(await cryptoProvider.subtle.deriveBits({
    name: 'PBKDF2', hash: 'SHA-256', salt: breachHexBytes(BREACH_PASSWORD.salt), iterations: BREACH_PASSWORD.iterations,
  }, key, 256));
  const expected = breachHexBytes(BREACH_PASSWORD.verifier);
  let mismatch = result.length ^ expected.length;
  for (let i = 0; i < expected.length; i++) mismatch |= result[i] ^ expected[i];
  result.fill(0);
  return mismatch === 0;
}

const CircuitRouting = (()=>{
const LEVELS = [{"size":8,"start":24,"exit":47,"relays":[5,57,22],"initial":[12,3,10,12,3,9,3,0,12,9,9,6,12,10,6,0,12,10,9,0,3,10,6,3,3,10,3,0,3,3,10,10,3,9,0,0,10,6,9,5,6,10,5,12,5,10,6,3,5,3,12,6,6,10,3,6,12,9,6,5,5,3,5,5],"pulseMs":500},{"size":8,"start":16,"exit":39,"relays":[4,56,13],"initial":[12,9,6,10,6,10,5,3,6,3,5,9,12,9,10,6,3,6,6,5,0,5,3,5,3,10,6,5,0,6,3,5,3,5,5,9,9,5,9,12,12,9,6,0,5,6,9,12,9,6,9,3,12,0,0,0,6,10,10,12,6,12,10,10],"pulseMs":500},{"size":8,"start":32,"exit":55,"relays":[5,57,31],"initial":[0,0,9,0,6,9,3,6,10,3,6,3,10,9,5,9,5,0,0,5,12,9,12,10,0,12,10,9,12,10,12,9,5,3,5,5,12,10,5,5,9,10,10,3,6,6,5,10,10,3,12,3,6,3,3,3,9,3,9,5,10,3,9,3],"pulseMs":500},{"size":8,"start":16,"exit":39,"relays":[6,56,30],"initial":[0,12,10,5,6,6,3,0,6,5,5,0,9,9,5,6,5,12,12,3,9,3,3,0,6,6,0,5,12,5,12,12,0,10,5,5,9,12,10,6,12,10,5,6,5,9,5,3,5,12,12,6,9,12,3,9,3,12,9,10,5,3,9,6],"pulseMs":500},{"size":8,"start":16,"exit":39,"relays":[4,56,14],"initial":[10,9,3,10,6,12,3,5,0,5,10,3,6,10,9,12,5,10,6,10,10,5,9,10,6,10,5,5,12,9,3,5,12,5,9,6,9,5,5,3,10,12,6,3,10,5,3,9,3,9,0,10,3,3,10,0,12,10,5,12,6,0,0,0],"pulseMs":500},{"size":8,"start":24,"exit":55,"relays":[6,57,29],"initial":[12,0,12,5,10,9,12,9,0,6,5,3,12,12,3,5,9,6,9,12,10,5,9,5,3,10,9,3,6,3,12,9,9,6,10,12,5,3,6,6,0,9,6,6,12,9,10,3,0,10,9,6,5,10,9,5,9,3,9,0,0,10,5,5],"pulseMs":500},{"size":8,"start":32,"exit":47,"relays":[4,57,14],"initial":[9,3,12,9,3,5,12,10,10,5,12,5,3,12,12,12,0,12,6,6,3,12,5,10,0,5,9,3,5,9,3,10,5,5,5,6,10,10,6,6,10,0,10,12,6,5,12,10,0,3,5,6,12,9,5,0,0,12,10,5,3,10,10,3],"pulseMs":500},{"size":8,"start":32,"exit":39,"relays":[6,56,29],"initial":[12,6,10,3,5,10,9,0,9,0,0,5,9,10,6,5,9,5,9,3,10,3,5,9,0,12,5,3,10,12,6,0,5,5,3,9,9,10,10,3,12,6,12,9,9,10,12,12,3,10,12,3,5,3,9,9,6,5,5,6,6,3,0,9],"pulseMs":500},{"size":8,"start":24,"exit":39,"relays":[5,56,14],"initial":[0,10,12,10,10,9,0,10,9,3,5,12,0,5,9,3,5,0,5,6,10,12,10,5,5,5,9,10,9,3,10,5,9,5,3,3,5,9,12,9,0,12,6,12,9,10,0,9,9,9,10,5,12,6,6,5,6,5,10,12,9,12,12,5],"pulseMs":500},{"size":8,"start":24,"exit":55,"relays":[13,56,14],"initial":[6,3,9,12,6,9,0,0,3,10,10,3,5,3,9,6,9,10,9,3,3,3,5,10,3,9,5,9,10,6,3,10,10,5,0,6,6,10,6,9,9,10,5,3,3,12,3,6,5,12,5,5,3,3,12,6,6,6,0,0,10,9,3,0],"pulseMs":500},{"size":8,"start":16,"exit":39,"relays":[13,56,14],"initial":[6,3,0,12,0,0,0,0,12,3,5,12,5,12,3,12,5,10,5,9,6,12,10,10,5,3,0,12,5,9,6,10,6,12,12,12,5,3,6,3,5,10,12,10,6,3,3,9,9,10,12,9,5,5,9,10,9,10,10,12,6,12,12,6],"pulseMs":500},{"size":8,"start":24,"exit":39,"relays":[6,56,22],"initial":[3,0,0,0,12,10,12,10,9,0,9,10,10,12,12,12,10,10,3,10,12,10,3,12,5,5,6,12,10,6,5,5,3,3,6,5,3,9,5,12,12,5,5,3,6,0,9,6,5,3,0,6,5,5,9,5,12,10,5,3,9,9,12,9],"pulseMs":500},{"size":8,"start":32,"exit":47,"relays":[5,56,31],"initial":[0,6,10,5,6,12,12,10,3,10,6,9,6,3,6,9,12,6,6,0,9,5,10,12,5,3,6,12,5,10,3,9,3,12,9,10,5,12,12,5,6,0,12,10,3,10,0,9,12,10,6,6,5,6,3,0,3,10,10,9,10,0,3,9],"pulseMs":500},{"size":8,"start":16,"exit":55,"relays":[4,57,14],"initial":[12,5,5,6,6,9,10,9,10,0,0,6,9,5,9,9,6,5,9,10,5,9,10,5,0,0,5,9,10,10,6,5,0,12,5,10,3,6,3,3,9,10,3,10,3,9,10,6,3,12,6,9,3,9,6,10,3,3,5,5,9,0,9,10],"pulseMs":500},{"size":8,"start":24,"exit":47,"relays":[5,56,31],"initial":[9,9,0,9,6,6,6,12,5,12,6,3,12,5,3,3,5,6,10,12,6,9,9,12,3,5,0,12,5,3,10,10,6,3,9,3,9,12,10,5,3,0,9,12,6,5,3,12,6,10,9,6,9,9,6,0,3,5,10,9,0,6,12,0],"pulseMs":500},{"size":8,"start":16,"exit":39,"relays":[6,56,30],"initial":[12,5,5,6,3,6,6,0,5,6,10,10,3,3,5,0,6,6,9,9,9,9,3,0,9,0,6,10,10,10,9,12,3,6,10,12,0,5,5,9,6,3,3,5,12,3,5,10,5,12,9,9,9,6,12,10,9,3,3,5,5,12,0,5],"pulseMs":500},{"size":8,"start":32,"exit":47,"relays":[5,57,14],"initial":[0,6,6,12,10,6,6,3,6,3,6,6,9,9,10,5,5,10,0,0,5,3,6,10,5,0,9,6,5,5,9,6,3,9,3,5,12,5,10,9,9,9,3,6,9,9,12,5,3,10,12,3,5,9,12,3,12,12,10,10,9,0,3,0],"pulseMs":500},{"size":8,"start":32,"exit":39,"relays":[6,56,30],"initial":[10,3,10,12,10,5,6,6,6,9,3,3,12,5,12,5,0,3,9,12,3,9,9,12,3,9,0,10,3,3,5,10,3,5,12,6,12,3,10,6,6,9,5,3,5,10,3,5,9,5,3,5,0,0,0,0,9,5,5,9,12,12,12,3],"pulseMs":500},{"size":8,"start":32,"exit":39,"relays":[4,56,21],"initial":[9,6,12,9,12,10,5,5,6,0,3,5,5,0,0,9,0,9,6,9,5,12,12,10,0,6,5,6,9,5,9,3,5,10,12,5,0,6,9,9,12,6,6,12,6,9,5,5,10,9,6,9,9,3,3,12,6,10,5,9,12,6,5,3],"pulseMs":500},{"size":8,"start":32,"exit":47,"relays":[6,56,22],"initial":[3,5,6,6,9,10,10,6,0,3,10,9,3,6,5,9,10,0,5,10,12,3,3,3,9,12,9,9,5,0,5,10,5,6,3,9,5,6,6,5,0,3,10,5,9,5,9,9,3,12,6,5,5,12,0,3,6,10,12,10,0,9,12,12],"pulseMs":500}];
const LEVEL = LEVELS[0];

class CircuitDeck {
  constructor(size,initial=0,random=()=>Math.random()){
    if(!Number.isInteger(size)||size<1||!Number.isInteger(initial)||initial<0||initial>=size)throw new RangeError('Invalid circuit deck');
    this.size=size;this.current=initial;this.random=random;
    this.remaining=this.shuffle(Array.from({length:size},(_,i)=>i).filter(i=>i!==initial));
  }
  shuffle(values){for(let i=values.length-1;i>0;i--){const j=Math.floor(this.random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}return values;}
  next(){
    if(this.size===1)return this.current;
    if(!this.remaining.length){
      this.remaining=this.shuffle(Array.from({length:this.size},(_,i)=>i));
      const last=this.remaining.length-1;
      if(this.remaining[last]===this.current)[this.remaining[0],this.remaining[last]]=[this.remaining[last],this.remaining[0]];
    }
    this.current=this.remaining.pop();return this.current;
  }
}
const PORTS=[1,2,4,8];
function rotate(mask,turns=1){for(let i=0;i<((turns%4)+4)%4;i++)mask=((mask<<1)&15)|((mask>>3)&1);return mask;}
function coordinate(index,level=LEVEL){return String.fromCharCode(65+Math.floor(index/level.size))+(index%level.size+1);}
function createState(level=LEVEL){return {level,masks:[...level.initial],status:'planning',path:[],relays:0,current:null,entry:8,failure:null,message:'Plan a route through A, B and C, in that order, then OUT.'};}
function reject(state,message,index=state.current){state.status='failed';state.failure=index;state.message=message;return {kind:'fail',message};}
function clearSignal(state){state.status='planning';state.path=[];state.relays=0;state.current=null;state.failure=null;state.entry=8;}
function turnTile(state,index,turns=1){
  if(!Number.isInteger(index)||index<0||index>=state.masks.length||!state.masks[index]||state.status==='won')return false;
  if(state.status==='running'&&state.path.includes(index))return false;
  if(state.status==='failed')clearSignal(state);
  state.masks[index]=rotate(state.masks[index],turns);
  return true;
}
function begin(state){
  if(state.status==='running'||state.status==='won')return {kind:'invalid'};
  clearSignal(state);state.status='running';
  return enter(state,state.level.start,8);
}
function enter(state,index,entry){
  if(state.status!=='running')return {kind:'invalid'};
  const level=state.level;
  state.current=index;state.entry=entry;
  if(state.path.includes(index))return reject(state,`Signal loop at ${coordinate(index)}.`);
  if(!state.masks[index])return reject(state,`Offline sector at ${coordinate(index)}. Route around it.`);
  if(!(state.masks[index]&entry))return reject(state,`Closed opening at ${coordinate(index)}.`);
  const relay=level.relays.indexOf(index);
  if(relay>=0){
    if(relay!==state.relays)return reject(state,`Relay ${String.fromCharCode(65+relay)} reached before relay ${String.fromCharCode(65+state.relays)}.`);
    state.relays++;
  }
  state.path.push(index);
  state.message=`Pulse at ${coordinate(index)}. ${state.relays}/3 relays crossed.`;
  return {kind:'entered',index};
}
function advance(state){
  if(state.status!=='running')return {kind:'invalid'};
  const level=state.level;
  const mask=state.masks[state.current];
  const exit=PORTS.find(port=>port!==state.entry&&(mask&port));
  if(!exit)return reject(state,`Dead end at ${coordinate(state.current)}.`);
  if(state.current===level.exit&&exit===2){
    if(state.relays!==level.relays.length)return reject(state,'OUT reached before all three relays. Route through A → B → C first.');
    state.status='won';state.message='CIRCUIT BREACHED. All three relays crossed in order. OUT reached.';return {kind:'win'};
  }
  const direction=PORTS.indexOf(exit),row=Math.floor(state.current/level.size),col=state.current%level.size;
  const nextRow=row+[-1,0,1,0][direction],nextCol=col+[0,1,0,-1][direction];
  if(nextRow<0||nextRow>=level.size||nextCol<0||nextCol>=level.size)return reject(state,`Signal leaked off the board at ${coordinate(state.current)}.`);
  return enter(state,nextRow*level.size+nextCol,PORTS[(direction+2)%4]);
}
function trace(masks,level=LEVEL){
  const state=createState(level);state.masks=[...masks];begin(state);
  for(let steps=0;state.status==='running'&&steps<=level.size*level.size;steps++)advance(state);
  if(state.status==='running')reject(state,'Signal traversal limit exceeded.');
  return state;
}

function mountCircuitChallenge(root,{onResult,canPlay,signal}) {
  const find=id=>root.querySelector('#'+id);
  const board=find('board'),launch=find('launch');
  const deck=new CircuitDeck(LEVELS.length,Math.floor(Math.random()*LEVELS.length));
  let first=true,level,state,timer=null,generation=0,focused=0,finished=false;
  const listen=(element,type,callback)=>element.addEventListener(type,callback,{signal});
  function stop(){generation++;if(timer!==null)clearTimeout(timer);timer=null;}
  function svg(mask,index){
    if(!mask)return '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="offline-mark" d="M30 30L70 70M70 30L30 70"/></svg>';
    const ends=[[50,0],[100,50],[50,100],[0,50]],relay=level.relays.indexOf(index);
    return `<svg viewBox="0 0 100 100" aria-hidden="true">${PORTS.map((port,i)=>mask&port?`<path class="wire" d="M50 50L${ends[i][0]} ${ends[i][1]}"/>`:'').join('')}${relay>=0?`<circle class="relay-core" cx="50" cy="50" r="21"/><text class="relay-label" x="50" y="50">${String.fromCharCode(65+relay)}</text>`:''}${state.current===index&&state.status==='running'?'<circle class="pulse-core" cx="50" cy="50" r="10"/>':''}</svg>`;
  }
  function render(){
    const active=document.activeElement?.id;
    let html='<span class="coordinate" aria-hidden="true"></span>'+Array.from({length:level.size},(_,i)=>`<span class="coordinate" aria-hidden="true">${i+1}</span>`).join('');
    for(let row=0;row<level.size;row++){
      html+=`<span class="coordinate" aria-hidden="true">${String.fromCharCode(65+row)}</span>`;
      for(let col=0;col<level.size;col++){
        const index=row*level.size+col,mask=state.masks[index],relay=level.relays.indexOf(index),powered=state.path.includes(index);
        const endpoint=index===level.start?'IN':index===level.exit?'OUT':'';
        const ports=PORTS.map((port,i)=>mask&port?['north','east','south','west'][i]:null).filter(Boolean).join(' and ');
        const label=`${coordinate(index,level)}. ${endpoint?endpoint+'. ':''}${relay>=0?'Relay '+String.fromCharCode(65+relay)+'. ':''}${mask?'Open '+ports+'.':'Offline sector.'}`;
        html+=`<button type="button" id="tile-${index}" data-tile="${index}" data-endpoint="${endpoint}" class="tile${powered?' powered':''}${index===level.start?' source':''}${index===level.exit?' exit':''}${relay>=0?' relay-tile':''}${!mask?' offline':''}${state.failure===index?' failure':''}" aria-label="${label}" tabindex="${index===focused?0:-1}" ${!mask||['won','failed'].includes(state.status)||(state.status==='running'&&powered)?'disabled':''}>${svg(mask,index)}</button>`;
      }
    }
    board.innerHTML=html;
    find('phase').textContent={planning:'PLANNING',running:'PULSE ACTIVE',failed:'CONNECTION LOST',won:'CIRCUIT BREACHED'}[state.status];
    launch.disabled=state.status!=='planning';launch.textContent=state.status==='running'?'Pulse running':state.status==='won'?'Circuit breached':state.status==='failed'?'Connection lost':'Send pulse';
    find('entry-label').textContent=`IN → ${coordinate(level.start,level)}`;find('exit-label').textContent=`${coordinate(level.exit,level)} → OUT`;
    if(active?.startsWith('tile-')){const previous=root.querySelector('#'+active);if(previous&&!previous.disabled)previous.focus({preventScroll:true});}
    if(!finished&&['failed','won'].includes(state.status)){
      finished=true;stop();onResult(state.status==='won','');
    }
  }
  function rotateAt(index,reverse=false){
    if(!canPlay()||finished||!turnTile(state,index,reverse?-1:1))return;
    focused=index;render();
  }
  function schedule(){const ticket=generation;timer=setTimeout(()=>{
    timer=null;if(ticket!==generation||!canPlay()||state.status!=='running')return;
    advance(state);render();if(state.status==='running')schedule();
  },level.pulseMs);}
  listen(board,'click',event=>{const tile=event.target.closest('[data-tile]');if(tile)rotateAt(Number(tile.dataset.tile),event.shiftKey);});
  listen(board,'contextmenu',event=>{const tile=event.target.closest('[data-tile]');if(!tile)return;event.preventDefault();rotateAt(Number(tile.dataset.tile),true);});
  listen(board,'keydown',event=>{
    if(!canPlay()||finished)return;const tile=event.target.closest('[data-tile]');if(!tile)return;
    const index=Number(tile.dataset.tile);
    if(event.key==='Enter'&&event.shiftKey){event.preventDefault();rotateAt(index,true);return;}
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();const direction={ArrowUp:-level.size,ArrowDown:level.size,ArrowLeft:-1,ArrowRight:1}[event.key];let next=index;
    for(let steps=0;steps<level.size;steps++){
      const candidate=next+direction;if(candidate<0||candidate>=state.masks.length||(Math.abs(direction)===1&&Math.floor(candidate/level.size)!==Math.floor(next/level.size)))break;
      next=candidate;const target=root.querySelector('#tile-'+next);if(target&&!target.disabled){focused=next;for(const button of board.querySelectorAll('[data-tile]'))button.tabIndex=Number(button.dataset.tile)===next?0:-1;target.focus();break;}
    }
  });
  listen(launch,'click',()=>{if(!canPlay()||finished||state.status!=='planning')return;stop();begin(state);render();if(state.status==='running')schedule();});
  listen(window,'pagehide',stop);
  listen(window,'pageshow',event=>{if(event.persisted&&canPlay()&&state?.status==='running')schedule();});
  signal.addEventListener('abort',stop,{once:true});
  return {start(){stop();level=LEVELS[first?deck.current:deck.next()];first=false;state=createState(level);focused=level.start;finished=false;find('board-scroll').scrollLeft=0;render();},stop};
}

return {LEVELS,CircuitDeck,PORTS,createState,turnTile,begin,advance,trace,mountCircuitChallenge};
})();
class BreachAccessFlow {
  constructor(actions) { this.actions=actions; this.stage='breach'; this.revision=0; }
  get canUnlock() { return !['unlocking','unlocked','redirect-pending','redirected'].includes(this.stage); }
  async failBreach(reason) {
    if(this.stage!=='breach')return false;
    this.stage='circuit-pending';const revision=++this.revision;
    const completed=await this.actions.present('denied',reason,{next:'LOADING SECOND CHANCE',protocol:'BREACH PROTOCOL'});
    if(!completed||revision!==this.revision||this.stage!=='circuit-pending')return false;
    this.stage='circuit';this.actions.showCircuit();return true;
  }
  async finishCircuit(won,detail) {
    if(this.stage!=='circuit')return false;
    this.stage=won?'breach-pending':'redirect-pending';const revision=++this.revision;
    const completed=await this.actions.present(won?'granted':'denied',detail,{
      next:won?'RETRYING BREACH':'REDIRECTING TO GOOGLE',protocol:'CIRCUIT ROUTING'
    });
    if(!completed||revision!==this.revision)return false;
    if(won){this.stage='breach';this.actions.showBreach();}
    else{this.stage='redirected';this.actions.redirect('https://www.google.com/');}
    return true;
  }
  async unlock(detail) {
    if(!this.canUnlock)return false;
    this.stage='unlocking';const revision=++this.revision;
    const completed=await this.actions.present('granted',detail,{next:'OPENING INTERFACE',protocol:'BREACH PROTOCOL'});
    if(!completed||revision!==this.revision)return false;
    this.stage='unlocked';this.actions.grant();return true;
  }
}

function waitForBreachUnlock() {
  return new Promise(resolve => {
    const root = document.querySelector('#breach-gate');
    const find = id => root.querySelector(`#breach-${id}`);
    const matrix = find('matrix');
    const buffer = find('buffer');
    const sequences = find('sequences');
    const passwordForm = find('password-form');
    const passwordField = find('password');
    const passwordButton = find('password-submit');
    const passwordStatus = find('password-status');
    const resultScreen = new BreachResultPresenter({
      screen: find('outcome'), shell: root.querySelector('.breach-stages'), protocol: find('outcome-protocol'),
      title: find('outcome-title'), code: find('outcome-code'),
      detail: find('outcome-detail'), next: find('outcome-next'),
    });
    let boardIndex = Math.floor(Math.random() * BREACH_BOARDS.length);
    let bag = [];
    let puzzle;
    let frame = 0;
    let unlocked = false;
    let passwordBusy = false;
    let failurePresented = false;
    const cleanup = new AbortController();
    const listen = (element, type, callback) => element.addEventListener(type, callback, {signal: cleanup.signal});

    const breachPanel=root.querySelector('.breach-shell');
    const circuitRoot=find('circuit');
    const flow=new BreachAccessFlow({
      present:(...args)=>resultScreen.present(...args),
      showCircuit(){
        stopClock();breachPanel.hidden=true;circuitRoot.hidden=false;root.dataset.stage='circuit';root.dataset.result='ready';
        passwordField.value='';circuit.start();document.title='Circuit Routing';
        circuitRoot.querySelector('h1').focus({preventScroll:true});circuitRoot.scrollIntoView({block:'start'});
      },
      showBreach(){
        circuit.stop();circuitRoot.hidden=true;breachPanel.hidden=false;root.dataset.stage='breach';
        passwordStatus.textContent='';passwordField.removeAttribute('aria-invalid');
        passwordButton.disabled=passwordBusy;passwordField.disabled=passwordBusy;passwordButton.textContent=passwordBusy?'VERIFYING':'UNLOCK';
        nextBoard();loadBoard();document.title='Breach Protocol';
        matrix.querySelector('button.available')?.focus({preventScroll:true});breachPanel.scrollIntoView({block:'start'});
      },
      grant(){
        stopClock();circuit.stop();cleanup.abort();root.remove();document.body.classList.remove('breach-locked');
        for(const element of document.querySelectorAll('[data-breach-protected]')){
          element.hidden=false;element.inert=false;element.removeAttribute('data-breach-protected');
        }
        document.title='Connect';resolve();
        requestAnimationFrame(()=>document.querySelector('#server')?.focus({preventScroll:true}));
      },
      redirect:url=>window.location.replace(url),
    });
    const circuit=CircuitRouting.mountCircuitChallenge(circuitRoot,{
      onResult:(won,detail)=>flow.finishCircuit(won,detail),canPlay:()=>flow.stage==='circuit',signal:cleanup.signal,
    });
    function stopClock() { cancelAnimationFrame(frame); frame = 0; }
    function unlock(detail='ACCESS KEY VERIFIED'){
      if(unlocked||!flow.canUnlock)return;
      unlocked=true;stopClock();circuit.stop();root.dataset.result='granted';
      find('footer-status').textContent='ACCESS GRANTED';
      passwordField.value='';for(const button of root.querySelectorAll('button'))button.disabled=true;passwordField.disabled=true;
      return flow.unlock(detail);
    }
    function nextBoard(){
      if(!bag.length){
        bag=BREACH_BOARDS.map((_,index)=>index).filter(index=>index!==boardIndex);
        for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}
      }
      boardIndex=bag.pop();
    }
    function paintClock() {
      const seconds = puzzle.remaining() / 1000;
      find('timer').textContent = seconds.toFixed(2).padStart(5, '0');
      find('time-bar').style.transform = `scaleX(${seconds / puzzle.board.seconds})`;
    }
    function clock() {
      frame = 0;
      puzzle.tick();
      paintClock();
      if (puzzle.result === 'failed') render();
      else if (!unlocked && puzzle.result === 'running') frame = requestAnimationFrame(clock);
    }
    function render() {
      if(flow.stage!=='breach')return;
      
      root.dataset.result = puzzle.result === 'failed' ? 'failed' : puzzle.result;
      const progress = puzzle.progress();
      const complete = puzzle.completed();
      const available = puzzle.available();
      find('buffer-count').textContent = `${String(puzzle.buffer.length).padStart(2, '0')} / ${puzzle.board.capacity}`;
      find('complete-count').textContent = `${complete} / ${puzzle.board.targets.length}`;
      find('axis').textContent = `${puzzle.axis.toUpperCase()} ${String(puzzle.line + 1).padStart(2, '0')}`;
      find('footer-status').textContent = puzzle.result === 'failed' ? 'BREACH FAILED' : puzzle.started === null ? 'AWAITING INPUT' : 'UPLOADING';
      for (const button of matrix.children) {
        const index = Number(button.dataset.cell);
        const used = puzzle.used.has(index);
        button.disabled = !puzzle.allowed(index);
        button.tabIndex = index === available[0] ? 0 : -1;
        button.classList.toggle('available', !button.disabled);
        button.classList.toggle('used', used);
        button.classList.toggle('last', puzzle.last === index);
        button.textContent = used ? '··' : puzzle.board.cells[index];
        button.setAttribute('aria-label', `Row ${Math.floor(index / 6) + 1}, column ${index % 6 + 1}, ${puzzle.board.cells[index]}${used ? ', used' : ''}`);
      }
      for (let i = 0; i < buffer.children.length; i++) {
        buffer.children[i].textContent = puzzle.buffer[i] || '';
        buffer.children[i].classList.toggle('filled', i < puzzle.buffer.length);
        buffer.children[i].classList.toggle('next', i === puzzle.buffer.length && puzzle.result !== 'failed');
      }
      for (let i = 0; i < sequences.children.length; i++) {
        const row = sequences.children[i];
        const done = progress[i] === puzzle.board.targets[i].length;
        row.classList.toggle('complete', done);
        row.querySelector('.breach-sequence-status').textContent = done ? 'UPLOADED' : progress[i] ? 'UPLOADING' : 'PENDING';
        for (const [offset, code] of [...row.querySelector('.breach-sequence-codes').children].entries()) code.classList.toggle('matched', !done && offset < progress[i]);
      }
      paintClock();
      if (puzzle.result === 'failed') {
        stopClock();
        
        
        if (!failurePresented && !unlocked) {
          failurePresented = true;
          
          flow.failBreach(puzzle.reason);
        }
      } else if (puzzle.result === 'won') {
        unlock('ALL FIVE SEQUENCES UPLOADED');
      } else {
        
        
      }
    }
    function loadBoard() {
      stopClock();
      failurePresented = false;
      puzzle = new BreachPuzzle(BREACH_BOARDS[boardIndex]);
      matrix.replaceChildren(); buffer.replaceChildren(); sequences.replaceChildren();
      for (let index = 0; index < puzzle.board.cells.length; index++) {
        const button = document.createElement('button');
        button.type = 'button'; button.className = 'breach-cell'; button.dataset.cell = index;
        matrix.append(button);
      }
      for (let i = 0; i < puzzle.board.capacity; i++) {
        const slot = document.createElement('span'); slot.className = 'breach-slot'; buffer.append(slot);
      }
      for (const [index, sequence] of puzzle.board.targets.entries()) {
        const row = document.createElement('li'); row.className = 'breach-sequence';
        const label = document.createElement('div'); label.className = 'breach-sequence-label';
        const name = document.createElement('span'); name.className = 'breach-sequence-name'; name.textContent = BREACH_NAMES[index];
        const state = document.createElement('span'); state.className = 'breach-sequence-status';
        label.append(name, state);
        const codes = document.createElement('div'); codes.className = 'breach-sequence-codes';
        for (const code of sequence) { const span = document.createElement('span'); span.textContent = code; codes.append(span); }
        row.append(label, codes); sequences.append(row);
      }
      render();
    }
    listen(matrix, 'click', event => {
      if (unlocked || flow.stage!=='breach' || resultScreen.active) return;
      const button = event.target.closest('button[data-cell]');
      if (!button || !puzzle.select(Number(button.dataset.cell))) return;
      render();
      if (puzzle.result === 'running') {
        if (!frame) frame = requestAnimationFrame(clock);
        matrix.querySelector('button.available')?.focus({preventScroll: true});
      }
    });
    listen(matrix, 'keydown', event => {
      if (unlocked || flow.stage!=='breach' || resultScreen.active) return;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const available = puzzle.available();
      if (!available.length) return;
      const at = available.indexOf(Number(event.target.dataset.cell));
      let next = event.key === 'Home' ? 0 : event.key === 'End' ? available.length - 1 : (at + (['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1) + available.length) % available.length;
      for (const button of matrix.children) button.tabIndex = Number(button.dataset.cell) === available[next] ? 0 : -1;
      matrix.children[available[next]].focus({preventScroll: true});
    });
    listen(passwordForm, 'submit', async event => {
      event.preventDefault();
      if (passwordBusy || unlocked || flow.stage!=='breach' || resultScreen.active) return;
      if (!passwordField.value) { passwordStatus.textContent = 'Enter the access key.'; passwordField.focus(); return; }
      passwordBusy = true; passwordButton.disabled = true; passwordField.disabled = true;
      passwordButton.textContent = 'VERIFYING'; passwordStatus.textContent = '';
      let candidate = passwordField.value; passwordField.value = '';
      try {
        const checking = breachVerifyPassword(candidate); candidate = '';
        if (await checking) await unlock();
        else if (!unlocked && flow.stage==='breach') {
          passwordStatus.textContent = 'ACCESS DENIED';
          passwordField.setAttribute('aria-invalid', 'true');
          await resultScreen.present('denied', 'KEY NOT RECOGNIZED');
        }
      } catch (error) {
        if (!unlocked) passwordStatus.textContent = 'VERIFICATION UNAVAILABLE';
      } finally {
        candidate = ''; passwordBusy = false;
        if (!unlocked && flow.stage==='breach') {
          passwordButton.disabled = false; passwordField.disabled = false; passwordButton.textContent = 'UNLOCK';
          passwordField.focus({preventScroll: true});
        }
      }
    });
    listen(passwordField, 'input', () => { passwordField.removeAttribute('aria-invalid'); passwordStatus.textContent = ''; });
    listen(document, 'visibilitychange', () => {
      if (!document.hidden && !unlocked && flow.stage==='breach') { puzzle.tick(); render(); if (puzzle.result === 'running' && !frame) frame = requestAnimationFrame(clock); }
    });
    root.dataset.stage='breach';loadBoard();
  });
}


await waitForBreachUnlock();

// --- Existing Remmie viewer (unchanged) ---

// Bundled into app.js. Startup uses direct HTTPS first, then the fixed Worker.
const RemmieConnections = (() => {
  const names = Object.freeze({direct:'Direct (UDP)', 'turn-tcp':'TURN/TCP'});
  const homeOrigin = 'https://nikuhkid.ddns.net';
  const gatewayOrigin = 'https://remmie-health-probe.fabmigfarcos.workers.dev';
  const prefix = '/api/relay/remmie-local-connection-v1/';
  const token = () => crypto.randomUUID().replaceAll('-', '');

  function endpoint(server, password) {
    const url = new URL(server);
    if (url.origin !== homeOrigin || !['/','/api','/api/'].includes(url.pathname) || url.username || url.password || url.search || url.hash)
      return null;
    return {url:new URL(prefix,gatewayOrigin).href,password,key:null,expires:0};
  }

  class Plan {
    constructor(server, password) {
      this.relay=endpoint(server,password);
      this.methods=this.relay?['direct','turn-tcp']:['direct'];
      this.index=0;this.attempts=[];
    }
    current(){return this.methods[this.index];}
    next(){if(this.index+1>=this.methods.length)return false;this.index++;return true;}
    reset(){this.index=0;}
    record(id,method,stage,httpStatus){
      this.attempts=this.attempts.filter(row=>row.id!==id);
      this.attempts.push({id,method,stage,...(Number.isInteger(httpStatus)?{httpStatus}:{})});
      this.attempts=this.attempts.slice(-32);
    }
  }

  function timeoutSignal(parent,milliseconds=30000){
    const controller=new AbortController();
    const cancel=()=>controller.abort(parent.reason);
    if(parent?.aborted)cancel();else parent?.addEventListener('abort',cancel,{once:true});
    const timer=setTimeout(()=>controller.abort(new DOMException('Connection timed out','TimeoutError')),milliseconds);
    return {signal:controller.signal,close(){clearTimeout(timer);parent?.removeEventListener('abort',cancel);}};
  }

  function relayConfiguration(config){
    return config?.iceTransportPolicy==='relay' && Array.isArray(config.iceServers) && config.iceServers.length>0 &&
      config.iceServers.every(server=>{
        if(!server || typeof server.username!=='string' || typeof server.credential!=='string')return false;
        const urls=typeof server.urls==='string'?[server.urls]:server.urls;
        return Array.isArray(urls) && urls.length>0 && urls.every(url=>typeof url==='string' && /^turn:[^?]+\?transport=tcp$/.test(url));
      });
  }

  function retryPolicy(method,status,established){
    if([409,429].includes(status))return {recover:!!established,sameMethodOnly:true};
    return {recover:method==='direct'||![400,401,403].includes(status),sameMethodOnly:false};
  }

  class Method {
    constructor(method,relay){
      if(!names[method])throw Error('Unknown connection method');
      this.method=method;this.relay=relay;this.id=token();this.cancelKey=token();this.offered=false;
    }
    async rpc(operation,payload={},parent){
      if(!this.relay)throw Error('Automatic relay fallback is unavailable for this server.');
      const deadline=timeoutSignal(parent);
      try{
        deadline.signal.throwIfAborted();
        const authorize=async()=>{
          const auth=await this.post('authorize',{password:this.relay.password},deadline.signal);
          if(typeof auth?.key!=='string' || auth.key.length<32 || !Number.isInteger(auth.expiresIn) || auth.expiresIn<10)
            throw Error('Invalid connection authorization response');
          this.relay.key=auth.key;this.relay.expires=Date.now()+(auth.expiresIn-5)*1000;
        };
        if(!this.relay.key || this.relay.expires<Date.now())await authorize();
        const request=()=>this.post('requests',{key:this.relay.key,method:'turn-tcp',operation,payload,attempt:this.id},deadline.signal);
        let result;
        try{result=await request();}
        catch(error){
          if(error.status!==401)throw error;
          // Host restarts clear in-memory startup capabilities. Renew once;
          // a denied password is still terminal and is never looped.
          this.relay.key=null;this.relay.expires=0;
          await authorize();result=await request();
        }
        if(!result || !Number.isInteger(result.status) || !result.body || typeof result.body!=='object' || Array.isArray(result.body))
          throw Error('Invalid connection response');
        if(result.status!==200)throw Object.assign(Error(result.body.error || 'Connection failed'),{status:result.status});
        return result.body;
      } finally{deadline.close();}
    }
    async post(path,value,signal){
      const response=await fetch(new URL(path,this.relay.url),{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},
        body:JSON.stringify(value),signal,credentials:'omit',redirect:'error',cache:'no-store'});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw Object.assign(Error(result.error || 'Connection service failed'),{status:response.status});
      return result;
    }
    async cleanup(){
      if(!this.offered || !this.relay)return;
      const cleanup=new Method('turn-tcp',this.relay);cleanup.id=this.id;
      const deadline=timeoutSignal(null,4000);
      try{await cleanup.rpc('cancel',{cancelKey:this.cancelKey},deadline.signal);}catch{}finally{deadline.close();}
    }
  }
  return {names,homeOrigin,gatewayOrigin,endpoint,Plan,Method,relayConfiguration,retryPolicy};
})();

// Profile recovery policy: no DOM access, bounded observations, no automatic VP8.
const RemmieProfilePolicy = (() => {
  const codecs={'h264-hardware':'H264','h264-software':'H264',av1:'AV1',vp9:'VP9',vp8:'VP8'};
  class Recovery {
    constructor(profile,order,support={}) {this.profile=profile;this.order=order.filter(key=>codecs[key]&&key!=='vp8').slice(0,4);this.support={...support};this.cursor=-1;this.requested=null;this.samples=[];this.quietUntil=0;this.nextAllowed=0;}
    adopt(route,now) {const i=this.order.indexOf(route);if(i>=0){this.cursor=Math.max(this.cursor,i);this.requested=route;}this.samples=[];this.quietUntil=now+6000;}
    observe(sample,target,now,paused=false) {
      if(paused||now<this.quietUntil){this.samples=[];return false;}
      if(!Number.isFinite(sample?.fps)||!Number.isFinite(target)||target<=0){this.samples=[];return false;}
      if(this.samples.length && now-this.samples.at(-1).at>6000)this.samples=[];
      const bad=sample.fps<target*.65 || sample.freezes>0 ||
        (sample.decodeMs>1000/target && sample.fps<target*.9) ||
        (sample.jitterBufferMs>200 && sample.fps<target*.85);
      this.samples.push({bad,at:now});this.samples=this.samples.slice(-4);
      return now>=this.nextAllowed && this.samples.length===4 && this.samples.every(s=>s.bad) && now-this.samples[0].at>=5500;
    }
    advance(route,now,hard=false) {
      if(!hard && now<this.nextAllowed)return null;
      this.cursor=Math.max(this.cursor,this.order.indexOf(route));
      for(let i=this.cursor+1;i<this.order.length;i++) {
        const key=this.order[i];if(key==='vp8'||this.support[key]!==true)continue;
        this.cursor=i;this.requested=key;this.nextAllowed=now+20000;this.quietUntil=now+6000;this.samples=[];return key;
      }
      this.nextAllowed=now+20000;this.samples=[];return null;
    }
  }
  function budget(probeMbps,mediaMbps,ceiling) {
    if(![probeMbps,mediaMbps,ceiling].every(Number.isFinite)||probeMbps<=0||mediaMbps<0||ceiling<=0)return null;
    const value=Math.min(ceiling,(probeMbps+mediaMbps)*.7-.5);
    return value>=.25?Math.floor(value*1e6)/1e6:null;
  }
  return {Recovery,codecs,budget};
})();

const form = document.querySelector("#connect-form");
const serverField = document.querySelector("#server");
const serverLabel = document.querySelector("#server-label");
const passwordField = document.querySelector("#password");
const connectButton = document.querySelector("#connect");
const cancelButton = document.querySelector("#connection-cancel");
const disconnectButton = document.querySelector("#disconnect");
const video = document.querySelector("#desktop");
const status = document.querySelector("#status");
const performanceConnection = document.querySelector("#performance-connection");
const empty = document.querySelector("#empty");
const help = document.querySelector("#help");
const workspace = document.querySelector("#workspace");
const fullscreenButton = document.querySelector("#fullscreen");
const releaseButton = document.querySelector("#release");
const monitorSelect = document.querySelector("#monitor");
const relativeButton = document.querySelector("#relative");
const shortcutSelect = document.querySelector("#shortcut");
const shortcutButton = document.querySelector("#send-shortcut");
const clipboardToggle = document.querySelector("#clipboard-toggle");
const clipboardPanel = document.querySelector("#clipboard-panel");
const clipboardText = document.querySelector("#clipboard-text");
const clipboardSend = document.querySelector("#clipboard-send");
const clipboardGet = document.querySelector("#clipboard-get");
const controlStatus = document.querySelector("#control-status");
const channelLabel = "remmie-control-v1";
const codecHandoverTimeout = 60000;
const performanceStart = document.querySelector("#performance-start");
const performanceCopy = document.querySelector("#performance-copy");
const performanceSave = document.querySelector("#performance-save");
const performanceLive = document.querySelector("#performance-live");
const performanceSummary = document.querySelector("#performance-summary");
const speedStart = document.querySelector("#speed-start");
const speedCancel = document.querySelector("#speed-cancel");
const speedCopy = document.querySelector("#speed-copy");
const speedSummary = document.querySelector("#speed-summary");
const bandwidthStart=document.querySelector("#bandwidth-start");
const bandwidthCancel=document.querySelector("#bandwidth-cancel");
const bandwidthSummary=document.querySelector("#bandwidth-summary");
let lastSpeedResult = null;
let speedGeneration = 0;
const sessionMenu = document.querySelector("#session-menu");
const menuToggle = document.querySelector("#session-toggle");
const codecSelect = document.querySelector("#video-codec");
const audio = document.querySelector("#desktop-audio");
const audioToggle = document.querySelector("#audio-toggle");
const audioVolume = document.querySelector("#audio-volume");
const audioStatus = document.querySelector("#audio-status");
const resolutionSelect = document.querySelector("#video-resolution");
const profileSelect = document.querySelector("#stream-profile");
const receiverBuffer = document.querySelector("#receiver-buffer");
const resolutionSizes = ["native", "3840x2160", "3840x1600", "3440x1440", "2560x1600", "2560x1440", "2560x1080", "1920x1200", "1920x1080", "1680x1050", "1600x1200", "1600x900", "1366x768", "1280x1024", "1280x800", "1280x720", "1024x768", "960x540", "640x360"];
let selectedResolution = null;
let audioWanted = true;
const fpsSelect = document.querySelector("#video-fps");
const clipboardStatus = document.querySelector("#clipboard-status");
const fileStatus = document.querySelector("#file-status");
let clipboardAllowed = false;
let selectedCodec = "auto";
let selectedFPS = null;
let selectedProfile = null;
let receiverOverride = false;
let smoothingOverride = false;
let active = null;
let desired = null;
let measurement = null;
let lastMeasurement = null;
let captureVersion = 0;
let keyboardAttempt = 0;
let mouseCaptureWanted = false;
let captureFailure = null;
let mobileUI = null;
function connectionAttempt(session, stage, httpStatus) {
  if (!session?.connectionPlan || !session?.connectionMethod) return;
  session.connectionPlan.record(session.connectionMethod.id,session.connectionMethod.method,stage,httpStatus);
  const rows=session.connectionPlan.attempts;
  if(session.authorized && session.features?.connectionMethods)
    send(session,{type:'connection-attempts',attempts:rows});
}

async function connectionRequest(session, base, operation, options={}) {
  const method=session.connectionMethod;
  if(operation==='offer')method.offered=true;
  if(method.method!=='direct')return method.rpc(operation,options.body?JSON.parse(options.body):{},options.signal);
  return requestJSON(base,operation,options);
}

async function cleanupConnectionAttempt(session, recover = false) {
  const method=session.connectionMethod;
  if(!method?.offered || session.presented)return;
  if(method.method!=='direct')return method.cleanup();
  const timeout=AbortSignal.timeout(2000);
  try { await requestJSON(session.base,'connection-cancel',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({attempt:method.id,cancelKey:method.cancelKey}),signal:timeout}); } catch {
    if(recover)await method.cleanup();
  }
}

function forgetConnection() {
  if (!desired) return;
  clearTimeout(desired.timer);
  desired.password = "";
  desired = null;
}

function reconnect(intent, reason) {
  if (desired !== intent) return;
  connectButton.disabled = true;
  disconnectButton.disabled = false;
  serverField.disabled = passwordField.disabled = true;
  if (navigator.onLine === false) {
    show("Network offline. Reconnecting when it returns.", "connecting");
    return;
  }
  const delay = Math.min(15000, 1000 * 2 ** Math.min(intent.attempt++, 4));
  show(`${reason} Reconnecting in ${delay / 1000}s…`, "connecting");
  intent.timer = setTimeout(() => {
    if (desired === intent && !active) connect(intent.password, intent);
  }, delay);
}

function show(message, state = "idle") {
  status.textContent = document.body.classList.contains("connected") ? message : String(message)
    .replace(/\bRemmie password\b/gi, "password")
    .replace(/\b(?:remote\s+)?desktop(?:\s+video)?\b/gi, "session");
  status.dataset.state = state;
  cancelButton.hidden = !active && !desired;
}

function connecting(session, message, timeoutMessage) {
  if (active !== session) return;
  clearTimeout(session.connectTimer);
  session.timeoutMessage = timeoutMessage;
  session.connectTimer = setTimeout(
    () => finish(session, session.timeoutMessage, "error", true, true), session.handoverFrom ? Math.max(1,session.handoverDeadline-performance.now()) : Math.max(1,(session.methodDeadline || performance.now()+45000)-performance.now()));
  show(session.handoverFrom ? `Preparing the replacement connection. ${message} The previous stream remains active.` : message,
    session.handoverFrom ? "connected" : "connecting");
}

function desktopControls(session) {
  const connected = session?.authorized && video.readyState >= 2 &&
    session.peer.connectionState === "connected";
  const features = session?.features || {};
  const modeFiles=["general","office"].includes(session?.profile || "general");
  const inputAvailable=connected && !(session?.handoverFrom || session)?.displayUnavailable;
  const filesBusy = !!(session?.fileBusy || session?.fileCancelling || session?.handoverFrom || session?.bandwidthRun);
  if(bandwidthStart)bandwidthStart.disabled=!connected || !features.bandwidthProbe || filesBusy ||
    !!session?.speedRun || !!measurement || !!session?.pendingControl || !!session?.probing || !!session?.displayUnavailable;
  if(bandwidthCancel)bandwidthCancel.disabled=!session?.bandwidthRun;
  profileSelect.disabled = !connected || !features.profiles || !!session.pendingControl || !!session.handoverFrom;
  document.querySelector("#mode-reset").disabled = !connected || !features.profileDefaults || !!session.pendingControl || filesBusy || !!session.probing;
  document.querySelector("#input-probe").disabled = !connected || !features.inputProbe || !!session.handoverFrom || !!session.pendingControl || !!session.probing;
  fullscreenButton.disabled = !connected || !workspace.requestFullscreen;
  releaseButton.disabled = !connected;
  relativeButton.disabled = !inputAvailable || session.permissions?.mouse === false || !features.relativeMouse || !video.requestPointerLock;
  shortcutSelect.disabled = shortcutButton.disabled = !inputAvailable || session.permissions?.keyboard === false || !features.shortcuts;
  clipboardToggle.disabled = !connected || !features.clipboard;
  clipboardSend.disabled = clipboardGet.disabled = !connected || !features.clipboard || !!session.pendingControl;
  monitorSelect.disabled = !connected || !session.displays?.length || !!session.pendingControl;
  performanceStart.disabled = !connected || !!measurement;
  codecSelect.disabled = !connected || !session?.codecs?.length || !!session.handoverFrom || filesBusy || !!session.probing || !!session.displayUnavailable;
  resolutionSelect.disabled = !connected || !features.resolutions || !!session.pendingControl;
  audioToggle.disabled = audioVolume.disabled = !session?.authorized || !features.audio;
  fpsSelect.disabled = !connected || !features.videoSettings || !!session.pendingControl;
  document.querySelector("#clipboard-enable").disabled = !connected || !features.clipboardSync;
  for (const id of ["file-upload", "file-pick"]) {
    document.querySelector(`#${id}`).disabled = !connected || !features.files || !modeFiles || filesBusy || session.permissions?.[id==="file-upload" ? "uploads" : "downloads"]===false;
  }
  document.querySelector("#file-download").disabled = !connected || !features.files || !modeFiles || !session?.download || filesBusy;
  document.querySelector("#file-cancel").disabled = !session?.fileBusy || !!session?.fileCancelling;
  speedStart.disabled = !connected || !features.speedTest || !session.speedToken || !!session.speedRun ||
    filesBusy || !!session.pendingControl || !!session.probing || !!measurement || !!session.displayUnavailable;
  speedCancel.disabled = !session?.speedRun;
  if (session?.speedRun) {
    for (const control of [profileSelect, codecSelect, resolutionSelect, fpsSelect, monitorSelect,
      performanceStart, document.querySelector("#mode-reset"), document.querySelector("#input-probe"),
      document.querySelector("#file-upload"), document.querySelector("#file-pick"), document.querySelector("#file-download")])
      control.disabled = true;
  }
  mobileUI?.refresh(session, connected, inputAvailable);
}

function syncRelativeCursor(session, enabled = document.pointerLockElement === video) {
  if (session?.features?.relativeCursor) send(session, {type: "relative-cursor", enabled});
}

function stopCapture(session) {
  syncRelativeCursor(session, false);
  captureVersion++;
  mouseCaptureWanted = false;
  captureFailure = null;
  releaseInput(session);
  globalThis.navigator?.keyboard?.unlock();
  if (document.pointerLockElement === video) document.exitPointerLock();
}

async function captureKeyboard() {
  if (document.fullscreenElement !== workspace || !navigator.keyboard?.lock || !inputSession() || inputSession().permissions?.keyboard === false || inputSession().inputOptions?.immersiveKeyboard === false || inputSession().features?.immersiveKeyboard === false) return false;
  const version = captureVersion, attempt = ++keyboardAttempt;
  try {
    await navigator.keyboard.lock();
    if (version !== captureVersion || document.fullscreenElement !== workspace) {
      if (attempt === keyboardAttempt) navigator.keyboard.unlock();
      return false;
    }
    if (attempt !== keyboardAttempt) return false;
    controlStatus.textContent = captureFailure || "Keyboard capture active. Ctrl+Alt+C exits immersive mode.";
    return true;
  } catch {
    if (version === captureVersion && attempt === keyboardAttempt)
      controlStatus.textContent = "Fullscreen active. This browser keeps some shortcuts; use the shortcut menu.";
    return false;
  }
}

async function captureMouse(raw = true) {
  const session = inputSession();
  if (!session || !session.features.relativeMouse || session.permissions?.mouse === false || session.inputOptions?.immersiveMouse === false || !video.requestPointerLock) return false;
  const version = captureVersion;
  captureFailure = null;
  mouseCaptureWanted = true;
  try {
    // Start synchronously: fullscreen consumes the click's transient activation.
    if (raw) await video.requestPointerLock({unadjustedMovement: true});
    else await video.requestPointerLock();
    if (version !== captureVersion) {
      if (!mouseCaptureWanted && document.pointerLockElement === video) document.exitPointerLock();
      return false;
    }
    return true;
  } catch (error) {
    if (raw && error.name === "NotSupportedError" && version === captureVersion) return captureMouse(false);
    if (version === captureVersion) {
      mouseCaptureWanted = false;
      captureFailure = `Mouse capture unavailable: ${error.message}`;
      controlStatus.textContent = captureFailure;
    }
    return false;
  }
}

function requestControl(session, message) {
  if (session.pendingControl) return;
  session.pendingControl = message.type;
  session.monitorChanging = message.type === "monitor-select";
  session.controlTimer = setTimeout(() => {
    if (active !== session) return;
    session.pendingControl = null;
    session.monitorChanging = false;
    desktopControls(session);
    controlStatus.textContent = "The desktop operation timed out. Try again.";
  }, 15000);
  send(session, message);
  desktopControls(session);
}

function completeControl(session) {
  clearTimeout(session.controlTimer);
  session.pendingControl = null;
  session.monitorChanging = false;
  desktopControls(session);
  if (session.restoreFPS) {
    const fps = session.restoreFPS;
    session.restoreFPS = null;
    requestControl(session, {type: "video-settings", fps});
  } else if (session.restoreResolution) {
    const resolution = session.restoreResolution;
    session.restoreResolution = null;
    requestControl(session, {type: "video-settings", resolution});
  }
}

const RemmieInputPolicy = (() => {
  function permits(session, message) {
    const kind=message.type, p=session.permissions || {}, options=session.inputOptions || {};
    if (['key','shortcut','text-input'].includes(kind))
      return p.keyboard !== false && (kind !== 'shortcut' || options.immersiveKeyboard !== false);
    if (['move','relative-move','button','wheel'].includes(kind))
      return p.mouse !== false && (!(kind === 'relative-move' || message.relative === true) || options.immersiveMouse !== false);
    return true; // Release, heartbeat and other non-input controls remain usable.
  }
  return { permits };
})();

const RemmieConnectionHelp = (() => {
  function describe(address, error) {
    // Fetch does not expose whether TLS, routing or a browser policy failed.
    if (error?.name !== 'TypeError') return null;
    let url; try { url = new URL(address); } catch { return null; }
    if (url.protocol !== 'https:') return null;
    const host = url.hostname.toLowerCase(), parts = host.split('.');
    const ipv4 = parts.length === 4 && parts.every(p => /^\d{1,3}$/.test(p) && +p <= 255);
    const [a,b] = parts.map(Number);
    const tailnetRange = ipv4 && a === 100 && b >= 64 && b <= 127;
    const privateCertificate = host === 'localhost' || host === '[::1]' || ipv4 &&
      (a === 10 || a === 127 || a === 192 && b === 168 || a === 172 && b >= 16 && b <= 31 || a === 169 && b === 254 || tailnetRange);
    return { origin:url.origin, privateCertificate, tailnetRange };
  }
  return { describe };
})();

function hideConnectionHelp() {
  const box = document.querySelector('#connection-help');
  if (box) box.hidden = true;
}

function showConnectionHelp(address, error) {
  const help = RemmieConnectionHelp.describe(address, error);
  const box = document.querySelector('#connection-help');
  if (!help || !box) return;
  const link = box.querySelector('a'); link.href = help.origin + '/';
  box.querySelector('[data-certificate-help]').hidden = !help.privateCertificate;
  box.querySelector('[data-tailnet-help]').hidden = !help.tailnetRange;
  box.hidden = false;
}

function signalingBase(value) {
  const address = typeof value === "string" ? value.trim() : "";
  if (!address) throw new Error("Enter your server address.");
  if (address.length > 2048 || /[\s\\]/.test(address)) throw new Error("Enter a valid server hostname or HTTPS URL.");
  let url;
  try { url = new URL(address.includes("://") ? address : `https://${address}`); }
  catch { throw new Error("Enter a valid server hostname or HTTPS URL."); }
  const local = ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
  if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
      url.username || url.password || url.search || url.hash) {
    throw new Error("Use HTTPS for your server, without credentials, a query or a fragment. HTTP is available for localhost testing.");
  }
  if (url.pathname === "/") url.pathname = "/api/";
  else if (!/^\/api(?:\/[a-f0-9]{32})?\/?$/.test(url.pathname))
    throw new Error("Use the server address or its /api/ endpoint.");
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url;
}

// Existing explicit signaling links prefill the visible field; they never auto-connect.
const linkedServer = new URL(location.href).searchParams.get("signal");
if (linkedServer) serverField.value = linkedServer;
else {
  const hostedServer = document.querySelector('meta[name="remmie-host-endpoint"]')?.content;
  if (hostedServer) {
    try { if (signalingBase(hostedServer).origin === location.origin) serverField.value = hostedServer; }
    catch { /* An invalid host hint never replaces the empty manual field. */ }
  }
}

function videoCodecSupported(codec, name) {
  if(name==="H264-hardware")name="H264";
  if (codec.mimeType.toLowerCase() !== `video/${name}`.toLowerCase()) return false;
  const params = new URLSearchParams((codec.sdpFmtpLine || "").trim().replace(/\s*;\s*/g, "&"));
  if (name === "VP9") return Number(params.get("profile-id") || 0) === 0;
  if (name === "AV1") return Number(params.get("profile") || 0) === 0 && Number(params.get("level-idx") || 5) >= 5;
  return true;
}

// AV1 staged capability helpers. Decoder predictions and network throughput are separate.
const receiveProbeCache = new WeakMap();
function av1LevelFor(width, height, fps) {
  const pixels=width*height, rate=pixels*fps;
  if(width<=1280 && height<=720 && rate<=31950720)return 5;
  if(width<=1920 && height<=1080 && rate<=70778880)return 8;
  if(width<=1920 && height<=1080 && rate<=141557760)return 9;
  return null;
}

async function probeReceiveCapabilities(codec, capabilities = globalThis.navigator?.mediaCapabilities, limits = {}) {
  if(!["AV1","H264","VP8","VP9"].includes(codec))throw Error("Unsupported video codec");
  const width=Math.min(codec==="AV1"?1920:3840,Math.max(2,Math.floor((limits.width || 1920)/2)*2));
  const height=Math.min(codec==="AV1"?1080:2160,Math.max(2,Math.floor((limits.height || 1080)/2)*2));
  const maxFPS=Math.min(60,Math.max(5,limits.fps || 60));
  const referenceBitrate=Math.min(4000000,Math.max(250000,limits.bitrate || 4000000));
  const result={codec,status:"unknown",level:5,configurations:[],attempts:[],referenceBitrate,
    meaning:"Decoder prediction only; network bandwidth has not been measured."};
  if(!capabilities?.decodingInfo)return {...result,reason:"capability-api-unavailable"};
  const key=JSON.stringify([codec,width,height,maxFPS,referenceBitrate]);
  let entries=receiveProbeCache.get(capabilities);
  if(!entries){entries=new Map();receiveProbeCache.set(capabilities,entries);}
  const cached=entries.get(key);
  if(cached?.key===key && Date.now()-cached.at<(cached.status==='unknown'?5000:60000))return cached.promise;
  const run=async()=>{
    const deadline=performance.now()+1500;
    let stopped=false;
    const check=async(w,h,fps,stage)=>{
      const old=result.attempts.find(a=>a.width===w && a.height===h && a.fps===fps);
      if(old)return old;
      const record={stage,width:w,height:h,fps,bitrate:referenceBitrate,status:"unknown"};
      if(stopped || performance.now()>=deadline){stopped=true;return record;}
      let timer;
      try {
        const answer=await Promise.race([
          Promise.resolve().then(()=>capabilities.decodingInfo({type:"webrtc",video:{
            contentType:`video/${codec}`,width:w,height:h,framerate:fps,bitrate:referenceBitrate}})),
          new Promise(resolve=>{timer=setTimeout(()=>resolve(null),Math.max(1,Math.min(250,deadline-performance.now())));})
        ]);
        if(answer===null){stopped=true;record.reason="timeout";}
        else if(typeof answer?.supported==="boolean" && typeof answer?.smooth==="boolean") {
          record.status=answer.supported && answer.smooth ? "supported" : "unsupported";
          record.powerEfficient=answer.powerEfficient===true;
        } else record.reason="invalid-answer";
      } catch {record.reason="query-error";}
      finally {clearTimeout(timer);}
      result.attempts.push(record);
      if(record.status==="supported")result.configurations.push({...record,level:codec==="AV1"?av1LevelFor(w,h,fps):null});
      return record;
    };
    const sizes=[[width,height],[2560,1440],[1920,1080],[1280,720],[640,360]].filter(([w,h],i,all)=>
      w<=width && h<=height && all.findIndex(s=>s[0]===w && s[1]===h)===i);
    // First inspect size at a common cadence; then inspect cadence per working size.
    const baseFPS=[30,20,15,10,5].find(f=>f<=maxFPS);
    const working=[];
    for(const [w,h] of sizes) {
      const answer=await check(w,h,baseFPS,"resolution");
      if(answer.status==="supported")working.push([w,h]);
      if(stopped)break;
    }
    for(const [w,h] of working) {
      for(const fps of [60,30,20,15,10,5].filter(f=>f<=maxFPS)) {
        if(codec!=="AV1" || av1LevelFor(w,h,fps)!==null)await check(w,h,fps,"framerate");
        if(stopped)break;
      }
      if(stopped)break;
    }
    result.configurations=result.configurations.filter(c=>codec!=="AV1" || c.level!==null);
    result.level=Math.max(5,...result.configurations.map(c=>c.level));
    result.status=result.configurations.length?"supported":
      result.attempts.length && result.attempts.every(a=>a.status==="unsupported")?"unsupported":"unknown";
    if(stopped)result.reason="bounded-query-timeout";
    return result;
  };
  const entry={key,at:Date.now(),status:'pending'};
  entry.promise=run().then(answer=>{entry.status=answer.status;return answer;});
  entries.set(key,entry);
  if(entries.size>32)entries.delete(entries.keys().next().value);
  return entry.promise;
}

async function av1ReceiveProbe(capabilities = globalThis.navigator?.mediaCapabilities, limits = {}) {
  return probeReceiveCapabilities("AV1",capabilities,limits);
}

async function av1ReceiveLevel(capabilities = globalThis.navigator?.mediaCapabilities) {
  return (await av1ReceiveProbe(capabilities)).level;
}

function selectReceiveConfiguration(probe, limits = {}) {
  return probe.configurations.filter(c=>c.width<=(limits.width || 1920) &&
    c.height<=(limits.height || 1080) && c.fps<=(limits.fps || 60))
    .sort((a,b)=>b.width*b.height-a.width*a.height || b.fps-a.fps)[0] || null;
}

function selectAv1Configuration(probe,limits={}){return selectReceiveConfiguration(probe,limits);}

function av1OfferLevel(offer, level) {
  if (![5,8,9].includes(level)) throw new Error("Unsupported AV1 receive level.");
  const payloads = new Set([...offer.sdp.matchAll(/^a=rtpmap:(\d+) AV1\/90000\r?$/gmi)].map(m => m[1]));
  const sdp = offer.sdp.replace(/^a=fmtp:(\d+) ([^\r\n]+)(\r?)$/gm, (line, payload, parameters, cr) => {
    if (!payloads.has(payload)) return line;
    const params = new URLSearchParams(parameters.replace(/\s*;\s*/g,"&"));
    if (Number(params.get("profile") || 0) !== 0) return line;
    params.set("level-idx",String(level));
    return `a=fmtp:${payload} ${[...params].map(([key,value]) => `${key}=${value}`).join(";")}${cr}`;
  });
  return {type:offer.type,sdp};
}

async function requestJSON(base, path, options) {
  let response;
  try {
    response = await fetch(new URL(path, base), {
      cache: "no-store", credentials: "omit", redirect: "error", ...options,
    });
  } catch (error) {
    showConnectionHelp(base, error);
    throw error;
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload) {
    const detail = !document.body.classList.contains("connected") && response.status === 409
      ? "The server is busy. Please try again."
      : payload?.error || `Signaling returned HTTP ${response.status}.`;
    const error = new Error(detail);
    error.status = response.status;
    throw error;
  }
  return payload;
}

function send(session, message) {
  if (session && !RemmieInputPolicy.permits(session,message)) return false;
  if (session?.channel?.readyState !== "open") return false;
  if (session.features?.pointerState && ["move","relative-move"].includes(message.type) && session.pointerChannel?.readyState === "open") {
    session.pointer ||= {epoch:crypto.randomUUID(),seq:0,totalX:0,totalY:0};
    const p=session.pointer;
    if (!p.announced) { session.channel.send(JSON.stringify({type:"pointer-reset",epoch:p.epoch})); p.announced=true; }
    const relative=message.type==="relative-move";
    if (relative) { p.totalX+=message.dx; p.totalY+=message.dy; }
    p.snapshot={epoch:p.epoch,seq:++p.seq,relative,...(relative ? {totalX:p.totalX,totalY:p.totalY} : {x:message.x,y:message.y})};
    session.pointerChannel.send(JSON.stringify(p.snapshot));
    return true;
  }
  if (["button","wheel"].includes(message.type) && session.pointer?.snapshot) message={...message,pointer:session.pointer.snapshot};
  session.channel.send(JSON.stringify(message));
  if (message.type==="release" && session.features?.pointerState) {
    session.pointer={epoch:crypto.randomUUID(),seq:0,totalX:0,totalY:0,announced:true};
    session.channel.send(JSON.stringify({type:"pointer-reset",epoch:session.pointer.epoch}));
  }
  return true;
}

function releaseInput(session) {
  session = session?.handoverFrom || session;
  if (!session) return;
  mobileUI?.release(session);
  cancelAnimationFrame(session.motionFrame);
  session.motionFrame = 0;
  session.motion = null;
  session.relativeMotion = null;
  session.buttons.clear();
  session.buttonPointerId = null;
  if (session.authorized) send(session, { type: "release" });
}

function prepareProfileRecovery(session,config,profile) {
  session.routeSupport=config.videoRouteSupport || null;
  session.profileRouteOrders=config.profileRoutes || null;
  if(selectedCodec!=='auto'||config.profileAutomatic===false||!Array.isArray(config.profileRoutes?.[profile]))return null;
  let policy=session.intent.profileRecovery;
  if(!policy || policy.profile!==profile)policy=session.intent.profileRecovery=new RemmieProfilePolicy.Recovery(profile,config.profileRoutes[profile]);
  policy.support=Object.fromEntries(policy.order.map(key=>[key,config.videoRouteSupport?.[key]===true &&
    session.codecs.includes(RemmieProfilePolicy.codecs[key]) && session.receiveProbes?.[RemmieProfilePolicy.codecs[key]]?.status!=='unsupported']));
  if(!policy.requested){policy.requested=policy.order.find(key=>policy.support[key]) || null;policy.cursor=policy.order.indexOf(policy.requested);}
  session.profileRecovery=policy;return policy.requested;
}

function profileFallbackStatus(session,detail='') {
  const target=document.querySelector('#profile-fallback-status');if(!target)return;
  const labels={'h264-hardware':'H264 · Hardware','h264-software':'H264 · Software',av1:'AV1',vp9:'VP9'};
  if(!session?.authorized){target.textContent='Automatic follows the selected profile’s encoder order. VP8 remains available manually.';return;}
  if(!session.automaticProfile){target.textContent='Explicit codec preference active; automatic profile fallback is paused.';return;}
  target.textContent=(session.readyMessage?.profileRouteOrder || []).map(key=>labels[key] || key).join(' → ')+
    ` · Current: ${labels[session.videoRoute] || session.videoCodec}. `+
    (detail || (session.profile==='office'?'Office has no automatic alternate codec.':'Watching sustained frame delivery, freezes and decode delay.'));
}

function advanceAutomaticProfile(session,reason,hard=false) {
  if(active!==session || !session.authorized || !session.automaticProfile || selectedCodec!=='auto' ||
    !session.profileRecovery || !desired || session.handoverFrom || session.bandwidthRun || session.fileBusy || session.pendingControl)return false;
  const next=session.profileRecovery.advance(session.videoRoute,performance.now(),hard);
  if(!next){profileFallbackStatus(session,'No further automatic fallback is available. Manual codec selection remains available.');return false;}
  profileFallbackStatus(session,`${reason} Preparing the next encoder; keeping the current stream until its replacement decodes.`);
  connect(desired.password,desired,session);return true;
}

function observeProfilePerformance(session,sample) {
  if(active!==session || !session.automaticProfile || !session.profileRecovery || selectedCodec!=='auto')return;
  const paused=document.hidden || !session.presented || session.handoverFrom || session.displayUnavailable ||
    session.bandwidthRun || session.probing || session.fileBusy || session.pendingControl || session.speedRun;
  if(session.profileRecovery.observe(sample,session.effectiveFPS || 30,performance.now(),!!paused))
    advanceAutomaticProfile(session,'Sustained poor frame delivery detected.');
}

async function receivedMediaSnapshot(session) {
  let timer;
  try {
    const report=await Promise.race([session.peer.getStats(),new Promise(resolve=>{timer=setTimeout(()=>resolve(null),1000);})]);
    if(!report)return null;
    return {at:performance.now(),bytes:[...report.values()].filter(s=>s.type==='inbound-rtp' && !s.isRemote && ['video','audio'].includes(s.kind || s.mediaType))
      .reduce((sum,s)=>sum+(Number.isFinite(s.bytesReceived)?s.bytesReceived:0),0)};
  }catch{return null;}finally{clearTimeout(timer);}
}

function applyBandwidthBudget(session,id,mediaBps,receivedSeconds,receiverLimit) {
  if(session.pendingControl)return Promise.reject(Error('A desktop operation is still in progress.'));
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{if(session.budgetApply?.id===id){session.budgetApply=null;completeControl(session);reject(Error('Bandwidth application timed out.'));}},14000);
    session.budgetApply={id,resolve:result=>{clearTimeout(timer);resolve(result);},reject:error=>{clearTimeout(timer);reject(error);}};
    requestControl(session,{type:'bandwidth-apply',id,mediaBps,receivedSeconds,receiverLimit});
  });
}

async function receiverBudgetLimit(session,budget) {
  const codec=session.readyMessage?.videoCodec || session.videoCodec;
  const configuration=session.receiveConfigurations?.[codec] || {width:video.videoWidth,height:video.videoHeight,fps:session.effectiveFPS};
  let value=budget,prediction='unknown';
  for(let attempt=0;attempt<7 && value>=.25;attempt++) {
    prediction=await decoderBudgetPrediction(codec,configuration,value);
    if(prediction!=='unsupported')return {value,prediction};
    value/=2;
  }
  return {value:null,prediction};
}

async function runBandwidthBudget(session,automatic=false) {
  if(active!==session || !session.authorized || session.bandwidthRun || !session.features.bandwidthProbe)return;
  const run={abort:new AbortController()};session.bandwidthRun=run;
  const stopped=()=>run.abort.abort();session.abort.signal.addEventListener('abort',stopped,{once:true});
  bandwidthSummary.textContent=automatic?'Automatically measuring bandwidth after resolution/FPS selection…':'Measuring host → viewer through WebRTC…';desktopControls(session);
  try {
    const before=await receivedMediaSnapshot(session);
    const result=await measureWebRTCBandwidth(session,{signal:run.abort.signal});
    const after=await receivedMediaSnapshot(session);
    if(active!==session || run.abort.signal.aborted)throw Error('Connection changed; bandwidth result discarded.');
    const mediaMbps=before && after && after.at>before.at?Math.max(0,after.bytes-before.bytes)*8/(after.at-before.at)/1000:0;
    const limit=Math.min((session.videoProbeLimits?.bitrate || 20000000)/1e6,
      (session.readyMessage?.videoLimits?.bitrate || Infinity)/1e6);
    const budget=RemmieProfilePolicy.budget(result.mbps,mediaMbps,limit);
    const receiver=budget?await receiverBudgetLimit(session,budget):{value:null,prediction:'unknown'};
    if(active!==session || run.abort.signal.aborted)throw Error('Connection changed; bandwidth result discarded.');
    let applied=null;
    if(receiver.value && session.features.automaticBandwidthBudget)
      applied=await applyBandwidthBudget(session,result.id,Math.round(mediaMbps*1e6),result.seconds,Math.floor(receiver.value*1e6));
    session.bandwidthResult={...result,mediaMbps,applied};
    bandwidthSummary.textContent=`WebRTC host → viewer test: ${result.mbps.toFixed(2)} Mbps · ${(result.bytes/1024**2).toFixed(2)} MiB in ${result.seconds.toFixed(2)}s\n`+
      `Concurrent received media: ${mediaMbps.toFixed(2)} Mbps. Path: ${result.connectionMethod}.\n`+
      (applied?`Applied video target ceiling: ${(applied.bps/1e6).toFixed(2)} Mbps. Congestion feedback can request less.\n`:
        receiver.value?`Suggested video budget: ${receiver.value.toFixed(2)} Mbps. This host cannot apply it.\n`:'No usable measured/decoder headroom; existing congestion control retained.\n')+
      `Decoder prediction at this resolution/FPS/budget: ${receiver.prediction}.\n`+
      'This is loaded data-channel throughput, not guaranteed sustainable video bitrate or input-to-screen latency.';
  }catch(error){if(active===session)bandwidthSummary.textContent=error.message || 'Bandwidth measurement failed; existing rate control retained.';}
  finally {
    session.abort.signal.removeEventListener('abort',stopped);if(session.bandwidthRun===run)session.bandwidthRun=null;
    if(session.profileRecovery){session.profileRecovery.samples=[];session.profileRecovery.quietUntil=performance.now()+6000;}
    desktopControls(active);
  }
}

function startProfileServices(session) {
  session.videoRoute=session.readyMessage?.videoRoute || null;
  session.automaticProfile=session.readyMessage?.automaticProfile===true;
  session.profileRecovery?.adopt(session.videoRoute,performance.now());profileFallbackStatus(session);
  if(!session.features.automaticBandwidthBudget)return;
  const cached=session.readyMessage?.bandwidthBudget;
  if(cached?.bps) {
    bandwidthSummary.textContent=`Reused measured video target ceiling: ${(cached.bps/1e6).toFixed(2)} Mbps, within the new codec's limits. Congestion feedback can request less.`;
    receiverBudgetLimit(session,cached.bps/1e6).then(async result=>{
      if(active===session && result.value && result.value*1e6<cached.bps)
        await applyBandwidthBudget(session,cached.id,0,1,Math.floor(result.value*1e6));
    }).catch(error=>{if(active===session)bandwidthSummary.textContent=error.message;});
    return;
  }
  const attempt=()=>{
    if(active!==session)return;
    if(document.hidden || session.handoverFrom || session.pendingControl || session.fileBusy || session.probing || session.speedRun || measurement?.session===session) {
      session.autoBudgetTimer=setTimeout(attempt,2000);return;
    }
    runBandwidthBudget(session,true);
  };
  session.autoBudgetTimer=setTimeout(attempt,1200);
}

function finish(session, message, state = "idle", tellHost = false, recover = false) {
  if (active !== session) return;
  connectionAttempt(session,state==='error'||recover?'failed':'cancelled',session.methodHttpStatus);
  const methodCleanup=cleanupConnectionAttempt(session,recover);
  if (session.handoverFrom) {
    const previous = session.handoverFrom;
    send(session, {type: "disconnect"});
    disposeSession(session);
    session.handoverFrom = null;
    active = previous;
    selectedCodec = previous.requestedCodec || "auto";
    selectedFPS = previous.requestedFPS ?? null;
    selectedProfile = previous.profile;
    receiverOverride = previous.receiverOverride || false;
    receiverBuffer.value = previous.receiverChoice || "auto";
    smoothingOverride = previous.smoothingOverride || false;
    document.querySelector("#smooth-scale").checked = previous.smoothingChecked ?? true;
    document.body.classList.toggle("crisp", !document.querySelector("#smooth-scale").checked);
    codecSelect.value = selectedCodec;
    profileSelect.value = previous.profile || "general";
    fpsSelect.value = String(previous.effectiveFPS || 20);
    if (previous.readyMessage) applyModeDetails(previous, previous.readyMessage);
    previous.connectionPlan.attempts=session.connectionPlan.attempts.slice();
    if (previous.peer.connectionState === "connected") {
      showDesktop(previous);
      connectionAttempt(previous,'connected');
      document.querySelector("#codec-status").textContent = `Kept ${previous.videoCodec}: ${message}`;
      if(session.nextProfileRoute && desired===session.intent) {
        selectedProfile=session.profileRecovery.profile;
        Promise.resolve(methodCleanup).finally(()=>{if(active===previous && desired===session.intent)connect(session.intent.password,session.intent,previous);});
      }
      return;
    }
    finish(previous, message, state, tellHost, recover);
    return;
  }
  if (measurement?.session === session) endMeasurement("Connection ended; partial measurement.");
  active = null;
  document.body.classList.remove("connected");
  document.title = "Connect";
  sessionMenu.hidden = true;
  menuToggle.hidden = true;
  menuToggle.disabled = true;
  menuToggle.setAttribute("aria-expanded", "false");
  stopCapture(session);
  const sent = tellHost && send(session, { type: "disconnect" });
  session.abort.abort();
  clearTimeout(session.connectTimer);
  clearInterval(session.pingTimer);
  clearInterval(session.statsTimer);
  clearTimeout(session.controlTimer);
  clearTimeout(session.disconnectTimer);
  clearInterval(session.clipboardTimer);
  clearInterval(session.pointerTimer);
  mobileUI?.sessionEnded(session);
  session.fileAbort?.abort();
  session.speedRun?.abort.abort();
  session.speedToken = "";
  session.fileToken = "";
  session.password = "";
  if (sent) {
    // Give the reliable control message time to leave before closing transport.
    setTimeout(() => session.peer?.close(), 350);
  } else {
    session.peer?.close();
  }
  video.srcObject = null;
  video.classList.remove("display-recovering");
  empty.textContent="";
  audio.pause();
  audio.srcObject = null;
  audioStatus.textContent = "Connect to hear remote audio.";
  empty.hidden = false;
  performanceConnection.textContent = "Connection: not connected";
  serverLabel.textContent = "Remote desktop";
  performanceLive.textContent = "Connect to read stream statistics.";
  help.textContent = "";
  controlStatus.textContent = "";
  clipboardPanel.hidden = true;
  clipboardToggle.setAttribute("aria-expanded", "false");
  monitorSelect.replaceChildren(new Option("Host display", ""));
  desktopControls(null);
  if (document.fullscreenElement === workspace) document.exitFullscreen().catch(() => {});
  connectButton.disabled = false;
  disconnectButton.disabled = true;
  serverField.disabled = passwordField.disabled = false;
  if(session.nextProfileRoute && desired===session.intent) {
    show('Trying the next profile encoder…','connecting');
    Promise.resolve(methodCleanup).finally(()=>{if(desired===session.intent && !active)connect(session.intent.password,session.intent);});
    return;
  }
  if(recover && !session.presented && !session.retryCurrentOnly && desired===session.intent && session.connectionPlan.next()) {
    show('Connecting to your desktop…','connecting');
    Promise.resolve(methodCleanup).finally(()=>{if(desired===session.intent && !active)connect(session.intent.password,session.intent);});
    return;
  }
  if(recover && !session.presented && desired===session.intent) {
    if(session.intent.connected) {
      session.connectionPlan.reset();
      reconnect(session.intent,message);return;
    }
    forgetConnection();show(message || 'Unable to connect to Remmie.','error');return;
  }
  if (recover && desired === session.intent && session.intent.connected) {
    session.connectionPlan.reset();
    reconnect(session.intent, message);
  } else {
    forgetConnection();
    show(message, state);
  }
}

function heartbeat(session) {
  if (active !== session && active?.handoverFrom !== session) return;
  if (session.features?.heartbeat && Date.now() - session.lastPong > 15000) {
    finish(session, "The remote host stopped responding.", "error", true, true);
    return;
  }
  send(session, { type: "ping" });
}

function waitForIce(peer, signal) {
  if (peer.iceGatheringState === "complete") return Promise.resolve();
  return new Promise((resolve, reject) => {
    function dispose() {
      peer.removeEventListener("icegatheringstatechange", check);
      signal.removeEventListener("abort", cancel);
    }
    function check() {
      if (peer.iceGatheringState === "complete") {
        dispose();
        resolve();
      }
    }
    function cancel() {
      dispose();
      reject(signal.reason);
    }
    peer.addEventListener("icegatheringstatechange", check);
    signal.addEventListener("abort", cancel, { once: true });
    if (signal.aborted) cancel();
    else check();
  });
}

function updatePerformanceConnection(session) {
  if(session?.handoverFrom && !session.presented)return updatePerformanceConnection(session.handoverFrom);
  const method=session?.observedConnectionMethod;
  performanceConnection.textContent = !session?.authorized ? 'Connection: not connected' :
    session.features?.connectionPath==='tailscale' ? 'Connection: Tailscale' :
    RemmieConnections.names[method] ? 'Connection: '+RemmieConnections.names[method] : 'Connection: checking…';
}

function connectionRoute(candidateTypes,networkPath='public') {
  if(networkPath==='tailscale')return 'Tailscale · VPN direct/relay state unverified';
  return candidateTypes.includes('relay') ? 'Relayed connection' : 'Direct connection';
}

async function showRoute(session) {
  const report = await session.peer.getStats().catch(() => null);
  if (!report || active !== session) return;
  updatePerformanceConnection(session);
  updatePerformance(session, report);
  let pair;
  for (const stat of report.values()) {
    if (stat.type === "transport" && stat.selectedCandidatePairId) {
      pair = report.get(stat.selectedCandidatePairId);
      break;
    }
  }
  if (!pair) {
    pair = [...report.values()].find(stat =>
      stat.type === "candidate-pair" && stat.nominated && stat.state === "succeeded");
  }
  if (!pair) return;
  const candidateTypes = [pair.localCandidateId, pair.remoteCandidateId]
    .map(id => report.get(id)?.candidateType);
  if (candidateTypes.every(Boolean)) {
    session.routeDescription = connectionRoute(candidateTypes,session.features?.connectionPath);
  }
}

function audioPerformanceInterval(report, previous) {
  const inbound=[...report.values()].find(stat=>stat.type==="inbound-rtp" && (stat.kind==="audio" || stat.mediaType==="audio"));
  if(!inbound)return {baseline:null,sample:null};
  const baseline={id:inbound.id};
  for(const key of ["timestamp","bytesReceived","packetsReceived","packetsLost","totalSamplesReceived","concealedSamples","concealmentEvents","jitterBufferDelay","jitterBufferEmittedCount"])
    baseline[key]=Number.isFinite(inbound[key])?inbound[key]:null;
  const seconds=previous?.id===baseline.id?(baseline.timestamp-previous.timestamp)/1000:0;
  if(!(seconds>0) || baseline.bytesReceived<previous.bytesReceived)return {baseline,sample:null};
  const delta=key=>baseline[key]!==null && previous[key]!==null?Math.max(0,baseline[key]-previous[key]):null;
  return {baseline,sample:{seconds,payloadBytes:delta("bytesReceived"),receivedPackets:delta("packetsReceived"),lostPackets:delta("packetsLost"),
    receivedSamples:delta("totalSamplesReceived"),concealedSamples:delta("concealedSamples"),concealmentEvents:delta("concealmentEvents"),
    bufferSeconds:delta("jitterBufferDelay"),bufferSamples:delta("jitterBufferEmittedCount")}};
}

function performanceInterval(report, previous) {
  const inbound = [...report.values()].find(stat => stat.type === "inbound-rtp" &&
    (stat.kind === "video" || stat.mediaType === "video"));
  if (!inbound) return { baseline: null, sample: null };
  const fields = ["timestamp", "bytesReceived", "framesDecoded", "framesDropped", "packetsReceived",
    "packetsLost", "totalDecodeTime", "jitterBufferDelay", "jitterBufferEmittedCount", "freezeCount"];
  const baseline = { id: inbound.id };
  for (const key of fields) baseline[key] = Number.isFinite(inbound[key]) ? inbound[key] : null;
  const audioInterval=audioPerformanceInterval(report,previous?.audio);
  baseline.audio=audioInterval.baseline;
  const seconds = previous?.id === baseline.id ? (baseline.timestamp - previous.timestamp) / 1000 : 0;
  if (previous?.id === baseline.id && !(seconds > 0)) return { baseline: previous, sample: null };
  if (!(seconds > 0) || baseline.framesDecoded < previous.framesDecoded ||
      baseline.bytesReceived < previous.bytesReceived) return { baseline, sample: null };
  const delta = key => baseline[key] !== null && previous[key] !== null
    ? Math.max(0, baseline[key] - previous[key]) : null;
  const decoded = delta("framesDecoded"), received = delta("packetsReceived"), lost = delta("packetsLost");
  const codec = report.get(inbound.codecId);
  const transport = report.get(inbound.transportId);
  const pair = report.get(transport?.selectedCandidatePairId) || [...report.values()].find(stat =>
    stat.type === "candidate-pair" && stat.nominated && stat.state === "succeeded");
  const types = [report.get(pair?.localCandidateId)?.candidateType, report.get(pair?.remoteCandidateId)?.candidateType];
  const sample = {
    hostTimings: active?.hostTimings || null,
    audio:audioInterval.sample,
    decoder: inbound.decoderImplementation || null,
    powerEfficientDecoder: inbound.powerEfficientDecoder ?? null,
    seconds, decodedFrames: decoded, payloadBytes: delta("bytesReceived"),
    droppedFrames: delta("framesDropped"), receivedPackets: received, lostPackets: lost,
    decodeSeconds: delta("totalDecodeTime"), bufferSeconds: delta("jitterBufferDelay"),
    bufferFrames: delta("jitterBufferEmittedCount"), freezes: delta("freezeCount"),
    codec: codec?.mimeType || null, width: inbound.frameWidth || null, height: inbound.frameHeight || null,
    route: types.every(Boolean) ? (types.includes("relay") ? "relayed" : "direct") : null,
    networkPath:active?.features?.connectionPath || 'public',
    networkRTTMs: Number.isFinite(pair?.currentRoundTripTime) ? pair.currentRoundTripTime * 1000 : null,
    fps: decoded === null ? null : decoded / seconds,
    payloadMbps: delta("bytesReceived") === null ? null : delta("bytesReceived") * 8 / seconds / 1e6,
    packetLossPercent: received !== null && lost !== null && received + lost > 0 ? 100 * lost / (received + lost) : null,
    decodeMs: decoded > 0 && delta("totalDecodeTime") !== null ? delta("totalDecodeTime") * 1000 / decoded : null,
    jitterBufferMs: delta("jitterBufferEmittedCount") > 0 && delta("jitterBufferDelay") !== null
      ? delta("jitterBufferDelay") * 1000 / delta("jitterBufferEmittedCount") : null,
  };
  return { baseline, sample };
}

function summarizePerformance(samples) {
  const total = key => samples.some(sample => sample[key] === null) ? null :
    samples.reduce((sum, sample) => sum + sample[key], 0);
  const ratio = (numerator, denominator, scale = 1) => numerator !== null && denominator > 0
    ? scale * numerator / denominator : null;
  const rtt = samples.map(sample => sample.networkRTTMs).filter(Number.isFinite).sort((a, b) => a - b);
  const packets = total("receivedPackets"), lost = total("lostPackets"), seconds = total("seconds");
  const audioSamples=samples.map(sample=>sample.audio).filter(Boolean);
  const audioTotal=key=>!audioSamples.length || audioSamples.some(sample=>sample[key]===null)?null:audioSamples.reduce((sum,sample)=>sum+sample[key],0);
  const audioPackets=audioTotal("receivedPackets"),audioLost=audioTotal("lostPackets");
  return {
    intervals: samples.length, observedSeconds: seconds,
    fps: ratio(total("decodedFrames"), seconds),
    videoPayloadMbps: ratio(total("payloadBytes"), seconds, 8 / 1e6),
    networkRTTMedianMs: rtt.length ? rtt[Math.floor((rtt.length - 1) / 2)] : null,
    networkRTTP95Ms: rtt.length ? rtt[Math.ceil(rtt.length * .95) - 1] : null,
    packetLossPercent: packets !== null && lost !== null ? ratio(lost, packets + lost, 100) : null,
    decodeMs: ratio(total("decodeSeconds"), total("decodedFrames"), 1000),
    jitterBufferMs: ratio(total("bufferSeconds"), total("bufferFrames"), 1000),
    droppedFrames: total("droppedFrames"), freezes: total("freezes"),
    codec: samples.at(-1)?.codec || null,
    resolution: samples.at(-1)?.width && samples.at(-1)?.height
      ? `${samples.at(-1).width}×${samples.at(-1).height}` : null,
    route: samples.at(-1)?.route || null,
    networkPath:samples.at(-1)?.networkPath || 'public',
    decoder:samples.at(-1)?.decoder || null,powerEfficientDecoder:samples.at(-1)?.powerEfficientDecoder ?? null,
    hostVideo:samples.map(sample=>sample.hostTimings?.video).filter(Boolean).at(-1) || null,
    audio:{observedSeconds:audioTotal("seconds"),payloadMbps:ratio(audioTotal("payloadBytes"),audioTotal("seconds"),8/1e6),
      packetLossPercent:audioPackets!==null && audioLost!==null?ratio(audioLost,audioPackets+audioLost,100):null,
      concealedSamplesPercent:ratio(audioTotal("concealedSamples"),audioTotal("receivedSamples"),100),
      concealmentEvents:audioTotal("concealmentEvents"),jitterBufferMs:ratio(audioTotal("bufferSeconds"),audioTotal("bufferSamples"),1000)},
  };
}

function measurementText(result) {
  const value = (number, digits = 1) => Number.isFinite(number) ? number.toFixed(digits) : "unavailable";
  const s = result.summary;
  return ["Remmie performance measurement", result.reason,
    `Observed ${value(s.observedSeconds)}s; ${s.resolution || "unknown resolution"}; ${s.codec || "unknown codec"}; ${s.route || "unknown route"}`,
    ...(s.networkPath==='tailscale' ? ['Access path: Tailscale; underlying VPN direct/relay state is unverified.'] : []),
    `Decoded FPS ${value(s.fps)}; video payload ${value(s.videoPayloadMbps, 3)} Mbps`,
    `Network RTT median/p95 ${value(s.networkRTTMedianMs)}/${value(s.networkRTTP95Ms)} ms`,
    `Packet loss ${value(s.packetLossPercent, 2)}%; dropped frames ${s.droppedFrames ?? "unavailable"}; freezes ${s.freezes ?? "unavailable"}`,
    `Decode ${value(s.decodeMs, 2)} ms/frame; jitter buffer ${value(s.jitterBufferMs)} ms`,
    `Decoder ${s.decoder || "unavailable"}; power-efficient ${s.powerEfficientDecoder===null || s.powerEfficientDecoder===undefined?"unavailable":s.powerEfficientDecoder}`,
    `Audio payload ${value(s.audio?.payloadMbps,3)} Mbps; loss ${value(s.audio?.packetLossPercent,2)}%; concealed samples ${value(s.audio?.concealedSamplesPercent,2)}%; concealment events ${s.audio?.concealmentEvents ?? "unavailable"}; jitter buffer ${value(s.audio?.jitterBufferMs)} ms`,
    `Host video target ${value(s.hostVideo?.target_bitrate_mbps,3)} Mbps; recent encoded payload ${value(s.hostVideo?.recent_payload_mbps,3)} Mbps over ${value(s.hostVideo?.window_seconds)}s`,
    `Host peak frame ${value(s.hostVideo?.largest_frame_bytes/1024)} KiB / ${s.hostVideo?.largest_frame_packets ?? "unavailable"} packets; NVENC initializations/rate updates/keyframes (peer totals) ${s.hostVideo?.rate_control?.context_initializations ?? "unavailable"}/${s.hostVideo?.rate_control?.bitrate_updates ?? "unavailable"}/${s.hostVideo?.rate_control?.keyframes ?? "unavailable"}`,
    "RTT and receiver timings do not measure input-to-screen delay."].join("\n");
}

function updatePerformance(session, report) {
  const { baseline, sample } = performanceInterval(report, session.performancePrevious);
  session.performancePrevious = baseline;
  if (!sample) return;
  const number = value => Number.isFinite(value) ? value.toFixed(1) : "?";
  const bitrate = Number.isFinite(sample.payloadMbps) ? sample.payloadMbps.toFixed(3) : "?";
  performanceLive.textContent = `${number(sample.fps)} FPS · ${bitrate} Mbps video · ` +
    `${number(sample.networkRTTMs)} ms network RTT · ${sample.codec || "codec unknown"}` +
    (session.hostTimings ? ` · ${session.hostTimings.backend} capture ${number(session.hostTimings.capture?.median_ms)} ms · encode ${number(session.hostTimings.encode?.median_ms)} ms` : "");
  if (Number.isFinite(sample.packetLossPercent) && Number.isFinite(sample.jitterBufferMs))
    send(session,{type:"receiver-report",loss:sample.packetLossPercent,buffer:sample.jitterBufferMs});
  observeProfilePerformance(session,sample);
  if (measurement?.session === session) {
    measurement.samples.push(sample);
    const remaining = Math.max(0, 60 - (performance.now() - measurement.started) / 1000);
    performanceSummary.textContent = `Measuring… ${Math.ceil(remaining)}s remaining. Use the remote desktop normally, including some scrolling or window movement.`;
  }
}

function endMeasurement(reason) {
  if (!measurement) return;
  clearTimeout(measurement.timer);
  lastMeasurement = {
    version: 2, measuredUTC: measurement.startedUTC, reason,
    browser: navigator.userAgent, summary: summarizePerformance(measurement.samples),
    samples: measurement.samples,
    inputProbe: inputProbeResult,
    scope: "Receiver video/audio statistics and optional host encoder counters; payload excludes transport overhead; host rates use a recent bounded window; no input-to-screen measurement",
  };
  measurement = null;
  performanceSummary.textContent = measurementText(lastMeasurement);
  performanceCopy.disabled = performanceSave.disabled = false;
  desktopControls(active);
}

performanceStart.addEventListener("click", () => {
  if (!active?.authorized || measurement || active.speedRun) return;
  lastMeasurement = null;
  performanceCopy.disabled = performanceSave.disabled = true;
  active.performancePrevious = null;
  measurement = { session: active, started: performance.now(), startedUTC: new Date().toISOString(), samples: [] };
  measurement.timer = setTimeout(() => endMeasurement("60-second measurement complete."), 60000);
  performanceSummary.textContent = "Measuring… use the remote desktop normally, including some scrolling or window movement.";
  desktopControls(active);
  showRoute(active);
});
performanceCopy.addEventListener("click", async () => {
  if (!lastMeasurement) return;
  try { await navigator.clipboard.writeText(measurementText(lastMeasurement)); }
  catch { performanceSummary.focus(); }
});
performanceSave.addEventListener("click", () => {
  if (!lastMeasurement) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(lastMeasurement, null, 2)], { type: "application/json" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "remmie-performance.json";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

async function connect(password, intent = null, previous = null) {
  if (active && !previous) return;
  if (!intent) {
    let base;
    try { base = signalingBase(serverField.value); }
    catch (error) { show(error.message, "error"); serverField.focus(); return; }
    forgetConnection();
    serverField.value = base.href;
    let plan;
    try {plan=new RemmieConnections.Plan(base.href,password);}
    catch(error){show(error.message,'error');return;}
    desired = intent = { password, server: base.href, connected: false, attempt: 0, plan };
  }
  if (desired !== intent) return;
  serverField.value = intent.server;
  const session = {
    password,
    intent,
    abort: new AbortController(),
    authorized: false,
    buttons: new Set(),
    buttonPointerId: null,
    motionFrame: 0,
    handoverFrom: previous,
    connectionPlan:intent.plan,
    methodDeadline:performance.now()+(intent.plan.current()==='direct'?20000:40000),
    handoverDeadline: previous ? performance.now()+codecHandoverTimeout : null,
    requestedCodec: selectedCodec,
    requestedFPS: selectedFPS,
    receiverOverride, receiverChoice:receiverBuffer.value,
    smoothingOverride, smoothingChecked:document.querySelector("#smooth-scale").checked,
  };
  session.connectionMethod=new RemmieConnections.Method(session.connectionPlan.current(),session.connectionPlan.relay);
  connectionAttempt(session,'starting');
  const video = previous ? document.createElement("video") : document.querySelector("#desktop");
  const audio = previous ? document.createElement("audio") : document.querySelector("#desktop-audio");
  if (previous) {
    session.stagedVideo = video;
    session.stagedAudio = audio;
    video.autoplay = video.muted = video.playsInline = true;
    audio.muted = true;
    video.style.cssText = "position:fixed;width:2px;height:2px;opacity:.01;pointer-events:none;bottom:0;right:0";
    document.body.append(video);
    video.addEventListener("playing", () => {
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(() => showDesktop(session));
      else showDesktop(session);
    });
  }
  active = session;
  desktopControls(session);
  connectButton.disabled = true;
  disconnectButton.disabled = false;
  serverField.disabled = passwordField.disabled = true;
  connecting(session, "Contacting signaling…", "Timed out reaching the signaling endpoint.");
  try {
    // Recovery always uses the destination chosen at Connect, even if the field changes.
    const base = new URL(intent.server);
    session.base = base;
    serverLabel.textContent = base.host;
    const signal = session.abort.signal;
    const config = await connectionRequest(session, base, "ice", { signal });
    session.videoProbeLimits=config.videoProbeLimits || {};
    if(session.connectionMethod.method!=='direct' && !RemmieConnections.relayConfiguration(config))
      throw Error('The selected relay media route is unavailable.');
    if (active !== session) return;
    connecting(session, "Preparing connection…",
      "The browser timed out preparing the connection.");
    const peer = new RTCPeerConnection({ iceServers: config.iceServers, iceTransportPolicy:session.connectionMethod.method==='direct'?'all':'relay' });
    session.peer = peer;
    const transceiver = peer.addTransceiver("video", { direction: "recvonly" });
    if (config.audio === true) peer.addTransceiver("audio", {direction: "recvonly"});
    const browserCodecs = globalThis.RTCRtpReceiver?.getCapabilities("video")?.codecs || [];
    session.codecs = (config.videoCodecs || []).filter(name => browserCodecs.some(c => videoCodecSupported(c, name)));
    session.supportsProfileRoutes=!!config.profileRoutes;
    const options=session.codecs.flatMap(name=>name==='H264' && session.supportsProfileRoutes ? [
      ...(config.videoRouteSupport?.['h264-software']?[new Option('H264 · Software','H264')]:[]),
      ...(config.videoRouteSupport?.['h264-hardware']?[new Option('H264 · Hardware','H264-hardware')]:[])]:
      [new Option(name==='VP8'?'VP8 · Manual only':config.videoEncoders?.[name]?`${name} · ${config.videoEncoders[name]}`:name,name)]);
    codecSelect.replaceChildren(new Option('Automatic','auto'),...options);
    if(selectedCodec!=='auto' && !options.some(option=>option.value===selectedCodec))selectedCodec='auto';
    session.requestedCodec = selectedCodec;
    session.requestedCodecName=selectedCodec==='H264-hardware'?'H264':selectedCodec;
    session.manualH264Encoder=session.supportsProfileRoutes && session.requestedCodecName==='H264'?
      (selectedCodec==='H264-hardware'?'hardware':'software'):null;
    codecSelect.value = selectedCodec;
    document.querySelector("#codec-status").textContent = session.codecs.length
      ? "Available on both devices. A new codec is prepared before swapping streams."
      : "This host needs the controls update before codec selection is available.";
    if (selectedCodec !== "auto") {
      transceiver.setCodecPreferences(browserCodecs.filter(c =>
        videoCodecSupported(c, selectedCodec) || c.mimeType.toLowerCase() === "video/rtx"));
    }
    peer.addEventListener("track", event => {
      tuneReceiver(event.receiver);
      if (active === session && event.track.kind === "video") {
        video.srcObject = event.streams[0] || new MediaStream([event.track]);
        video.play().catch(() => {});
      } else if (active === session && event.track.kind === "audio") {
        audio.srcObject = new MediaStream([event.track]);
        playAudio(session);
      }
    });
    peer.addEventListener("connectionstatechange", () => {
      if (active !== session) return;
      if (peer.connectionState === "failed") {
        const message = peer.iceConnectionState === "failed"
          ? "Could not find a working network path to the server."
          : "The connection failed.";
        finish(session, message, "error", false, true);
      } else if (peer.connectionState === "disconnected") {
        stopCapture(session);
        desktopControls(session);
        if (!session.disconnectTimer) {
          session.disconnectTimer = setTimeout(() =>
            finish(session, "The connection was interrupted.", "error", true, true), 8000);
        }
        show("Connection interrupted. Waiting briefly for the network…", "connecting");
      } else if (peer.connectionState === "connected" && session.authorized && video.videoWidth) {
        clearTimeout(session.disconnectTimer);
        session.disconnectTimer = null;
        showDesktop(session);
      }
    });
    const channel = peer.createDataChannel(channelLabel);
    session.channel = channel;
    session.pointerChannel = peer.createDataChannel("remmie-pointer-v1",{ordered:false,maxRetransmits:0});
    session.pointerChannel.addEventListener("message",event=>{
      try { const ack=JSON.parse(event.data); if(ack.epoch===session.pointer?.epoch && Number.isSafeInteger(ack.seq))session.pointer.acked=ack.seq; } catch {}
    });
    session.pointerTimer=setInterval(()=>{
      const p=session.pointer;
      if(p?.snapshot && (p.acked ?? -1)<p.snapshot.seq && session.pointerChannel.readyState==="open")
        session.pointerChannel.send(JSON.stringify(p.snapshot));
    },100);
    peer.addEventListener("iceconnectionstatechange", () => {
      if (active === session && channel.readyState === "connecting" &&
          ["connected", "completed"].includes(peer.iceConnectionState)) {
        connecting(session, "Opening the control channel…",
          "WebRTC found a network path, but the control channel timed out.");
      }
    });
    channel.addEventListener("open", () => {
      if (active !== session) return;
      connecting(session, "Checking password…", "The host did not reply to the password check.");
      send(session, { type: "auth", password: session.password });
      session.password = "";
    });
    channel.addEventListener("close", () => finish(session, "The control channel closed.", "idle", false, true));
    channel.addEventListener("message", event => {
      if (active !== session && active?.handoverFrom !== session) return;
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (active !== session) { if(message?.type==="pong")session.lastPong=Date.now(); return; }
      if (message?.type === "ready" && !session.authorized) {
        session.authorized = true;
        session.handoverToken = message.handoverToken;
        session.videoCodec = message.videoCodec;
        session.profile = message.profile || "general";
        session.effectiveFPS = message.fps;
        session.readyMessage = message;
        session.videoRoute=message.videoRoute || null;
        session.automaticProfile=message.automaticProfile===true;
        selectedProfile = session.profile;
        profileSelect.value = message.profile || "general";
        applyModeDetails(session, message);
        session.canInput = message.input === true;
        session.permissions=message.permissions || {};
        session.inputOptions=message.inputOptions || {};
        session.features = message.features || {};
        connectionAttempt(session,'authenticated');
        syncRelativeCursor(session);
        session.audioState = "starting";
        updateAudio(session);
        playAudio(session);
        session.resolutions = Array.isArray(message.resolutions) ? message.resolutions : [];
        resolutionSelect.replaceChildren(...resolutionSizes.map(size => {
          const option = new Option(size === "native" ? "Host size (within codec limits)" : size.replace("x", "×"), size);
          option.disabled = !session.resolutions.includes(size);
          return option;
        }));
        resolutionSelect.value = message.resolution || "1280x720";
        if (selectedResolution && session.resolutions.includes(selectedResolution) && selectedResolution !== message.resolution)
          session.restoreResolution = selectedResolution;
        document.querySelector("#resolution-status").textContent = session.features.resolutions
          ? `Fits within the selected size; no stretching or upscaling. Windows display mode stays the same.${message.videoLimits ? ` AV1 receiver limit: ${message.videoLimits.width}×${message.videoLimits.height}/${message.videoLimits.fps} FPS.` : ""}`
          : "This host needs the resolution update.";
        session.fileToken = session.features.files ? message.fileToken : null;
        session.speedToken = session.features.speedTest ? message.speedToken : null;
        if (!lastSpeedResult && !session.speedRun) speedSummary.textContent = session.speedToken
          ? "Ready. Download: host → this device. Upload: this device → host."
          : "This host does not support connection speed testing yet.";
        session.maxFPS = message.maxFPS || 60;
        for (const option of fpsSelect.options) option.disabled = Number(option.value) > session.maxFPS;
        if (message.videoCodec) document.querySelector("#codec-status").textContent =
          `${message.videoCodec} · ${message.encoder || "host encoder"}${message.videoLimits ? ` · up to ${message.videoLimits.width}×${message.videoLimits.height}/${message.videoLimits.fps} FPS` : ""}. ` +
          (session.handoverToken ? "Codec changes keep this stream until its replacement is ready." : "This host reconnects when its codec changes.");
        fileStatus.textContent = session.features.files ? "Files ready. Limited by destination space, filesystem and browser capabilities." :
          ['gaming','media'].includes(session.profile)?'File transfer is disabled in this mode.':'File transfer is unavailable on this host.';
        if (session.features.videoSettings) {
          fpsSelect.value = String(message.fps);
          if (selectedFPS && selectedFPS !== message.fps) session.restoreFPS = Math.min(selectedFPS, session.maxFPS);
        }
        if (session.features.clipboardSync && !session.handoverFrom) {
          session.clip = { baseline: false, busy: false, pending: null, remote: null };
          session.clipboardTimer = setInterval(() => syncClipboard(session), 750);
          if(!clipboardAllowed)allowClipboard();else syncClipboard(session);
        } else if(!session.features.clipboardSync) clipboardStatus.textContent = "Restart the updated host to enable automatic bidirectional text sync.";
        session.intent.connected = true;
        session.lastPong = Date.now();
        if (session.features.monitors) session.pendingControl = "monitors-get";
        else if (session.restoreFPS || session.restoreResolution) completeControl(session);
        help.textContent = session.canInput
          ? "Click the desktop to send input. Fullscreen enables immersive keyboard and mouse. Ctrl+Alt+C releases both."
          : "Local preview. Open the remote viewer on another device for control.";
        connecting(session, "Waiting for the session…",
          "Password accepted, but the session did not start.");
        session.pingTimer = setInterval(() => heartbeat(session), 5000);
        heartbeat(session);
        session.statsTimer = setInterval(() => showRoute(session), 2000);
        showRoute(session);
        if (video.videoWidth && video.readyState >= 2) showDesktop(session);
        if (!message.features && session.canInput) {
          controlStatus.textContent = "Restart the host to enable the new desktop controls.";
        }
      } else if (message?.type === "handover-active" && session.handoverFrom) {
        const old = session.handoverFrom;
        session.handoverFrom = null;
        syncRelativeCursor(session);
        session.fileToken = message.fileToken;
        profileSelect.value=message.profile || "general";
        session.download = old.download;
        session.buttons = old.buttons;
        session.buttonPointerId = old.buttonPointerId;
        session.clip = old.clip ? {...old.clip,pending:null,busy:false} : null;
        document.querySelector("#desktop").srcObject = video.srcObject;
        document.querySelector("#desktop").play().catch(() => {});
        document.querySelector("#desktop-audio").srcObject = audio.srcObject;
        if (measurement?.session === old) endMeasurement("Codec changed; partial measurement.");
        disposeSession(old);
        video.srcObject = null; video.remove(); audio.srcObject = null;
        if (session.features.clipboardSync) {
          session.clip ||= {last:null,pending:null,remote:null};
          session.clipboardTimer = setInterval(() => syncClipboard(session),750);
          if(!clipboardAllowed)allowClipboard();else syncClipboard(session);
        }
        playAudio(session);
        showDesktop(session);
      } else if(message?.type==='connection-method' && session.authorized) {
        if(message.method===session.connectionMethod.method && message.attempt===session.connectionMethod.id) {
          session.observedConnectionMethod=message.method;
          updatePerformanceConnection(session);
        }
      } else if (message?.type === "pong" && session.authorized) {
        session.lastPong = Date.now();
        session.hostTimings = message.timings || null;
      } else if (message?.type === "permissions" && session.authorized) {
        const p=message.permissions;
        const inputChanged=['keyboard','mouse'].some(key=>p[key]!==session.permissions?.[key]) ||
          ['immersiveKeyboard','immersiveMouse'].some(key=>message.inputOptions?.[key]!==undefined && message.inputOptions[key]!==session.inputOptions?.[key]);
        if(inputChanged) stopCapture(session);
        if (!p.keyboard) mobileUI?.keyboard.stop(true);
        releaseInput(session);
        session.canInput=!!(p.keyboard || p.mouse);
        session.permissions=p;
        session.inputOptions=message.inputOptions || session.inputOptions || {};
        Object.assign(session.features,message.inputFeatures || {});
        session.features.clipboardSync=session.features.clipboard=!!p.clipboard;
        session.features.audio=!!p.sound;
        session.features.files=!!(p.uploads || p.downloads) && ["general","office"].includes(session.profile);
        if (!p.clipboard) {session.clip=null;clearInterval(session.clipboardTimer);}
        else if (!session.clip) {session.clip={last:null,pending:null,remote:null};session.clipboardTimer=setInterval(()=>syncClipboard(session),750);}
        updateAudio(session);desktopControls(session);
      } else if (message?.type === "probe-ready" && session.authorized) {
        completeControl(session);
        runInputProbe(session,message);
      } else if (message?.type === "monitors" && session.authorized) {
        session.displays = Array.isArray(message.displays) ? message.displays.filter(display =>
          Number.isInteger(display.id) && display.id > 0 && display.width > 0 && display.height > 0
        ).slice(0, 64) : [];
        monitorSelect.replaceChildren(...session.displays.map(display =>
          new Option(`Display ${display.id} · ${display.width}×${display.height}`, display.id)));
        monitorSelect.value = String(message.selected);
        session.selectedMonitor = monitorSelect.value;
        completeControl(session);
      } else if (message?.type === "video-settings" && session.authorized) {
        if (message.profile) profileSelect.value=message.profile;
        if (!receiverOverride && Number.isFinite(message.bufferMs)) { receiverBuffer.value=String(message.bufferMs); tuneReceivers(); }
        session.effectiveFPS = message.fps;
        fpsSelect.value = String(message.fps);
        if (session.readyMessage) {
          session.readyMessage={...session.readyMessage,fps:message.fps};
          applyModeDetails(session,session.readyMessage);
        }
        if (message.resolution) {
          resolutionSelect.value = message.resolution;
        }
        document.querySelector("#video-status").textContent = `Host limit applied: ${message.fps} FPS. Actual delivery is shown in Performance measurements.`;
        completeControl(session);
      } else if (message?.type === "audio-state" && session.authorized) {
        session.audioState = message.state;
        updateAudio(session);
      } else if (message?.type === "clipboard-sync" && session.authorized && session.clip) {
        if (typeof message.text === "string" && new TextEncoder().encode(message.text).length <= 8192) {
          session.clip.remote = {text: message.text};
          syncClipboard(session);
        }
      } else if (message?.type === "text-result" && session.authorized) {
        mobileUI?.keyboard.result(session, message);
      } else if (message?.type === "clipboard-synced" && session.authorized && session.clip) {
        session.clip.last = message.text;
        session.clip.pending = null;
      } else if (message?.type === "clipboard-text" && session.authorized) {
        clipboardText.value = message.text;
        completeControl(session);
        controlStatus.textContent = "Text received from the host. Choose Copy locally to use it here.";
      } else if (message?.type === "clipboard-set" && session.authorized) {
        completeControl(session);
        controlStatus.textContent = "The remote clipboard was updated.";
      } else if (message?.type === "control-error" && session.authorized) {
        if(message.operation==='bandwidth-apply' && session.budgetApply){const pending=session.budgetApply;session.budgetApply=null;pending.reject(Error(message.message));}
        if (message.operation==="probe-start") { session.probing=false;document.querySelector("#input-probe-status").textContent=message.message; }
        if (message.operation === "clipboard-sync") {
          if (session.clip) session.clip.pending = null;
          clipboardStatus.textContent = message.message;
          return;
        }
        completeControl(session);
        monitorSelect.value = session.selectedMonitor || "";
        controlStatus.textContent = message.message;
      } else if (message?.type === "capture-state" && session.authorized) {
        session.displayUnavailable=message.state==="unavailable";
        if (!session.handoverFrom) {
          if(session.displayUnavailable) {
            releaseInput(session);
            video.classList.add("display-recovering");
            empty.textContent="Waiting for the host display…";empty.hidden=false;
            show("The display is temporarily unavailable. Keeping the connection open.","connecting");
          } else {
            video.classList.remove("display-recovering");empty.textContent="";
            showDesktop(session);
          }
        }
        desktopControls(session);
      } else if (session.authorized && (message?.type==="capture-retry" ||
                 (message?.type==="error" && message.message==="Desktop capture failed. Check that the display is available."))) {
        finish(session,"The display is temporarily unavailable.","connecting",true,true);
      } else if(message?.type==='bandwidth-applied' && session.authorized) {
        completeControl(session);session.appliedBandwidthBudget=message.bps;
        const pending=session.budgetApply;session.budgetApply=null;if(pending?.id===message.id)pending.resolve(message);
      } else if (message?.type === "codec-error" && session.authorized) {
        if(message.profileFallback && session.automaticProfile && selectedCodec==='auto') {
          if(session.handoverFrom){finish(session,message.message,'error');setTimeout(()=>advanceAutomaticProfile(active,'The candidate encoder failed.',true),1000);}
          else advanceAutomaticProfile(session,message.message,true);
          return;
        }
        selectedCodec = "auto";
        selectedFPS = Math.min(selectedFPS || 20, 30);
        finish(session, message.message, "connecting", true, true);
      } else if (message?.type === "denied" || message?.type === "error") {
        finish(session, message.message, "error");
      } else if (message?.type === "input-error") {
        show(message.message, "error");
      }
    });
    const probeNames=selectedCodec==='auto'?session.codecs:[session.requestedCodecName];
    const predictions=await Promise.all(probeNames.map(name=>probeReceiveCapabilities(name,
      globalThis.navigator?.mediaCapabilities,session.videoProbeLimits)));
    session.receiveProbes=Object.fromEntries(predictions.map(p=>[p.codec,p]));
    const profile=selectedProfile || config.videoProbeLimits?.profile || 'general';
    const targetFPS=Math.min(profile==='office'?30:60,session.videoProbeLimits.fps || 60,selectedFPS ||
      ({general:30,office:30,gaming:60,media:60}[profile] || 30));
    const dimensions=selectedResolution?.match(/^(\d+)x(\d+)$/);
    const wanted={...session.videoProbeLimits,...(dimensions?{width:Number(dimensions[1]),height:Number(dimensions[2])}:{}),fps:targetFPS};
    session.receiveConfigurations=Object.fromEntries(predictions.map(p=>[p.codec,selectReceiveConfiguration(p,wanted)]));
    const unsupported=new Set(predictions.filter(p=>p.status==='unsupported').map(p=>p.codec));
    if(selectedCodec!=='auto' && unsupported.has(session.requestedCodecName))throw Error(`No smooth ${selectedCodec} configuration was confirmed.`);
    if(unsupported.size)transceiver.setCodecPreferences(browserCodecs.filter(c=>
      !unsupported.has(c.mimeType.split('/')[1]) && (selectedCodec==='auto' || videoCodecSupported(c,selectedCodec) || c.mimeType.toLowerCase()==='video/rtx')));
    session.requestedVideoRoute=prepareProfileRecovery(session,config,profile);
    session.av1Probe=session.receiveProbes.AV1 || {status:'unknown',configurations:[]};
    session.av1Configuration=session.receiveConfigurations.AV1 || null;
    const av1Level=session.av1Configuration?.level || 5;
    const probeStatus=document.querySelector('#av1-probe-status');
    if(probeStatus)probeStatus.textContent=predictions.map(p=>{
      const c=session.receiveConfigurations[p.codec];
      return c?`${p.codec}: ${c.width}×${c.height}/${c.fps} FPS predicted`:`${p.codec}: ${p.status}`;
    }).join(' · ')+'. Network bandwidth is measured separately.';
    const offer=await peer.createOffer();
    if (active !== session) return;
    await peer.setLocalDescription(av1OfferLevel(offer,av1Level));
    connecting(session, "Gathering network candidates…", "The browser timed out gathering network candidates.");
    await waitForIce(peer, signal);
    if (active !== session) return;
    connecting(session, "Waiting for the server’s response…", "The server’s response timed out.");
    const answer = await connectionRequest(session, base, "offer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({...peer.localDescription.toJSON(), connectionAttempt:session.connectionMethod.id, cancelKey:session.connectionMethod.cancelKey, ...(previous ? {handover:previous.handoverToken} : {}),
        ...(selectedProfile ? {profile:selectedProfile} : {}), codec:session.requestedCodecName,
         ...(session.supportsProfileRoutes?{profileRoutesVersion:1}:{}),
         ...(session.requestedVideoRoute?{videoRoute:session.requestedVideoRoute}:{}),
         ...(session.manualH264Encoder?{h264Encoder:session.manualH264Encoder}:{}),
         receiveConfigs:Object.fromEntries(Object.entries(session.receiveConfigurations).filter(([,c])=>c).map(([name,c])=>[name,{width:c.width,height:c.height,fps:c.fps}])),
         ...(session.av1Configuration ? {av1Receive:{width:session.av1Configuration.width,
           height:session.av1Configuration.height,fps:session.av1Configuration.fps}} : {}),
        ...(selectedFPS ? {fps:selectedFPS} : {}), ...(selectedResolution ? {resolution:selectedResolution} : {})}),
      signal,
    });
    if (active === session) {
      connecting(session, "Checking connection…",
        "The server answered, but the connection timed out.");
      connectionAttempt(session,'setup');
      await peer.setRemoteDescription(answer);
    }
  } catch (error) {
    // Encoder setup failures advance the bounded profile order on the same
    // network path. Authentication and network failures keep their own policy.
    if(error.status===502 && selectedCodec==='auto' && session.profileRecovery) {
      session.nextProfileRoute=session.profileRecovery.advance(session.requestedVideoRoute,performance.now(),true);
      if(session.nextProfileRoute){session.methodHttpStatus=error.status;finish(session,error.message,'error');return;}
    }
    const retry = RemmieConnections.retryPolicy(session.connectionMethod.method,error.status,session.intent.connected);
    session.retryCurrentOnly=retry.sameMethodOnly;
    session.methodHttpStatus=error.status;
    finish(session, error.message || "Connection failed.", "error", false, retry.recover);
  }
}

function showDesktop(session) {
  if(session.displayUnavailable)return;
  if (session.handoverFrom) {
    if (session.authorized && session.stagedVideo?.readyState >= 2 && session.stagedVideo.videoWidth && !session.commitSent) {
      session.commitSent = true;
      send(session, {type:"handover-commit"});
    }
    return;
  }
  if (active !== session || !session.authorized || session.peer.connectionState !== "connected" ||
      video.readyState < 2 || !video.videoWidth) return;
  clearTimeout(session.connectTimer);
  clearTimeout(session.disconnectTimer);
  session.disconnectTimer = null;
  session.intent.attempt = 0;
  hideConnectionHelp();
  empty.hidden = true;
  empty.textContent="";
  video.classList.remove("display-recovering");
  document.body.classList.add("connected");
  document.title = "Remmie";
  menuToggle.hidden = false;
  menuToggle.disabled = false;
  if (!session.presented) {
    session.presented=true;send(session,{type:"viewer-presented"});
    session.intent.lastSuccessfulMethod=session.connectionMethod.method;
    session.intent.plan=session.connectionPlan;
    connectionAttempt(session,'connected');
    startProfileServices(session);
  }
  desktopControls(session);
  updatePerformanceConnection(session);
  show(session.canInput ? "Connected to the remote desktop." : "Previewing the remote desktop.", "connected");
}

video.addEventListener("playing", () => {
  if (active) showDesktop(active);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  hideConnectionHelp();
  const value = passwordField.value;
  if (Array.from(value).length < 8 || new TextEncoder().encode(value).length > 256) {
    show("Use the password set on the host. It must be at least eight characters.", "error");
    return;
  }
  try { signalingBase(serverField.value); }
  catch (error) { show(error.message, "error"); serverField.focus(); return; }
  passwordField.value = "";
  allowClipboard();
  connect(value);
});
function disconnectSession() {
  hideConnectionHelp();
  if (active) finish(active, "Disconnected.", "idle", true);
  else {
    forgetConnection();
    connectButton.disabled = false;
    disconnectButton.disabled = true;
    serverField.disabled = passwordField.disabled = false;
    show("Disconnected.");
  }
}
disconnectButton.addEventListener("click", disconnectSession);
cancelButton.addEventListener("click", disconnectSession);
window.addEventListener("pagehide", () => {
  if (active) finish(active, "Disconnected.", "idle", true);
  else forgetConnection();
});
window.addEventListener("online", () => {
  if (!desired) return;
  if (!active) {
    clearTimeout(desired.timer);
    connect(desired.password, desired);
  } else if (active.peer?.connectionState === "disconnected") {
    finish(active, "The network returned.", "idle", true, true);
  }
});
window.addEventListener("offline", () => {
  if (active) finish(active, "Network offline.", "idle", true, true);
  else if (desired) {
    clearTimeout(desired.timer);
    reconnect(desired, "Network offline.");
  }
});

function inputSession() {
  const session = active?.handoverFrom || active;
  return session?.canInput && !session.monitorChanging && !session.displayUnavailable && session.peer.connectionState === "connected" && video.videoWidth
    ? session : null;
}

function point(event, clamp = false) {
  const box = video.getBoundingClientRect();
  const scale = Math.min(box.width / video.videoWidth, box.height / video.videoHeight);
  const width = video.videoWidth * scale;
  const height = video.videoHeight * scale;
  const x = (event.clientX - box.left - (box.width - width) / 2) / width;
  const y = (event.clientY - box.top - (box.height - height) / 2) / height;
  if (!clamp && (x < 0 || x > 1 || y < 0 || y > 1)) return null;
  return { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
}

function syncPointerButtons(session, event, relative, position) {
  if (!Number.isInteger(event.buttons) || event.buttons < 0) return;
  const changes = [[0, 1], [1, 4], [2, 2]]
    .map(([button, mask]) => ({button, pressed: !!(event.buttons & mask)}))
    .filter(({button, pressed}) => pressed !== session.buttons.has(button));
  // Chorded button changes arrive as pointermove, including without movement.
  // Release changed buttons first and leave every unchanged hold intact.
  changes.sort((a, b) => Number(a.pressed) - Number(b.pressed));
  for (const {button, pressed} of changes) {
    if (pressed) session.buttons.add(button);
    else session.buttons.delete(button);
    send(session, {type: "button", button, pressed, relative, ...position});
  }
  if (!session.buttons.size) session.buttonPointerId = null;
}

video.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;
  const session = inputSession();
  if (!session || session.permissions?.mouse === false || document.activeElement !== video) return;
  const relative = document.pointerLockElement === video;
  if (session.buttons.size) {
    if (event.pointerId !== session.buttonPointerId) return;
    syncPointerButtons(session, event, relative, relative ? {} : point(event, true));
  }
  if (relative) {
    session.relativeMotion ||= { dx: 0, dy: 0 };
    session.relativeMotion.dx += event.movementX;
    session.relativeMotion.dy += event.movementY;
  } else {
    const position = point(event, session.buttons.size > 0);
    if (!position) return;
    session.motion = position;
  }
  if (session.motionFrame) return;
  session.motionFrame = requestAnimationFrame(() => {
    session.motionFrame = 0;
    if (inputSession() === session && session.channel.bufferedAmount < 16384) {
      if (session.relativeMotion && document.pointerLockElement === video) {
        const bounded = value => Math.max(-32767, Math.min(32767, Math.round(value)));
        send(session, { type: "relative-move",
          dx: bounded(session.relativeMotion.dx), dy: bounded(session.relativeMotion.dy) });
      } else if (session.motion) {
        send(session, { type: "move", ...session.motion });
      }
    }
    session.motion = null;
    session.relativeMotion = null;
  });
});

video.addEventListener("pointerdown", event => {
  if (event.pointerType === "touch") return;
  const session = inputSession();
  if (!session || session.permissions?.mouse === false || ![0, 1, 2].includes(event.button)) return;
  if (session.buttons.size && session.buttonPointerId !== event.pointerId) return;
  if (!Number.isInteger(event.buttons) || event.buttons < 0) return;
  const relative = document.pointerLockElement === video;
  const position = relative ? {} : point(event);
  if (!position) return;
  event.preventDefault();
  video.focus({ preventScroll: true });
  captureKeyboard();
  if (!relative) video.setPointerCapture(event.pointerId);
  session.buttonPointerId = event.pointerId;
  syncPointerButtons(session, event, relative, position);
});

video.addEventListener("pointerup", event => {
  if (event.pointerType === "touch") return;
  const session = inputSession();
  if (!session?.buttons.size || session.buttonPointerId !== event.pointerId) return;
  const relative = document.pointerLockElement === video;
  syncPointerButtons(session, event, relative, relative ? {} : point(event, true));
});

video.addEventListener("pointercancel", event => {
  const session = active?.handoverFrom || active;
  if (event.pointerType === "touch" || session?.buttonPointerId === event.pointerId) releaseInput(session);
});
video.addEventListener("lostpointercapture", event => {
  if (event.pointerType === "touch") return;
  const session = active?.handoverFrom || active;
  if (session?.buttons.size && session.buttonPointerId === event.pointerId) releaseInput(session);
});
video.addEventListener("contextmenu", event => {
  if (inputSession()?.permissions?.mouse !== false && inputSession()) event.preventDefault();
});
function nativeWheelDelta(event, remainder) {
  const multiplier = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? 120 : 1;
  // Chromium exposes wheelDelta in Windows wheel units (120 per notch),
  // while deltaX/deltaY can be CSS pixels. Do not confuse those units.
  const legacyY = Number.isFinite(event.wheelDeltaY) ? event.wheelDeltaY
    : event.deltaX === 0 && Number.isFinite(event.wheelDelta) ? event.wheelDelta : null;
  const values = {
    x: Number.isFinite(event.wheelDeltaX) && (event.wheelDeltaX !== 0 || event.deltaX === 0)
      ? -event.wheelDeltaX : event.deltaX * multiplier,
    y: legacyY !== null && (legacyY !== 0 || event.deltaY === 0) ? legacyY : -event.deltaY * multiplier,
  };
  const result = {};
  for (const axis of ["x", "y"]) {
    const value = Number.isFinite(values[axis]) ? values[axis] : 0;
    remainder[axis] = (remainder[axis] || 0) + Math.max(-1200, Math.min(1200, value));
    result[axis === "x" ? "dx" : "dy"] = Math.trunc(remainder[axis]);
    remainder[axis] -= Math.trunc(remainder[axis]);
  }
  return result;
}

video.addEventListener("wheel", event => {
  const session = inputSession();
  if (!session || session.permissions?.mouse === false || document.activeElement !== video) return;
  const relative = document.pointerLockElement === video;
  const position = relative ? {} : point(event);
  if (!position) return;
  event.preventDefault();
  session.wheelRemainder ||= {x: 0, y: 0};
  const delta = nativeWheelDelta(event, session.wheelRemainder);
  if (delta.dx || delta.dy) send(session, {type: "wheel", ...delta, relative, ...position});
}, { passive: false });

document.addEventListener("keydown", event => {
  if (!active?.authorized || !event.ctrlKey || !event.altKey || !["KeyC", "Escape"].includes(event.code)) return;
  event.preventDefault();
  event.stopPropagation();
  stopCapture(inputSession() || active);
  controlStatus.textContent = "Immersive mode released. Fullscreen stays open.";
  menuToggle.focus({preventScroll: true});
}, true);

video.addEventListener("keydown", event => {
  const session = inputSession();
  if (!session || session.permissions?.keyboard === false || event.isComposing || !event.code) return;
  event.preventDefault();
  if (event.code === "KeyV" && event.ctrlKey && !event.altKey && session.features.clipboardSync) {
    if (!event.repeat) pasteClipboard(session);
    return;
  }
  send(session, { type: "key", code: event.code, pressed: true });
});

video.addEventListener("keyup", event => {
  const session = inputSession();
  if (!session || session.permissions?.keyboard === false || event.isComposing || !event.code) return;
  event.preventDefault();
  send(session, { type: "key", code: event.code, pressed: false });
});

video.addEventListener("blur", event => { if (event.relatedTarget?.id !== "mobile-input-proxy") stopCapture(active); });
window.addEventListener("blur", () => stopCapture(active));
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopCapture(active);
  else if (active?.authorized) heartbeat(active);
});

fullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === workspace) {
      await document.exitFullscreen();
    } else {
      const version = captureVersion;
      setMenu(false, false);
      video.focus({ preventScroll: true });
      const touchFullscreen = globalThis.matchMedia?.("(pointer: coarse)")?.matches;
      const mouse = touchFullscreen ? Promise.resolve(false) : captureMouse(false);
      await workspace.requestFullscreen();
      if (version !== captureVersion) return;
      video.focus({ preventScroll: true });
      if (!touchFullscreen) await captureKeyboard();
      await mouse;
    }
  } catch (error) {
    stopCapture(active);
    captureFailure = `Fullscreen unavailable: ${error.message}`;
    controlStatus.textContent = captureFailure;
  }
});
document.addEventListener("fullscreenchange", () => {
  fullscreenButton.textContent = document.fullscreenElement === workspace ? "Exit fullscreen" : "Fullscreen";
  if (document.fullscreenElement !== workspace) stopCapture(active);
});
releaseButton.addEventListener("click", () => {
  stopCapture(active);
  controlStatus.textContent = "Controls released. Click the desktop to resume.";
});
relativeButton.addEventListener("click", async () => {
  if (!inputSession()) return;
  if (document.pointerLockElement === video) {
    document.exitPointerLock();
    return;
  }
  await captureMouse();
});
document.addEventListener("pointerlockchange", () => {
  releaseInput(active);
  const locked = document.pointerLockElement === video;
  if (locked && !mouseCaptureWanted) { document.exitPointerLock(); return; }
  syncRelativeCursor(inputSession(), locked);
  relativeButton.setAttribute("aria-pressed", String(locked));
  relativeButton.textContent = locked ? "Release mouse" : "Relative mouse";
  if (locked) {
    setMenu(false, false);
    video.focus({ preventScroll: true });
    captureKeyboard();
  }
  controlStatus.textContent = locked
    ? "Relative mouse active. Ctrl+Alt+C exits immersive mode."
    : captureFailure || "Mouse capture released.";
});
document.addEventListener("pointerlockerror", () => {
  captureFailure ||= "Mouse capture failed. Activate this browser window and try Relative mouse again.";
  controlStatus.textContent = captureFailure;
});
shortcutButton.addEventListener("click", () => {
  const session = inputSession();
  if (!session) return;
  releaseInput(session);
  send(session, { type: "shortcut", name: shortcutSelect.value });
  video.focus({ preventScroll: true });
});
monitorSelect.addEventListener("change", () => {
  const session = active;
  if (!session?.features?.monitors) return;
  stopCapture(session);
  requestControl(session, { type: "monitor-select", id: Number(monitorSelect.value) });
});
clipboardToggle.addEventListener("click", () => {
  clipboardPanel.hidden = !clipboardPanel.hidden;
  clipboardToggle.setAttribute("aria-expanded", String(!clipboardPanel.hidden));
  if (!clipboardPanel.hidden) clipboardText.focus();
});
document.querySelector("#clipboard-read").addEventListener("click", async () => {
  try {
    clipboardText.value = await navigator.clipboard.readText();
    controlStatus.textContent = "Local text loaded. Choose Send to host to transfer it.";
  } catch {
    clipboardText.focus();
    controlStatus.textContent = "Paste into the text box with Ctrl+V, then choose Send to host.";
  }
});
clipboardSend.addEventListener("click", () => {
  const session = active;
  if (!session?.features?.clipboard) return;
  if (new TextEncoder().encode(clipboardText.value).length > 8192) {
    controlStatus.textContent = "Clipboard text exceeds the 8 KiB limit.";
    return;
  }
  requestControl(session, { type: "clipboard-set", text: clipboardText.value });
});
clipboardGet.addEventListener("click", () => {
  if (active?.features?.clipboard) requestControl(active, { type: "clipboard-get" });
});
document.querySelector("#clipboard-copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(clipboardText.value);
    controlStatus.textContent = "Text copied to the local clipboard.";
  } catch {
    clipboardText.focus();
    clipboardText.select();
    controlStatus.textContent = "Press Ctrl+C to copy the selected text.";
  }
});

function setMenu(open, restoreFocus = true) {
  if (menuToggle.hidden || menuToggle.disabled || !active?.authorized) open = false;
  sessionMenu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  if (!open && restoreFocus && !menuToggle.hidden) menuToggle.focus({preventScroll: true});
}
menuToggle.addEventListener("click", () => setMenu(sessionMenu.hidden));
document.querySelector("#menu-close").addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !sessionMenu.hidden && document.pointerLockElement !== video) setMenu(false);
});
document.querySelector("#scale-fit").addEventListener("change", event => {
  document.body.classList.toggle("native-size", !event.target.checked);
});
document.querySelector("#smooth-scale").addEventListener("change", event => {
  smoothingOverride = true;
  if(active) {active.smoothingOverride=true;active.smoothingChecked=event.target.checked;}
  document.body.classList.toggle("crisp", !event.target.checked);
});
fpsSelect.addEventListener("change", () => {
  if (active?.features?.videoSettings) {
    selectedFPS = Number(fpsSelect.value);
    active.requestedFPS = selectedFPS;
    if(active.features?.videoProbe && active.handoverToken)connect(desired.password,desired,active);
    else requestControl(active, {type: "video-settings", fps:selectedFPS});
  }
});
codecSelect.addEventListener("change", () => {
  const session = active;
  if (!session?.authorized || !desired || session.handoverFrom || session.probing || session.fileBusy || session.speedRun) return;
  selectedCodec = codecSelect.value;
  session.intent.profileRecovery=null;
  if (session.handoverToken) connect(desired.password, desired, session);
  else finish(session, "Applying the video codec.", "connecting", true, true);
});

function disposeSession(session) {
  clearTimeout(session.autoBudgetTimer);
  if(session.budgetApply){session.budgetApply.reject(Error('Connection ended'));session.budgetApply=null;}
  session.bandwidthRun?.abort.abort();
  session.speedRun?.abort.abort();
  session.speedToken = "";
  session.abort.abort();
  for (const key of ["connectTimer","controlTimer","disconnectTimer"]) clearTimeout(session[key]);
  for (const key of ["pingTimer","statsTimer","clipboardTimer","pointerTimer"]) clearInterval(session[key]);
  cancelAnimationFrame(session.motionFrame);
  session.fileAbort?.abort();
  session.peer?.close();
  if (session.stagedVideo) { session.stagedVideo.srcObject = null; session.stagedVideo.remove(); }
  if (session.stagedAudio) { session.stagedAudio.pause(); session.stagedAudio.srcObject = null; }
  session.password = "";
}

function tuneReceiver(receiver) {
  if (!receiver) return;
  try {
    if ("jitterBufferTarget" in receiver) {
      receiver.jitterBufferTarget = receiverBuffer.value === "auto" ? null : Number(receiverBuffer.value);
      document.querySelector("#receiver-status").textContent = receiverBuffer.value === "auto" ? "Using the browser's buffering policy." : `Requested ${receiverBuffer.value} ms. The browser may buffer more; compare measured jitter and freezes.`;
    } else document.querySelector("#receiver-status").textContent="This browser does not expose a buffering target; its normal policy remains active.";
  } catch { document.querySelector("#receiver-status").textContent="The browser rejected that target; its normal buffering policy remains active."; }
}
function tuneReceivers() { for (const receiver of active?.peer?.getReceivers() || []) tuneReceiver(receiver); }
receiverBuffer.addEventListener("change",()=>{
  receiverOverride=true;
  if(active) {active.receiverOverride=true;active.receiverChoice=receiverBuffer.value;}
  tuneReceivers();
  if(active?.readyMessage)applyModeDetails(active,active.readyMessage);
});
profileSelect.addEventListener("change",()=>{
  const session=active;
  if (!session?.authorized || session.handoverFrom || session.fileBusy || session.probing || session.speedRun) return;
  selectedProfile=profileSelect.value;
  session.intent.profileRecovery=null;
  if (session.features.profileDefaults && session.handoverToken) connect(desired.password,desired,session);
  else requestControl(session,{type:"video-settings",profile:selectedProfile});
});
document.querySelector("#mode-reset").addEventListener("click",()=>{
  if (!active?.authorized || active.handoverFrom || active.fileBusy || active.probing || active.speedRun) return;
  selectedCodec="auto";selectedFPS=null;receiverOverride=false;smoothingOverride=false;
  desired.profileRecovery=null;
  connect(desired.password,desired,active);
});

function applyModeDetails(session, message) {
  const policy=message.profileSettings;
  if (!policy) return;
  if (!receiverOverride && Number.isFinite(policy.bufferMs)) {
    receiverBuffer.value=String(policy.bufferMs);
    for (const receiver of session.peer.getReceivers()) tuneReceiver(receiver);
  }
  if (!smoothingOverride) {
    document.querySelector("#smooth-scale").checked=session.profile!=="office";
    document.body.classList.toggle("crisp",session.profile==="office");
  }
  const overrides=[selectedCodec!=="auto" ? "codec" : null,selectedFPS ? "FPS" : null,
    receiverOverride ? "buffer" : null,smoothingOverride ? "scaling" : null].filter(Boolean);
  document.querySelector("#profile-status").textContent=
    `${session.profile[0].toUpperCase()+session.profile.slice(1)}: ${message.videoCodec}, ${message.fps} FPS ceiling, ${policy.fileTransferMbps===0?'files disabled':`files up to ${policy.fileTransferMbps ?? "host policy"} Mbps`}. ${message.codecReason || ""}.`+
    (overrides.length ? ` Manual overrides: ${overrides.join(", ")}.` : "")+
    (session.profile==="office" ? " Office favours text with 30 FPS and sharp scaling; the stream still uses 4:2:0 colour." : "");
  const sound=message.audioSettings;
  document.querySelector("#audio-format").textContent=sound
    ? `${sound.codec} · ${sound.sample_rate/1000} kHz stereo · ${sound.bitrate_kbps} kbps · ${sound.packet_ms} ms · ${sound.application}` : "Playback audio is unavailable.";
}

function speedResultText(result) {
  const lines = ["Remmie connection speed test"];
  for (const [direction, label] of [["download", "Download · host → viewer"], ["upload", "Upload · viewer → host"]]) {
    const phase = result[direction];
    if (!phase) continue;
    lines.push(`${label}: ${phase.mbps.toFixed(2)} Mbps · ${(phase.bytes / 1024**2).toFixed(2)} MiB in ${phase.seconds.toFixed(2)}s${phase.byteLimitReached ? " · data cap reached" : ""}`);
  }
  if (result.protocols?.length) lines.push(`HTTP protocol: ${result.protocols.join(", ")}`);
  if (result.error) lines.push(`Incomplete: ${result.error}`);
  lines.push("HTTP payload throughput to the configured host endpoint, with the stream still running.",
    "Not maximum ISP speed, UDP capacity, video bitrate or input-to-screen latency.");
  return lines.join("\n");
}

async function speedPhase(session, run, direction, payload) {
  const headers = {Authorization: `Bearer ${session.speedToken}`};
  const requestStarted = performance.now();
  const control = new AbortController(), controlTimer = setTimeout(() => control.abort(), 3000);
  let ticket;
  try {
    // Learn the test ID before honoring local cancellation so it can be stopped.
    // A lost start response is still bounded by the host's independent watchdog.
    ticket = await requestJSON(session.base, "speed-test/start", {method: "POST", headers: {...headers,
      "Content-Type": "application/json"}, body: JSON.stringify({direction}), signal: control.signal});
  } finally { clearTimeout(controlTimer); }
  if (!/^[a-f0-9]{32}$/.test(ticket.id) || ticket.direction !== direction ||
      !(ticket.duration_limit_seconds > 0 && ticket.duration_limit_seconds <= 10) ||
      !Number.isSafeInteger(ticket.byte_limit) || !(ticket.byte_limit > 0 && ticket.byte_limit <= 256 * 1024**2) ||
      !Number.isSafeInteger(ticket.block_bytes) || !(ticket.block_bytes > 0 && ticket.block_bytes <= 1024**2) ||
      !Number.isInteger(ticket.streams) || !(ticket.streams > 0 && ticket.streams <= 4))
    throw new Error("The host returned invalid speed-test limits.");
  const url = new URL(`speed-test/${ticket.id}/${direction}`, session.base);
  const transfer = new AbortController();
  const abort = () => transfer.abort();
  run.abort.signal.addEventListener("abort", abort, {once: true});
  if (run.abort.signal.aborted) transfer.abort();
  const started = performance.now();
  const budgetMs = Math.max(1, ticket.duration_limit_seconds * 1000 - (started - requestStarted) - 75);
  let stopped = null, received = 0, reserved = 0, failure = null;
  const timer = setTimeout(() => { stopped = performance.now(); transfer.abort(); }, budgetMs);
  speedSummary.textContent = `${direction === "download" ? "Download: host → this device" : "Upload: this device → host"}…`;
  function protocol() {
    const value = performance.getEntriesByName(url.href).at(-1)?.nextHopProtocol;
    if (value && ["h2", "h3", "http/1.1", "http/1.0"].includes(value)) run.protocols.add(value);
  }
  async function worker() {
    try {
      while (!transfer.signal.aborted) {
        if (active !== session || !session.authorized) throw new Error("The session changed during the test.");
        let body;
        if (direction === "upload") {
          const amount = Math.min(ticket.block_bytes, ticket.byte_limit - reserved);
          if (!amount) return;
          reserved += amount;
          body = payload.subarray(0, amount);
        }
        const response = await fetch(url, {method: direction === "download" ? "GET" : "POST",
          headers: direction === "download" ? headers : {...headers, "Content-Type": "application/octet-stream"},
          body, signal: transfer.signal, cache: "no-store", credentials: "omit", redirect: "error"});
        if (response.status === 204) return;
        if (!response.ok) {
          const detail = await response.json().catch(() => null);
          throw new Error(detail?.error || `Speed transfer failed (HTTP ${response.status}).`);
        }
        if (direction === "download") {
          const reader = response.body.getReader();
          try {
            for (;;) {
              const {done, value} = await reader.read();
              if (done) break;
              received += value.byteLength;
              if (received > ticket.byte_limit) throw new Error("The host exceeded the test's byte limit.");
            }
          } finally { reader.releaseLock(); }
        } else {
          await response.json();
        }
        protocol();
      }
    } catch (error) {
      if (!transfer.signal.aborted) { failure ||= error; transfer.abort(); }
    }
  }
  let server;
  try {
    await Promise.all(Array.from({length: ticket.streams}, worker));
  } finally {
    stopped ??= performance.now();
    clearTimeout(timer);
    transfer.abort();
    run.abort.signal.removeEventListener("abort", abort);
    const cleanup = new AbortController(), cleanupTimer = setTimeout(() => cleanup.abort(), 3000);
    try {
      server = await requestJSON(session.base, `speed-test/${ticket.id}/finish`, {
        method: "POST", headers, signal: cleanup.signal});
    } catch (error) {
      if (!run.abort.signal.aborted) throw error;
    } finally { clearTimeout(cleanupTimer); }
  }
  if (run.abort.signal.aborted) throw new Error("Speed test cancelled.");
  if (failure) throw failure;
  const bytes = direction === "download" ? received : server.bytes;
  const seconds = direction === "download" ? (stopped - started) / 1000 : server.elapsed_seconds;
  if (!Number.isSafeInteger(bytes) || bytes < 0 || bytes > ticket.byte_limit || !(seconds > 0))
    throw new Error("The speed test returned invalid measurements.");
  return {bytes, seconds, mbps: bytes * 8 / seconds / 1e6, byteLimitReached: server.reason === "byte-limit",
    measurement: direction === "download" ? "Bytes read by the viewer / viewer elapsed time" : "Bytes read by the host / host elapsed time"};
}

speedStart.addEventListener("click", async () => {
  const session = active;
  if (!session?.authorized || !session.features.speedTest || !session.speedToken || speedStart.disabled) return;
  const run = {abort: new AbortController(), protocols: new Set(), generation: ++speedGeneration};
  const result = {startedUTC: new Date().toISOString(), streamContinued: true, protocols: []};
  session.speedRun = run;
  lastSpeedResult = null;
  speedCopy.disabled = true;
  desktopControls(session);
  try {
    const payload = new Uint8Array(1024**2);
    for (let offset = 0; offset < payload.length; offset += 65536)
      crypto.getRandomValues(payload.subarray(offset, offset + 65536));
    result.download = await speedPhase(session, run, "download", payload);
    if (run.abort.signal.aborted || active !== session) throw new Error("Speed test cancelled.");
    result.upload = await speedPhase(session, run, "upload", payload);
  } catch (error) {
    result.error = error.message || "Speed test interrupted.";
  } finally {
    result.protocols = [...run.protocols];
    if (run.generation === speedGeneration) {
      lastSpeedResult = result;
      speedSummary.textContent = speedResultText(result);
      speedCopy.disabled = false;
    }
    if (session.speedRun === run) session.speedRun = null;
    desktopControls(active);
  }
});
// WebRTC bandwidth helpers. No bulk data is sent until the explicit button action.
function measureWebRTCBandwidth(session, {signal,onProgress=()=>{}} = {}) {
  if(!session.authorized || !session.features.bandwidthProbe)return Promise.reject(new Error('This host does not support WebRTC bandwidth measurement.'));
  if(signal?.aborted)return Promise.reject(new Error('Bandwidth measurement cancelled.'));
  return new Promise((resolve,reject)=>{
    const nonce=crypto.getRandomValues(new Uint8Array(16));
    const id=[...nonce].map(v=>v.toString(16).padStart(2,'0')).join('');
    const channel=session.peer.createDataChannel('remmie-bandwidth-v1',{ordered:true});
    channel.binaryType='arraybuffer';
    let began=null,bytes=0,acknowledged=0,settled=false;
    const timer=setTimeout(()=>finish(new Error('Bandwidth measurement timed out.')),8000);
    const cancel=()=>finish(new Error('Bandwidth measurement cancelled.'));
    const finish=(error,result)=>{
      if(settled)return;
      settled=true;clearTimeout(timer);signal?.removeEventListener('abort',cancel);
      if(error && channel.readyState==='open')channel.send(JSON.stringify({type:'cancel',id}));
      channel.close();
      if(error)reject(error);else resolve(result);
    };
    signal?.addEventListener('abort',cancel,{once:true});
    channel.addEventListener('open',()=>channel.send(JSON.stringify({type:'start',id})),{once:true});
    channel.addEventListener('close',()=>finish(new Error('The bandwidth channel closed before completion.')),{once:true});
    channel.addEventListener('error',()=>finish(new Error('The bandwidth channel failed.')),{once:true});
    channel.addEventListener('message',event=>{
      try {
        if(typeof event.data==='string') {
          const value=JSON.parse(event.data);
          if(value.id!==id)throw Error('Unexpected bandwidth measurement identifier.');
          if(value.type==='error')throw Error(value.message || 'Bandwidth measurement refused.');
          if(value.type==='started') {
            if(began!==null || !(value.seconds>0 && value.seconds<=5) ||
              !Number.isSafeInteger(value.byteLimit) || value.byteLimit<=0 || value.byteLimit>64*1024**2)
              throw Error('Invalid bandwidth measurement bounds.');
            began=performance.now();return;
          }
          if(value.type==='done') {
            if(began===null || !bytes || value.bytes!==bytes || !Number.isFinite(value.seconds) || value.seconds<=0 || value.seconds>8)
              throw Error('The bandwidth measurement was incomplete.');
            const seconds=Math.max(value.seconds,(performance.now()-began)/1000);
            finish(null,{id,bytes,seconds,mbps:bytes*8/seconds/1e6,
              reason:value.reason,transport:'WebRTC reliable data channel',streamContinued:true,
              connectionMethod:session.connectionMethod?.method || 'unknown'});
          }
          return;
        }
        const packet=new Uint8Array(event.data);
        if(began===null || packet.length<=16 || packet.length>16+16384 ||
          nonce.some((v,i)=>packet[i]!==v))throw Error('Invalid bandwidth measurement data.');
        bytes+=packet.length-16;
        if(bytes>64*1024**2)throw Error('Bandwidth measurement exceeded its byte limit.');
        if(bytes-acknowledged>=65536) {
          channel.send(JSON.stringify({type:'ack',id,bytes}));acknowledged=bytes;
        }
        onProgress(bytes);
      } catch(error) {finish(error);}
    });
  });
}

function provisionalVideoBudget(mbps, ceiling) {
  if(!Number.isFinite(mbps) || mbps<=0 || !Number.isFinite(ceiling) || ceiling<=0)return null;
  const headroom=mbps*.7-.5;
  return headroom>=.25?Math.round(Math.min(ceiling,headroom)*100)/100:null;
}

async function decoderBudgetPrediction(codec, configuration, mbps, capabilities=globalThis.navigator?.mediaCapabilities) {
  if(!configuration || !capabilities?.decodingInfo)return 'unknown';
  let timer;
  try {
    const answer=await Promise.race([
      Promise.resolve().then(()=>capabilities.decodingInfo({type:'webrtc',video:{contentType:`video/${codec}`,
        width:configuration.width,height:configuration.height,framerate:configuration.fps,bitrate:Math.round(mbps*1e6)}})),
      new Promise(resolve=>{timer=setTimeout(()=>resolve(null),500);})]);
    return typeof answer?.supported!=='boolean' || typeof answer?.smooth!=='boolean'?'unknown':
      answer.supported && answer.smooth?'supported':'unsupported';
  } catch {return 'unknown';}
  finally {clearTimeout(timer);}
}

async function av1BudgetPrediction(configuration,mbps,capabilities=globalThis.navigator?.mediaCapabilities){return decoderBudgetPrediction('AV1',configuration,mbps,capabilities);}

bandwidthStart?.addEventListener('click',()=>{if(active && !bandwidthStart.disabled)runBandwidthBudget(active,false);});
bandwidthCancel?.addEventListener('click',()=>active?.bandwidthRun?.abort.abort());
// End WebRTC bandwidth helpers.

speedCancel.addEventListener("click", () => active?.speedRun?.abort.abort());
speedCopy.addEventListener("click", async () => {
  if (!lastSpeedResult) return;
  try { await navigator.clipboard.writeText(speedResultText(lastSpeedResult)); }
  catch { speedSummary.focus(); }
});

let inputProbeResult=null;
document.querySelector("#input-probe").addEventListener("click",()=>{
  if(active?.authorized && !active.probing && !active.pendingControl) {
    active.probing=true;
    document.querySelector("#input-probe-status").textContent="Opening the temporary test square…";
    requestControl(active,{type:"probe-start"});
  }
});
async function runInputProbe(session,target) {
  const text=document.querySelector("#input-probe-status");
  const canvas=document.createElement("canvas");canvas.width=canvas.height=1;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  const samples=[];
  function nextFrame() {
    return new Promise((resolve,reject)=>{
      const timeout=setTimeout(()=>{if(id)video.cancelVideoFrameCallback?.(id);reject(new Error("Test square was not observed."));},2500);
      const callback=()=>{clearTimeout(timeout);resolve();};
      const id=video.requestVideoFrameCallback ? video.requestVideoFrameCallback(callback) : 0;
      if(!id)setTimeout(callback,50);
    });
  }
  function level() {
    ctx.drawImage(video,Math.round(target.x*video.videoWidth),Math.round(target.y*video.videoHeight),1,1,0,0,1,1);
    const p=ctx.getImageData(0,0,1,1).data;return (p[0]+p[1]+p[2])/3;
  }
  try {
    if (![target.x,target.y].every(v=>Number.isFinite(v)&&v>0&&v<1))throw new Error("Invalid test position");
    await nextFrame();
    for(let i=0;i<3;i++) {
      const before=level();
      const started=performance.now();
      send(session,{type:"key",code:"F13",pressed:true});
      send(session,{type:"key",code:"F13",pressed:false});
      do { await nextFrame(); if(active!==session)throw new Error("Session changed during test"); }
      while(Math.abs(level()-before)<100 && performance.now()-started<2500);
      if(Math.abs(level()-before)<100)throw new Error("No test response; check keyboard permission and display visibility.");
      samples.push(performance.now()-started);
      await new Promise(resolve=>setTimeout(resolve,150));
    }
    const sorted=[...samples].sort((a,b)=>a-b);
    inputProbeResult={samplesMs:samples,medianMs:sorted[1],scope:"Controlled Windows F13/hotkey -> painted test window -> capture/encode/network -> browser frame callback; includes scheduling, not arbitrary app latency or physical display scanout"};
    text.textContent=`Input → picture: ${sorted[1].toFixed(1)} ms median (${samples.map(v=>v.toFixed(1)).join(", ")} ms). Controlled test; excludes physical display scanout and arbitrary application processing.`;
  } catch(error) {text.textContent=error.message;}
  finally {session.probing=false;send(session,{type:"probe-stop"});desktopControls(active);}
}

async function localClipboardText() {
  if (navigator.clipboard?.read) {
    const items = await navigator.clipboard.read();
    if (!items.length) return "";
    for (const item of items) {
      if (item.types.includes("text/plain")) return (await item.getType("text/plain")).text();
    }
    return null;
  }
  const text = await navigator.clipboard.readText();
  return text || null;
}
async function allowClipboard() {
  if (!navigator.clipboard?.readText || !navigator.clipboard?.writeText) {
    clipboardStatus.textContent = "This browser cannot sync the clipboard automatically. Manual text transfer remains available.";
    return;
  }
  try {
    await localClipboardText();
    clipboardAllowed = true;
    clipboardStatus.textContent = "Bidirectional text sync active while this page has focus.";
    if (active?.clip) syncClipboard(active);
  } catch {
    clipboardAllowed = false;
    clipboardStatus.textContent = "Clipboard permission is blocked. Use Allow clipboard access, or the manual text transfer below.";
  }
}
document.querySelector("#clipboard-enable").addEventListener("click", allowClipboard);
async function syncClipboard(session) {
  const clip = session.clip;
  if(active===session && clip && !clipboardAllowed && !document.hidden && document.hasFocus()
      && navigator.clipboard?.readText && Date.now()>=(session.clipboardRetryAt || 0)){
    session.clipboardRetryAt=Date.now()+5000;allowClipboard();return;
  }
  if (active !== session || !clipboardAllowed || !clip || clip.busy || clip.pending !== null ||
      document.hidden || !document.hasFocus()) return;
  clip.busy = true;
  try {
    const text = await localClipboardText();
    if (active !== session) return;
    if (!clip.baseline) {
      clip.last = text;
      clip.baseline = true;
    }
    if (text !== null && text !== clip.last) {
      if (new TextEncoder().encode(text).length > 8192 || text.includes("\0")) {
        clipboardStatus.textContent = "Clipboard text exceeds 8 KiB or contains a null character; it was left unchanged.";
        return;
      }
      if (session.pendingControl) return;
      clip.remote = null;
      clip.pending = text;
      send(session, {type: "clipboard-sync", text});
    } else if (clip.remote) {
      if (text === null) {
        clipboardStatus.textContent = "The local clipboard has no plain text; pending remote text is waiting to avoid replacing files or images.";
        return;
      }
      const remote = clip.remote;
      await navigator.clipboard.writeText(remote.text);
      if (active !== session) return;
      clip.last = remote.text;
      if (clip.remote === remote) clip.remote = null;
    }
    clipboardStatus.textContent = "Bidirectional text sync active while this page has focus.";
  } catch {
    clipboardAllowed = false;
    clipboardStatus.textContent = "Clipboard access paused by the browser. Use Allow clipboard access to resume.";
  } finally { clip.busy = false; }
}
async function pasteClipboard(session) {
  let locked = false;
  try {
    if (!clipboardAllowed) throw new Error("Allow clipboard access before pasting local text.");
    const deadline = Date.now() + 3000;
    while (session.pendingControl || session.clip?.pending !== null || session.clip?.busy) {
      if (Date.now() > deadline) throw new Error("Clipboard sync is still running. Try paste again.");
      await new Promise(resolve => setTimeout(resolve, 25));
      if (active !== session) return;
    }
    session.clip.busy = true;
    locked = true;
    const text = await localClipboardText();
    if (active !== session) return;
    if (text === null) throw new Error("Local clipboard has no supported plain text.");
    if (new TextEncoder().encode(text).length > 8192 || text.includes("\0")) throw new Error("Clipboard text exceeds 8 KiB or contains a null character.");
    session.clip.pending = text;
    send(session, {type: "clipboard-sync", text, paste: true});
  } catch (error) {
    clipboardStatus.textContent = error.message;
    if (active === session) {
      show(error.message, "error");
      setTimeout(() => { if (active === session && status.textContent === error.message) showDesktop(session); }, 4000);
    }
  } finally { if (locked) session.clip.busy = false; }
}
window.addEventListener("focus", () => { if (active?.clip) {if(clipboardAllowed)syncClipboard(active);else allowClipboard();} });

function updateAudio(session) {
  if (active !== session) return;
  audioToggle.textContent = session.audioBlocked ? "Enable sound" : audioWanted ? "Mute sound" : "Unmute sound";
  if (!session.features?.audio) audioStatus.textContent = "This host does not provide desktop audio.";
  else if (!audioWanted || Number(audioVolume.value) === 0) audioStatus.textContent = "Sound muted in this browser.";
  else if (session.audioState === "unavailable") audioStatus.textContent = "The host’s playback output is unavailable. Retrying automatically; video stays connected.";
  else if (session.audioBlocked) audioStatus.textContent = "This browser blocked sound. Click Enable sound to allow playback.";
  else audioStatus.textContent = session.audioState === "capturing" ? "Windows playback → Opus · 48 kHz stereo. No microphone." : "Waiting for remote audio…";
}
async function playAudio(session) {
  if (active !== session) return;
  audio.muted = !session.authorized || !session.features?.audio || !audioWanted;
  audio.volume = Number(audioVolume.value) / 100;
  if (session.authorized && session.features?.audio && audioWanted && audio.srcObject) {
    try { await audio.play(); session.audioBlocked = false; }
    catch { session.audioBlocked = true; }
  }
  updateAudio(session);
}
audioToggle.addEventListener("click", () => {
  if (!active?.features?.audio) return;
  if (!active.audioBlocked) audioWanted = !audioWanted;
  else audioWanted = true;
  playAudio(active);
});
audioVolume.addEventListener("input", () => { if (active) playAudio(active); });
resolutionSelect.addEventListener("change", () => {
  if (active?.features?.resolutions) {
    selectedResolution=resolutionSelect.value;
    if(active.features?.videoProbe && active.handoverToken)connect(desired.password,desired,active);
    else requestControl(active, {type: "video-settings", resolution:selectedResolution});
  }
});

// Streaming file helpers: shared by direct and relayed WebRTC peers.
class FileSHA256 {
  constructor(){this.h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);this.buffer=new Uint8Array(64);this.used=0;this.total=0;this.w=new Uint32Array(64);this.done=false;}
  block(data,offset=0){
    const w=this.w,view=new DataView(data.buffer,data.byteOffset+offset,64);
    const rotate=(x,n)=>(x>>>n)|(x<<(32-n));
    for(let i=0;i<16;i++)w[i]=view.getUint32(i*4);
    for(let i=16;i<64;i++){const x=w[i-15],y=w[i-2];w[i]=(w[i-16]+(rotate(x,7)^rotate(x,18)^(x>>>3))+w[i-7]+(rotate(y,17)^rotate(y,19)^(y>>>10)))>>>0;}
    let [a,b,c,d,e,f,g,h]=this.h;
    for(let i=0;i<64;i++){
      const t=(h+(rotate(e,6)^rotate(e,11)^rotate(e,25))+((e&f)^(~e&g))+FileSHA256.K[i]+w[i])>>>0;
      const u=((rotate(a,2)^rotate(a,13)^rotate(a,22))+((a&b)^(a&c)^(b&c)))>>>0;
      h=g;g=f;f=e;e=(d+t)>>>0;d=c;c=b;b=a;a=(t+u)>>>0;
    }
    [a,b,c,d,e,f,g,h].forEach((v,i)=>{this.h[i]=(this.h[i]+v)>>>0;});
  }
  update(data){
    if(this.done || !Number.isSafeInteger(this.total+data.length))throw Error('Invalid file hash state');
    this.total+=data.length;let offset=0;
    if(this.used){const count=Math.min(64-this.used,data.length);this.buffer.set(data.subarray(0,count),this.used);this.used+=count;offset+=count;if(this.used===64){this.block(this.buffer);this.used=0;}}
    while(offset+64<=data.length){this.block(data,offset);offset+=64;}
    if(offset<data.length){this.buffer.set(data.subarray(offset),this.used);this.used+=data.length-offset;}
  }
  hex(){
    if(this.done)throw Error('File hash is already final');this.done=true;
    let used=this.used;this.buffer[used++]=128;
    if(used>56){this.buffer.fill(0,used);this.block(this.buffer);used=0;}
    this.buffer.fill(0,used,56);new DataView(this.buffer.buffer).setBigUint64(56,BigInt(this.total)*8n);this.block(this.buffer);
    return [...this.h].map(v=>v.toString(16).padStart(8,'0')).join('');
  }
}
FileSHA256.K=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);

class FileRPC {
  constructor(session,signal){
    this.channel=session.peer.createDataChannel('remmie-files-v1',{ordered:true});this.channel.binaryType='arraybuffer';
    this.queue=[];this.pending=null;this.closed=null;this.signal=signal;
    this.open=new Promise((resolve,reject)=>{
      this.openReject=reject;this.openTimer=setTimeout(()=>this.fail(Error('File channel timed out opening.')),12000);
      this.channel.addEventListener('open',()=>{clearTimeout(this.openTimer);resolve();},{once:true});
    });
    this.open.catch(()=>{});
    this.abort=()=>this.fail(new DOMException('File transfer cancelled.','AbortError'));
    signal?.addEventListener('abort',this.abort,{once:true});
    this.channel.addEventListener('close',()=>this.fail(Error('The file channel closed before completion.')));
    this.channel.addEventListener('error',()=>this.fail(Error('The file channel failed.')));
    this.channel.addEventListener('message',event=>{
      if(this.closed)return;
      if(this.pending){const next=this.pending;this.pending=null;clearTimeout(next.timer);next.resolve(event.data);}
      else if(this.queue.length<2)this.queue.push(event.data);
      else this.fail(Error('File transfer exceeded its bounded receive window.'));
    });
    if(signal?.aborted)this.abort();
  }
  fail(error){if(this.closed)return;this.closed=error;clearTimeout(this.openTimer);this.openReject(error);this.signal?.removeEventListener('abort',this.abort);if(this.pending){clearTimeout(this.pending.timer);this.pending.reject(error);this.pending=null;}this.channel.close();}
  close(){this.fail(new DOMException('File operation ended.','AbortError'));}
  async send(value){await this.open;if(this.closed)throw this.closed;this.channel.send(JSON.stringify(value));}
  async next(timeout=30000){if(this.closed)throw this.closed;if(this.queue.length)return this.queue.shift();return new Promise((resolve,reject)=>{const timer=setTimeout(()=>this.fail(Error('The file transfer timed out.')),timeout);this.pending={resolve,reject,timer};});}
  async json(timeout=30000){const raw=await this.next(timeout);if(typeof raw!=='string' || raw.length>65536)throw Error('Invalid file response');const value=JSON.parse(raw);if(value.type==='error')throw Error(value.message);return value;}
}

async function channelUpload(session,file,progress){
  if(!Number.isSafeInteger(file.size) || file.size>(session.features.fileLimit ?? Number.MAX_SAFE_INTEGER))throw Error('File exceeds the supported size limit.');
  const rpc=new FileRPC(session,session.fileAbort.signal),hash=new FileSHA256();
  try{
    await rpc.send({type:'upload',name:file.name,size:file.size});const ready=await rpc.json();
    if(ready.type!=='ready' || ready.size!==file.size || ready.chunk!==16384)throw Error('Invalid upload preparation.');
    for(let offset=0;offset<file.size;){
      const block=new Uint8Array(await file.slice(offset,offset+16384).arrayBuffer());
      if(!block.length)throw Error('The source file ended early.');
      hash.update(block);const packet=new Uint8Array(8+block.length);new DataView(packet.buffer).setBigUint64(0,BigInt(offset));packet.set(block,8);
      rpc.channel.send(packet.buffer);offset+=block.length;const ack=await rpc.json();
      if(ack.type!=='ack' || ack.offset!==offset)throw Error('Invalid upload acknowledgement.');
      progress.value=file.size?offset/file.size*100:100;
    }
    const sha256=hash.hex();await rpc.send({type:'finish',sha256});const result=await rpc.json();
    if(result.type!=='complete' || result.size!==file.size || result.sha256!==sha256)throw Error('Upload integrity verification failed.');
    return result;
  }finally{rpc.close();}
}

async function channelPick(session){const rpc=new FileRPC(session,session.fileAbort.signal);try{await rpc.send({type:'pick'});const result=await rpc.json(300000);if(result.type!=='selected')throw Error('Invalid file selection response.');return result;}finally{rpc.close();}}

async function openChannelDestination(selected){
  if(globalThis.showSaveFilePicker){
    try{const handle=await showSaveFilePicker({suggestedName:selected.name});return {kind:'file',writer:await handle.createWritable(),finish:async()=>{},abort:async()=>{}};}
    catch(error){if(!['SecurityError','NotAllowedError','NotSupportedError'].includes(error.name))throw error;}
  }
  if(!navigator.storage?.getDirectory)throw Error('This browser cannot stream this download to disk. File System Access or browser private file storage is required.');
  const estimate=await navigator.storage.estimate();
  if(Number.isFinite(estimate.quota) && selected.size>estimate.quota-(estimate.usage || 0))throw Error('Not enough browser-managed disk space for this download. Enable Save File Picker or free browser storage.');
  const root=await navigator.storage.getDirectory(),dir=await root.getDirectoryHandle('remmie-downloads-v1',{create:true});
  for await(const [name,entry] of dir.entries())if(/^download-[a-f0-9-]+\.ready$/.test(name)){
    try{const info=JSON.parse(await (await entry.getFile()).text());
      if(Number.isFinite(info.completed) && Date.now()-info.completed>7*86400000){await dir.removeEntry(name.slice(0,-6));await dir.removeEntry(name);}
    }catch{/* Preserve files whose completion state is unknown. */}
  }
  const key='download-'+crypto.randomUUID(),handle=await dir.getFileHandle(key,{create:true});
  const writer=await handle.createWritable();
  return {kind:'browser',writer,abort:async()=>{await dir.removeEntry(key).catch(()=>{});},finish:async()=>{
    const marker=await (await dir.getFileHandle(key+'.ready',{create:true})).createWritable();
    await marker.write(JSON.stringify({completed:Date.now()}));await marker.close();
    const file=await handle.getFile(),url=URL.createObjectURL(file),link=document.createElement('a');
    link.href=url;link.download=selected.name;link.click();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }};
}

async function channelDownload(session,selected,destination,progress){
  let rpc=null;const hash=new FileSHA256();let offset=0,finished=false;
  try{
    rpc=new FileRPC(session,session.fileAbort.signal);
    await rpc.send({type:'download',id:selected.id});const ready=await rpc.json();
    if(ready.type!=='ready' || ready.size!==selected.size)throw Error('Download metadata changed. Choose the file again.');
    while(offset<selected.size){
      const raw=await rpc.next();if(typeof raw==='string'){const v=JSON.parse(raw);throw Error(v.message || 'The download ended early.');}
      const packet=new Uint8Array(raw);if(packet.length<=8 || packet.length>16392 || new DataView(packet.buffer,packet.byteOffset,8).getBigUint64(0)!==BigInt(offset))throw Error('Invalid download offset or chunk.');
      const block=packet.subarray(8);if(offset+block.length>selected.size)throw Error('Download exceeds its declared size.');
      await destination.writer.write(block);hash.update(block);offset+=block.length;
      progress.value=selected.size?offset/selected.size*100:100;await rpc.send({type:'ack',offset});
    }
    const digest=await rpc.json(),sha256=hash.hex();
    if(digest.type!=='digest' || digest.size!==selected.size || digest.sha256!==sha256)throw Error('Download integrity verification failed.');
    await rpc.send({type:'verified',sha256});const complete=await rpc.json();
    if(complete.type!=='complete' || complete.sha256!==sha256 || complete.size!==selected.size)throw Error('Download completion was not confirmed.');
    await destination.writer.close();await destination.finish();finished=true;return sha256;
  }finally{rpc?.close();if(!finished){await destination.writer.abort().catch(()=>{});await destination.abort();}}
}
// End streaming file helpers.

function fileSize(bytes) {
  return bytes < 1024**2 ? `${(bytes / 1024).toFixed(1)} KiB` : `${(bytes / 1024**2).toFixed(1)} MiB`;
}
function fileOptions(session, extra = {}) {
  return {signal: session.fileAbort.signal, ...extra, headers: {Authorization: `Bearer ${session.fileToken}`, ...extra.headers}};
}
async function fileOperation(action) {
  const session = active;
  if (!session?.authorized || !session.features.files || !["general","office"].includes(session.profile || "general") || session.fileBusy || session.fileCancelling || session.speedRun) return;
  session.fileBusy = true;
  session.fileAbort = new AbortController();
  const progress = document.querySelector("#file-progress");
  progress.hidden = false;
  progress.value = 0;
  desktopControls(session);
  try { await action(session, progress); }
  catch (error) {
    if (active === session) fileStatus.textContent = error.name === "AbortError" ? "File operation cancelled." : (error.message || "File transfer failed.");
  } finally {
    session.fileBusy = false;
    if (active === session) { progress.hidden = true; desktopControls(session); }
  }
}
document.querySelector("#file-upload").addEventListener("change", event => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  fileOperation(async (session, progress) => {
    if(session.features.fileDataChannel){
      fileStatus.textContent=`Uploading ${file.name}…`;
      const result=await channelUpload(session,file,progress);
      if(active===session)fileStatus.textContent=`Uploaded ${result.name} (${fileSize(result.size)}). SHA-256 verified.`;
      return;
    }
    if (!Number.isSafeInteger(file.size) || file.size>(session.features.fileLimit ?? 16*1024**3)) throw new Error('File exceeds the supported size limit.');
    fileStatus.textContent = `Uploading ${file.name}…`;
    const ticket = await requestJSON(session.base, "files/upload", fileOptions(session, {
      method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({name: file.name, size: file.size}),
    }));
    const result = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const abort = () => xhr.abort();
      xhr.open("PUT", new URL(`files/upload/${ticket.id}`, session.base));
      xhr.setRequestHeader("Authorization", `Bearer ${session.fileToken}`);
      xhr.setRequestHeader("Content-Type", "application/octet-stream");
      xhr.upload.onprogress = e => { if (e.lengthComputable) progress.value = 100 * e.loaded / e.total; };
      const cleanup = () => session.fileAbort.signal.removeEventListener("abort", abort);
      xhr.onload = () => {
        cleanup();
        let payload; try { payload = JSON.parse(xhr.responseText); } catch { /* handled below */ }
        if (xhr.status >= 200 && xhr.status < 300 && payload) resolve(payload);
        else reject(new Error(payload?.error || `Upload failed (HTTP ${xhr.status}).`));
      };
      xhr.onerror = () => { cleanup(); reject(new Error("The upload connection failed.")); };
      xhr.onabort = () => { cleanup(); reject(new DOMException("Cancelled", "AbortError")); };
      session.fileAbort.signal.addEventListener("abort", abort, {once: true});
    if (session.fileAbort.signal.aborted) {
      cleanup(); reject(new DOMException("Cancelled", "AbortError"));
    } else xhr.send(file);
    });
    if (active === session) fileStatus.textContent = `Uploaded ${result.name} (${fileSize(result.size)}) to ${result.folder}.`;
  });
});
document.querySelector("#file-pick").addEventListener("click", () => fileOperation(async session => {
  fileStatus.textContent = "Choose a file in the picker on the remote desktop. Cancel is available here.";
  const selected = session.features.fileDataChannel ? await channelPick(session) : await requestJSON(session.base, "files/pick", fileOptions(session, {method: "POST"}));
  if (active !== session) return;
  session.download = selected.cancelled ? null : selected;
  document.querySelector("#file-selected").textContent = session.download ? `${selected.name} · ${fileSize(selected.size)}` : "No download selected.";
  fileStatus.textContent = selected.cancelled ? "File selection cancelled." : "Ready to download.";
}));
document.querySelector("#file-download").addEventListener("click", () => fileOperation(async (session, progress) => {
  const selected = session.download;
  if(session.features.fileDataChannel){
    fileStatus.textContent=`Downloading ${selected.name}…`;
    const destination=await openChannelDestination(selected);
    await channelDownload(session,selected,destination,progress);
    if(active===session)fileStatus.textContent=destination.kind==='browser'
      ? `SHA-256 verified. Sent ${selected.name} to browser downloads; check the download manager.`
      : `Downloaded ${selected.name} (${fileSize(selected.size)}). SHA-256 verified.`;
    return;
  }
  let writable = null;
  try {
    if (globalThis.showSaveFilePicker) {
      // Called before awaiting the network, while this click still grants user activation.
      try {
        const handle = await showSaveFilePicker({suggestedName: selected.name});
        writable = await handle.createWritable();
      } catch (error) {
        if (!["SecurityError", "NotAllowedError", "NotSupportedError"].includes(error.name)) throw error;
      }
    }
    if (!writable && session.features.browserDownloads) {
      const grant = await requestJSON(session.base, "files/browser-download", fileOptions(session, {
        method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({id: selected.id}),
      }));
      if (active !== session || session.fileAbort.signal.aborted) return;
      const target = new URL(grant.path, session.base);
      if (target.origin !== session.base.origin || !target.pathname.startsWith(session.base.pathname + "files/browser-download/"))
        throw new Error("The host returned an invalid download link.");
      const link = document.createElement("a");
      link.href = target; link.target = "remmie-download"; link.referrerPolicy = "no-referrer";
      document.body.append(link); link.click(); link.remove();
      fileStatus.textContent = `Sent ${selected.name} to browser downloads. Check progress or cancel in your browser’s download manager.`;
      return;
    }
    if (!writable && selected.size > 128 * 1024**2)
      throw new Error("This older host needs the browser-download update for files above 128 MiB when Save File Picker is unavailable.");
    fileStatus.textContent = `Downloading ${selected.name}…`;
    const response = await fetch(new URL(`files/download/${selected.id}`, session.base), {
      cache: "no-store", credentials: "omit", redirect: "error", ...fileOptions(session),
    });
    if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || `Download failed (HTTP ${response.status}).`);
    const reader = response.body.getReader();
    const chunks = [];
    let total = 0;
    while (true) {
      const {value, done} = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > selected.size) { await reader.cancel(); throw new Error("File size changed during the transfer."); }
      if (writable) await writable.write(value); else chunks.push(value);
      progress.value = selected.size ? 100 * total / selected.size : 100;
    }
    if (total !== selected.size) throw new Error("The download was incomplete.");
    if (writable) { await writable.close(); writable = null; }
    else {
      const url = URL.createObjectURL(new Blob(chunks));
      const link = document.createElement("a");
      link.href = url; link.download = selected.name; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
    if (active === session) fileStatus.textContent = `Downloaded ${selected.name} (${fileSize(total)}).`;
  } finally { if (writable) await writable.abort().catch(() => {}); }
}));
document.querySelector("#file-cancel").addEventListener("click", () => {
  const session = active;
  if (!session?.fileBusy) return;
  session.fileCancelling = true;
  desktopControls(session);
  session.fileAbort.abort();
  if(session.features.fileDataChannel){session.fileCancelling=false;desktopControls(active);return;}
  requestJSON(session.base, "files/cancel", {method: "POST", headers: {Authorization: `Bearer ${session.fileToken}`}, signal: session.abort.signal})
    .catch(() => { if (active === session) fileStatus.textContent = "Cancellation was not acknowledged. Reconnect before starting another transfer."; })
    .finally(() => { session.fileCancelling = false; if (active === session) desktopControls(session); });
});

// Local zoom is independent of stream resolution and host input coordinates.
class MobileViewport {
  constructor(changed = () => {}) { this.changed = changed; this.zoom = 1; this.x = this.y = 0; this.geometry = null; }
  update(geometry) {
    const previous = this.geometry;
    const center = previous ? this.point(previous.width / 2, previous.height / 2) : null;
    this.geometry = geometry;
    if (center) {
      this.x = geometry.width / 2 - (geometry.left + center.x * geometry.contentWidth) * this.zoom;
      this.y = geometry.height / 2 - (geometry.top + center.y * geometry.contentHeight) * this.zoom;
    }
    this.clamp();
  }
  point(x, y) {
    const g = this.geometry;
    return g ? {x: (x - this.x - g.left * this.zoom) / (g.contentWidth * this.zoom || 1),
      y: (y - this.y - g.top * this.zoom) / (g.contentHeight * this.zoom || 1)} : {x: .5, y: .5};
  }
  clamp() {
    const g = this.geometry;
    if (!g) return;
    for (const [position, start, size, view] of [['x','left','contentWidth','width'], ['y','top','contentHeight','height']]) {
      const extent = g[size] * this.zoom;
      this[position] = extent <= g[view] ? (g[view] - extent) / 2 - g[start] * this.zoom
        : Math.max(g[view] - (g[start] + g[size]) * this.zoom, Math.min(-g[start] * this.zoom, this[position]));
    }
    this.changed();
  }
  pinch(factor, previous, next) {
    if (!this.geometry || !Number.isFinite(factor) || factor <= 0) return;
    const anchor = this.point(previous.x, previous.y), g = this.geometry;
    this.zoom = Math.max(1, Math.min(8, this.zoom * factor));
    this.x = next.x - (g.left + anchor.x * g.contentWidth) * this.zoom;
    this.y = next.y - (g.top + anchor.y * g.contentHeight) * this.zoom;
    this.clamp();
  }
  pan(dx, dy) { this.x += dx; this.y += dy; this.clamp(); }
  reset() { this.zoom = 1; this.x = this.y = 0; this.clamp(); }
  reveal(point) {
    if (!this.geometry) return;
    const g = this.geometry;
    for (const [position, start, size, view, coordinate] of [['x','left','contentWidth','width','x'], ['y','top','contentHeight','height','y']]) {
      const pixel = this[position] + (g[start] + point[coordinate] * g[size]) * this.zoom;
      if (pixel < 18) this[position] += 18 - pixel;
      if (pixel > g[view] - 18) this[position] -= pixel - (g[view] - 18);
    }
    this.clamp();
  }
}

function textGraphemes(value) {
  return globalThis.Intl?.Segmenter ? [...new Intl.Segmenter(undefined, {granularity:'grapheme'}).segment(value)].map(s => s.segment) : Array.from(value);
}
function nativeTextDelta(previous, next) {
  const before = textGraphemes(previous), after = textGraphemes(next);
  let prefix = 0;
  while (prefix < before.length && prefix < after.length && before[prefix] === after[prefix]) prefix++;
  return {erase: before.length - prefix, text: after.slice(prefix).join('')};
}
function nativeTextChunks(erase, text, keys = []) {
  if (!Number.isInteger(erase) || erase < 0 || erase > 4096 || text.length > 8192) throw new Error('Typing edit is too large.');
  if (keys.length) return [{text:'', erase:0, keys}];
  const chunks = [];
  while (erase > 32) { chunks.push({text:'',erase:32,keys:[]}); erase -= 32; }
  let current = '';
  for (const character of text) {
    const cp = character.codePointAt(0);
    if (cp >= 0xD800 && cp <= 0xDFFF) throw new Error('Incomplete Unicode input.');
    if (current.length + character.length > 64) { chunks.push({text:current,erase,keys:[]}); erase = 0; current = ''; }
    current += character;
  }
  if (current || erase) chunks.push({text:current,erase,keys:[]});
  return chunks;
}

class DirectKeyboard {
  constructor({field, current, emit, status, changed = () => {}}) {
    Object.assign(this, {field, current, emit, status, changed});
    this.anchor = '\u200B'; this.context = ''; this.pending = new Map(); this.active = false;
    field.value = this.anchor;
    field.addEventListener('input', event => this.input(event));
    field.addEventListener('beforeinput', event => this.beforeInput(event));
    field.addEventListener('keydown', event => this.keydown(event));
    field.addEventListener('compositionstart', () => { this.composing = true; });
    field.addEventListener('compositionend', () => { this.composing = false; this.input({inputType:'insertCompositionText'}); });
    field.addEventListener('blur', () => { if (this.active) this.stop(); });
  }
  start() {
    const session = this.current();
    if (!session?.features?.directText || session.permissions?.keyboard === false) {
      this.status('Direct typing requires the updated host. Key buttons and manual clipboard transfer remain available.', true); return false;
    }
    if (this.session !== session) this.cancelPending();
    this.session = session; this.active = true; this.resetContext();
    this.field.focus({preventScroll:true});
    this.field.setSelectionRange(this.field.value.length, this.field.value.length);
    this.changed(); return true;
  }
  resetContext() { this.context = ''; this.composing = false; this.field.value = this.anchor; }
  stop(hard = false) {
    this.active = false; this.resetContext(); this.field.blur();
    if (hard) this.cancelPending();
    this.changed();
  }
  cancelPending() { for (const item of this.pending.values()) clearTimeout(item.timer); this.pending.clear(); }
  sendEdit(erase, text, keys = []) {
    const session = this.current();
    if (!session || session !== this.session || session.permissions?.keyboard === false || !session.features?.directText) throw new Error('Direct typing is unavailable.');
    const chunks = nativeTextChunks(erase, text, keys);
    if (this.pending.size + chunks.length > 32 || session.channel.bufferedAmount > 16384) throw new Error('Typing backlog exceeded. Unsent input was stopped, not replayed.');
    for (const edit of chunks) {
      const id = session.nextTextInputId = (session.nextTextInputId || 0) + 1;
      const timer = setTimeout(() => {
        this.stop(true); this.status('Typing confirmation timed out. Some input may already have arrived; tap Keyboard to resume.', true);
      }, 3000);
      this.pending.set(id, {session,timer});
      if (!this.emit(session, {type:'text-input',id,...edit})) { clearTimeout(timer); this.pending.delete(id); throw new Error('Connection closed before text could be sent.'); }
    }
  }
  input(event) {
    if (!this.active) return;
    try {
      let value = this.field.value;
      if (!value.startsWith(this.anchor)) {
        if (event.inputType?.startsWith('delete') && !value) { this.sendEdit(1,''); this.resetContext(); return; }
      } else value = value.slice(this.anchor.length);
      if (value.length > 4096) throw new Error('Typing context exceeded its limit.');
      const edit = nativeTextDelta(this.context, value);
      this.sendEdit(edit.erase, edit.text);
      this.context = value;
      if (!this.composing) {
        this.context = textGraphemes(value).slice(-128).join('');
        if (this.field.value !== this.anchor + this.context) {
          this.field.value = this.anchor + this.context;
          this.field.setSelectionRange(this.field.value.length, this.field.value.length);
        }
      }
    } catch (error) {
      if (this.composing && error.message === 'Incomplete Unicode input.') return;
      this.stop(true); this.status(error.message, true);
    }
  }
  beforeInput(event) {
    if (!this.active || event.isComposing) return;
    const empty = !this.field.value.slice(this.field.value.startsWith(this.anchor) ? 1 : 0);
    const key = event.inputType === 'insertLineBreak' || event.inputType === 'insertParagraph' ? 'Enter'
      : event.inputType === 'deleteContentForward' ? 'Delete' : null;
    if ((key || (empty && event.inputType === 'deleteContentBackward')) && event.cancelable) {
      event.preventDefault(); this.key(key || 'Backspace');
    }
  }
  key(code, modifiers = []) {
    try {
      this.sendEdit(code === 'Backspace' && !modifiers.length ? 1 : 0, '', code === 'Backspace' && !modifiers.length ? [] : [...modifiers,code]);
      if (code === 'Backspace' && !modifiers.length) {
        this.context = textGraphemes(this.context).slice(0,-1).join(''); this.field.value = this.anchor + this.context;
      } else this.resetContext();
    } catch (error) { this.stop(true); this.status(error.message,true); }
  }
  keydown(event) {
    if (!this.active || event.isComposing || !event.code || event.keyCode === 229) return;
    const special = ['Enter','Backspace','Delete','Tab','Escape','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'];
    if (!special.includes(event.code) && !event.ctrlKey && !event.altKey && !event.metaKey) return;
    if (['ControlLeft','ControlRight','AltLeft','AltRight','MetaLeft','MetaRight','ShiftLeft','ShiftRight'].includes(event.code)) return;
    event.preventDefault(); event.stopPropagation();
    const modifiers = [event.ctrlKey && 'ControlLeft',event.altKey && 'AltLeft',event.shiftKey && 'ShiftLeft',event.metaKey && 'MetaLeft'].filter(Boolean);
    this.key(event.code,modifiers);
  }
  result(session, message) {
    const item = this.pending.get(message.id);
    if (!item || item.session !== session) return;
    clearTimeout(item.timer); this.pending.delete(message.id);
    if (!message.ok) { this.stop(true); this.status(message.message || 'The host refused that text edit.',true); }
  }
}

// Touch gestures use existing normalized mouse messages; no pointer lock needed.
class TouchController {
  constructor({current, emit, locate, extent, changed, pan = () => {}, pinch = () => {},
    frame = fn => globalThis.requestAnimationFrame(fn), cancelFrame = id => globalThis.cancelAnimationFrame(id),
    later = (fn, ms) => globalThis.setTimeout(fn, ms), cancel = id => globalThis.clearTimeout(id), now = () => performance.now()}) {
    Object.assign(this, {current, emit, locate, extent, changed, pan, pinch, frame, cancelFrame, later, cancel, now});
    this.mode = "trackpad";
    this.cursor = {x: .5, y: .5};
    this.points = new Map();
    this.reset(false);
  }
  reset(release = true) {
    this.cancel(this.holdTimer);
    this.cancelFrame(this.multiFrame); this.multiFrame = 0;
    if (release && this.dragSession) this.emit(this.dragSession, {type: "button", button: 0, pressed: false, ...this.cursor});
    this.holdTimer = null;
    this.dragSession = null;
    this.sticky = this.held = false;
    this.points.clear();
    this.session = null;
    this.multi = this.moved = this.suppressed = this.longPressed = false;
    this.dual = this.initialDual = this.action = null;
    this.wheel = {x: 0, y: 0};
    this.changed?.();
  }
  setMode(mode) { this.reset(); this.mode = mode === "direct" ? "direct" : "trackpad"; }
  click(button = 0, session = this.current()) {
    if (!session) return;
    this.emit(session, {type: "move", ...this.cursor});
    this.emit(session, {type: "button", button, pressed: true, ...this.cursor});
    this.emit(session, {type: "button", button, pressed: false, ...this.cursor});
  }
  toggleDrag() {
    const session = this.current();
    if (!session) return;
    if (this.held) {
      this.emit(this.dragSession, {type: "button", button: 0, pressed: false, ...this.cursor});
      this.held = this.sticky = false;
      this.dragSession = null;
    } else {
      this.emit(session, {type: "move", ...this.cursor});
      this.emit(session, {type: "button", button: 0, pressed: true, ...this.cursor});
      this.dragSession = session;
      this.held = this.sticky = true;
    }
    this.changed?.();
  }
  down(event) {
    const session = this.current();
    if (!session) return false;
    const position = this.locate(event);
    if (this.mode === "direct" && !position && !this.points.size) return false;
    if (!this.points.size) {
      this.session = session;
      this.started = this.now();
      this.multi = this.moved = this.suppressed = this.longPressed = false;
      this.consumed = this.held;
      this.dual = this.initialDual = this.action = null;
      this.wheel = {x:0,y:0};
      if (this.mode === "direct") this.cursor = position;
    } else if (this.session !== session) { this.reset(); return false; }
    this.points.set(event.pointerId, {x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY});
    this.cancel(this.holdTimer);
    if (this.points.size === 1 && !this.held) {
      this.holdTimer = this.later(() => {
        if (this.points.size !== 1 || this.moved || this.current() !== this.session) return;
        this.click(2, session);
        this.longPressed = this.consumed = true;
        this.changed?.();
      }, 500);
    } else if (this.points.size >= 2) {
      if (this.held) {
        this.emit(this.dragSession, {type: "button", button: 0, pressed: false, ...this.cursor});
        this.dragSession = null;
        this.held = this.sticky = false;
      }
      this.multi = true;
      this.suppressed ||= this.points.size > 2;
      this.dual = this.initialDual = this.measureDual(); this.action = null;
      if (this.mode === 'direct') {
        const center = this.dual.center;
        this.cursor = this.locate({clientX:center.x,clientY:center.y},true) || this.cursor;
      }
    }
    this.changed?.();
    return true;
  }
  center() {
    const points = [...this.points.values()];
    return {x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
      y: points.reduce((sum, p) => sum + p.y, 0) / points.length};
  }
  measureDual() {
    const [a,b] = [...this.points.values()];
    return {center:this.center(),span:Math.hypot(a.x-b.x,a.y-b.y)};
  }
  flushMulti() {
    this.cancelFrame(this.multiFrame); this.multiFrame = 0;
    if (this.points.size !== 2 || this.suppressed || !this.dual || this.current() !== this.session) return;
    const next = this.measureDual(), previous = this.dual;
    const pinch = Math.abs(next.span - this.initialDual.span) >= Math.max(14, this.initialDual.span * .12);
    let from = previous;
    if (pinch && this.action !== 'zoom') {
      if (!this.action) from = this.initialDual;
      this.action = 'zoom'; this.consumed = true;
    } else if (!this.action && Math.hypot(next.center.x-this.initialDual.center.x,next.center.y-this.initialDual.center.y) >= 6) {
      this.action = this.mode === 'direct' ? 'pan' : 'scroll';
      from = this.initialDual; this.consumed = true;
    }
    if (this.action === 'zoom') this.pinch(next.span / Math.max(1,from.span),from.center,next.center);
    else if (this.action === 'pan') this.pan(next.center.x-from.center.x,next.center.y-from.center.y);
    else if (this.action === 'scroll') this.scroll(next.center.x-from.center.x,next.center.y-from.center.y);
    this.dual = next; this.changed?.();
  }
  scroll(dx, dy) {
    this.wheel.x += -dx*3; this.wheel.y += dy*3;
    const x = Math.trunc(this.wheel.x), y = Math.trunc(this.wheel.y);
    this.wheel.x -= x; this.wheel.y -= y;
    if (x || y) this.emit(this.session,{type:'wheel',dx:Math.max(-1200,Math.min(1200,x)),dy:Math.max(-1200,Math.min(1200,y)),...this.cursor});
  }
  move(event) {
    const point = this.points.get(event.pointerId);
    if (!point) return;
    if (this.current() !== this.session) { this.reset(false); return; }
    const dx = event.clientX - point.x, dy = event.clientY - point.y;
    point.x = event.clientX; point.y = event.clientY;
    if (Math.hypot(point.x - point.startX, point.y - point.startY) > 8) {
      this.moved = true;
      this.cancel(this.holdTimer);
    }
    if (this.suppressed) return;
    if (this.multi) {
      if (this.points.size !== 2) return;
      this.multiFrame ||= this.frame(() => this.flushMulti());
    } else {
      if (this.longPressed) return;
      if (this.mode === 'direct' && !this.held) {
        if (!this.moved) return;
        // Keep scrolling over the initially touched remote target, not wherever
        // the swiping finger ends. No click is sent while deciding tap/scroll.
        const first = this.action !== 'scroll';
        this.action = 'scroll'; this.consumed = true;
        this.scroll(first ? point.x-point.startX : dx,first ? point.y-point.startY : dy);
      } else {
        if (this.mode === 'direct') this.cursor = this.locate(event,true) || this.cursor;
        else {
          const box = this.extent();
          this.cursor = {x: Math.max(0, Math.min(1, this.cursor.x + dx / Math.max(1, box.width))),
            y: Math.max(0, Math.min(1, this.cursor.y + dy / Math.max(1, box.height)))};
        }
        this.emit(this.session, {type: 'move', ...this.cursor});
      }
    }
    this.changed?.();
  }
  up(event) {
    if (!this.points.has(event.pointerId)) return;
    // Include the final position even when the browser omitted a last move.
    this.move(event);
    if (this.multi) this.flushMulti();
    this.cancel(this.holdTimer);
    this.points.delete(event.pointerId);
    if (this.points.size) return;
    const session = this.session;
    if (this.current() === session) {
      if (this.held && !this.sticky) {
        this.emit(session, {type: "button", button: 0, pressed: false, ...this.cursor});
        this.dragSession = null; this.held = false;
      } else if (!this.consumed && !this.moved && !this.suppressed && this.now() - this.started < 500) {
        this.click(this.multi ? 2 : 0, session);
      }
    }
    this.session = null;
    this.changed?.();
  }
}
// End touch gesture state machine.

class MobileControls {
  constructor() {
    this.toolbar = document.querySelector('#mobile-toolbar');
    this.panel = document.querySelector('#mobile-keyboard');
    this.field = document.querySelector('#mobile-input-proxy');
    this.textStatus = document.querySelector('#mobile-text-status');
    this.cursor = document.querySelector('#touch-cursor');
    this.enabled = document.querySelector('#touch-controls-enabled');
    this.enabled.checked = !!globalThis.matchMedia?.('(pointer: coarse)')?.matches;
    this.modifiers = new Set();
    this.viewport = new MobileViewport(() => this.renderView());
    this.keyboard = new DirectKeyboard({field:this.field,current:inputSession,
      emit:(session,message) => inputSession() === session && send(session,message),
      status:(message,error) => this.typingStatus(message,error),changed:() => this.paint()});
    this.gestures = new TouchController({current:() => {
      const session = inputSession(); return session?.permissions?.mouse !== false ? session : null;
    },emit:(session,message) => this.emit(session,message),locate:point,extent:() => this.displayRect(),
      changed:() => this.paint(),
      pan:(dx,dy) => this.viewport.pan(dx,dy),pinch:(factor,previous,next) => {
        const box = document.querySelector('.screen').getBoundingClientRect();
        this.viewport.pinch(factor,{x:previous.x-box.left,y:previous.y-box.top},{x:next.x-box.left,y:next.y-box.top});
      }});
    this.enabled.addEventListener('change',() => { stopCapture(active); desktopControls(active); });
    document.querySelector('#touch-mode').addEventListener('change',event => this.gestures.setMode(event.target.value));
    document.querySelector('#touch-drag').addEventListener('click',() => this.gestures.toggleDrag());
    document.querySelector('#mobile-keyboard-toggle').addEventListener('click',() => this.showNativeKeyboard());
    document.querySelector('#mobile-keys-toggle').addEventListener('click',() => this.showKeys(this.panel.hidden));
    document.querySelector('#mobile-keyboard-close').addEventListener('click',() => this.showKeys(false));
    document.querySelector('#mobile-zoom-reset').addEventListener('click',() => { this.gestures.reset(); this.viewport.reset(); });
    for (const button of document.querySelectorAll('[data-mobile-key]')) button.addEventListener('click',() => this.key(button.dataset.mobileKey));
    for (const button of document.querySelectorAll('[data-mobile-mod]')) button.addEventListener('click',() => {
      const key = button.dataset.mobileMod;
      this.modifiers.has(key) ? this.modifiers.delete(key) : this.modifiers.add(key); this.paint();
    });
    for (const button of document.querySelectorAll('#mobile-toolbar button, #mobile-keyboard button, #mobile-zoom-reset'))
      button.addEventListener('pointerdown',event => event.preventDefault());
    video.addEventListener('pointerdown',event => {
      if (event.pointerType !== 'touch' || !this.enabled.checked) return;
      if (this.gestures.down(event)) {
        event.preventDefault();
        if (!this.keyboard.active) video.focus({preventScroll:true});
        video.setPointerCapture(event.pointerId);
      }
    });
    video.addEventListener('pointermove',event => { if (event.pointerType === 'touch') this.gestures.move(event); });
    video.addEventListener('pointerup',event => { if (event.pointerType === 'touch') this.gestures.up(event); });
    video.addEventListener('lostpointercapture',event => {
      if (event.pointerType === 'touch' && this.gestures.points.has(event.pointerId)) stopCapture(active);
    });
    window.addEventListener('resize',() => { if (this.enabled.checked) this.gestures.reset(); this.layout(); });
    globalThis.visualViewport?.addEventListener('resize',() => this.layout());
    globalThis.visualViewport?.addEventListener('scroll',() => this.layout());
    video.addEventListener('resize',() => this.layout());
    this.observer = new ResizeObserver(() => this.layout());
    this.observer.observe(this.toolbar); this.observer.observe(this.panel);
    this.layout();
  }
  displayRect() {
    const box = video.getBoundingClientRect();
    const scale = Math.min(box.width/(video.videoWidth||1),box.height/(video.videoHeight||1));
    const width = video.videoWidth*scale,height = video.videoHeight*scale;
    return {width,height,left:box.left+(box.width-width)/2,top:box.top+(box.height-height)/2};
  }
  emit(session,message) {
    if (inputSession() !== session || session.permissions?.mouse === false) return;
    if (message.type === 'button') {
      this.flush();
      if (message.pressed && this.keyboard.active) this.keyboard.resetContext();
      message.pressed ? session.buttons.add(message.button) : session.buttons.delete(message.button);
      send(session,message); return;
    }
    if (message.type === 'move') {
      if (this.gestures.mode === 'trackpad') this.viewport.reveal(message);
      this.motion = {session,message};
    } else if (message.type === 'wheel') {
      this.scroll ||= {session,message:{...message,dx:0,dy:0}};
      this.scroll.message.dx = Math.max(-1200,Math.min(1200,this.scroll.message.dx+message.dx));
      this.scroll.message.dy = Math.max(-1200,Math.min(1200,this.scroll.message.dy+message.dy));
    }
    this.frame ||= requestAnimationFrame(() => this.flush());
  }
  flush() {
    cancelAnimationFrame(this.frame); this.frame = 0;
    for (const pending of [this.motion,this.scroll])
      if (pending && inputSession() === pending.session && pending.session.channel.bufferedAmount < 16384) send(pending.session,pending.message);
    this.motion = this.scroll = null;
  }
  release() {
    cancelAnimationFrame(this.frame); this.frame = 0; this.motion = this.scroll = null;
    this.gestures.reset(false); this.keyboard.stop(); this.modifiers.clear(); this.paint();
  }
  sessionEnded(session) { if (this.keyboard.session === session) this.keyboard.stop(true); }
  refresh(session,connected,available) {
    const visible = !!connected && this.enabled.checked;
    this.toolbar.hidden = !visible; document.body.classList.toggle('mobile-session',visible);
    if (!visible) {
      this.panel.hidden = true; document.querySelector('#mobile-keys-toggle').setAttribute('aria-expanded','false');
      if (this.gestures.dragSession) releaseInput(this.gestures.dragSession); else this.release();
      this.viewport.reset();
    }
    const mouse = visible && available && session?.permissions?.mouse !== false;
    if (!mouse && this.gestures.dragSession) releaseInput(this.gestures.dragSession);
    for (const id of ['touch-mode','touch-drag']) document.querySelector(`#${id}`).disabled = !mouse;
    const keyboard = visible && available && session?.permissions?.keyboard !== false;
    for (const button of document.querySelectorAll('[data-mobile-key], [data-mobile-mod], #mobile-keys-toggle')) button.disabled = !keyboard;
    const native = keyboard && session?.features?.directText;
    document.querySelector('#mobile-keyboard-toggle').disabled = !native;
    document.querySelector('#mobile-keyboard-toggle').title = native ? 'Type into the focused remote application' : 'Update the host to enable native direct typing';
    this.field.disabled = !native;
    if (!native) this.keyboard.stop(true);
    this.layout();
  }
  layout() {
    const viewport = globalThis.visualViewport;
    if (!viewport || viewport.scale === 1) {
      workspace.style.setProperty('--viewport-height',`${viewport?.height || window.innerHeight}px`);
      workspace.style.setProperty('--viewport-top',`${viewport?.offsetTop || 0}px`);
    }
    const bar = this.toolbar.hidden ? 0 : this.toolbar.getBoundingClientRect().height;
    workspace.style.setProperty('--mobile-bar-height',`${bar}px`);
    workspace.style.setProperty('--mobile-reserved',`${bar+(this.panel.hidden?0:this.panel.getBoundingClientRect().height)}px`);
    const screen = document.querySelector('.screen');
    const scale = getComputedStyle(video).objectFit === 'none' ? 1 : Math.min(video.clientWidth/(video.videoWidth||1),video.clientHeight/(video.videoHeight||1));
    const width = Math.max(1,video.videoWidth*scale),height = Math.max(1,video.videoHeight*scale);
    this.viewport.update({width:screen.clientWidth,height:screen.clientHeight,
      left:video.offsetLeft+(video.clientWidth-width)/2,top:video.offsetTop+(video.clientHeight-height)/2,
      contentWidth:width,contentHeight:height});
  }
  renderView() {
    if (!this.viewport) return;
    if (this.toolbar.hidden) video.style.removeProperty('transform');
    else video.style.transform = `translate(${this.viewport.x}px, ${this.viewport.y}px) scale(${this.viewport.zoom})`;
    const reset = document.querySelector('#mobile-zoom-reset');
    reset.hidden = this.toolbar.hidden || this.viewport.zoom <= 1.001;
    reset.textContent = `Reset zoom · ${Math.round(this.viewport.zoom*100)}%`;
    this.paint();
  }
  paint() {
    if (!this.gestures) return;
    document.querySelector('#touch-drag').setAttribute('aria-pressed',String(this.gestures.held));
    document.querySelector('#touch-drag').textContent = this.gestures.held ? 'Release drag' : 'Drag';
    document.querySelector('#mobile-keyboard-toggle').setAttribute('aria-pressed',String(this.keyboard.active));
    document.querySelector('#mobile-keyboard-toggle').textContent = this.keyboard.active ? 'Typing' : 'Keyboard';
    for (const button of document.querySelectorAll('[data-mobile-mod]')) button.setAttribute('aria-pressed',String(this.modifiers.has(button.dataset.mobileMod)));
    this.cursor.hidden = this.toolbar.hidden || !inputSession() || inputSession()?.permissions?.mouse === false || this.gestures.mode !== 'trackpad';
    if (!this.cursor.hidden) {
      const box = this.displayRect(),outer = workspace.getBoundingClientRect();
      this.cursor.style.left = `${box.left-outer.left+box.width*this.gestures.cursor.x}px`;
      this.cursor.style.top = `${box.top-outer.top+box.height*this.gestures.cursor.y}px`;
    }
  }
  showNativeKeyboard() {
    if (this.keyboard.active) { this.keyboard.stop(); return; }
    stopCapture(active); setMenu(false,false); this.keyboard.start();
  }
  showKeys(open) {
    this.gestures.reset(); setMenu(false,false); this.panel.hidden = !open;
    document.querySelector('#mobile-keys-toggle').setAttribute('aria-expanded',String(open));
    if (!open) { this.modifiers.clear(); this.paint(); }
    this.layout();
    if (this.keyboard.active) this.field.focus({preventScroll:true});
  }
  key(code) {
    const session = inputSession();
    if (!session || session.permissions?.keyboard === false) return;
    const modifiers = [...this.modifiers];
    if (session.features?.directText) {
      if (this.keyboard.session !== session) { this.keyboard.cancelPending(); this.keyboard.session = session; }
      this.keyboard.key(code,modifiers);
    } else {
      const keys = [...modifiers,code];
      for (const key of keys) send(session,{type:'key',code:key,pressed:true});
      for (const key of keys.reverse()) send(session,{type:'key',code:key,pressed:false});
    }
    this.modifiers.clear(); this.paint();
  }
  typingStatus(message,error = false) {
    this.textStatus.textContent = message;
    if (error && active?.authorized) {
      show(message,'error');
      setTimeout(() => { if (active?.authorized && status.textContent === message && inputSession()) showDesktop(active); },5000);
    }
  }
}
mobileUI = new MobileControls();
desktopControls(active);

serverField.addEventListener('input', hideConnectionHelp);
document.querySelector('#connection-help-dismiss')?.addEventListener('click', hideConnectionHelp);
