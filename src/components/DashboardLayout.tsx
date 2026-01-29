import { NavLink } from "react-router-dom"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-muted/40">
      <aside className="sticky top-0 h-screen w-64 border-r bg-background p-4">
        <h1 className="mb-6 text-xl font-bold">Blog Admin</h1>
        <nav className="space-y-2">
          <SidebarLink to="/">Authors</SidebarLink>
          <SidebarLink to="/categories">Categories</SidebarLink>
          <SidebarLink to="/posts">Posts</SidebarLink>
          
        </nav>
      </aside>

      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  )
}

function SidebarLink({ to, children }: any) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block rounded px-3 py-2 text-sm font-medium ${
          isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
        }`
      }
    >
      {children}
    </NavLink>
  )
}