import { createFileRoute, notFound, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/$lang')({
  beforeLoad: ({ params }) => {
    if (params.lang !== 'zh') {
      throw notFound()
    }
  },
  component: LangLayoutComponent,
})

function LangLayoutComponent() {
  return <Outlet />
}
