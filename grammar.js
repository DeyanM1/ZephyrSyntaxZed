module.exports = grammar({
  name: "zephyr",

  extras: $ => [/[ \t\r\n]+/],

  rules: {
    source_file: $ => repeat(choice(
      $.command,
      $.comment,
    )),

    comment: $ => token(seq("§", /[^\n]*/)),

    command: $ => seq(
      field("name", $.identifier),
      field("base", choice(
        alias("#", $.define_marker),
        alias("?", $.use_marker),
      )),
      field("function", $.identifier),
      ":",
      optional(field("arguments", $.argument_list)),
      ";",
    ),

    argument_list: $ => seq(
      $.argument,
      repeat(seq("|", $.argument)),
    ),

    argument: $ => choice(
      $.string,
      $.boolean,
      $.number,
      $.variable_reference,
      $.expression,
      $.type,
      $.identifier,
      $.bare_text,
    ),

    string: $ => seq(
      alias('"', $.quote),
      optional($.string_content),
      alias('"', $.quote),
    ),

    string_content: $ => repeat1(choice(
      $.escape_sequence,
      /[^"\\\n]+/,
    )),

    escape_sequence: $ => token(seq("\\", /./)),

    boolean: $ => /~[01]/,

    number: $ => /-?(?:\d+(?:\.\d*)?|\.\d+)/,

    variable_reference: $ => seq(
      alias("'", $.quote),
      $.variable_reference_content,
      alias("'", $.quote),
    ),

    variable_reference_content: $ => repeat1(choice(
      $.variable_index,
      /[^'<>\n]+/,
    )),

    variable_index: $ => seq(
      "<",
      repeat1(choice(
        $.variable_reference,
        /[^'<>\n]+/,
      )),
      ">",
    ),

    expression: $ => seq(
      "(",
      repeat(choice(
        $.variable_reference,
        $.boolean,
        $.number,
        $.type,
        $.identifier,
        choice("+", "-", "*", "/", ">", "<", "==", "!=", " "),
      )),
      ")",
    ),

    type: $ => choice(
      "PT",
      "INT",
      "FLOAT",
      "BOOL",
      "CO",
      "MO",
      "LIST",
      "IF",
      "LOOP",
      "FUNC",
      "RNG",
      "FILE",
      "AO",
      "GPIO",
      "MATH",
      "ASCII",
      "PYTHON",
      "SYSTEM",
      "RES",
      "POS",
      "NEG",
    ),

    identifier: $ => /[A-Za-z_][A-Za-z0-9_]*/,

    bare_text: $ => /[^|;§\n"'()]+/,
  },
});
