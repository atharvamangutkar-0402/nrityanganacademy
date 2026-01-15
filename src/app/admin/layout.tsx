// Admin layout - no auth check here to prevent redirect loops
// Individual pages will handle their own authentication
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
