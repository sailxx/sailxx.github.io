import { projects, setup, site } from '../content/site';

const home = '/home/vlad';
const sandbox = home + '/sandbox';
const projectDirectory = home + '/projects';
const maxEntries = 250;
const maxFileLength = 8192;
const maxContents = 80_000;
const commands = {
  help: 'help [command]                 Show available commands.',
  ls: 'ls [-al] [path]               List files and directories.',
  pwd: 'pwd                            Print the current directory.',
  cd: 'cd [directory]                 Change directory.',
  cat: 'cat file...                    Read files.',
  echo: 'echo text [> or >> file]       Print, write, or append text.',
  mkdir: 'mkdir [-p] directory...        Create directories in ~/sandbox.',
  touch: 'touch file...                  Create empty files in ~/sandbox.',
  cp: 'cp source destination          Copy a file into ~/sandbox.',
  mv: 'mv source destination          Move a file within ~/sandbox.',
  rm: 'rm [-r] path...                Remove files or directories in ~/sandbox.',
  grep: 'grep [-i] text [file...]       Find text in files or piped output.',
  wc: 'wc [-lwc] [file...]            Count lines, words, or bytes.',
  head: 'head [-n count] [file...]     Print the first lines.',
  tail: 'tail [-n count] [file...]     Print the last lines.',
  whoami: 'whoami                        Print the portfolio username.',
  neofetch: 'neofetch                      Show Vlad’s operating systems and editors.',
  matrix: 'matrix <pause|play>            Pause or resume the background animation.',
  history: 'history                       List your recent commands.',
  clear: 'clear                         Clear terminal output.',
  open: 'open <project|projects|github|about|setup|music|contact>  Open a portfolio page.',
} as const;
const pages: Record<string, string> = { home: '/', projects: '/projects', work: '/#work', github: '/#github', about: '/#about', setup: '/#setup', music: '/#music', contact: '/#contact' };

type Entry = string | null;
export type ShellResult = { output: string; clear?: boolean; href?: string; changed?: boolean; error?: boolean; matrixPlaying?: boolean };
type Token = { value: string; kind: 'word' | 'pipe' | 'write' | 'append' };

function resolvePath(cwd: string, value: string) {
  const path = value === '~' || value.startsWith('~/')
    ? home + value.slice(1)
    : value.startsWith('/') ? value : cwd + '/' + value;
  const parts: string[] = [];
  for (const part of path.split('/')) {
    if (part === '..') parts.pop();
    else if (part && part !== '.') parts.push(part);
  }
  return '/' + parts.join('/');
}

function parentOf(path: string) {
  return path.slice(0, path.lastIndexOf('/')) || '/';
}

function nameOf(path: string) {
  return path.slice(path.lastIndexOf('/') + 1);
}

function isWritable(path: string) {
  return path.startsWith(sandbox + '/');
}

function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  let end = 0;
  const pattern = /(?:'[^']*'|"(?:\\.|[^"\\])*"|\\.|[^\s"'\\|>])+|>>?|\|/g;
  for (const match of line.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (line.slice(end, index).trim()) throw new Error('Unclosed quote or escape.');
    const [raw] = match;
    end = index + raw.length;
    if (raw === '|') tokens.push({ value: raw, kind: 'pipe' });
    else if (raw === '>') tokens.push({ value: raw, kind: 'write' });
    else if (raw === '>>') tokens.push({ value: raw, kind: 'append' });
    else tokens.push({
      value: raw.replace(/'([^']*)'|"((?:\\.|[^"\\])*)"|\\(.)/g, (_, single, double, escaped) =>
        single ?? double?.replace(/\\(.)/g, '$1') ?? escaped,
      ),
      kind: 'word',
    });
  }
  if (line.slice(end).trim()) throw new Error('Unclosed quote or escape.');
  return tokens;
}

export class BrowserShell {
  private entries = new Map<string, Entry>([
    ['/', null],
    ['/home', null],
    [home, null],
    [projectDirectory, null],
    [sandbox, null],
    [home + '/README.md', 'Welcome to the sailxx terminal.\n\nBrowse the portfolio in ~/projects.\nYour own files live in ~/sandbox and are stored in this browser.\nTry: ls projects, cat about.txt, open okto.'],
    [home + '/about.txt', site.bio + '\n\nTools: ' + site.skills.join(', ')],
    [home + '/setup.txt', [
      ...setup.map(({ label, values }) => `${label}: ${values.join(', ')}`),
      `Languages: ${site.languages.join(', ')}`,
      `Interests: ${site.interests.join(', ')}`,
    ].join('\n')],
    [home + '/contact.txt', site.social.map(({ label, url }) => label + ': ' + url).join('\n')],
  ]);
  private cwd = home;

