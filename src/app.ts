import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

function parseOperand(value: unknown): number | null {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }

  const num = Number(value);

  return Number.isFinite(num) ? num : null;
}

// TODO: Implement the add endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <sum of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/add', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);

  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  res.status(200).json({ result: a + b });
});

// TODO: Implement the subtract endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a minus b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/subtract', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);

  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  res.status(200).json({ result: a - b });
});

// TODO: Implement the multiply endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <product of a and b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
app.get('/api/v1/multiply', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);

  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  res.status(200).json({ result: a * b})
});

// TODO: Implement the divide endpoint
// - Accept two query parameters: `a` and `b`
// - Return JSON: { result: <a divided by b> }
// - If either `a` or `b` is missing or not a valid number, return 400: { error: 'Invalid operands' }
// - If `b` is 0, return 400: { error: 'Division by zero' }
app.get('/api/v1/divide', function (req, res) {
  const a = parseOperand(req.query.a);
  const b = parseOperand(req.query.b);

  if (a === null || b === null) {
    res.status(400).json({ error: 'Invalid operands' });
    return;
  }

  if (b === 0) {
    res.status(400).json({ error: 'Division by zero' });
    return;
  }

  res.status(200).json({ result: a / b})
});
