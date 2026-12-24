# ZephyrSyntaxZed

Syntax highlighting for the Zephyr programming language (`.zph`) in [Zed](https://zed.dev/), powered by Tree-sitter.

## Features

- Highlights Zephyr commands, markers, comments, strings, escapes, variable references, expressions, and common types.
- Uses the active Zed theme for colors.
- Recognizes `.zph` files.

## Install for development

1. Clone this repository.
2. In Zed, run **zed: install dev extension** from the command palette.
3. Select the cloned repository directory.

Open a `.zph` file to check highlighting. The comment marker is `§`.

## Grammar development

Requirements: Node.js and npm.

```sh
npm ci
npx tree-sitter generate
npx tree-sitter test
```

After changing `grammar.js`, commit the generated `src/` files alongside it. Zed loads the grammar revision pinned in `extension.toml`; update that revision to the published commit containing the grammar change.

## License

This project is released under the [MIT License](LICENSE).
