"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Star,
  Heart,
  Award,
  Sparkles,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Clock,
  Menu,
  X,
  ShoppingBag,
  Gift,
  Tag,
} from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function FloristeriaLanding() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const arreglos = [
    {
      nombre: "Romance Eterno",
      precio: "$89.900",
      precioAnterior: "$119.900",
      imagen: "/elegant-pink-rose-bouquet-luxury-florist.jpg",
      tag: "Bestseller",
    },
    {
      nombre: "Jardín de Ensueño",
      precio: "$124.900",
      precioAnterior: "$149.900",
      imagen: "/mixed-flower-arrangement-premium-white-pink.jpg",
      tag: "Premium",
    },
    {
      nombre: "Elegancia Pura",
      precio: "$67.900",
      precioAnterior: "$89.900",
      imagen: "/white-lily-elegant-flower-arrangement.jpg",
      tag: "Oferta",
    },
    {
      nombre: "Pasión Divina",
      precio: "$149.900",
      precioAnterior: "$189.900",
      imagen: "/red-roses-luxury-bouquet-premium.jpg",
      tag: "Exclusivo",
    },
    {
      nombre: "Aurora Primaveral",
      precio: "$99.900",
      precioAnterior: "$129.900",
      imagen: "/spring-flowers-pastel-arrangement-boutique.jpg",
      tag: "Nuevo",
    },
    {
      nombre: "Serenidad Natural",
      precio: "$79.900",
      precioAnterior: "$99.900",
      imagen: "/green-white-flower-arrangement-minimalist.jpg",
      tag: "Popular",
    },
  ]

  const galeria = [
    "/luxury-wedding-centerpiece-flowers.jpg",
    "/romantic-flower-bouquet-hand-holding.jpg",
    "/elegant-flower-shop-interior-premium.jpg",
    "/flower-arrangement-process-florist.jpg",
    "/anniversary-flowers-luxury-box.jpg",
    "/birthday-flower-bouquet-colorful.jpg",
  ]

  const ocasiones = [
    { nombre: "Cumpleaños", icono: "🎂", descripcion: "Arreglos vibrantes y alegres" },
    { nombre: "Aniversarios", icono: "💑", descripcion: "Diseños románticos perfectos" },
    { nombre: "San Valentín", icono: "💖", descripcion: "Rosas premium y especiales" },
    { nombre: "Bodas", icono: "💍", descripcion: "Elegancia para tu gran día" },
    { nombre: "Graduaciones", icono: "🎓", descripcion: "Celebra sus logros" },
    { nombre: "Eventos Corporativos", icono: "🏢", descripcion: "Sofisticación profesional" },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-accent-foreground" />
              </div>
              <span className="font-serif text-2xl font-bold text-primary">FloraLuxe</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection("catalogo")}
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Catálogo
              </button>
              <button
                onClick={() => scrollToSection("promociones")}
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Promociones
              </button>
              <button
                onClick={() => scrollToSection("galeria")}
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Galería
              </button>
              <button
                onClick={() => scrollToSection("testimonios")}
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Testimonios
              </button>
              <button
                onClick={() => scrollToSection("contacto")}
                className="text-foreground hover:text-accent transition-colors font-medium"
              >
                Contacto
              </button>
            </div>

            <div className="flex items-center gap-4">
              <Button
                className="hidden md:flex bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
                onClick={() =>
                  window.open("https://wa.me/573001234567?text=Hola!%20Quiero%20hacer%20un%20pedido", "_blank")
                }
              >
                <Phone className="mr-2 h-4 w-4" />
                Pedir Ahora
              </Button>

              {/* Mobile Menu Button */}
              <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-md shadow-xl border-t border-border">
              <div className="flex flex-col p-4 gap-4">
                <button
                  onClick={() => scrollToSection("inicio")}
                  className="text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
                >
                  Inicio
                </button>
                <button
                  onClick={() => scrollToSection("catalogo")}
                  className="text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
                >
                  Catálogo
                </button>
                <button
                  onClick={() => scrollToSection("promociones")}
                  className="text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
                >
                  Promociones
                </button>
                <button
                  onClick={() => scrollToSection("galeria")}
                  className="text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
                >
                  Galería
                </button>
                <button
                  onClick={() => scrollToSection("testimonios")}
                  className="text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
                >
                  Testimonios
                </button>
                <button
                  onClick={() => scrollToSection("contacto")}
                  className="text-left py-2 text-foreground hover:text-accent transition-colors font-medium"
                >
                  Contacto
                </button>
                <Button
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-full"
                  onClick={() =>
                    window.open("https://wa.me/573001234567?text=Hola!%20Quiero%20hacer%20un%20pedido", "_blank")
                  }
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Pedir Ahora
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury-flower-shop-pink-roses-elegant-arrangement.jpg"
            alt="Flores de lujo"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-cream" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-white mb-6 animate-fade-in text-balance">
            Arreglos Florales Exclusivos para Cada Ocasión
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
            Entrega el mismo día · Diseños personalizados · Atención directa por WhatsApp
          </p>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-12 py-7 rounded-full shadow-2xl animate-fade-in-up"
            onClick={() =>
              window.open("https://wa.me/573001234567?text=Hola!%20Quiero%20hacer%20un%20pedido", "_blank")
            }
          >
            <Phone className="mr-2 h-5 w-5" />
            Hacer Pedido por WhatsApp
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full" />
          </div>
        </div>
      </section>

      <div className="bg-accent text-accent-foreground py-4 text-center sticky top-16 lg:top-[72px] z-40 shadow-lg">
        <p className="text-lg font-semibold flex items-center justify-center gap-2">
          <Sparkles className="h-5 w-5 animate-pulse" />
          <span className="text-balance">
            ¡OFERTA LIMITADA! 10% OFF en tu primera compra + Envío GRATIS · Código: PRIMERAFLOR
          </span>
          <Sparkles className="h-5 w-5 animate-pulse" />
        </p>
      </div>

      <section id="promociones" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-accent/10 text-accent px-6 py-2 rounded-full mb-4 font-semibold">
            PROMOCIONES EXCLUSIVAS
          </div>
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-primary mb-4 text-balance">
            Ofertas Irresistibles
          </h2>
          <p className="text-xl text-muted-foreground text-pretty">Aprovecha estas promociones por tiempo limitado</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Main Promo Card - Spanning 2 columns */}
          <Card className="lg:col-span-2 bg-gradient-to-br from-accent via-accent to-accent/80 border-none shadow-2xl p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10">
              <div className="inline-block bg-accent-foreground/20 text-accent-foreground px-4 py-1 rounded-full mb-4 text-sm font-bold">
                SUPER OFERTA
              </div>
              <Gift className="h-20 w-20 text-accent-foreground mx-auto mb-4" />
              <h3 className="font-serif text-5xl font-bold text-accent-foreground mb-3">10% OFF</h3>
              <p className="text-2xl text-accent-foreground mb-2">En tu primera compra</p>
              <div className="bg-accent-foreground/20 backdrop-blur-sm rounded-2xl px-6 py-3 inline-block mt-4">
                <p className="text-sm text-accent-foreground/80 mb-1">Usa el código:</p>
                <p className="text-2xl font-bold text-accent-foreground tracking-wider">PRIMERAFLOR</p>
              </div>
              <Button
                size="lg"
                className="mt-6 bg-accent-foreground text-accent hover:bg-accent-foreground/90 rounded-full w-full"
                onClick={() =>
                  window.open("https://wa.me/573001234567?text=Hola!%20Quiero%20usar%20mi%2010%25%20OFF", "_blank")
                }
              >
                Usar Código Ahora
              </Button>
            </div>
          </Card>

          {/* Secondary Promo Cards */}
          <Card className="bg-gradient-to-br from-primary/30 via-primary/20 to-primary/10 border-none shadow-xl p-8 text-center relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
              HOY
            </div>
            <Heart className="h-16 w-16 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="font-serif text-3xl font-bold text-primary mb-2">Entrega Inmediata</h3>
            <p className="text-lg text-foreground mb-2">Mismo día sin costo</p>
            <p className="text-sm text-muted-foreground">Sorprende HOY a esa persona especial</p>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/60 via-secondary/40 to-secondary/20 border-none shadow-xl p-8 text-center relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
              AHORRA
            </div>
            <Tag className="h-16 w-16 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <h3 className="font-serif text-3xl font-bold text-primary mb-2">Hasta 20% OFF</h3>
            <p className="text-lg text-foreground mb-2">Paquetes para eventos</p>
            <p className="text-sm text-muted-foreground">Bodas, cumpleaños y más</p>
          </Card>
        </div>

        {/* Flash Sales Timer */}
        <Card className="bg-gradient-to-r from-accent/20 via-primary/10 to-accent/20 border-2 border-accent/50 shadow-xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-accent text-accent-foreground rounded-full p-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-serif text-3xl font-bold text-primary mb-1">Flash Sale del Mes</h3>
                <p className="text-lg text-muted-foreground">Arreglos seleccionados con descuentos de hasta 30%</p>
              </div>
            </div>
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 whitespace-nowrap"
              onClick={() => scrollToSection("catalogo")}
            >
              Ver Ofertas
              <ShoppingBag className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </Card>
      </section>

      {/* Catálogo de Arreglos */}
      <section id="catalogo" className="py-24 px-4 max-w-7xl mx-auto bg-secondary/10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">
            Nuestras Creaciones Premium
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cada arreglo es una obra de arte única, diseñada con las flores más frescas y exóticas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {arreglos.map((arreglo, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-card relative"
            >
              <div className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                {arreglo.tag}
              </div>
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={arreglo.imagen || "/placeholder.svg"}
                  alt={arreglo.nombre}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-primary mb-2">{arreglo.nombre}</h3>
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-3xl font-bold text-accent">{arreglo.precio}</p>
                  <p className="text-lg text-muted-foreground line-through">{arreglo.precioAnterior}</p>
                </div>
                <Button
                  className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() =>
                    window.open(`https://wa.me/573001234567?text=Hola!%20Me%20interesa%20${arreglo.nombre}`, "_blank")
                  }
                >
                  Ordenar Ahora
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Galería Premium */}
      <section id="galeria" className="py-24 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">
              Últimos Trabajos
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Descubre la excelencia en cada detalle de nuestras creaciones florales
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galeria.map((imagen, index) => (
              <div
                key={index}
                className="relative h-64 md:h-80 overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 group"
              >
                <Image
                  src={imagen || "/placeholder.svg"}
                  alt={`Galería ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section id="testimonios" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Más de 2,000 clientes satisfechos confían en nosotros
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                nombre: "María González",
                texto:
                  "Los arreglos más hermosos que he visto. La atención es excepcional y llegaron perfectos. ¡Superaron mis expectativas!",
                rating: 5,
              },
              {
                nombre: "Carlos Ramírez",
                texto:
                  "Pedí flores para el cumpleaños de mi esposa y quedó encantada. La calidad es impresionante. Totalmente recomendado.",
                rating: 5,
              },
              {
                nombre: "Laura Martínez",
                texto:
                  "Excelente servicio y diseños únicos. Las flores duraron más de 2 semanas frescas. ¡Volveré sin duda!",
                rating: 5,
              },
            ].map((testimonio, index) => (
              <Card key={index} className="bg-card border-none shadow-xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonio.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 text-lg leading-relaxed text-pretty">"{testimonio.texto}"</p>
                <p className="font-semibold text-primary">{testimonio.nombre}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ocasiones */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">
            Flores Para Cada Ocasión
          </h2>
          <p className="text-xl text-muted-foreground text-pretty">
            El arreglo perfecto para cada momento especial de tu vida
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {ocasiones.map((ocasion, index) => (
            <Card
              key={index}
              className="bg-card border-none shadow-lg hover:shadow-2xl transition-all duration-500 p-8 text-center group cursor-pointer"
              onClick={() =>
                window.open(
                  `https://wa.me/573001234567?text=Hola!%20Necesito%20flores%20para%20${ocasion.nombre}`,
                  "_blank",
                )
              }
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {ocasion.icono}
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">{ocasion.nombre}</h3>
              <p className="text-muted-foreground text-pretty">{ocasion.descripcion}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Sobre Nosotros */}
      <section className="py-24 bg-secondary/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/florist-working-flower-shop-elegant-boutique.jpg"
                alt="Nuestro taller"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">
                Pasión Por Las Flores Desde 2015
              </h2>
              <p className="text-xl text-foreground leading-relaxed mb-6 text-pretty">
                Somos un equipo de floristas profesionales dedicados a crear experiencias únicas a través del arte
                floral.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
                Cada arreglo es diseñado con las flores más frescas importadas directamente. Trabajamos con proveedores
                exclusivos para garantizar la máxima calidad y frescura. Nuestro compromiso es hacer de cada ocasión un
                momento inolvidable.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Award className="h-8 w-8 text-accent" />
                  <span className="text-lg text-foreground">Flores 100% frescas garantizadas</span>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="h-8 w-8 text-accent" />
                  <span className="text-lg text-foreground">Entrega el mismo día disponible</span>
                </div>
                <div className="flex items-center gap-4">
                  <Heart className="h-8 w-8 text-accent" />
                  <span className="text-lg text-foreground">Diseños personalizados exclusivos</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">Visítanos</h2>
          <p className="text-xl text-muted-foreground text-pretty">Estamos ubicados en el corazón de la ciudad</p>
        </div>

        {/* Google Maps Embed */}
        <div className="mb-16 rounded-3xl overflow-hidden shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.6342634713754!2d-74.07209842497556!3d4.6533272420315805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9a345e6e6c6d%3A0x7a8e5e4b2c3d1a1c!2sBogot%C3%A1%2C%20Colombia!5e0!3m2!1ses!2sco!4v1234567890123!5m2!1ses!2sco"
            width="100%"
            height="500"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="bg-card border-none shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-300">
            <Phone className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-primary mb-2">WhatsApp</h3>
            <p className="text-muted-foreground mb-4">Respuesta inmediata</p>
            <Button
              variant="outline"
              className="w-full rounded-full bg-transparent"
              onClick={() => window.open("https://wa.me/573001234567", "_blank")}
            >
              +57 300 123 4567
            </Button>
          </Card>

          <Card className="bg-card border-none shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-300">
            <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-primary mb-2">Ubicación</h3>
            <p className="text-muted-foreground mb-4">Visítanos</p>
            <p className="text-foreground">
              Calle 123 #45-67
              <br />
              Bogotá, Colombia
            </p>
          </Card>

          <Card className="bg-card border-none shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-300">
            <Clock className="h-12 w-12 text-accent mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-primary mb-2">Horario</h3>
            <p className="text-muted-foreground mb-4">Siempre disponibles</p>
            <p className="text-foreground">
              Lun - Sáb: 8AM - 8PM
              <br />
              Dom: 9AM - 5PM
            </p>
          </Card>
        </div>

        <div className="flex justify-center gap-6">
          <Button
            size="lg"
            variant="outline"
            className="rounded-full bg-transparent"
            onClick={() => window.open("https://instagram.com/tuflreria", "_blank")}
          >
            <Instagram className="mr-2 h-5 w-5" />
            Instagram
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full bg-transparent"
            onClick={() => window.open("https://facebook.com/tufloreria", "_blank")}
          >
            <Facebook className="mr-2 h-5 w-5" />
            Facebook
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="font-serif text-4xl font-bold mb-4">FloraLuxe</h3>
          <p className="text-primary-foreground/80 mb-6">Creando momentos inolvidables desde 2015</p>
          <p className="text-sm text-primary-foreground/60">© 2025 FloraLuxe. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* WhatsApp Flotante */}
      <Button
        size="lg"
        className={`fixed bottom-8 right-8 rounded-full shadow-2xl bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 z-50 ${
          scrolled ? "scale-100" : "scale-90"
        }`}
        onClick={() => window.open("https://wa.me/573001234567?text=Hola!%20Quiero%20información", "_blank")}
      >
        <Phone className="h-6 w-6" />
        <span className="ml-2 hidden sm:inline">WhatsApp</span>
      </Button>
    </div>
  )
}
