export type RoleRecord = {
  description: string;
  id: string;
  isInUse: boolean;
  memberCount: number;
  name: string;
};

export type RoleFormValues = {
  description: string;
  name: string;
};
