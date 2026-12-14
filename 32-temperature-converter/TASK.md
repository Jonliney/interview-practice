# 32. Temperature Converter

React · Frontend · Easy · 25 minutes

Run `pnpm dev` from the pack root and open `/32-temperature-converter/`. Edit `32-temperature-converter/src/App.tsx`.

## Implement

1. Convert between Celsius and Fahrenheit whenever the input or selected source unit changes. Use C × 9/5 + 32 and (F − 32) × 5/9.
2. Display one decimal place. Preserve the input text and display a placeholder for empty input or a validation message for invalid input.
3. Provide a Swap button that changes the source unit and places the converted value in the input. Disable Swap while conversion is unavailable.

## Check your work

- 0°C becomes 32.0°F, and −40 gives the same numeric value in both units.
- Clearing the input hides the conversion, and Swap cannot run.

Discuss how display precision affects a round trip.
