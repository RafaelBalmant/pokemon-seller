'use client'

import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Footer } from '@/components/layout/Footer'

export function Layout({ children }) {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <div className="flex flex-1 min-h-0">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-border lg:block">
          <div className="sticky top-16 max-h-[calc(100svh-4rem)] overflow-y-auto">
            <Sidebar />
          </div>
        </aside>
        {/* Main Content */}
        <main className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">{children}</div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
