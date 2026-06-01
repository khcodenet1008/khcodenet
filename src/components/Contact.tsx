import { Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { sendContactMessage } from '../services/contact';

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus('sending');

    const form = event.currentTarget;

    try {
      await sendContactMessage(form);
      form.reset();
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-300/60 via-slate-50 to-slate-50 dark:from-slate-700/60 dark:via-slate-900 dark:to-slate-900 transition-colors duration-300 z-0"></div>
      
      <div className="container px-6 mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Start a Project
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-lg transition-colors duration-300">
            Looking for a dedicated team to build your next application? 
            Reach out and let's discuss how we can help.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10 p-8 md:p-12 rounded-2xl transition-colors duration-300 shadow-sm dark:shadow-none"
        >
          <form
            method="POST"
            action="/api/contact"
            className="space-y-6"
            onSubmit={handleSubmit}
          >
            <p className="hidden">
              <label>
                Do not fill this out: <input name="botField" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="companyName" className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors duration-300">Company Name</label>
                <input 
                  type="text" 
                  id="companyName"
                  name="companyName"
                  required
                  maxLength={120}
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-white/20 transition-all duration-300"
                  placeholder="Your company"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors duration-300">Phone</label>
                <input 
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  maxLength={40}
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-white/20 transition-all duration-300"
                  placeholder="+855 12 345 678"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors duration-300">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                maxLength={254}
                className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-white/20 transition-all duration-300"
                placeholder="hello@company.com"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="projectDescription" className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors duration-300">Project Description</label>
              <textarea 
                id="projectDescription"
                name="projectDescription"
                required
                maxLength={3000}
                rows={5}
                className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-white/20 transition-all duration-300 resize-none"
                placeholder="Tell us about your requirements..."
              ></textarea>
            </div>
            <button 
              type="submit"
              disabled={submitStatus === 'sending'}
              className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg px-6 py-4 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-slate-100 disabled:cursor-wait disabled:opacity-60 transition-colors duration-300"
            >
              {submitStatus === 'sending' ? 'Sending...' : 'Send Message'}
              <Send size={18} />
            </button>
            <p className="min-h-6 text-center text-sm font-medium text-slate-600 dark:text-slate-300" aria-live="polite">
              {submitStatus === 'success' && 'Message sent. We will get back to you soon.'}
              {submitStatus === 'error' && 'Message could not be sent. Please try again.'}
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
