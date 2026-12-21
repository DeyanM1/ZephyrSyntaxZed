(comment) @comment

(variable_reference) @function
(escape_sequence) @string.escape
(number) @number

(define_marker) @constant.builtin
(use_marker) @string

((command
  base: (define_marker)
  function: (identifier) @type.builtin))

((command
  base: (use_marker)
  function: (identifier) @keyword))

(argument
  (bare_text) @number)

(argument
  (identifier) @number)

(argument
  (type) @number)

(argument
  (boolean) @number)

(argument
  (string
    (string_content) @number))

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

(command
  name: (identifier) @variable)
