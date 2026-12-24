(comment) @comment

(variable_reference) @variable
(escape_sequence) @string.escape
(number) @number
(boolean) @boolean
(string) @string
(string_content) @string
(bare_text) @string
(type) @type

(define_marker) @constant.builtin
(use_marker) @keyword

(command
  name: (identifier) @variable)

((command
  base: (define_marker)
  function: (identifier) @type.builtin))

((command
  base: (use_marker)
  function: (identifier) @keyword))

[
  ":"
  "|"
  ";"
] @punctuation.delimiter

[
  "("
  ")"
] @punctuation.bracket

[
  "+"
  "-"
  "*"
  "/"
  ">"
  "<"
  "=="
  "!="
] @operator

((command
  name: (identifier) @constant.builtin)
  (#eq? @constant.builtin "__"))
