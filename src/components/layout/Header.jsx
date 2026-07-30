import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Logo } from '@/components/shared/Logo'
import { Sidebar } from '@/components/layout/Sidebar'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog'
import {
  Search,
  ShoppingCart,
  Menu,
  User,
  Heart,
  Bell,
  Construction,
  Wrench,
} from 'lucide-react'

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [comingSoon, setComingSoon] = useState({ open: false, label: '' })

  const handleComingSoon = (label) => {
    setComingSoon({ open: true, label })
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg-primary/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 items-center gap-4 px-4 lg:px-6">
        {/* Mobile Menu Trigger */}
        <Sheet>
          <SheetTrigger
            className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-lg text-text-secondary hover:bg-muted transition-colors"
            aria-label="Abrir menu"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 p-0"
          >
            <SheetHeader className="border-b border-border px-4 py-4">
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <Sidebar className="border-0" />
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Logo />

        {/* Desktop Navigation - central */}
        <nav className="flex-1 hidden lg:flex items-center justify-center gap-12 xl:gap-16">
          <Link
            to="/cartas"
            className="text-sm font-semibold text-text-secondary transition-colors hover:text-psyduck-yellow tracking-wide"
          >
            Cartas
          </Link>
          <button
            onClick={() => handleComingSoon('Novidades')}
            className="text-sm font-semibold text-text-secondary transition-colors hover:text-psyduck-yellow tracking-wide cursor-pointer"
          >
            Novidades
          </button>
          <button
            onClick={() => handleComingSoon('Ofertas')}
            className="text-sm font-semibold text-text-secondary transition-colors hover:text-psyduck-yellow tracking-wide cursor-pointer"
          >
            Ofertas
          </button>
          <button
            onClick={() => handleComingSoon('Sobre')}
            className="text-sm font-semibold text-text-secondary transition-colors hover:text-psyduck-yellow tracking-wide cursor-pointer"
          >
            Sobre
          </button>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Search - Desktop */}
          <div className="hidden lg:flex relative">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar cartas..."
              className="h-9 w-48 rounded-lg bg-bg-surface pl-8 text-sm text-text-primary placeholder:text-muted-foreground lg:w-56 xl:w-72 focus-visible:border-psyduck-yellow/50"
            />
          </div>

          {/* Search - Mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search className="h-5 w-5" />
            <span className="sr-only">Buscar</span>
          </Button>

          {/* Wishlist */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
          >
            <Heart className="h-5 w-5" />
            <span className="sr-only">Favoritos</span>
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative hidden sm:inline-flex"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-pokeball-red text-[10px] font-bold text-white">
              3
            </span>
            <span className="sr-only">Notificações</span>
          </Button>

          {/* Cart */}
          <Button
            variant="ghost"
            size="icon"
            className="relative"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-psyduck-yellow text-[10px] font-bold text-bg-primary">
              0
            </span>
            <span className="sr-only">Carrinho</span>
          </Button>

          {/* Profile */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-psyduck-orange text-white text-xs">
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <span className="sr-only">Perfil</span>
          </Button>
        </div>
      </div>

      {/* Mobile Search Bar - appears below header when search is clicked */}
      {searchOpen && (
        <div className="border-t border-border px-4 pb-3 pt-2 lg:hidden">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar cartas..."
              className="h-9 w-full rounded-lg bg-bg-surface pl-8 text-sm text-text-primary placeholder:text-muted-foreground focus-visible:border-psyduck-yellow/50"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Coming Soon Modal */}
      <Dialog
        open={comingSoon.open}
        onOpenChange={(open) => setComingSoon({ ...comingSoon, open })}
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
            A página{' '}
            <strong className="text-text-primary">{comingSoon.label}</strong>{' '}
            está sendo desenvolvida e estará disponível em breve.
          </p>
          <DialogClose asChild>
            <Button className="mt-4 bg-psyduck-yellow text-bg-primary hover:bg-psyduck-yellow-dark w-full">
              Entendi
            </Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </header>
  )
}
