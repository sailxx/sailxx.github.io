'use client';

import { CornerDownLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { BrowserShell } from '@/lib/browser-shell';

const filesKey = 'sailxx.terminal.files.v1';
const historyKey = 'sailxx.terminal.history.v1';
const historyLimit = 100;
const commandLimit = 4096;
const shortcuts = [
  { command: 'help', label: 'Help' },
  { command: 'ls ~/projects', label: 'List projects' },
  { command: 'neofetch', label: 'System info' },
];

type Session = { shell: BrowserShell; history: string[] };
type Line = { id: number; directory: string; input: string; output: string; error?: boolean };

function load(storage: 'localStorage' | 'sessionStorage', key: string): unknown {
  try {
    return JSON.parse(window[storage].getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

function persist(storage: 'localStorage' | 'sessionStorage', key: string, value: unknown) {
  try {
    window[storage].setItem(key, JSON.stringify(value));
  } catch {
    // The terminal remains usable when browser storage is unavailable.
  }
}

export function Terminal() {
  const router = useRouter();
  const session = useRef<Session | null>(null);
  const position = useRef<number | null>(null);
  const draft = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const counter = useRef(0);
  const [line, setLine] = useState('');
  const [completion, setCompletion] = useState<string>();
  const [directory, setDirectory] = useState('~');
  const [output, setOutput] = useState<Line[]>([]);

  function getSession() {
    if (!session.current) {
      const history = load('sessionStorage', historyKey);
      session.current = {
        shell: new BrowserShell(load('localStorage', filesKey)),
        history: Array.isArray(history) ? history.filter((entry): entry is string => typeof entry === 'string' && entry.length <= commandLimit).slice(-historyLimit) : [],
      };
    }
    return session.current;
  }

  useEffect(() => {
    const log = outputRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [output]);

  function edit(value: string) {
    setLine(value);
    setCompletion(getSession().shell.complete(value));
  }

  function run(command: string) {
    const current = getSession();
    current.history = [...current.history, command].slice(-historyLimit);
    const previousDirectory = current.shell.directory;
    const result = current.shell.run(command, current.history);
    persist('sessionStorage', historyKey, current.history);
    if (result.changed) persist('localStorage', filesKey, current.shell.save());
    if (result.matrixPlaying !== undefined) window.dispatchEvent(new CustomEvent('matrix:playback', { detail: result.matrixPlaying }));

    const entry = { id: ++counter.current, directory: previousDirectory, input: command, output: result.output, error: result.error };
    setOutput(lines => result.clear ? [] : [...lines.slice(-59), entry]);
    setDirectory(current.shell.directory);
    setLine('');
    setCompletion(undefined);
    position.current = null;
    draft.current = '';

    if (result.href) router.push(result.href);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = line.trim();
    if (!command) return;
    run(command);
    inputRef.current?.focus({ preventScroll: true });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      setOutput([]);
      return;
    }
    if (event.key === 'Tab' && !event.shiftKey && event.currentTarget.selectionStart === line.length) {
      if (completion) {
        event.preventDefault();
        edit(completion);
      }
      return;
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    const { history } = getSession();
    if (!history.length) return;
    event.preventDefault();

    if (position.current === null) draft.current = line;
    const step = event.key === 'ArrowUp' ? -1 : 1;
    const next = Math.max(0, Math.min(history.length, (position.current ?? history.length) + step));
    position.current = next;
    edit(history[next] ?? draft.current);
  }

  return (
    <div className="interactive-terminal">
      <div
        ref={outputRef}
        className="terminal-output"
        role="log"
        aria-label="Terminal output"
        aria-relevant="additions"
        tabIndex={output.length ? 0 : undefined}
      >
        {output.map(entry => (
          <div className="terminal-entry" key={entry.id}>
            <p><span className="prompt-path">{entry.directory} $</span> {entry.input}</p>
            {entry.output && <pre className={entry.error ? 'terminal-error' : undefined}>{entry.output}</pre>}
          </div>
        ))}
      </div>
      <form className="terminal-form" onSubmit={submit}>
        <span className="prompt-path" aria-hidden="true" title={directory}>{directory} $</span>
        <input
          ref={inputRef}
          aria-label="Terminal command"
          aria-describedby="terminal-keys"
          value={line}
          onChange={event => {
            position.current = null;
            edit(event.target.value);
          }}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="none"
          enterKeyHint="go"
          maxLength={commandLimit}
          placeholder="Enter a command"
        />
        <button type="submit" className="terminal-submit" aria-label="Run command"><CornerDownLeft size={17} aria-hidden="true" /></button>
      </form>
      <p className="sr-only" id="terminal-keys">Press Enter to run a command, Tab to complete it, and Up or Down to browse history.</p>
      <div className="terminal-assist">
        {completion ? <button className="terminal-completion" type="button" aria-label={`Complete to ${completion.trim()}`} onClick={() => {
          edit(completion);
          inputRef.current?.focus({ preventScroll: true });
        }}>
          <code>{completion.trim()}</code><kbd aria-hidden="true">Tab</kbd>
        </button> : <div className="terminal-shortcuts" role="group" aria-label="Example commands">
          {shortcuts.map(({ command, label }) => <button key={command} type="button" title={command} onClick={() => run(command)}>{label}</button>)}
        </div>}
      </div>
    </div>
  );
}
