"use client"

import { Mail, MapPin, MessageSquare } from "lucide-react"
import { ContactForm } from "@/components/contact/contact-form"

interface ContactSectionProps {
  contactEmail?: string
  location?: string
}

export function ContactSection({ contactEmail, location }: ContactSectionProps) {
  return (
    <section id="contact" className="bg-gradient-to-b from-background to-muted/20 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <span className="inline-block rounded-full border border-accent/40 bg-accent/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-accent mb-4">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Contact</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            General questions, press requests, and other messages can be shared here. For booking and feature inquiries, use the dedicated forms above.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-sm text-muted-foreground">Business inquiries</p>
                </div>
              </div>
              <p className="text-accent">{contactEmail || 'contact@treytrizzy.com'}</p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">Response Time</h3>
                  <p className="text-sm text-muted-foreground">Usually within</p>
                </div>
              </div>
              <p className="text-accent">24-48 hours</p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold">Based In</h3>
                  <p className="text-sm text-muted-foreground">Creating from</p>
                </div>
              </div>
              <p className="text-accent">{location || 'Memphis, TN'}</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-card/50 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-border/50">
            <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
