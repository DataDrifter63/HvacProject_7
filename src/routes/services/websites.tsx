import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/services/websites')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/Services/websites"!</div>
}
