import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageSquare, Send, Sparkles, User } from 'lucide-react';
import { addMessage } from '../lib/firebase';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    try {
      // Save message to Firebase Firestore
      await addMessage({
        name: formData.name,
        email: formData.email,
        message: formData.message
      });

      // Also save to localStorage for immediate offline user history tracking
      const newMessage = {
        id: `msg-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: new Date().toISOString()
      };
      const savedMessagesStr = localStorage.getItem('aarav_messages');
      const savedMessages = savedMessagesStr ? JSON.parse(savedMessagesStr) : [];
      savedMessages.unshift(newMessage);
      localStorage.setItem('aarav_messages', JSON.stringify(savedMessages));

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      console.error('Error sending message:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-24 select-none">
      <div className="max-w-4xl mx-auto px-4 md:px-8 w-full relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#00E5FF] uppercase mb-2">
            CONNECT WITH ME
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white">
            Secure <span className="bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#FF3CAC] bg-clip-text text-transparent">Message Gateway</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] mt-4" />
        </div>

        {/* Contact Form Frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-[1px] bg-gradient-to-b from-white/10 to-white/5 shadow-2xl backdrop-blur-md overflow-hidden"
        >
          {/* Main frame container */}
          <div className="bg-[#070718]/90 rounded-[23px] p-8 md:p-10 border border-white/5 relative">
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-400 font-mono">
              <Sparkles className="w-3 h-3 text-[#00E5FF] animate-pulse" />
              <span>GATEWAY ENCRYPTED</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name Input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider text-gray-400 uppercase block">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      required
                      placeholder="Ident: John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={status === 'sending'}
                      className="w-full pl-10 pr-4 py-3 bg-[#050510]/80 border border-white/5 hover:border-white/15 focus:border-[#00E5FF]/40 text-xs font-mono text-white rounded-xl placeholder-gray-600 focus:outline-none focus:shadow-[0_0_15px_rgba(0,229,255,0.05)] transition-all disabled:opacity-50"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-mono tracking-wider text-gray-400 uppercase block">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="email"
                      required
                      placeholder="Addr: john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={status === 'sending'}
                      className="w-full pl-10 pr-4 py-3 bg-[#050510]/80 border border-white/5 hover:border-white/15 focus:border-[#8B5CF6]/40 text-xs font-mono text-white rounded-xl placeholder-gray-600 focus:outline-none focus:shadow-[0_0_15px_rgba(139,92,246,0.05)] transition-all disabled:opacity-50"
                    />
                  </div>
                </div>

              </div>

              {/* Message Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider text-gray-400 uppercase block">
                  Broadcast Payload
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-4.5 w-4 h-4 text-gray-500" />
                  <textarea
                    required
                    rows={5}
                    placeholder="Type your message details here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    disabled={status === 'sending'}
                    className="w-full pl-10 pr-4 py-3.5 bg-[#050510]/80 border border-white/5 hover:border-white/15 focus:border-[#FF3CAC]/40 text-xs font-mono text-white rounded-xl placeholder-gray-600 focus:outline-none focus:shadow-[0_0_15px_rgba(255,60,172,0.05)] transition-all resize-none disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Submit Button with AnimatePresence Feedback */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
                <div className="text-[10px] font-mono text-gray-500 uppercase">
                  * Transmission speed: Instantaneous
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'success'}
                  className="magnetic-btn w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] hover:scale-[1.02] active:scale-[0.98] text-white font-sans text-xs uppercase tracking-wider font-bold rounded-xl shadow-[0_0_20px_rgba(0,229,255,0.25)] hover:shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status === 'idle' && (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                  {status === 'sending' && (
                    <>
                      <span>Broadcasting...</span>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    </>
                  )}
                  {status === 'success' && (
                    <span>Transmission Successful</span>
                  )}
                </button>
              </div>

            </form>

            {/* Success Prompt Overlay */}
            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#070718]/95 z-20 rounded-[23px] flex flex-col items-center justify-center p-6 text-center select-none"
                >
                  <div className="w-16 h-16 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] mb-4 shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                    <Sparkles className="w-8 h-8 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">
                    Transmission Established!
                  </h3>
                  <p className="text-xs text-gray-400 max-w-sm font-mono leading-relaxed">
                    Message routed successfully. Handshake completed. Aarav Malik has been notified.
                  </p>
                  <div className="text-[9px] font-mono text-gray-600 uppercase mt-8 animate-pulse">
                    Gateway secure // Connection closed
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
