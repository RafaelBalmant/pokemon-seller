import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@/components/ui/collapsible'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import {
  Info,
  Star,
  ChevronRight,
  BookOpen,
  Construction,
  Wrench,
  Gem,
} from 'lucide-react'

const sidebarItems = [
  { label: 'Sobre', icon: Info, comingSoon: true },
  {
    label: 'Cartas',
    icon: BookOpen,
    href: '/cartas',
    children: [
      {
        label: 'Illustration Rare',
        icon: Gem,
        href: '/cartas?categorias=illustration-rare',
      },
      {
        label: 'Special Illustration Rare',
        icon: Star,
        href: '/cartas?categorias=special-illustration-rare',
      },
    ],
  },
]

function ComingSoonModal({ open, onOpenChange, label }) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent
        className="max-w-sm text-center p-8"
        showCloseButton={false}
      >
        <div className="flex justify-center mb-4">
          <div className="relative">
            <Construction className="h-12 w-12 text-psyduck-yellow" />
            <Wrench className="h-6 w-6 text-psyduck-orange absolute -bottom-1 -right-2" />
          </div>
        </div>
        <DialogHeader className="p-0">
          <DialogTitle className="text-xl font-bold text-text-primary text-center">
            Página em Construção
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm text-text-secondary mt-1">
          A página <strong className="text-text-primary">{label}</strong> está
          sendo desenvolvida e estará disponível em breve.
        </p>
        <DialogClose asChild>
          <Button className="mt-4 bg-psyduck-yellow text-bg-primary hover:bg-psyduck-yellow-dark w-full">
            Entendi
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

export function Sidebar({ className = '' }) {
  const [comingSoon, setComingSoon] = useState({ open: false, label: '' })

  const handleComingSoon = (label) => {
    setComingSoon({ open: true, label })
  }

  return (
    <aside className={`w-full bg-bg-primary ${className}`}>
      <nav className="flex flex-col gap-0.5 p-3">
        {sidebarItems.map((item, index) => {
          if (item.type === 'separator') {
            return (
              <div
                key={index}
                className="my-2 h-px bg-border"
              />
            )
          }

          if (item.children) {
            return (
              <CollapsibleCategory
                key={item.label}
                item={item}
                onComingSoon={handleComingSoon}
              />
            )
          }

          if (item.comingSoon) {
            return (
              <button
                key={item.label}
                onClick={() => handleComingSoon(item.label)}
                className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-all hover:bg-bg-surface hover:text-text-primary"
              >
                <item.icon className="h-4 w-4 shrink-0 text-text-secondary/70 group-hover:text-psyduck-yellow" />
                <span className="flex-1 truncate">{item.label}</span>
                <Construction className="h-3.5 w-3.5 text-muted-foreground/50" />
              </button>
            )
          }

          if (item.href) {
            return (
              <Link
                key={item.label}
                to={item.href}
                className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-all hover:bg-bg-surface hover:text-text-primary"
              >
                <item.icon className="h-4 w-4 shrink-0 text-text-secondary/70 group-hover:text-psyduck-yellow" />
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <Badge
                    variant={item.badge === 'Gold' ? 'default' : 'secondary'}
                    className={`h-5 text-[10px] px-1.5 ${
                      item.badge === 'Gold'
                        ? 'bg-psyduck-yellow text-bg-primary'
                        : 'bg-pokeball-red text-white'
                    }`}
                  >
                    {item.badge}
                  </Badge>
                )}
              </Link>
            )
          }

          return null
        })}
      </nav>

      <ComingSoonModal
        open={comingSoon.open}
        onOpenChange={(open) => setComingSoon({ ...comingSoon, open })}
        label={comingSoon.label}
      />
    </aside>
  )
}

function CollapsibleCategory({ item }) {
  const Icon = item.icon

  return (
    <Collapsible defaultOpen={false}>
      <CollapsibleTrigger className="group flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-all hover:bg-bg-surface hover:text-text-primary">
        <div className="flex items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0 text-text-secondary/70 group-hover:text-psyduck-yellow" />
          <span>{item.label}</span>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-open:rotate-90" />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden transition-all duration-200 data-open:h-auto data-closed:h-0">
        <div className="ml-4 mt-0.5 flex flex-col gap-0.5 border-l-2 border-border pl-3">
          {item.children.map((child) => (
            <Link
              key={child.label}
              to={child.href}
              className="group flex cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 text-sm text-text-secondary/80 transition-all hover:bg-bg-surface hover:text-text-primary"
            >
              <child.icon className="h-3.5 w-3.5 shrink-0 text-text-secondary/50 group-hover:text-psyduck-orange" />
              <span>{child.label}</span>
            </Link>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
