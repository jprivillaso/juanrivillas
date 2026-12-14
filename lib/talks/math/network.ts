export interface TinyNet {
  /** Hidden-unit rows, each a weight per input. Shape 2×2. */
  w1: [[number, number], [number, number]];
  b1: [number, number];
  w2: [number, number];
  b2: number;
}

export interface Sample {
  x: [number, number];
  y: number;
}

export interface ForwardTrace {
  z1: [number, number];
  h: [number, number];
  y: number;
  loss: number;
}

export interface TinyGrads {
  w1: [[number, number], [number, number]];
  b1: [number, number];
  w2: [number, number];
  b2: number;
}

export function cloneNet(net: TinyNet): TinyNet {
  return {
    w1: [
      [net.w1[0][0], net.w1[0][1]],
      [net.w1[1][0], net.w1[1][1]],
    ],
    b1: [net.b1[0], net.b1[1]],
    w2: [net.w2[0], net.w2[1]],
    b2: net.b2,
  };
}

export function mse(prediction: number, target: number): number {
  return 0.5 * (prediction - target) ** 2;
}

export function forward(net: TinyNet, x: [number, number], target: number): ForwardTrace {
  const z1: [number, number] = [
    net.w1[0][0] * x[0] + net.w1[0][1] * x[1] + net.b1[0],
    net.w1[1][0] * x[0] + net.w1[1][1] * x[1] + net.b1[1],
  ];
  const h: [number, number] = [Math.tanh(z1[0]), Math.tanh(z1[1])];
  const y = net.w2[0] * h[0] + net.w2[1] * h[1] + net.b2;
  return { z1, h, y, loss: mse(y, target) };
}

export function backward(net: TinyNet, x: [number, number], target: number): { trace: ForwardTrace; grads: TinyGrads } {
  const trace = forward(net, x, target);
  const dLdy = trace.y - target;
  const dLdz1: [number, number] = [
    dLdy * net.w2[0] * (1 - trace.h[0] ** 2),
    dLdy * net.w2[1] * (1 - trace.h[1] ** 2),
  ];
  const grads: TinyGrads = {
    w2: [dLdy * trace.h[0], dLdy * trace.h[1]],
    b2: dLdy,
    b1: dLdz1,
    w1: [
      [dLdz1[0] * x[0], dLdz1[0] * x[1]],
      [dLdz1[1] * x[0], dLdz1[1] * x[1]],
    ],
  };
  return { trace, grads };
}

export function applyGrads(net: TinyNet, grads: TinyGrads, learningRate: number): TinyNet {
  return {
    w1: [
      [net.w1[0][0] - learningRate * grads.w1[0][0], net.w1[0][1] - learningRate * grads.w1[0][1]],
      [net.w1[1][0] - learningRate * grads.w1[1][0], net.w1[1][1] - learningRate * grads.w1[1][1]],
    ],
    b1: [net.b1[0] - learningRate * grads.b1[0], net.b1[1] - learningRate * grads.b1[1]],
    w2: [net.w2[0] - learningRate * grads.w2[0], net.w2[1] - learningRate * grads.w2[1]],
    b2: net.b2 - learningRate * grads.b2,
  };
}

export function meanLoss(net: TinyNet, samples: readonly Sample[]): number {
  let total = 0;
  for (const sample of samples) total += forward(net, sample.x, sample.y).loss;
  return total / samples.length;
}

export function trainSteps(net: TinyNet, samples: readonly Sample[], learningRate: number, steps: number): TinyNet {
  let current = net;
  for (let step = 0; step < steps; step++) {
    for (const sample of samples) {
      const { grads } = backward(current, sample.x, sample.y);
      current = applyGrads(current, grads, learningRate);
    }
  }
  return current;
}

function lossWith(net: TinyNet, x: [number, number], target: number): number {
  return forward(net, x, target).loss;
}

/** Central differences over every scalar parameter. */
export function numericalGradient(net: TinyNet, x: [number, number], target: number, epsilon = 1e-5): TinyGrads {
  const differentiate = (read: (net: TinyNet) => number, write: (net: TinyNet, value: number) => void): number => {
    const plus = cloneNet(net);
    const minus = cloneNet(net);
    write(plus, read(plus) + epsilon);
    write(minus, read(minus) - epsilon);
    return (lossWith(plus, x, target) - lossWith(minus, x, target)) / (2 * epsilon);
  };

  return {
    w1: [
      [
        differentiate((n) => n.w1[0][0], (n, v) => (n.w1[0][0] = v)),
        differentiate((n) => n.w1[0][1], (n, v) => (n.w1[0][1] = v)),
      ],
      [
        differentiate((n) => n.w1[1][0], (n, v) => (n.w1[1][0] = v)),
        differentiate((n) => n.w1[1][1], (n, v) => (n.w1[1][1] = v)),
      ],
    ],
    b1: [
      differentiate((n) => n.b1[0], (n, v) => (n.b1[0] = v)),
      differentiate((n) => n.b1[1], (n, v) => (n.b1[1] = v)),
    ],
    w2: [
      differentiate((n) => n.w2[0], (n, v) => (n.w2[0] = v)),
      differentiate((n) => n.w2[1], (n, v) => (n.w2[1] = v)),
    ],
    b2: differentiate((n) => n.b2, (n, v) => (n.b2 = v)),
  };
}
