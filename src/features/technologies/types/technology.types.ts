export type TechnologyRecord = {
  description: string;
  id: string;
  launchDate?: string;
  name: string;
};

export type TechnologyFormValues = {
  description: string;
  launchDate: string;
  name: string;
};

export type TechnologyTableRecord = TechnologyRecord & {
  launchDateLabel: string;
  yearsOfExistenceLabel: string;
};
