import { ArrowRight, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
      {/* Gradient Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Inovasi Teknologi Terdepan</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Solusi Teknologi untuk{' '}
                <span className="bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent">
                  Kesuksesan Bisnis Anda
                </span>
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-xl">
                PT. AKA Solusi Teknologi menghadirkan inovasi pengembangan perangkat lunak profesional dengan antarmuka intuitif dan desain bisnis yang mengutamakan pengalaman pengguna.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300"
              >
                Konsultasi Gratis
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#layanan"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-all duration-300"
              >
                Jelajahi Layanan
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">15+</div>
                <p className="text-sm text-foreground/60 font-medium">Tahun Pengalaman</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">200+</div>
                <p className="text-sm text-foreground/60 font-medium">Proyek Selesai</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">100+</div>
                <p className="text-sm text-foreground/60 font-medium">Klien Puas</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              {/* Floating Card 1 */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/20 p-6 space-y-4 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-md bg-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-foreground">Software Profesional</h3>
                  <p className="text-sm text-foreground/60">Pengembangan aplikasi berkualitas tinggi</p>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="absolute bottom-10 left-0 w-64 h-64 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-2xl border border-secondary/20 p-6 space-y-4 shadow-xl hover:shadow-2xl hover:translate-y-2 transition-all duration-500">
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-md bg-secondary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-foreground">UI/UX Design</h3>
                  <p className="text-sm text-foreground/60">Antarmuka intuitif dan user-friendly</p>
                </div>
              </div>

              {/* Center Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-40 h-40 rounded-3xl overflow-hidden ring-8 ring-background shadow-2xl">
                  <Image
                    src="/aka-logo.jpg"
                    alt="PT. AKA"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
