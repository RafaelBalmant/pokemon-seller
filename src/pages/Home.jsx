import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router-dom'
import {
  ShoppingCart,
  TrendingUp,
  Package,
  Shield,
  ArrowRight,
  Star,
  Zap,
  Sparkles,
} from 'lucide-react'
import psyduckImg from '@/assets/psyduck-yellow-ground.jpg'

const featuredCategories = [
  {
    title: 'Booster Box',
    description: 'Caixas lacradas com 36 pacotes',
    icon: Package,
    gradient: 'from-psyduck-yellow/20 to-transparent',
    link: '/cartas?categoria=booster-box',
  },
  {
    title: 'ETB',
    description: 'Elite Trainer Box completa',
    icon: Star,
    gradient: 'from-psyduck-orange/20 to-transparent',
    link: '/cartas?categoria=etb',
  },
  {
    title: 'Pokémon ex',
    description: 'Cartas de altíssimo valor',
    icon: Zap,
    gradient: 'from-pokeball-red/20 to-transparent',
    link: '/cartas?categoria=pokemon-ex',
  },
  {
    title: 'Novidades',
    description: 'Últimos lançamentos',
    icon: Sparkles,
    gradient: 'from-psyduck-yellow/20 to-transparent',
    link: '/cartas?categoria=novidades',
  },
]

const highlights = [
  {
    icon: Shield,
    title: 'Compra Segura',
    description: 'Pagamento protegido e garantia de autenticidade',
  },
  {
    icon: TrendingUp,
    title: 'Melhores Preços',
    description: 'Compare e encontre o melhor valor do mercado',
  },
  {
    icon: Package,
    title: 'Entrega Rápida',
    description: 'Envio em até 24h para todo o Brasil',
  },
]

export function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden rounded-2xl bg-psyduck-yellow p-8 md:p-12 lg:p-16">
        <div className="pointer-events-none absolute inset-0 select-none lg:static lg:h-full lg:w-1/2">
          <img
            src={psyduckImg}
            alt=""
            className="h-full w-full object-cover object-right-bottom opacity-80 lg:absolute lg:bottom-0 lg:right-0 lg:opacity-100"
          />
        </div>

        <div className="relative z-10 max-w-xl">
          <Badge className="mb-4 bg-bg-primary text-psyduck-yellow hover:bg-bg-surface">
            🎉 Marketplace Oficial
          </Badge>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-bg-primary md:text-5xl lg:text-6xl">
            O maior{' '}
            <span className="text-bg-primary underline decoration-psyduck-orange/50 underline-offset-4">
              marketplace
            </span>{' '}
            de cartas Pokémon
          </h1>
          <p className="mb-6 text-lg text-bg-primary/80 md:text-xl">
            Compre e venda cartas Pokémon com segurança. De comuns a raríssimas,
            encontre tudo aqui.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/cartas"
              className="inline-flex items-center justify-center rounded-lg bg-bg-primary text-psyduck-yellow hover:bg-bg-surface gap-2 px-6 h-10 text-sm font-medium whitespace-nowrap transition-all"
            >
              Explorar Catálogo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Button
              variant="outline"
              className="border-bg-primary/30 text-bg-primary hover:bg-bg-primary/10 gap-2 px-6 h-10"
            >
              Como Funciona
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { value: '10K+', label: 'Cartas Disponíveis' },
          { value: '500+', label: 'Vendedores' },
          { value: '98%', label: 'Avaliações Positivas' },
          { value: '50K+', label: 'Vendas Realizadas' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-bg-surface p-4 text-center"
          >
            <div className="text-2xl font-bold text-psyduck-yellow">
              {stat.value}
            </div>
            <div className="mt-1 text-xs text-text-secondary">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Featured Categories */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-text-primary">
            Categorias em Destaque
          </h2>
          <Link
            to="/cartas"
            className="inline-flex items-center justify-center rounded-lg gap-1 px-3 py-1.5 text-sm font-medium text-psyduck-yellow hover:bg-bg-surface transition-all"
          >
            Ver Todas
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((category) => (
            <Link
              key={category.title}
              to={category.link}
              className={`group relative overflow-hidden rounded-xl border border-border bg-gradient-to-br ${category.gradient} p-5 transition-all hover:border-psyduck-yellow/50 hover:-translate-y-1`}
            >
              <category.icon className="mb-3 h-6 w-6 text-psyduck-yellow" />
              <h3 className="font-semibold text-text-primary group-hover:text-psyduck-yellow transition-colors">
                {category.title}
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-bold text-text-primary text-center">
          Por que escolher a Pokémon Seller?
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-bg-surface p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-psyduck-yellow/10">
                <item.icon className="h-6 w-6 text-psyduck-yellow" />
              </div>
              <h3 className="font-semibold text-text-primary">{item.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mt-12 mb-6 rounded-2xl bg-gradient-to-r from-psyduck-yellow/20 via-psyduck-yellow/10 to-psyduck-orange/10 p-8 text-center md:p-12">
        <h2 className="text-2xl font-bold text-text-primary md:text-3xl">
          Quer vender suas cartas?
        </h2>
        <p className="mt-2 text-text-secondary">
          Anuncie gratuitamente e alcance milhares de colecionadores.
        </p>
        <Button className="mt-6 bg-psyduck-yellow text-bg-primary hover:bg-psyduck-yellow-dark gap-2 px-8 h-10">
          Começar a Vender
          <ShoppingCart className="h-4 w-4" />
        </Button>
      </section>
    </>
  )
}
