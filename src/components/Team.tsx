import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';

const team = [
  {
    name: 'Sotheara.',
    role: 'Lead Architect',
    bio: '9+ years full stack development experience. a passionate teacher.',
    initials: 'SR',
    color: 'bg-[#E52521]', // Mario Red
    textColor: 'text-white border-white',
    iconHover: 'hover:text-amber-200'
  },
  {
    name: 'Chanmila.',
    role: 'DevOps Engineer',
    bio: 'Passionate about pixel-perfect UIs and smooth user experiences.',
    initials: 'VT',
    color: 'bg-[#43B047]', // Luigi Green
    textColor: 'text-white border-white',
    iconHover: 'hover:text-yellow-200'
  },
  {
    name: 'Bunhong.',
    role: 'Full Stack Developer',
    bio: 'Bridging the gap between databases and dynamic frontends.',
    initials: 'CK',
    color: 'bg-[#FBD000]', // Star Yellow
    textColor: 'text-black border-black',
    iconHover: 'hover:text-slate-700'
  },
  {
    name: 'Len.',
    role: 'Full Stack and Mobile Developer',
    bio: 'Ensuring our deployments are resilient, automated, and secure.',
    initials: 'PM',
    color: 'bg-[#00439C]', // Mario Blue
    textColor: 'text-white border-white',
    iconHover: 'hover:text-sky-200'
  }
];

export function Team() {
  return (
    <section id="team" className="relative py-24 bg-slate-950 text-white overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(125deg, #020617 0%, #082f49 30%, #172554 58%, #052e16 82%, #020617 100%)',
          backgroundSize: '300% 300%',
        }}
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 18,
          ease: 'linear',
          repeat: Infinity,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-70"
        style={{
          backgroundImage: 'radial-gradient(circle at 12% 18%, rgba(14, 165, 233, 0.22), transparent 30%), radial-gradient(circle at 88% 24%, rgba(245, 158, 11, 0.12), transparent 28%), radial-gradient(circle at 58% 92%, rgba(16, 185, 129, 0.18), transparent 34%)',
        }}
      />
      <div className="container px-6 mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-20">
          <h2 className="inline-block px-4 py-2 text-3xl md:text-5xl font-display font-bold text-white border-4 border-white bg-slate-950/80 backdrop-blur-sm shadow-[8px_8px_0_0_#ffffff] mb-6 tracking-tight">
            The Team
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg mt-4">
            Meet the engineers behind the code. A collaborative group of Khmer developers 
            focused on delivering quality software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group"
            >
              <div 
                className={`h-full ${member.color} ${member.textColor} p-8 border-4 border-white shadow-[8px_8px_0_0_#ffffff] hover:-translate-y-2 hover:-translate-x-2 hover:shadow-[16px_16px_0_0_#ffffff] transition-all duration-300 flex flex-col items-center text-center`}
              >
                <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 text-2xl font-bold font-display border-4 border-slate-900 bg-white text-slate-900 overflow-hidden">
                  {member.initials}
                </div>
                
                <h3 className="text-xl font-bold font-mono mb-2 tracking-tighter">
                  <span className="opacity-60">&lt;</span>
                  {member.name}
                  <span className="opacity-60">/&gt;</span>
                </h3>
                
                <div className="text-sm font-bold uppercase tracking-wider mb-4 opacity-90 border-b-2 border-current pb-2 w-full">
                  {member.role}
                </div>
                
                <p className="text-sm mb-8 leading-relaxed font-medium flex-grow">
                  {member.bio}
                </p>
                
                <div className="flex justify-center gap-5 mt-auto">
                  <a href="#" className={`transition-colors ${member.iconHover}`}>
                    <Github size={22} strokeWidth={2.5} />
                  </a>
                  <a href="#" className={`transition-colors ${member.iconHover}`}>
                    <Linkedin size={22} strokeWidth={2.5} />
                  </a>
                  <a href="#" className={`transition-colors ${member.iconHover}`}>
                    <Mail size={22} strokeWidth={2.5} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
