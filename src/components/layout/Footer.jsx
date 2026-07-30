import { Link } from 'react-router-dom'
import { Separator } from '@/components/ui/separator'
import { Logo } from '@/components/shared/Logo'
import {
  Globe,
  MessageCircle,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from 'lucide-react'

const quickLinks = [
  { label: 'Catálogo', href: '/cartas' },
  { label: 'Novidades', href: '/cartas?categorias=novidades' },
  { label: 'Ofertas', href: '/cartas?categorias=ofertas' },
  { label: 'Pokémon ex', href: '/cartas?categorias=pokemon-ex' },
  { label: 'Booster Box', href: '/cartas?categorias=booster-box' },
  { label: 'ETB', href: '/cartas?categorias=etb' },
]

const supportLinks = [
  { label: 'Central de Ajuda', href: '#' },
  { label: 'Como Vender', href: '#' },
  { label: 'Política de Devolução', href: '#' },
  { label: 'Frete e Entrega', href: '#' },
  { label: 'Termos de Uso', href: '#' },
  { label: 'Privacidade', href: '#' },
]

const socialLinks = [
  { label: 'GitHub', icon: Globe, href: '#' },
  { label: 'Twitter', icon: MessageCircle, href: '#' },
  { label: 'Discord', icon: ExternalLink, href: '#' },
]

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        {/* Top section */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-text-secondary">
              O melhor marketplace de cartas Pokémon. Compre, venda e complete
              sua coleção com segurança e confiança.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border text-text-secondary transition-all hover:border-psyduck-yellow/50 hover:text-psyduck-yellow"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-primary">
              Produtos
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="group inline-flex cursor-pointer items-center gap-1 text-sm text-text-secondary transition-colors hover:text-psyduck-yellow"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-primary">
              Suporte
            </h3>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex cursor-pointer items-center gap-1 text-sm text-text-secondary transition-colors hover:text-psyduck-yellow"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-primary">
              Contato
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:contato@pokemonseller.com"
                  className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary transition-colors hover:text-psyduck-yellow"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  contato@pokemonseller.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+5511999999999"
                  className="flex cursor-pointer items-center gap-2 text-sm text-text-secondary transition-colors hover:text-psyduck-yellow"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-text-secondary">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  Centro Pokémon
                  <br />
                  Cidade de Pallet, Kanto
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-text-secondary">
            &copy; {new Date().getFullYear()} Pokémon Seller. Todos os direitos
            reservados. Pokémon é uma marca registrada da Nintendo/Game Freak.
          </p>
          <div className="flex items-center gap-4 text-xs text-text-secondary">
            <a
              href="#"
              className="cursor-pointer hover:text-psyduck-yellow transition-colors"
            >
              Termos
            </a>
            <a
              href="#"
              className="cursor-pointer hover:text-psyduck-yellow transition-colors"
            >
              Privacidade
            </a>
            <a
              href="#"
              className="cursor-pointer hover:text-psyduck-yellow transition-colors"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
