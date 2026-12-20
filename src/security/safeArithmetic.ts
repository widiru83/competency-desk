/**
 * Safe deterministic arithmetic expression evaluator (Shunting-yard + RPN).
 * Zero eval(), zero Function() constructor, safe for untrusted numeric expressions.
 */

type Token =
  | { type: 'num'; value: number }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' };

const PRECEDENCE: Record<string, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  '^': 3,
};

export function evaluateArithmeticExpression(expr: string): number {
  const cleaned = expr.replace(/\s+/g, '');
  if (!cleaned || cleaned.length > 120) {
    throw new Error('Invalid expression length');
  }
  if (!/^[0-9.+\-*/^()]+$/.test(cleaned)) {
    throw new Error('Unsupported characters in expression');
  }

  const tokens: Token[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i]!;
    const prev = tokens[tokens.length - 1];
    const isUnaryMinus =
      ch === '-' &&
      (tokens.length === 0 || prev?.type === 'op' || prev?.type === 'lparen');

    if ((ch >= '0' && ch <= '9') || ch === '.' || isUnaryMinus) {
      let numStr = ch;
      i++;
      while (i < cleaned.length && ((cleaned[i]! >= '0' && cleaned[i]! <= '9') || cleaned[i] === '.')) {
        numStr += cleaned[i];
        i++;
      }
      const value = Number(numStr);
      if (!Number.isFinite(value)) {
        throw new Error('Invalid number');
      }
      tokens.push({ type: 'num', value });
      continue;
    }

    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i++;
      continue;
    }
    throw new Error(`Unexpected token: ${ch}`);
  }

  const output: Token[] = [];
  const ops: Token[] = [];

  for (const tok of tokens) {
    if (tok.type === 'num') {
      output.push(tok);
    } else if (tok.type === 'op') {
      while (ops.length > 0) {
        const top = ops[ops.length - 1]!;
        if (
          top.type === 'op' &&
          ((tok.value !== '^' && PRECEDENCE[top.value]! >= PRECEDENCE[tok.value]!) ||
            (tok.value === '^' && PRECEDENCE[top.value]! > PRECEDENCE[tok.value]!))
        ) {
          output.push(ops.pop()!);
        } else {
          break;
        }
      }
      ops.push(tok);
    } else if (tok.type === 'lparen') {
      ops.push(tok);
    } else if (tok.type === 'rparen') {
      let found = false;
      while (ops.length > 0) {
        const top = ops.pop()!;
        if (top.type === 'lparen') {
          found = true;
          break;
        }
        output.push(top);
      }
      if (!found) throw new Error('Mismatched parentheses');
    }
  }

  while (ops.length > 0) {
    const top = ops.pop()!;
    if (top.type === 'lparen' || top.type === 'rparen') {
      throw new Error('Mismatched parentheses');
    }
    output.push(top);
  }

  const stack: number[] = [];
  for (const tok of output) {
    if (tok.type === 'num') {
      stack.push(tok.value);
    } else if (tok.type === 'op') {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) {
        throw new Error('Malformed expression');
      }
      let res = 0;
      switch (tok.value) {
        case '+':
          res = a + b;
          break;
        case '-':
          res = a - b;
          break;
        case '*':
          res = a * b;
          break;
        case '/':
          if (b === 0) throw new Error('Division by zero');
          res = a / b;
          break;
        case '^':
          res = Math.pow(a, b);
          break;
      }
      if (!Number.isFinite(res)) throw new Error('Non-finite result');
      stack.push(res);
    }
  }

  if (stack.length !== 1) throw new Error('Invalid expression');
  return stack[0]!;
}
