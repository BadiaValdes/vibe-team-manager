import { getMockCollaborators } from "@/features/collaborators/service/collaborator-mock.service";
import { createCollaboratorId } from "@/features/collaborators/service/collaborator-mock.service";
import {
  mapTechnologyAssignmentsToRecord,
  sanitizeCollaboratorText,
} from "@/features/collaborators/service/collaborator-form.service";
import type { CollaboratorFormValues } from "@/features/collaborators/types/collaborator.types";
import type { CollaboratorRecord } from "@/features/collaborators/types/collaborator.types";

let currentCollaborators = getMockCollaborators();

const listeners = new Set<() => void>();

function notifyCollaboratorStore() {
  listeners.forEach((listener) => listener());
}

export function getCollaboratorStoreSnapshot() {
  return currentCollaborators;
}

export function subscribeToCollaboratorStore(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function setCollaboratorStoreSnapshot(collaborators: CollaboratorRecord[]) {
  currentCollaborators = collaborators;
  notifyCollaboratorStore();
}

export function findCollaboratorById(collaboratorId: string) {
  return currentCollaborators.find((collaborator) => collaborator.id === collaboratorId) ?? null;
}

export function resetCollaboratorStoreSnapshot() {
  currentCollaborators = getMockCollaborators();
  notifyCollaboratorStore();
}

export function upsertCollaboratorFromFormValues(
  values: CollaboratorFormValues,
  editingCollaboratorId?: string,
) {
  const existingCollaborator = editingCollaboratorId
    ? findCollaboratorById(editingCollaboratorId)
    : null;

  const collaboratorRecord: CollaboratorRecord = {
    id: editingCollaboratorId ?? createCollaboratorId(),
    name: sanitizeCollaboratorText(values.name),
    description: sanitizeCollaboratorText(values.description),
    phone: sanitizeCollaboratorText(values.phone),
    country: sanitizeCollaboratorText(values.country),
    age: Number(values.age),
    email: sanitizeCollaboratorText(values.email).toLocaleLowerCase(),
    photoUrl: existingCollaborator?.photoUrl ?? "https://randomuser.me/api/portraits/lego/1.jpg",
    createdAt: values.createdAt.trim(),
    yearsOfExperience: Number(values.yearsOfExperience),
    technologyAssignments: mapTechnologyAssignmentsToRecord(values.technologyAssignments),
    stackIds: values.stackIds,
    roleIds: values.roleIds,
  };

  currentCollaborators = existingCollaborator
    ? currentCollaborators.map((collaborator) =>
        collaborator.id === editingCollaboratorId ? collaboratorRecord : collaborator,
      )
    : [collaboratorRecord, ...currentCollaborators];

  notifyCollaboratorStore();

  return collaboratorRecord;
}

export function deleteCollaboratorById(collaboratorId: string) {
  const exists = currentCollaborators.some((collaborator) => collaborator.id === collaboratorId);

  if (!exists) {
    return false;
  }

  currentCollaborators = currentCollaborators.filter(
    (collaborator) => collaborator.id !== collaboratorId,
  );
  notifyCollaboratorStore();
  return true;
}
