import { Mail, Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Bambang Suryanto',
    role: 'Founder & CEO',
    email: 'bambang@akasolusi.com',
    bio: 'Visioner strategis dengan pengalaman 15+ tahun di industri teknologi dan pengembangan software profesional.',
  },
  {
    name: 'Rina Wijaya',
    role: 'Chief Technology Officer',
    email: 'rina@akasolusi.com',
    bio: 'Expert dalam arsitektur sistem dan pengembangan aplikasi dengan teknologi terdepan dan inovasi berkelanjutan.',
  },
  {
    name: 'Hendra Kusuma',
    role: 'Head of Product & Design',
    email: 'hendra@akasolusi.com',
    bio: 'Desainer profesional dengan fokus pada UI/UX yang intuitif dan user experience yang luar biasa.',
  },
  {
    name: 'Sinta Dewi',
    role: 'VP Business Development',
    email: 'sinta@akasolusi.com',
    bio: 'Strategis dalam membangun relationship dengan klien dan mengembangkan kemitraan bisnis jangka panjang.',
  },
  {
    name: 'Rendra Taufik',
    role: 'Head of Engineering',
    email: 'rendra@akasolusi.com',
    bio: 'Technical leader berpengalaman dalam memimpin tim development dan delivery proyek berkualitas tinggi.',
  },
  {
    name: 'Maya Sari',
    role: 'Customer Success Manager',
    email: 'maya@akasolusi.com',
    bio: 'Dedicated dalam memastikan kepuasan klien dan memberikan support teknis terbaik 24/7.',
  },
];

export default function Team() {
  return (
    <section id="tim" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Tim Profesional <span className="text-primary">Kami</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Dipimpin oleh leader visioner dengan expertise mendalam dan dedikasi tinggi terhadap kesuksesan klien
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative p-8 bg-background rounded-2xl border border-border hover:border-primary/30 transition-all duration-500 overflow-hidden"
            >
              {/* Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="relative z-10 space-y-4">
                {/* Avatar */}
                <div className="w-16 h-16 bg-gradient-to-br from-primary via-primary to-secondary rounded-xl shadow-lg group-hover:scale-110 group-hover:shadow-primary/30 transition-all duration-500" />

                {/* Name */}
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-primary mt-1">
                    {member.role}
                  </p>
                </div>

                {/* Bio */}
                <p className="text-foreground/60 text-sm leading-relaxed">
                  {member.bio}
                </p>

                {/* Contact Links */}
                <div className="flex gap-4 pt-4 border-t border-border/50">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition-colors hover:translate-x-0.5"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm text-foreground/60 hover:text-primary transition-colors hover:translate-x-0.5"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