  constructor(saved: unknown) {
    for (const project of projects) {
      const path = projectDirectory + '/' + project.slug;
      this.entries.set(path, null);
      this.entries.set(path + '/README.md', [
        '# ' + project.title,
        project.description,
        project.notes,
        'Platforms / tools: ' + project.tags.join(', '),
        'GitHub: ' + project.repository,
        project.url && 'Website: ' + project.url,
      ].filter(Boolean).join('\n\n'));
    }

    if (!Array.isArray(saved)) return;
    let size = 0;
    for (const item of saved.slice(0, maxEntries)) {
      if (!Array.isArray(item)) continue;
      const [path, content] = item;
      if (typeof path !== 'string' || path.length > 200 || !isWritable(path) || path !== resolvePath(home, path)) continue;
      if (content !== null && (typeof content !== 'string' || content.length > maxFileLength)) continue;
      if (this.entries.get(parentOf(path)) !== null) continue;
      size += content?.length ?? 0;
      if (size > maxContents) break;
      this.entries.set(path, content);
    }
  }

  get directory() {
    return this.cwd === home || this.cwd.startsWith(home + '/') ? '~' + this.cwd.slice(home.length) : this.cwd;
  }

  save() {
    return [...this.entries].filter(([path]) => isWritable(path)).sort(([a], [b]) => a.length - b.length);
  }

