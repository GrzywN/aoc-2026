/**
 * To save Christmas, the Elves need you to return with the supplies they need by December 12th.
 *
 * Collect stars by solving puzzles. Two puzzles will be made available on each day; the second puzzle is unlocked when you complete the first. Each puzzle grants one star. Good luck!
 * There are only six more types of things that the Elves need to find and load on the train before it can depart. All of the crates, tanks, boxes, and bins are labeled with the ID number of the type of thing they contain; the Elves have even found a list of each container's ID number (your puzzle input) for you to reference.
 * Unfortunately, although there was clearly a careful inventory management system at work here once, those records seem to have been lost, and so nobody remembers what each ID actually means.
 * You approach a group of Elves searching for the contraptions, gizmos, and apparatuses. They have had no luck searching through the hundreds of crates, but one of the Elves seems to recall that they used to have a lot of apparatuses and gizmos and contraptions.
 * Maybe there's a faster way to find what they're looking for: identify the three most common IDs in the list. For example:
 */
async function main(filename = "2026-day-1.txt") {
  const file = Bun.file(filename);
  const text = await file.text();
  const lines = text.split("\n");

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
    { num: -1, count: 0 },
    { num: -1, count: 0 },
    { num: -1, count: 0 },
  ];

  for (const [num, count] of counts) {
    if (count <= podium[THIRD_PLACE]!.count) {
      continue;
    }

    let i = THIRD_PLACE;

    while (i > 0 && count > podium[i - 1]!.count) {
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
