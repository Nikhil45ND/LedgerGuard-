
type SidebarProps = {
  page: string
  setPage: (page: string) => void
}

function Sidebar({ page, setPage }: SidebarProps) {
  const menuItems = [
    'Dashboard',
    'Customers',
    'Invoices',
    'Transactions',
    'Ledger',
    'Analytics',
    'Settings',
  ]

  const handleNavigation = (item: string) => {
    setPage(item.toLowerCase())
  }

  return (
    <aside className="w-64 shrink-0 min-h-screen bg-white border-r border-gray-200 p-5">

      <div className="mb-8">
        <p className="text-xs font-bold tracking-widest text-purple-600 mb-2">
          LEDGERGUARD
        </p>

        <h2 className="text-xl font-bold text-gray-800">
          Main Menu
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Manage your workspace
        </p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item}
            onClick={() => handleNavigation(item)}
            aria-current={page === item.toLowerCase() ? 'page' : undefined}
            className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors duration-200 ${
              page === item.toLowerCase()
                ? 'bg-purple-100 text-purple-700 shadow-sm'
                : 'text-gray-600 hover:bg-gray-100 hover:text-purple-700'
            }`}
          >
            {item}

            {page === item.toLowerCase() && (
              <span className="h-2 w-2 rounded-full bg-purple-600"></span>
            )}
          </button>
        ))}
      </nav>

    </aside>
  )
}

export default Sidebar
