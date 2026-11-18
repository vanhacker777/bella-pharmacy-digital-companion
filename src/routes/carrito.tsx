import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/carrito")({
  beforeLoad: () => {
    throw redirect({ to: "/farmacia", statusCode: 301 });
  },
});
