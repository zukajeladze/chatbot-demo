'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Bot, Calendar, Globe, Database, Building2, Clock, CheckCircle, Users, Sparkles, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-8 h-8 text-emerald-500" />
              <span className="text-xl font-bold text-black">INTIME</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-emerald-500 transition-colors">
                ფუნქციები
              </a>
              <a href="#how-it-works" className="text-gray-700 hover:text-emerald-500 transition-colors">
                როგორ მუშაობს
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-emerald-500 transition-colors">
                ფასები
              </a>
            </nav>
            <Link href="/demo">
              <button className="bg-emerald-500 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition-all hover:scale-105">
                სცადეთ დემო
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerContainer}
            >
              <motion.h1 
                variants={fadeInUp}
                className="text-5xl sm:text-6xl font-bold text-black mb-6 leading-tight"
              >
                ავტომატური ჯავშნების სისტემა WhatsApp-ით
              </motion.h1>
              <motion.p 
                variants={fadeInUp}
                className="text-xl text-gray-600 mb-8"
              >
                AI-ით გამართული, ქართულ ენაზე მოლაპარაკე ასისტენტი თქვენი ბიზნესისთვის
              </motion.p>
              <motion.div 
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="/demo">
                  <button className="w-full sm:w-auto bg-emerald-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-emerald-600 transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30">
                    სცადეთ დემო <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <a href="#features">
                  <button className="w-full sm:w-auto bg-white text-emerald-500 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-emerald-500 hover:bg-emerald-50 transition-all">
                    შეიტყვეთ მეტი
                  </button>
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-200">
                <div className="bg-emerald-500 rounded-t-xl p-4 -m-6 mb-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <span className="text-emerald-500 font-bold text-lg">ნ</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">ნინო - AI ასისტენტი</div>
                    <div className="text-emerald-100 text-sm">ონლაინ</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="bg-gray-100 rounded-2xl rounded-tl-sm p-4 max-w-[80%]">
                      <p className="text-gray-800">გამარჯობა! 👋 როგორ შემიძლია დაგეხმაროთ დღეს?</p>
                      <span className="text-xs text-gray-500 mt-2 block">14:30</span>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-end">
                    <div className="bg-emerald-500 rounded-2xl rounded-tr-sm p-4 max-w-[80%]">
                      <p className="text-white">მასაჟი მინდა ხვალ 15:00-ზე</p>
                      <span className="text-xs text-emerald-100 mt-2 block">14:31</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-gray-100 rounded-2xl rounded-tl-sm p-4 max-w-[80%]">
                      <p className="text-gray-800">შესანიშნავია! ✨ თქვენი ჯავშანი დადასტურებულია ხვალ 15:00-ზე</p>
                      <span className="text-xs text-gray-500 mt-2 block">14:31</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="text-center mt-12">
          <a href="#features">
            <ChevronDown className="w-8 h-8 text-emerald-500 mx-auto animate-bounce" />
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-black mb-4">ძირითადი ფუნქციები</h2>
            <p className="text-xl text-gray-600">ყველაფერი რაც თქვენს ბიზნესს სჭირდება</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: MessageCircle,
                title: '24/7 WhatsApp დაჯავშნა',
                description: 'მომხმარებლებს შეუძლიათ ჯავშნების მოწყობა ნებისმიერ დროს WhatsApp-ის მეშვეობით'
              },
              {
                icon: Globe,
                title: 'ქართული ენის მხარდაჭერა',
                description: 'ბუნებრივი ქართული ენით კომუნიკაცია AI ტექნოლოგიის გამოყენებით'
              },
              {
                icon: Calendar,
                title: 'Google Calendar ინტეგრაცია',
                description: 'ავტომატური სინქრონიზაცია თქვენს Google კალენდართან'
              },
              {
                icon: Bot,
                title: 'AI-ით გამართული',
                description: 'ჭკვიანური ინტენტის დადგენა და ბუნებრივი პასუხები'
              },
              {
                icon: Database,
                title: 'მომხმარებლის მონაცემების შენახვა',
                description: 'ავტომატური მომხმარებლის ინფორმაციის მართვა'
              },
              {
                icon: Building2,
                title: 'მრავალი ბიზნესი',
                description: 'მრავალჯერადი გამოყენების მხარდაჭერა სხვადასხვა ბიზნესისთვის'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-xl transition-all hover:scale-105"
              >
                <feature.icon className="w-12 h-12 text-emerald-500 mb-4" />
                <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-black mb-4">როგორ მუშაობს</h2>
            <p className="text-xl text-gray-600">მარტივი და ეფექტური პროცესი</p>
          </motion.div>

          <div className="relative">
            {[
              { step: 1, title: 'მომხმარებელი აგზავნის შეტყობინებას WhatsApp-ში', description: 'Customer sends WhatsApp message' },
              { step: 2, title: 'AI იგებს სურვილს ქართულად', description: 'AI understands intent in Georgian' },
              { step: 3, title: 'სისტემა ამოწმებს ხელმისაწვდომობას', description: 'System checks Google Calendar availability' },
              { step: 4, title: 'AI ეხმარება ჯავშნის მოწყობაში', description: 'AI guides through booking process' },
              { step: 5, title: 'ავტომატურად იქმნება ივენთი', description: 'Appointment automatically created in calendar' },
              { step: 6, title: 'მომხმარებელი იღებს დადასტურებას', description: 'Customer receives confirmation' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex items-center gap-6 mb-12"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg shadow-emerald-500/30">
                  {item.step}
                </div>
                <div className="flex-1 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Businesses Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-black mb-4">იდეალურია ნებისმიერი ბიზნესისთვის</h2>
            <p className="text-xl text-gray-600">ვისთვის არის INTIME?</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: '💇', name: 'სილამაზის სალონები', desc: 'Beauty Salons' },
              { icon: '🏥', name: 'კლინიკები', desc: 'Clinics' },
              { icon: '💪', name: 'ფიტნეს ტრენერები', desc: 'Fitness Trainers' },
              { icon: '💼', name: 'კონსულტანტები', desc: 'Consultants' },
              { icon: '🔧', name: 'სარემონტო სერვისები', desc: 'Repair Services' }
            ].map((business, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl text-center border border-gray-200 hover:shadow-xl transition-all hover:scale-105"
              >
                <div className="text-5xl mb-4">{business.icon}</div>
                <h3 className="font-bold text-black mb-2">{business.name}</h3>
                <p className="text-sm text-gray-600">{business.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-black mb-4">გამჭვირვალე ფასები</h2>
            <p className="text-xl text-gray-600">აირჩიეთ თქვენთვის შესაფერისი პაკეტი</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Basic',
                price: '₾50',
                period: '/თვე',
                features: [
                  'Single staff member',
                  '100 appointments per month',
                  'Basic features',
                  'Email support'
                ],
                popular: false
              },
              {
                name: 'Pro',
                price: '₾100',
                period: '/თვე',
                features: [
                  'Multiple staff members',
                  'Unlimited appointments',
                  'Analytics dashboard',
                  'Priority support'
                ],
                popular: true
              },
              {
                name: 'Enterprise',
                price: '₾150',
                period: '/თვე',
                features: [
                  'Multiple locations',
                  'API access',
                  'Custom integrations',
                  'Dedicated support'
                ],
                popular: false
              }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 border-2 ${
                  plan.popular ? 'border-emerald-500 shadow-2xl shadow-emerald-500/20 scale-105' : 'border-gray-200'
                } relative`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-black mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-black">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold transition-all ${
                  plan.popular
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : 'bg-gray-100 text-black hover:bg-gray-200'
                }`}>
                  აირჩიეთ პაკეტი
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits/Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Clock, title: 'დროის დაზოგვა', value: '10+', unit: 'საათი კვირაში' },
              { icon: CheckCircle, title: 'არასოდეს გამოტოვოთ ჯავშანი', value: '100%', unit: 'ხელმისაწვდომობა' },
              { icon: Users, title: 'მომხმარებლის კმაყოფილება', value: '95%+', unit: 'კმაყოფილი' },
              { icon: Sparkles, title: 'ავტომატური მენეჯმენტი', value: '24/7', unit: 'სერვისი' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-gradient-to-br from-emerald-50 to-white rounded-2xl border border-emerald-200"
              >
                <stat.icon className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <div className="text-4xl font-bold text-black mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 mb-2">{stat.unit}</div>
                <h3 className="font-semibold text-black">{stat.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-500 to-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              მზად ხართ დაიწყოთ?
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              სცადეთ INTIME დღესვე და გააუმჯობესეთ თქვენი ბიზნესი
            </p>
            <Link href="/demo">
              <button className="bg-white text-emerald-500 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-xl inline-flex items-center gap-2">
                სცადეთ უფასო დემო <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <MessageCircle className="w-6 h-6 text-emerald-500" />
                <span className="text-lg font-bold">INTIME</span>
              </div>
              <p className="text-gray-400">
                AI-ით გამართული WhatsApp ჯავშნების სისტემა ქართული ბიზნესებისთვის
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">პროდუქტი</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-emerald-500 transition-colors">ფუნქციები</a></li>
                <li><a href="#pricing" className="hover:text-emerald-500 transition-colors">ფასები</a></li>
                <li><Link href="/demo" className="hover:text-emerald-500 transition-colors">დემო</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">კომპანია</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">ჩვენ შესახებ</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">კონტაქტი</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">კარიერა</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">კონტაქტი</h3>
              <ul className="space-y-2 text-gray-400">
                <li>info@intime.ge</li>
                <li>+995 555 123 456</li>
                <li>თბილისი, საქართველო</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 INTIME Scheduler. ყველა უფლება დაცულია.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
