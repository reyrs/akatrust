import { Code2, Palette, Zap, Users, TrendingUp, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Pengembangan Perangkat Lunak Profesional',
    description: 'Solusi perangkat lunak custom yang dirancang khusus untuk kebutuhan bisnis Anda dengan standar kualitas tinggi dan teknologi terkini.',
  },
  {
    icon: Palette,
    title: 'Desain Bisnis & UI/UX',
    description: 'Interface yang intuitif dan user-friendly dengan fokus pada pengalaman pengguna yang optimal dan estetika modern.',
  },
  {
    icon: Lightbulb,
    title: 'Konsultasi Teknologi',
    description: 'Konsultasi strategis untuk transformasi digital dan optimalisasi infrastruktur teknologi perusahaan Anda.',
  },
  {
    icon: Zap,
    title: 'Inovasi & Solusi Smart',
    description: 'Menghadirkan solusi inovatif dengan teknologi terdepan untuk meningkatkan efisiensi operasional bisnis.',
  },
  {
    icon: Users,
    title: 'Tim Profesional Berpengalaman',
    description: 'Tim developer dan designer dengan pengalaman bertahun-tahun siap memberikan solusi terbaik untuk setiap kebutuhan.',
  },
  {
    icon: TrendingUp,
    title: 'Dukungan & Maintenance',
    description: 'Layanan purna jual lengkap dengan maintenance berkala dan support teknis untuk kelancaran sistem Anda.',
  },
];

export default function Services() {
  return (
    <section id="layanan" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Layanan Unggulan Kami
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Solusi teknologi komprehensif dengan fokus pada inovasi, kualitas, dan pengalaman pengguna yang luar biasa
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-background rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 overflow-hidden"
              >
                {/* Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="relative z-10 space-y-4">
                  {/* Icon */}
                  <div className="inline-flex">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-500">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-foreground leading-tight">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground/60 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="pt-2 inline-block">
                    <div className="text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      Pelajari lebih →
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
