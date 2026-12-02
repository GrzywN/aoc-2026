const colors = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
} as const;
const colorsKeys = Object.keys(colors);

const isValidColor = (color: string | undefined): color is keyof typeof colors => colorsKeys.includes(color || '');

async function main(filename = '2026-day-2.txt') {
  const file = Bun.file(filename);
  const text = (await file.text()).trim();

  assert(text.length > 0, '[main] Input file is empty');

  assert(calculateDistance('obbvb') === 16, `[main] Expected distance for 'obbvb' is 16, but got ${calculateDistance('obbvb')}`);
  assert(calculateDistance('roygbv') === 11, `[main] Expected distance for 'roygbv' is 11, but got ${calculateDistance('roygbv')}`);
  assert(calculateDistance('vbgyor') === 30, `[main] Expected distance for 'vbgyor' is 30, but got ${calculateDistance('vbgyor')}`);
  assert(calculateDistance('vvvvvv') === 35, `[main] Expected distance for 'vvvvvv' is 35, but got ${calculateDistance('vvvvvv')}`);

  assert(rearrange('roygbvroygbvroygbv') === 'rrrvvvbbbgggyyyooo', `[main] Expected rearranged for 'roygbvroygbvroygbv' is 'rrrvvvbbbgggyyyooo', but got ${rearrange('roygbvroygbvroygbv')}`);
  assert(rearrange('vrvbvg') === 'rvvvbg', `[main] Expected rearranged for 'vrvbvg' is 'rvvvbg', but got ${rearrange('vrvbvg')}`);
  assert(calculateDistance(rearrange('vrvbvg')) === 33, `[main] Expected distance for 'vrvbvg' is 33, but got ${calculateDistance(rearrange('vrvbvg'))}`);
  assert(calculateDistance(rearrange('groovyyoyo')) === 55, `[main] Expected distance for 'groovyyoyo' is 55, but got ${calculateDistance(rearrange('groovyyoyo'))}`);
  assert(calculateDistance(rearrange('roygbvroygbvroygbv')) === 103, `[main] Expected distance for 'roygbvroygbvroygbv' is 103, but got ${calculateDistance(rearrange('roygbvroygbvroygbv'))}`);

  const rearranged = rearrange(text);
  return calculateDistance(rearranged);
}

function rearrange(text: string): string {
  const colorCounts: Record<keyof typeof colors, number> = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };

  for (const char of text) {
    assert(isValidColor(char), `[rearrange] Invalid color: ${char}`);

    colorCounts[char]++;
  }

  const colorBests = {
    r: ['v', 'b', 'g', 'y', 'o'],
    o: ['r', 'v', 'b', 'g', 'y'],
    y: ['o', 'r', 'v', 'b', 'g'],
    g: ['y', 'o', 'r', 'v', 'b'],
    b: ['g', 'y', 'o', 'r', 'v'],
    v: ['b', 'g', 'y', 'o', 'r'],
  } as const;

  let rearranged: string[] = [];
  const START_PREDECESSOR = 'o' as const;

  function recurse(lastColor: keyof typeof colors = START_PREDECESSOR) {
    for (const color of colorBests[lastColor]) {
      assert(isValidColor(color), `[rearrange] Invalid color: ${color}`);

      if (colorCounts[color] > 0) {
        rearranged.push(color.repeat(colorCounts[color]));
        colorCounts[color] = 0;

        recurse(color);
      }
    }
  }

  recurse();

  if (process.env.DEBUG === 'true') {
    console.table({ text, rearranged });
  }

  return rearranged.join('');
}

function calculateDistance(input: string): number {
  assert(isValidColor(input[0]), `[calculateDistance] Invalid color at 0 index: ${input[0]}`);

  const text = 'r' + input;

  assert(isValidColor(text[0]), `[calculateDistance] Invalid color at 0 index: ${text[0]}`);

  let distance = colors[text[0]!];

  for (let i = 0; i < text.length - 1; i++) {
    const [char1, char2] = [text[i]!, text[i + 1]!];

    assert(isValidColor(char1), `[calculateDistance] Invalid color at ${i} index: ${char1}`);
    assert(isValidColor(char2), `[calculateDistance] Invalid color at ${i + 1} index: ${char2}`);

    const [color1, color2] = [colors[char1], colors[char2]];

    distance += (color2 - color1 + 6) % 6 || 6;

    if (process.env.DEBUG === 'true') {
      console.table({ char1, char2, color1, color2, distance });
    }
  }

  return distance;
}

function assert(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

console.log(await main());
