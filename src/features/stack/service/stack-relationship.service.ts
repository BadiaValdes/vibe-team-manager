import { getMockTechnologies } from "@/features/technologies/service/technology-mock.service";
import type { TechnologyRecord } from "@/features/technologies/types/technology.types";
import type {
  StackRecord,
  StackTechnologyOption,
  StackViewRecord,
} from "@/features/stack/types/stack.types";

export function getTechnologyOptions(): StackTechnologyOption[] {
  return getMockTechnologies().map((technology) => ({
    id: technology.id,
    name: technology.name,
    description: technology.description,
  }));
}

export function mapTechnologyIdsToRecords(
  technologyIds: string[],
  technologies = getMockTechnologies(),
): TechnologyRecord[] {
  const technologyMap = new Map(technologies.map((technology) => [technology.id, technology]));

  return technologyIds
    .map((technologyId) => technologyMap.get(technologyId))
    .filter((technology): technology is TechnologyRecord => Boolean(technology));
}

export function mapStackToViewRecord(
  stack: StackRecord,
  technologies = getMockTechnologies(),
): StackViewRecord {
  return {
    ...stack,
    technologies: mapTechnologyIdsToRecords(stack.technologyIds, technologies),
  };
}

export function stackMatchesTechnologyFilter(
  stack: StackRecord,
  filterValue: string,
  technologies = getMockTechnologies(),
) {
  const normalizedFilter = filterValue.trim().toLocaleLowerCase();

  if (!normalizedFilter) {
    return true;
  }

  return mapTechnologyIdsToRecords(stack.technologyIds, technologies).some((technology) =>
    technology.name.toLocaleLowerCase().includes(normalizedFilter),
  );
}
