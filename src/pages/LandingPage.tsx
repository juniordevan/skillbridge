import { motion } from 'motion/react';
import { Rocket, PlayCircle, CheckCircle2, BrainCircuit, LineChart, GraduationCap, Briefcase, SignalHigh, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold tracking-widest uppercase">
              <CheckCircle2 className="w-4 h-4" />
              Digital Career Readiness
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-primary leading-[1.1]">
              Buktikan Skill-mu <br /><span className="text-secondary">Sebelum Melamar.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
              Bukan sekadar CV, tapi simulasi kerja nyata. Temukan kecocokan kariermu lewat <span className="font-bold text-on-surface underline decoration-secondary-container decoration-4">Decision Training</span> dalam 5 menit.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/simulation" className="flex items-center gap-2 px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg hover:shadow-xl transition-all active:scale-95 group">
                Mulai Simulasi Gratis
                <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="flex items-center gap-2 px-8 py-4 bg-surface-container-high text-primary rounded-xl font-bold text-lg hover:bg-surface-container-highest transition-all">
                Lihat Demo Skenario
                <PlayCircle className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-3xl -rotate-3 scale-105"></div>
            <div className="relative bg-surface-container-lowest p-4 rounded-3xl no-line-shadow border border-outline-variant/10">
              <img 
                alt="Professional Workspace" 
                className="rounded-2xl w-full h-[500px] object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKEmdDWl3ljVgeU6y0zfofoiTbxLEumgVupYDF8ehmI9w4xOnXOnqMvW9Ri1rUGYlf71_I31FEVMei4bD34yOABwi0zBsu6hFP8TZpyTW8LC6J5-uQQBVS-zozHzk7UGcdgFKIPS-fq4_MHjcACXyLOVt8Cx9mTSXL8TiNzybqRwekqHD-oEfSJnbhEHJwAKrympecDAa4rUDQswdVrE0zavEEJNV6MnqickCurjQKfmPiEzh4YpXs48HEvg--52r-m8r3jUySDD4"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-on-secondary p-6 rounded-2xl shadow-xl max-w-[200px]">
                <p className="text-xs uppercase font-bold tracking-widest opacity-80 mb-2">Success Rate</p>
                <p className="text-3xl font-extrabold">+85%</p>
                <p className="text-sm font-medium mt-1">Faster Job Landing</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-primary mb-4 tracking-tight">Cara Kerja SkillBridge</h2>
              <p className="text-on-surface-variant text-lg">Proses kurasi cerdas untuk menjembatani antara bangku kuliah dan dunia kerja profesional.</p>
            </div>
            <div className="flex items-center gap-4 text-primary font-bold text-sm tracking-widest uppercase">
              Simulation <ArrowRight className="w-4 h-4" /> Insight <ArrowRight className="w-4 h-4" /> Learning <ArrowRight className="w-4 h-4" /> Job
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Simulasi', desc: 'Hadapi skenario kerja nyata dalam lingkungan virtual yang aman namun menantang.', icon: BrainCircuit, color: 'primary' },
              { title: 'Insight', desc: 'Dapatkan Career Fit Score & Skill Gap Analysis yang mendalam dan objektif.', icon: LineChart, color: 'secondary' },
              { title: 'Learning', desc: 'Kejar ketertinggalan dengan modul mikro yang dirancang oleh praktisi industri.', icon: GraduationCap, color: 'on-tertiary-container' },
              { title: 'Jobs', desc: 'Lamar lowongan yang benar-benar cocok dengan profil hasil simulasimu.', icon: Briefcase, color: 'outline' }
            ].map((step, i) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-container-lowest p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow group border-t-4"
                style={{ borderTopColor: `var(--color-${step.color})` }}
              >
                <div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Scenarios */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4 tracking-tight">Skenario Populer Minggu Ini</h2>
            <p className="text-on-surface-variant">Pilih simulasi yang paling relevan dengan minat kariermu.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Digital Marketing Specialist', 
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAqdzHc_bFNBQPHKR9GbrM9vhsobnh-j6NpKRbDabjj8p4hf8TOD51xGnvYuPBVEu5nRdnA6bGJJTyZVap11GYJfZ7OxmvPZ85QIJvQwFDQzg0l1-lGu0LuLPfX9lTXV5iUm380HnPzDu79vroPkhHnk78BKdXwzIc3MiJXg2RkCAyAlwyt0tnynx99dCERWQ28csSiwyh8jd3Pc6qJLbrHk7WXIeyDUIa6-Zb1p_yOhUk1iMfrJW8gTf5RGEQwfkv3wy6kz7fms0',
                popular: true,
                new: true,
                time: '10 min'
              },
              { 
                title: 'Junior Software Engineer', 
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCp2mPoDyo0E3ZhHAbajovnZR2auYVd8zzcWaQb_rI7qtrtvD7JIwGusF3UGt4CoD3I4b5xZ13J6B24aFFXjIfh7W6j-alkmxdH4032D1uxO1NCXwSnjaXC-9xyU5dxq7OWLtJ-4Sr5kDIxqHOr7Ifd2d8G76yuw1RnKMI8q8kfCW91zjHe2FCCj46e87UHgS0XKuoKCzJ6cb0-ZC8pktCOAa_h2AqcGf-vOKeTrs0ftn1XSrhxhq3PBb_-khDXHseq7VJ67gOEDRQ',
                time: '8 min'
              },
              { 
                title: 'Business Data Analyst', 
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBd-XDSDewWK-SQjCoRZF9KgHy6OhDrnhJj_ZvhiSKPi8N0bAJKbQwEqcSuxaL5zT0-qCUwgTP28EhnRfSJYzXzZMug3x0wFTuHwoeJnzmQc_Ri6VDA8S6iEfnKexKxvgNuu4L8K5w6nElHWopEakSXST8YNYT0F1i6Mgexbxrs1VdH13_V3YEOODVPa_SnVHOC7fqVAFcquEn54Phi6y4heVM8a_vqdILjuC9e5Z6_mV_REACLwG2aaq-rqQvWmk02g8Mhh9eLUZA',
                time: '5 min'
              }
            ].map((card, i) => (
              <motion.div 
                key={card.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface-container hover:bg-surface-container-high transition-colors rounded-3xl overflow-hidden flex flex-col h-full group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    alt={card.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={card.img}
                    referrerPolicy="no-referrer"
                  />
                  {card.popular && (
                    <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Popular</div>
                  )}
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-primary leading-tight">{card.title}</h3>
                    {card.new && (
                      <div className="bg-secondary-container text-on-secondary-container px-2 py-1 rounded text-[10px] font-bold">NEW</div>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-on-surface-variant font-medium mb-8">
                    <span className="flex items-center gap-1"><SignalHigh className="w-3 h-3" /> Beginner</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {card.time}</span>
                  </div>
                  <div className="mt-auto">
                    <Link to="/simulation" className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-container transition-colors shadow-lg shadow-primary/10">
                      Mulai <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Preview Section */}
      <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-tight">
                Pamerkan Hasil Kerjamu di <span className="text-secondary">Showcase.</span>
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Sudah menyelesaikan simulasi? Jangan biarkan hasilnya mengendap. Publikasikan portofolio terbaikmu dan biarkan recruiter melihat potensimu secara langsung.
              </p>
              <ul className="space-y-4">
                {[
                  'Bangun portofolio profesional secara instan',
                  'Dapatkan feedback dari komunitas & mentor',
                  'Tingkatkan visibilitas di mata recruiter'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-on-surface font-medium">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/showcase" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg hover:shadow-xl transition-all active:scale-95 group">
                Lihat Showcase
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="bg-white p-3 rounded-2xl shadow-lg rotate-3">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAqdzHc_bFNBQPHKR9GbrM9vhsobnh-j6NpKRbDabjj8p4hf8TOD51xGnvYuPBVEu5nRdnA6bGJJTyZVap11GYJfZ7OxmvPZ85QIJvQwFDQzg0l1-lGu0LuLPfX9lTXV5iUm380HnPzDu79vroPkhHnk78BKdXwzIc3MiJXg2RkCAyAlwyt0tnynx99dCERWQ28csSiwyh8jd3Pc6qJLbrHk7WXIeyDUIa6-Zb1p_yOhUk1iMfrJW8gTf5RGEQwfkv3wy6kz7fms0" className="rounded-xl aspect-square object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="bg-white p-3 rounded-2xl shadow-lg -rotate-2">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCp2mPoDyo0E3ZhHAbajovnZR2auYVd8zzcWaQb_rI7qtrtvD7JIwGusF3UGt4CoD3I4b5xZ13J6B24aFFXjIfh7W6j-alkmxdH4032D1uxO1NCXwSnjaXC-9xyU5dxq7OWLtJ-4Sr5kDIxqHOr7Ifd2d8G76yuw1RnKMI8q8kfCW91zjHe2FCCj46e87UHgS0XKuoKCzJ6cb0-ZC8pktCOAa_h2AqcGf-vOKeTrs0ftn1XSrhxhq3PBb_-khDXHseq7VJ67gOEDRQ" className="rounded-xl aspect-square object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white p-3 rounded-2xl shadow-lg -rotate-3">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd-XDSDewWK-SQjCoRZF9KgHy6OhDrnhJj_ZvhiSKPi8N0bAJKbQwEqcSuxaL5zT0-qCUwgTP28EhnRfSJYzXzZMug3x0wFTuHwoeJnzmQc_Ri6VDA8S6iEfnKexKxvgNuu4L8K5w6nElHWopEakSXST8YNYT0F1i6Mgexbxrs1VdH13_V3YEOODVPa_SnVHOC7fqVAFcquEn54Phi6y4heVM8a_vqdILjuC9e5Z6_mV_REACLwG2aaq-rqQvWmk02g8Mhh9eLUZA" className="rounded-xl aspect-square object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="bg-white p-3 rounded-2xl shadow-lg rotate-2">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKEmdDWl3ljVgeU6y0zfofoiTbxLEumgVupYDF8ehmI9w4xOnXOnqMvW9Ri1rUGYlf71_I31FEVMei4bD34yOABwi0zBsu6hFP8TZpyTW8LC6J5-uQQBVS-zozHzk7UGcdgFKIPS-fq4_MHjcACXyLOVt8Cx9mTSXL8TiNzybqRwekqHD-oEfSJnbhEHJwAKrympecDAa4rUDQswdVrE0zavEEJNV6MnqickCurjQKfmPiEzh4YpXs48HEvg--52r-m8r3jUySDD4" className="rounded-xl aspect-square object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="bg-primary text-on-primary rounded-[2.5rem] p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 blur-[120px] rounded-full -mr-48 -mt-48"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">Siap Memulai Perjalanan Kariermu?</h2>
              <p className="text-on-primary/70 text-lg mb-10 max-w-md">92% lulusan SkillBridge merasa lebih percaya diri saat menghadapi interview pertama mereka.</p>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuAW48oOT2XE0igOxlmuvsPHGlXbyDi8vh30AzM34HTORnRQDQ1pUZf9h9G6mjPcBxSSwkuBqw1mplRjkQABQH0WFIGA3F54gcCDdB0dViXGXJ9LScFFVIrr2zvBiyWZwAjHTJihQbkmGgrDBUOzOjqDhvGTQ1HsXRHQCJgiv2ytRuCpBY6Ao2EDK1Ua3NxuyrQKT26m-vT38bzek_s0P5_7gAWKFfLiwDxJxzzotpPRGPGCgoUCntcOx5N2hKTapIDRiMw6YWxc46Q',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCkHKr2tqbcHW3N9_Rr9vV1Mt0-bcDQXerYmMI2i1pDCpjqyLRGLhp5oO3J8uuGJHgw_4h5G7qe0XrFLJp8ncNnwWGOeozW8964CrthqaFqnVfrf6jIX_IJ38tffVvU_Wex0tTziwVfGvCjP_11KqPqe2FaowlUHU8Ngw6-OwLPUUJj0TsG7tdJvxK48v3i_8XAK44haksSG3TChjSMmbihvHbMwp1fcdNfeO1OOZ2zAbc-J2mKwl4OQJcaMXwRMmDsf0jcQKUeSeg',
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuDwuYU0ayaF57T6X90DubFje9xWwz3AD6mD6P7BMygoAJTqeU92JRY30lNxe7qRfoYplcdZ-Q71elkuwPNnS-IFpXgx7KehGPBPkp8426avg0lJNsPUc1O4P02uNayOpls_hk54PXntVFV8oALTYB_qOZC6VyyWk5zYMFFOfiamvripMCBi77Rw470yALwJf9QTtjXK65UiN2StYhysX3LeNexucW1Aujle8_EXdJs8hqi7IkWR_GnvG_Mo_bzueooLK_LQJTvIj78'
                  ].map((src, i) => (
                    <img key={i} alt="User" className="w-12 h-12 rounded-full border-2 border-primary object-cover" src={src} referrerPolicy="no-referrer" />
                  ))}
                  <div className="w-12 h-12 rounded-full border-2 border-primary bg-secondary flex items-center justify-center text-xs font-bold">+10k</div>
                </div>
                <p className="text-sm font-medium">Bergabung dengan 10,000+ lulusan sukses lainnya.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold uppercase tracking-widest text-secondary-container">Career Readiness Score</span>
                  <span className="text-2xl font-black">88%</span>
                </div>
                <div className="w-full bg-primary-container h-3 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full w-[88%] rounded-full"></div>
                </div>
                <p className="mt-4 text-xs text-on-primary/60 italic">"Simulasi ini membantu saya memahami ekspektasi riil di industri IT bahkan sebelum saya lulus."</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
