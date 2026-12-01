/**
 * That worked perfectly! The Elves quickly locate all the contraptions, apparatuses, and gizmos they need.
 * While they're loaded onto the train, you go to help the Elves looking for the remaining three types of things they need: thingamabobs, thingamajigs, and screws. One of the Elves vaguely recalls her grandfather complaining about how he had to walk all the way across the shed every time he needed a thingamajig, thingamabob, or a screw, since there were always so few containers of each.
 * This time, you'll need to identify the three least common IDs in the list. In the example list above, the three least common IDs are 45, 78, and 55; these multiply together to produce 193050.
 * Analyze your list of IDs again. What do you get if you multiply together the three IDs which appear least often?
 */
async function main(filename = "2026-day-1.txt") {
  const file = Bun.file(filename);
  const text = await file.text();
  const lines = text.split("\n").filter((line) => line.trim() !== "");

  assert(lines.length > 0, "[main] Input file is empty");

  const counts = new Map<number, number>();

  for (const line of lines) {
    const num = Number(line);

    if (counts.has(num)) {
      counts.set(num, counts.get(num)! + 1);
    } else {
      counts.set(num, 1);
    }
  }

  assert(counts.size >= 3, "[main] Need at least 3 distinct IDs");

  const FIRST_PLACE = 0 as const;
  const SECOND_PLACE = 1 as const;
  const THIRD_PLACE = 2 as const;

  const podium = [
    { num: -1, count: Infinity },
    { num: -1, count: Infinity },
    { num: -1, count: Infinity },
  ];

  for (const [num, count] of counts) {
    if (count >= podium[THIRD_PLACE]!.count) {
      continue;
    }

    let i = THIRD_PLACE;

    while (i > 0 && count < podium[i - 1]!.count) {
      podium[i] = podium[i - 1]!;
      i--;
    }

    podium[i] = { num, count };
  }

  return (
    podium[FIRST_PLACE]!.num *
    podium[SECOND_PLACE]!.num *
    podium[THIRD_PLACE]!.num
  );
}

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

console.log(await main());
