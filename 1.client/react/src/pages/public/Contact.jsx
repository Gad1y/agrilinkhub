import { Clock, Globe, Mail, MapPin, MessageCircle, MessageSquare, Phone, Send } from "lucide-react";

function Contact() {
  const contactInfo = [
    { icon: MapPin, title: "Location", detail: "Nyanza, Rwanda" },
    { icon: Mail, title: "Email", detail: "info@agrilinkhub.rw" },
    { icon: Phone, title: "Phone", detail: "+250 123 456 789" },
    { icon: Clock, title: "Business Hours", detail: "Mon-Fri: 9AM-6PM | Sat: 10AM-4PM" },
  ];

  const socialLinks = [
    { Icon: Globe, label: "Facebook" },
    { Icon: MessageCircle, label: "Twitter" },
    { Icon: Send, label: "LinkedIn" },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50/98 via-white/98 to-emerald-50/98" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-200/20 to-emerald-200/20 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-200/20 to-green-200/20 rounded-full blur-3xl -ml-48 -mb-48" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-black text-white px-5 py-3 border border-black shadow-lg hover:shadow-xl transition-all duration-300">
            <span className="text-xs font-bold uppercase tracking-wider">Get in Touch</span>
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
            We'd love to hear from you.
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-slate-600 leading-relaxed">
            Have questions? We're here to help. Reach out to our team and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-24 lg:grid-cols-[1.1fr_1fr] items-start">
          {/* Contact Form Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-12 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="mb-10">
              <h2 className="flex items-center gap-3 text-3xl font-bold text-slate-900">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-700 text-white shadow-lg">
                  <MessageSquare size={24} />
                </div>
                Send us a Message
              </h2>
              <p className="mt-3 text-base text-slate-600">Fill out the form below and we'll get back to you within 24 hours.</p>
            </div>

            <form className="space-y-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700 uppercase tracking-wide">Full Name *</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-base text-slate-900 placeholder:text-slate-500 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 hover:border-slate-400"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700 uppercase tracking-wide">Email Address *</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-base text-slate-900 placeholder:text-slate-500 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 hover:border-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Phone and Subject Row */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700 uppercase tracking-wide">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+250 788 000 000"
                    className="w-full rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-base text-slate-900 placeholder:text-slate-500 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 hover:border-slate-400"
                  />
                </div>

                <div className="space-y-2">
                  <label className="mb-2 block text-sm font-semibold text-slate-700 uppercase tracking-wide">Subject *</label>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-base text-slate-900 placeholder:text-slate-500 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 hover:border-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700 uppercase tracking-wide">Message *</label>
                <textarea
                  rows="6"
                  placeholder="Tell us about your inquiry..."
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-base text-slate-900 placeholder:text-slate-500 shadow-sm transition-all duration-200 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 hover:border-slate-400"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
              <button
                type="submit"
                className="w-full rounded-lg bg-black px-8 py-4 text-base font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:shadow-xl hover:bg-slate-900 active:scale-[0.98] flex items-center justify-center gap-2 hover:translate-y-[-2px] group"
              >
                <Send size={18} className="transition-transform group-hover:translate-x-1" />
                Send Message
              </button>
              </div>
            </form>
          </div>

          {/* Contact Information Sidebar */}
          <div className="space-y-8">
            {/* Contact Info Header */}
            <div className="pt-2">
              <p className="text-sm font-bold uppercase tracking-widest text-green-600">Contact Details</p>
              <h3 className="mt-3 text-3xl font-bold text-slate-900">Quick Contact Info</h3>
            </div>

            {/* Contact Info Cards */}
            <div className="space-y-5 pt-2">
              {contactInfo.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="group flex items-start gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:border-emerald-300 hover:shadow-lg hover:bg-emerald-50/20 cursor-pointer hover:translate-x-1"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-100 to-green-100 text-emerald-700 transition-all duration-300 group-hover:bg-black group-hover:text-white group-hover:shadow-lg">
                    <Icon size={22} />
                  </div>
                  <div className="flex-1 pt-1">
                    <h4 className="text-base font-bold text-slate-900">{title}</h4>
                    <p className="mt-2 text-sm text-slate-600 group-hover:text-emerald-700 transition-colors font-medium">{detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links Card */}
            <div className="mt-12 rounded-xl border border-black bg-black p-8 text-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:bg-slate-900">
              <h4 className="mb-6 flex items-center gap-3 text-xl font-bold">
                <Globe size={22} />
                Connect With Us
              </h4>
              <p className="mb-7 text-sm text-slate-300 leading-relaxed">Follow us on social media for updates and news.</p>
              <div className="flex gap-4">
                {socialLinks.map(({ Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    title={label}
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-all duration-300 hover:scale-125 hover:border-emerald-400 hover:bg-emerald-500/40 hover:text-emerald-300 hover:shadow-lg hover:shadow-emerald-500/30"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map or Additional Info Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white border-t border-slate-200 py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Visit Our Office</h2>
            <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">Located in Nyanza, Rwanda. We're open Monday to Saturday and ready to assist you.</p>
          </div>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group rounded-2xl border border-slate-200 bg-white p-12 shadow-md hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:translate-y-[-4px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 text-emerald-700 group-hover:from-black group-hover:to-slate-800 group-hover:text-white transition-all duration-300 group-hover:shadow-lg">
                <MapPin size={28} />
              </div>
              <h4 className="mt-8 text-lg font-bold text-slate-900">Address</h4>
              <p className="mt-3 text-base text-slate-600 group-hover:text-emerald-700 transition-colors">Nyanza, Rwanda</p>
            </div>
            <div className="group rounded-2xl border border-slate-200 bg-white p-12 shadow-md hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:translate-y-[-4px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 text-emerald-700 group-hover:from-black group-hover:to-slate-800 group-hover:text-white transition-all duration-300 group-hover:shadow-lg">
                <Mail size={28} />
              </div>
              <h4 className="mt-8 text-lg font-bold text-slate-900">Email</h4>
              <p className="mt-3 text-base text-slate-600 group-hover:text-emerald-700 transition-colors">info@agrilinkhub.rw</p>
            </div>
            <div className="group rounded-2xl border border-slate-200 bg-white p-12 shadow-md hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:translate-y-[-4px]">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-green-100 text-emerald-700 group-hover:from-black group-hover:to-slate-800 group-hover:text-white transition-all duration-300 group-hover:shadow-lg">
                <Phone size={28} />
              </div>
              <h4 className="mt-8 text-lg font-bold text-slate-900">Phone</h4>
              <p className="mt-3 text-base text-slate-600 group-hover:text-emerald-700 transition-colors">+250 123 456 789</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
