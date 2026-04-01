import type {
  TechnologyRecord,
  TechnologyTableRecord,
} from "@/features/technologies/types/technology.types";

export function calculateYearsOfExistence(
  launchDate?: string,
  currentDate = new Date(),
) {
  if (!launchDate) {
    return null;
  }

  const [year, month, day] = launchDate.split("-").map(Number);
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;
  const currentDay = currentDate.getDate();

  let yearDifference = currentYear - year;

  if (currentMonth < month || (currentMonth === month && currentDay < day)) {
    yearDifference -= 1;
  }

  return Math.max(0, yearDifference);
}

export function formatLaunchDate(launchDate?: string) {
  if (!launchDate) {
    return "N/A";
  }

  const [year, month, day] = launchDate.split("-").map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(utcDate);
}

export function mapTechnologyToTableRecord(
  technology: TechnologyRecord,
  currentDate = new Date(),
): TechnologyTableRecord {
  const yearsOfExistence = calculateYearsOfExistence(
    technology.launchDate,
    currentDate,
  );

  return {
    ...technology,
    launchDateLabel: formatLaunchDate(technology.launchDate),
    yearsOfExistenceLabel:
      yearsOfExistence === null ? "N/A" : `${yearsOfExistence}`,
  };
}
