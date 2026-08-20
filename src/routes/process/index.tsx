import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/process/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/process/"!</div>
}
