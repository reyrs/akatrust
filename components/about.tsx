export default function About() {
  return (
    <section id="tentang" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Tentang <span className="text-primary">PT. AKA</span> Solusi Teknologi
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Kami adalah perusahaan terkemuka dalam pengembangan perangkat lunak profesional dan solusi teknologi inovatif. Dengan visi menghadirkan teknologi yang mengubah cara bisnis beroperasi, kami berkomitmen pada keunggulan dalam setiap proyek.
              </p>
            </div>

            {/* Core Values */}
            <div className="space-y-4">
              {[
                {
                  title: 'Kompetensi Tinggi',
                  description: 'Tim ahli dengan pengalaman mendalam dalam software development dan business design modern',
                },
                {
                  title: 'Jaringan Luas & Profesionalisme',
                  description: 'Kolaborasi strategis dengan partner terbaik dan standar kerja tinggi di setiap project',
                },
                {
                  title: 'Semangat Kerja Positif',
                  description: 'Budaya inovatif yang menghasilkan solusi kreatif dan melampaui ekspektasi klien',
                },
              ].map((value, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{value.title}</h4>
                    <p className="text-foreground/60 text-sm">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Stats Grid */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '15+', label: 'Tahun Pengalaman', color: 'from-primary' },
                { value: '200+', label: 'Proyek Selesai', color: 'from-secondary' },
                { value: '100+', label: 'Klien Puas', color: 'from-primary' },
                { value: '24/7', label: 'Dukungan', color: 'from-secondary' },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`group p-8 bg-gradient-to-br ${stat.color}/10 to-background rounded-2xl border border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:-translate-y-2`}
                >
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <p className="text-foreground/70 font-medium text-sm">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Vision Statement */}
            <div className="p-8 rounded-2xl border border-secondary/20 bg-gradient-to-br from-secondary/10 to-background space-y-3">
              <h4 className="font-bold text-foreground text-lg">Visi Kami</h4>
              <p className="text-foreground/70 text-sm leading-relaxed">
                Menjadi mitra teknologi terpercaya yang menghadirkan inovasi berkelanjutan untuk kesuksesan dan pertumbuhan bisnis klien di era digital.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
