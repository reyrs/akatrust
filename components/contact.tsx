
'use client';

import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="kontak" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Hubungi <span className="text-primary">Kami Hari Ini</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Tim kami siap membantu Anda menemukan solusi teknologi terbaik untuk kesuksesan bisnis
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {[
              {
                icon: Mail,
                title: 'Email',
                value: 'info@akasolusi.com',
                desc: 'Respon dalam 2 jam',
                href: 'mailto:info@akasolusi.com',
              },
              {
                icon: Phone,
                title: 'Telepon',
                value: '+62 (21) 2345-6789',
                desc: 'Dukungan 24/7',
                href: 'tel:+621234567890',
              },
              {
                icon: MapPin,
                title: 'Alamat',
                value: 'Jl. Teknologi No. 45',
                desc: 'Jakarta Pusat 12210',
                href: '#',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <a
                  key={idx}
                  href={item.href}
                  className="group flex gap-4 p-6 rounded-2xl border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:from-primary/30 group-hover:to-primary/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-foreground/60 font-medium text-sm">{item.value}</p>
                    <p className="text-foreground/40 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Contact Form - Will update below */}
          <div className="lg:col-span-2">
            {/* Form will be inserted here */}
            <div></div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Nama Lengkap"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Anda"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <input
                type="text"
                name="subject"
                placeholder="Subjek"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
              />

              <textarea
                name="message"
                placeholder="Pesan Anda..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-opacity-90 transition-all font-semibold flex items-center justify-center gap-2 group"
              >
                Kirim Pesan
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {submitted && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-700 dark:text-green-400 text-center">
                  Terima kasih! Pesan Anda telah dikirim dengan sukses.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
