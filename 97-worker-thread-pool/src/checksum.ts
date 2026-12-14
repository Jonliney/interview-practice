export function checksum(size: number) {
  let total = 0;
  for (let number = 1; number <= size; number++) {
    total = (total + number * number) % 1_000_000_007;
  }
  return total;
}