  complete(line: string) {
    if (!line.trim() || /["'\\]/.test(line)) return;
    const token = line.match(/[^\s|>]*$/)?.[0] ?? '';
    const prefix = line.slice(0, line.length - token.length);
    let matches: string[];
    if (!prefix.trim() || /\|\s*$/.test(prefix)) {
      matches = Object.keys(commands).filter(command => command.startsWith(token));
    } else if (line.trimStart().startsWith('open ')) {
      matches = [...Object.keys(pages), ...projects.map(project => project.slug)].filter(path => path.startsWith(token));
    } else {
      const slash = token.lastIndexOf('/');
      const base = slash < 0 ? '' : token.slice(0, slash + 1);
      const query = token.slice(slash + 1);
      const dir = resolvePath(this.cwd, base || '.');
      matches = this.children(dir)
        .filter(path => nameOf(path).startsWith(query) && !/\s/.test(nameOf(path)))
        .map(path => base + nameOf(path) + (this.entries.get(path) === null ? '/' : ''));
    }
    if (!matches.length) return;
    let common = matches[0];
    for (const match of matches.slice(1)) {
      while (!match.startsWith(common)) common = common.slice(0, -1);
    }
    if (matches.length === 1 && !common.endsWith('/')) common += ' ';
    return common !== token && common.startsWith(token) ? prefix + common : undefined;
  }

  run(line: string, history: string[]): ShellResult {
    const before = new Map(this.entries);
    const previousDirectory = this.cwd;
    try {
      const tokens = tokenize(line);
      const redirectAt = tokens.findIndex(token => token.kind === 'write' || token.kind === 'append');
      const redirect = redirectAt < 0 ? undefined : tokens.splice(redirectAt);
      if (redirect && (redirect.length !== 2 || redirect[1].kind !== 'word')) throw new Error('Specify one file after > or >>.');

      const segments: string[][] = [[]];
      for (const token of tokens) {
        if (token.kind === 'pipe') segments.push([]);
        else segments.at(-1)?.push(token.value);
      }
      if (segments.some(segment => !segment.length)) throw new Error('Missing command.');
      const piped = segments.length > 1 || Boolean(redirect);
      let result: ShellResult = { output: '' };
      for (const [index, [command, ...args]] of segments.entries()) {
        result = this.execute(command, args, index ? result.output : undefined, history, piped);
      }
      if (redirect) {
        const path = this.path(redirect[1].value);
        const existing = redirect[0].kind === 'append' && this.entries.has(path) ? this.read(path) : '';
        const needsNewline = !result.output.endsWith('\n') && (result.output.length > 0 || segments.at(-1)?.[0] === 'echo');
        this.put(path, existing + result.output + (needsNewline ? '\n' : ''));
        return { output: '', changed: true };
      }
      return result;
    } catch (error) {
      this.entries = before;
      this.cwd = previousDirectory;
      return { output: error instanceof Error ? error.message : 'Command failed.', error: true };
    }
  }

  private path(value: string) {
    if (!value || /[\u0000-\u001f]/.test(value)) throw new Error('Enter a valid path.');
    const path = resolvePath(this.cwd, value);
    if (path.length > 200) throw new Error('Path is too long.');
    return path;
  }

  private children(dir: string) {
    return [...this.entries.keys()].filter(path => path !== dir && parentOf(path) === dir).sort();
  }

  private read(path: string) {
    const content = this.entries.get(path);
    if (content === null) throw new Error(path + ': is a directory.');
    if (content === undefined) throw new Error(path + ': file not found.');
    return content;
  }

  private put(path: string, content: Entry) {
    if (!isWritable(path)) throw new Error('This location is read-only. Write files in ~/sandbox.');
    if (this.entries.get(parentOf(path)) !== null) throw new Error(parentOf(path) + ': directory not found.');
    if (this.entries.has(path) && (this.entries.get(path) === null) !== (content === null)) throw new Error(path + ': file type conflicts.');
    if (content && content.length > maxFileLength) throw new Error('File exceeds the 8 KB text limit.');
    if (!this.entries.has(path) && this.save().length >= maxEntries) throw new Error('Sandbox file limit reached.');
    const currentSize = this.save().reduce((size, [entry, value]) => size + (entry === path ? 0 : value?.length ?? 0), 0);
    if (currentSize + (content?.length ?? 0) > maxContents) throw new Error('Sandbox is full.');
    this.entries.set(path, content);
  }

  private makeDirectory(path: string, recursive: boolean) {
    if (this.entries.get(path) === null) {
      if (recursive) return;
      throw new Error(path + ': already exists.');
    }
    if (recursive && !this.entries.has(parentOf(path))) this.makeDirectory(parentOf(path), true);
    this.put(path, null);
  }

  private list(args: string[]) {
    const options = args.filter(arg => arg.startsWith('-'));
    if (options.some(arg => !/^-[al]+$/.test(arg))) throw new Error('Usage: ls [-al] [path]');
    const detailed = options.some(arg => arg.includes('l'));
    const all = options.some(arg => arg.includes('a'));
    const paths = args.filter(arg => !arg.startsWith('-'));
    return (paths.length ? paths : ['.']).map(value => {
      const path = this.path(value);
      if (!this.entries.has(path)) throw new Error(path + ': not found.');
      const display = (entry: string) => {
        const content = this.entries.get(entry);
        const label = nameOf(entry) + (content === null ? '/' : '');
        return detailed ? (content === null ? 'dir       ' : 'file  ' + String(new TextEncoder().encode(content ?? '').length).padStart(4) + '  ') + label : label;
      };
      if (this.entries.get(path) !== null) return display(path);
      return [
        ...(all ? ['./', '../'] : []),
        ...this.children(path).filter(entry => all || !nameOf(entry).startsWith('.')).map(display),
      ].join('\n');
    }).join('\n');
  }

  private execute(command: string, args: string[], input: string | undefined, history: string[], piped: boolean): ShellResult {
    const output = (text: string): ShellResult => ({ output: text });
    const textFrom = (files: string[]) => files.length ? files.map(file => this.read(this.path(file))).join('\n') : input ?? '';
    const requireArgs = (count: number) => {
      if (args.length < count) throw new Error('Usage: ' + commands[command as keyof typeof commands].trim());
    };
    if (piped && ['cd', 'clear', 'open', 'mkdir', 'touch', 'cp', 'mv', 'rm', 'matrix'].includes(command)) {
      throw new Error(command + ': run this command on its own.');
    }

    switch (command) {
      case 'help': {
        const topic = args[0] && Object.hasOwn(commands, args[0]) ? commands[args[0] as keyof typeof commands] : undefined;
        return output(topic ?? ['PORTFOLIO TERMINAL', ...Object.values(commands), '', 'Use ↑ / ↓ for history, Tab to complete, and Ctrl+L to clear.', 'Example: echo "hello" > ~/sandbox/hello.txt'].join('\n'));
      }
      case 'pwd': return output(this.cwd);
      case 'whoami': return output(site.name.toLowerCase());
      case 'neofetch': return output([
        `  /\\   ${site.name.toLowerCase()}@${site.handle}`,
        ` /__\\  ${site.systems.join(' / ')}`,
        `  >_   ${site.editors.join(' · ')}`,
      ].join('\n'));
      case 'ls': return output(this.list(args));
      case 'cat':
        if (input === undefined) requireArgs(1);
        return output(textFrom(args));
      case 'echo': return output(args.join(' '));
      case 'history': return output(history.map((entry, index) => String(index + 1).padStart(3) + '  ' + entry).join('\n'));
      case 'clear': return { output: '', clear: true };
      case 'matrix': {
        const [action] = args;
        if (args.length !== 1 || (action !== 'play' && action !== 'pause')) throw new Error('Usage: matrix <pause|play>');
        return { output: action === 'play' ? 'Background animation playing.' : 'Background animation paused.', matrixPlaying: action === 'play' };
      }
      case 'cd': {
        const path = this.path(args[0] ?? '~');
        if (this.entries.get(path) !== null) throw new Error(path + ': directory not found.');
        this.cwd = path;
        return output('');
      }
      case 'open': {
        requireArgs(1);
        const destination = args[0].replace(/^\.\//, '');
        const slug = destination.replace(/\/$/, '').split('/').at(-1);
        const href = Object.hasOwn(pages, destination) ? pages[destination] : projects.some(project => project.slug === slug) ? '/projects/' + slug : undefined;
        if (!href) throw new Error('Page not found. Run ls ~/projects to see the project names.');
        return { output: 'Opening ' + href, href };
      }
      case 'mkdir': {
        const recursive = args[0] === '-p';
        if (recursive) args.shift();
        requireArgs(1);
        for (const value of args) this.makeDirectory(this.path(value), recursive);
        break;
      }
      case 'touch':
        requireArgs(1);
        for (const value of args) {
          const path = this.path(value);
          this.put(path, this.entries.has(path) ? this.read(path) : '');
        }
        break;
      case 'cp':
      case 'mv': {
        requireArgs(2);
        const from = this.path(args[0]);
        const target = this.path(args[1]);
        const to = this.entries.get(target) === null ? target + '/' + nameOf(from) : target;
        if (from === to) throw new Error('Source and destination are the same file.');
        if (command === 'mv' && !isWritable(from)) throw new Error('Only files inside ~/sandbox can be moved.');
        this.put(to, this.read(from));
        if (command === 'mv') this.entries.delete(from);
        break;
      }
      case 'rm': {
        const recursive = args[0] === '-r';
        if (recursive) args.shift();
        requireArgs(1);
        for (const value of args) {
          const path = this.path(value);
          if (!isWritable(path)) throw new Error('Only files inside ~/sandbox can be removed.');
          if (!this.entries.has(path)) throw new Error(path + ': not found.');
          if (this.cwd === path || this.cwd.startsWith(path + '/')) throw new Error('Leave this directory before removing it.');
          if (this.entries.get(path) === null && !recursive) throw new Error(path + ': is a directory. Use rm -r.');
          for (const entry of this.entries.keys()) {
            if (entry === path || entry.startsWith(path + '/')) this.entries.delete(entry);
          }
        }
        break;
      }
      case 'grep': {
        const insensitive = args[0] === '-i';
        if (insensitive) args.shift();
        requireArgs(1);
        const [needle, ...files] = args;
        const query = insensitive ? needle.toLowerCase() : needle;
        return output(textFrom(files).split('\n').filter(line => (insensitive ? line.toLowerCase() : line).includes(query)).join('\n'));
      }
      case 'head':
      case 'tail': {
        const option = args[0] === '-n' ? args.splice(0, 2)[1] ?? '' : '10';
        if (!/^\d+$/.test(option)) throw new Error('Supply a positive line count after -n.');
        const count = Number(option);
        const lines = textFrom(args).replace(/\n$/, '').split('\n');
        return output((command === 'head' ? lines.slice(0, count) : lines.slice(Math.max(0, lines.length - count))).join('\n'));
      }
      case 'wc': {
        const options = args[0]?.startsWith('-') ? args.shift()! : '-lwc';
        if (!/^-[lwc]+$/.test(options)) throw new Error('Usage: wc [-lwc] [file...]');
        const text = textFrom(args);
        const lines = text ? text.replace(/\n$/, '').split('\n').length : 0;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const bytes = new TextEncoder().encode(text).length;
        const counts = [['l', lines], ['w', words], ['c', bytes]] as const;
        return output(counts.filter(([flag]) => options.includes(flag)).map(([, value]) => value).join('  '));
      }
      default: throw new Error(command + ': command not found. Type help.');
    }
    return { output: '', changed: true };
  }
}
