import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">
          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-5 text-lg text-slate-400">
            We'd love to hear from you. Reach out for collaborations,
            partnerships, or support.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">

          {/* Contact Form */}

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">

            <h2 className="text-3xl font-bold">
              Send a Message
            </h2>

            <form className="mt-8 space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-cyan-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-cyan-400"
              />

              <textarea
                rows={6}
                placeholder="Your Message"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-cyan-400"
              />

              <button
                className="flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-4 font-semibold hover:bg-cyan-400"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>

          </div>

          {/* Contact Info */}

          <div className="space-y-6">

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <Mail className="h-8 w-8 text-cyan-400" />
              <h3 className="mt-4 text-2xl font-bold">
                Email
              </h3>

              <p className="mt-2 text-slate-400">
                support@architectai.com
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <Phone className="h-8 w-8 text-cyan-400" />
              <h3 className="mt-4 text-2xl font-bold">
                Phone
              </h3>

              <p className="mt-2 text-slate-400">
                +92 300 1234567
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <MapPin className="h-8 w-8 text-cyan-400" />
              <h3 className="mt-4 text-2xl font-bold">
                Office
              </h3>

              <p className="mt-2 text-slate-400">
                Islamabad, Pakistan
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <Clock className="h-8 w-8 text-cyan-400" />
              <h3 className="mt-4 text-2xl font-bold">
                Working Hours
              </h3>

              <p className="mt-2 text-slate-400">
                Monday – Friday
                <br />
                9:00 AM – 6:00 PM
              </p>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}