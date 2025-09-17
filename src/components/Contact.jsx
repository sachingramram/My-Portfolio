import { Mail, Phone, MapPin, FileDown } from "lucide-react";
import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
    const [status, setStatus] = useState(null);

    const onSubmit = (e) => {
        e.preventDefault();
        setStatus("Sending...");

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,   // from .env
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,  // from .env
                e.target,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY    // ← replace with EmailJS Public Key
            )
            .then(
                () => {
                    setStatus("Message sent successfully ✅");
                    e.target.reset();
                    setTimeout(() => setStatus(null), 4000);
                },
                (error) => {
                    console.error(error);
                    setStatus("Failed to send ❌");
                }
            );
    };

    return (
        <section id="contact" className="container-px">
            <div className="grid md:grid-cols-2 gap-8 items-start reveal">
                <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Contact</h2>
                    <p className="text-ink-muted">
                        Have a project in mind or want to collaborate? Drop a message — I usually respond within a day.
                    </p>
                    <div className="card p-4 space-y-2">
                        <p className="text-sm flex items-center gap-2">
                            <Mail size={18} className="text-brand" />
                            <span>
                                <span className="font-medium">Email:</span> sachinpal9352@gmail.com
                            </span>
                        </p>

                        <p className="text-sm flex items-center gap-2">
                            <Phone size={18} className="text-brand" />
                            <span>
                                <span className="font-medium">Contact:</span> +91-9352029293
                            </span>
                        </p>

                        <p className="text-sm flex items-center gap-2">
                            <MapPin size={18} className="text-brand" />
                            <span>
                                <span className="font-medium">Location:</span> Jaipur (Open to relocate)
                            </span>
                        </p>
                        <a
                            href="/resume.pdf"
                            download
                            className="btn-primary inline-flex items-center gap-2 mt-3"
                        >
                            <FileDown size={18} />
                            Download Resume
                        </a>
                    </div>
                </div>

                <form onSubmit={onSubmit} className="card p-6 grid gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Name</label>
                        <input name="name" required className="input" placeholder="Your name" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input name="email" type="email" required className="input" placeholder="you@example.com" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Message</label>
                        <textarea
                            name="message"
                            required
                            placeholder="Tell me a little about your project..."
                            className="textarea h-40"
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="btn-primary" type="submit">Send Message</button>
                        {status && <span className="text-sm text-ink-muted">{status}</span>}
                    </div>
                </form>
            </div>
        </section>
    );
}
