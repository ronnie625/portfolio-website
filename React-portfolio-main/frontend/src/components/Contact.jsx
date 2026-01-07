import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, User, MessageSquare } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { portfolioData } from '../mock';

const Contact = () => {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;

    setFormStatus('Opening your email client...');

    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormStatus('');
    }, 2000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-white/70">Touch</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just a friendly chat!
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Contact Form Card */}
            <Card
              className="
                relative bg-slate-900/60 border border-white/20 rounded-xl
                transition-all duration-300 
                hover:border-white
                hover:shadow-[0_0_40px_rgba(255,255,255,0.5)]
              "
            >
              <div className="absolute inset-0 bg-white/10 blur-xl opacity-40 pointer-events-none" />

              <div className="relative z-10 p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 text-white/40" size={20} />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="
                          w-full pl-10 pr-4 py-3 bg-slate-800/50 rounded-lg text-white
                          border border-white/20
                          focus:outline-none focus:ring-2 focus:ring-white/50
                          transition-all placeholder-white/30
                        "
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      Your Email
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-white/40" size={20} />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="
                          w-full pl-10 pr-4 py-3 bg-slate-800/50 rounded-lg text-white
                          border border-white/20
                          focus:outline-none focus:ring-2 focus:ring-white/50
                          transition-all placeholder-white/30
                        "
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      Your Message
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 text-white/40" size={20} />
                      <textarea
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="
                          w-full pl-10 pr-4 py-3 bg-slate-800/50 rounded-lg text-white
                          border border-white/20 resize-none
                          focus:outline-none focus:ring-2 focus:ring-white/50
                          transition-all placeholder-white/30
                        "
                        placeholder="Your message here..."
                      />
                    </div>
                  </div>

                  {/* Button */}
                  <Button
                    type="submit"
                    className="
                      w-full bg-white text-slate-900 font-semibold py-3 text-lg
                      hover:bg-white/80 transition-all
                      shadow-[0_0_20px_rgba(255,255,255,0.4)]
                    "
                  >
                    <Send className="mr-2" size={20} />
                    Send Message
                  </Button>

                  {formStatus && (
                    <p className="text-center text-white/70 text-sm">{formStatus}</p>
                  )}
                </form>
              </div>
            </Card>

            {/* Contact Information */}
            <Card
              className="
                relative bg-slate-900/60 border border-white/20 rounded-xl
                transition-all duration-300 
                hover:border-white
                hover:shadow-[0_0_40px_rgba(255,255,255,0.5)]
              "
            >
              <div className="absolute inset-0 bg-white/10 blur-xl opacity-40 pointer-events-none" />

              <div className="relative z-10 p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

                {/* EMAIL */}
                <div className="mb-8">
                  <div className="
                    flex items-start gap-4 p-4 rounded-lg
                    bg-white/5 border border-white/10
                    hover:bg-white/10 transition-all
                  ">
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                      <Mail size={24} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-white/60 mb-1">Email Address</p>
                      <a
                        href={`mailto:${personal.email}`}
                        className="text-white font-medium hover:text-white/70 transition"
                      >
                        {personal.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* SOCIAL LINKS */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-white mb-4">Connect With Me</h4>
                  <div className="space-y-3">

                    {/* GitHub */}
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex items-center gap-3 p-4 rounded-lg
                        bg-white/5 border border-white/10
                        hover:bg-white/10 transition-all
                      "
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                        <Github size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-white/60">GitHub</p>
                        <p className="font-medium text-white">View My Repositories</p>
                      </div>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex items-center gap-3 p-4 rounded-lg
                        bg-white/5 border border-white/10
                        hover:bg-white/10 transition-all
                      "
                    >
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                        <Linkedin size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-white/60">LinkedIn</p>
                        <p className="font-medium text-white">Connect Professionally</p>
                      </div>
                    </a>

                  </div>
                </div>

                {/* EXTRA INFO */}
                <div className="p-4 bg-white/10 border border-white/20 rounded-lg">
                  <p className="text-white/80 text-sm leading-relaxed">
                    <span className="font-semibold">Open to opportunities!</span>  
                    I'm always interested in new projects, collaborations, and learning opportunities.
                  </p>
                </div>

              </div>
            </Card>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
