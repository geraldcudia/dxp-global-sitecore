import parseDuration from "parse-duration";

const WHOLE_NUMBER_PATTERN = /^\d+$/;

export function parseDurationToSeconds(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return Math.trunc(value);
  }

  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return null;
  }

  if (WHOLE_NUMBER_PATTERN.test(trimmed)) {
    const seconds = Number.parseInt(trimmed, 10);
    return Number.isFinite(seconds) && seconds > 0 ? seconds : null;
  }

  const parsedSeconds = parseDuration(trimmed, "s");
  if (
    typeof parsedSeconds !== "number" ||
    !Number.isFinite(parsedSeconds) ||
    parsedSeconds <= 0
  ) {
    return null;
  }

  return Math.trunc(parsedSeconds);
}
