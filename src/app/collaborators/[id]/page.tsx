import { CollaboratorDetailsPage } from "@/features/collaborators/ui/collaborator-details-page";

type CollaboratorDetailsRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CollaboratorDetailsRoute({
  params,
}: CollaboratorDetailsRouteProps) {
  const { id } = await params;

  return <CollaboratorDetailsPage collaboratorId={id} />;
}
