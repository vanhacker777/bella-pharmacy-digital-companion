import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/formualcion_magitral_madrid")({
  beforeLoad: () => {
    throw redirect({ to: "/formulacion-magistral", statusCode: 301 });
  },
});
