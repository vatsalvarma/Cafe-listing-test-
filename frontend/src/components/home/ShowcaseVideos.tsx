import { motion } from 'framer-motion';

const FadeInText = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const ShowcaseVideos = () => {
  return (
    <div className="w-full bg-dark-900 text-white overflow-hidden">
      
      {/* SECTION 0: Sell Your Cafe Text Page */}
      <section className="w-full min-h-[70vh] flex items-center justify-center py-20 px-6 relative bg-dark-900 border-b border-white/5 overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] z-0"
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-accent/20 rounded-full blur-[120px] z-0"
        />

        {/* Left Floating Cafe Card */}
        <motion.div
          initial={{ opacity: 0, x: -200, rotate: -15 }}
          whileInView={{ opacity: 1, x: 0, rotate: -6 }}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
          className="hidden xl:block absolute left-12 top-1/2 -translate-y-1/2 w-72 h-80 rounded-2xl border border-white/20 overflow-hidden shadow-2xl z-20 bg-dark-800"
        >
          <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" alt="Cafe" />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6">
            <p className="text-white font-bold text-lg">The Rustic Bean</p>
            <p className="text-primary text-sm font-semibold flex items-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Sold for ₹45L
            </p>
          </div>
        </motion.div>

        {/* Right Floating Cafe Card */}
        <motion.div
          initial={{ opacity: 0, x: 200, rotate: 15 }}
          whileInView={{ opacity: 1, x: 0, rotate: 6 }}
          whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.4, delay: 0.2 }}
          className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2 w-72 h-80 rounded-2xl border border-white/20 overflow-hidden shadow-2xl z-20 bg-dark-800"
        >
          <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" alt="Cafe" />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6">
            <p className="text-white font-bold text-lg">Urban Brew Co.</p>
            <p className="text-primary text-sm font-semibold flex items-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> Just Listed
            </p>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "backOut" }}
            className="mb-8"
          >
            <span className="px-6 py-2.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-bold tracking-[0.2em] uppercase shadow-[0_0_20px_rgba(234,179,8,0.2)]">
              For Sellers
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-white tracking-tighter mb-2 leading-tight"
          >
            Sell Your Cafe.
          </motion.h2>

          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-7xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200 tracking-tighter mb-8 leading-tight"
          >
            Safely. Securely.
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl leading-relaxed mb-12"
          >
            Don't let your hard work go undervalued. Our platform provides a <motion.strong initial={{ color: "#9ca3af" }} whileInView={{ color: "#ffffff" }} transition={{ delay: 1.2, duration: 1 }} className="font-semibold">secure, confidential, and premium</motion.strong> environment to list your culinary business.
          </motion.p>

          <div className="flex gap-4 md:gap-6 flex-wrap justify-center w-full">
            {[
              { text: "100% Confidential", delay: 0.8, icon: "🔒" },
              { text: "Verified Buyers Only", delay: 1.0, icon: "✓" },
              { text: "Zero Upfront Fees", delay: 1.2, icon: "💎" }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40, scale: 0.8, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 30px -10px rgba(234,179,8,0.3)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: feature.delay, type: "spring" }}
                className="flex items-center gap-4 bg-white/5 border border-white/10 hover:border-primary/50 px-6 py-4 rounded-2xl backdrop-blur-md cursor-default transition-colors w-full sm:w-auto justify-center shadow-lg"
              >
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xl">
                  {feature.icon}
                </div>
                <span className="text-white font-medium tracking-wide">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1: Video Page 1 */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <video 
          src={`${import.meta.env.BASE_URL}vid1.mp4`} 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-4">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight"
          >
            Why Select <span className="text-primary">Our Platform?</span>
          </motion.h2>
        </div>
      </section>

      {/* SECTION 2: Explanation Page 1 */}
      <section className="w-full min-h-[70vh] flex items-center justify-center py-24 px-6 relative bg-dark-950">
        <div className="max-w-4xl mx-auto">
          <FadeInText>
            <h3 className="text-3xl md:text-4xl font-display text-primary mb-6">Elevating the Acquisition Experience</h3>
          </FadeInText>
          <FadeInText delay={0.2}>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12">
              We offer a premium, verified marketplace exclusively for high-profit cafe and restaurant businesses. Our seamless acquisition process is designed for serious buyers and sellers who value transparency and speed.
            </p>
          </FadeInText>
          <div className="grid md:grid-cols-3 gap-8">
            <FadeInText delay={0.4}>
              <div className="p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
                <h4 className="text-xl font-bold text-white mb-2">Verified Listings</h4>
                <p className="text-gray-400">Every business is physically and financially verified by our expert team.</p>
              </div>
            </FadeInText>
            <FadeInText delay={0.5}>
              <div className="p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
                <h4 className="text-xl font-bold text-white mb-2">Direct Contact</h4>
                <p className="text-gray-400">Cut out the middleman. Negotiate directly with actual business owners.</p>
              </div>
            </FadeInText>
            <FadeInText delay={0.6}>
              <div className="p-6 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
                <h4 className="text-xl font-bold text-white mb-2">Premium Valuations</h4>
                <p className="text-gray-400">Data-driven valuation models ensure you always pay the fair market price.</p>
              </div>
            </FadeInText>
          </div>
        </div>
      </section>

      {/* SECTION 3: Video Page 2 */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <video 
          src={`${import.meta.env.BASE_URL}vid2.mp4`} 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight"
          >
            What <span className="text-primary">We Do</span>
          </motion.h2>
        </div>
      </section>

      {/* SECTION 4: Explanation Page 2 */}
      <section className="w-full min-h-[70vh] flex items-center justify-center py-24 px-6 relative bg-dark-950">
        <div className="max-w-4xl mx-auto text-center">
          <FadeInText>
            <h3 className="text-3xl md:text-4xl font-display text-primary mb-6">Bridging Dreams and Reality</h3>
          </FadeInText>
          <FadeInText delay={0.2}>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-12">
              We connect aspiring entrepreneurs and expanding restaurant groups with established, profitable F&B businesses. We facilitate the entire lifecycle of discovery, negotiation, and handover.
            </p>
          </FadeInText>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <FadeInText delay={0.4}>
              <div className="p-8 border-l-4 border-primary bg-white/5">
                <h4 className="text-2xl font-bold text-white mb-3">Curated Marketplace</h4>
                <p className="text-gray-400 text-lg">Access an exclusive portfolio of off-market and premium public listings not found anywhere else.</p>
              </div>
            </FadeInText>
            <FadeInText delay={0.6}>
              <div className="p-8 border-l-4 border-primary bg-white/5">
                <h4 className="text-2xl font-bold text-white mb-3">End-to-end Support</h4>
                <p className="text-gray-400 text-lg">From initial discovery to legal paperwork and final handover, our platform guides you step-by-step.</p>
              </div>
            </FadeInText>
          </div>
        </div>
      </section>

      {/* SECTION 5: Video Page 3 (Landscape Right, Text Left) */}
      <section className="w-full min-h-screen flex flex-col lg:flex-row items-center bg-dark-900">
        <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
          <FadeInText>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight mb-6">
              How <span className="text-primary">Safe</span> It Is
            </h2>
          </FadeInText>
          <FadeInText delay={0.2}>
            <p className="text-xl text-gray-400">
              Security and trust are the foundation of our marketplace. Experience bank-grade safety at every transaction step.
            </p>
          </FadeInText>
        </div>
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative p-4 lg:p-12 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20"
          >
            <video 
              src={`${import.meta.env.BASE_URL}vid3.mp4`} 
              autoPlay 
              loop 
              muted 
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 6: Explanation Page 3 */}
      <section className="w-full min-h-[70vh] flex items-center justify-center py-24 px-6 relative bg-dark-950">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <FadeInText>
                <h3 className="text-3xl md:text-4xl font-display text-primary mb-6">Uncompromising Security Standard</h3>
              </FadeInText>
              <FadeInText delay={0.2}>
                <p className="text-xl text-gray-300 leading-relaxed mb-8">
                  Every listing on our platform undergoes rigorous due diligence. We verify financials, lease agreements, and operational metrics to ensure you get exactly what you pay for.
                </p>
              </FadeInText>
            </div>
            <div className="space-y-6">
              <FadeInText delay={0.4}>
                <div className="flex items-start gap-4 p-6 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-xl">1</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">Bank-grade Security</h4>
                    <p className="text-gray-400">Your data and communications are encrypted with industry-leading protocols.</p>
                  </div>
                </div>
              </FadeInText>
              <FadeInText delay={0.5}>
                <div className="flex items-start gap-4 p-6 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-xl">2</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">Verified Financials</h4>
                    <p className="text-gray-400">All P&L statements are cross-checked with tax filings before listing.</p>
                  </div>
                </div>
              </FadeInText>
              <FadeInText delay={0.6}>
                <div className="flex items-start gap-4 p-6 bg-white/5 rounded-xl border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-xl">3</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">Legal Escrow Assistance</h4>
                    <p className="text-gray-400">Secure payment routing and legal contract generation handled in-house.</p>
                  </div>
                </div>
              </FadeInText>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Video Page 4 (Landscape Right, Text Left) */}
      <section className="w-full min-h-screen flex flex-col lg:flex-row items-center bg-dark-900 border-t border-white/5">
        <div className="w-full lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center">
          <FadeInText>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight mb-6">
              Buy Your <span className="text-primary">Dream Cafe</span>
            </h2>
          </FadeInText>
          <FadeInText delay={0.2}>
            <p className="text-xl text-gray-400 mb-8">
              Start your dream from here. We provide the perfect launchpad for aspiring cafe owners to step into established, profitable businesses and make their culinary mark.
            </p>
          </FadeInText>
          <FadeInText delay={0.4}>
            <button className="px-8 py-4 bg-primary text-dark-900 font-bold rounded-xl hover:bg-primary/90 transition-colors w-fit">
              Explore Listings
            </button>
          </FadeInText>
        </div>
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative p-4 lg:p-12 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full h-full relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20"
          >
            <video 
              src={`${import.meta.env.BASE_URL}vid44.mp4`} 
              autoPlay 
              loop 
              muted 
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default ShowcaseVideos;
