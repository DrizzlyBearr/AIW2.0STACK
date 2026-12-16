import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEOMeta from '../components/SEOMeta'
import MohApplyForm from '../components/MohApplyForm'

// The ad landing page for University of Moh' (Kat, 16 December 2026). Google
// disapproved the ads for "Unreliable claims", and the likely cause is the
// earnings figures, screenshots and videos on /university-of-moh. This page
// carries the same offer without any of them: the tracks, how it works, who it
// is for, the questions and the application form. It is for ad traffic only,
// so it is kept out of search and the sitemap (scripts/prerender.js, NOINDEX).
// The full page with student results stays where it is for everyone else.

const tracks = [
  {
    label: 'Appointment setter',
    price: 'R5,000',
    time: 'About 3 days of 2-hour sessions, plus role-plays',
    blurb: 'Book qualified sales meetings for a business: get past the front desk, find out who decides, and get the meeting in the diary.',
    modules: ['How buyers think', 'The language of sales', 'Finding the real problem', 'Building trust fast', 'Handling objections'],
  },
  {
    label: 'Sales closer',
    price: 'R7,000',
    time: 'About 3 days of 2-hour sessions, plus role-plays',
    blurb: 'Take the calls setters book and turn them into signed, paid deals.',
    modules: ['Closing', 'Negotiation and price', 'Reading people', 'Keeping clients', 'Scaling yourself'],
  },
  {
    label: 'The full journey',
    price: 'R10,000',
    time: 'About 6 days of 2-hour sessions, plus role-plays',
    blurb: 'Setter and closer: all ten modules and both sets of role-plays. The best value if you want to go all the way.',
    modules: ['All ten modules', 'Setter and closer role-plays', 'Both seats on a sales team'],
    best: true,
  },
]

const steps = [
  ['Learn', 'One-on-one sessions through the modules for your track. Each module has a short test, so you know you have it before you move on.'],
  ['Practise', 'Role-plays of 1 to 2 hours: real scenarios, a partner playing the prospect, and a scoring sheet. This is where it sticks.'],
  ['Find contracts', 'Every track ends with finding contracts: where companies post this work, how to stand out, proposals that get replies, and your first client call.'],
  ['Get prepped for it', 'When you land a contract, we prep you for it personally: their offer, your script, and your first calls.'],
  ['Keep growing', 'Mentorship and the University of Moh\' network, with group sessions as more people reach the same level.'],
]

const pains = [
  'You want to earn from sales, but nobody has ever shown you how it actually works',
  'You have watched the videos and read the tips, and you still freeze when a real prospect picks up',
  'You would take a contract tomorrow, but you do not know where companies post this work or how to stand out',
]

const stack = [
  ['One-on-one sessions', 'Your modules taught to you, not to a room. Ask anything, go back over anything, move at your pace.'],
  ['A short test after every module', 'You know you have it before you move on, so nothing is left half understood.'],
  ['Role-plays that feel like the real thing', '1 to 2 hours with a partner playing the prospect and a scoring sheet, so you hear what works before it counts.'],
  ['A module on finding contracts', 'Where companies post this work, how to stand out, proposals that get replies, and how to handle your first client call.'],
  ['Personal prep when you land one', 'Their offer, your script and your first calls, worked through with you.'],
  ['Mentorship and the network afterwards', 'You are not left alone once the sessions end. Ask, share and learn with others on the same path.'],
]

const forYou = [
  'You want to learn to sell, whether you are working, between jobs, studying or freelancing',
  'You are comfortable on the phone and on WhatsApp, or ready to get comfortable',
  'You have a laptop, steady internet and about 10 hours a week',
  'You will do the work between sessions: practice, proposals and follow-ups',
]

const faqs = [
  ['How is this different from free sales videos?', 'Videos do not listen to you, correct you or make you practise out loud. Here a real person trains you one on one, plays the prospect in role-plays, scores you, and then helps you find and prepare for real contracts.'],
  ['I work full time. Can I still do it?', 'Yes. Sessions are booked around your job, in 2-hour blocks. You need about 10 hours a week in total, including practice between sessions.'],
  ['I get nervous on the phone. Is this for me?', 'Most people do at the start. That is what the role-plays are for: you practise with someone who is on your side, until the words come easily.'],
  ['Do I need sales experience?', 'No. The setter track starts from the beginning. If you have sold before, the closer track or the full journey may suit you better, and we will tell you honestly which fits when we talk.'],
  ['Is this a job?', 'No. It is paid one-on-one training. We teach you the skill and show you how to find contracts. We do not employ you, and no one can promise you a contract or an income.'],
  ['Can I pay in instalments?', 'Yes. Payment plans are available on every track. Just ask when we talk and we will work out one that suits you.'],
  ['What if it is not for me?', 'You get a full refund if nothing has been set up yet. Once you start module 1 a partial refund applies, and after module 3 there is no refund.'],
  ['Do I need to buy anything else?', 'Some of the places where companies post contracts charge a small fee to apply. Set aside a little budget for that from day one, and we will show you how to spend it well.'],
  ['Where does the training happen?', 'Online, one on one, with the course inside our platform, Command, so your modules, tests and role-play scores are all in one place.'],
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: "University of Moh'",
  description: 'One-on-one sales training for appointment setters and closers, with role-plays, and a module on finding contracts.',
  provider: { '@type': 'Organization', name: 'Millionaire Contracts', url: 'https://www.millionairecontracts.com' },
  offers: [
    { '@type': 'Offer', name: 'Appointment setter', price: '5000', priceCurrency: 'ZAR' },
    { '@type': 'Offer', name: 'Sales closer', price: '7000', priceCurrency: 'ZAR' },
    { '@type': 'Offer', name: 'The full journey', price: '10000', priceCurrency: 'ZAR' },
  ],
}

export default function UniversityOfMohApply() {
  // The sticky apply button hides once the application form is on screen.
  const [formInView, setFormInView] = useState(false)
  useEffect(() => {
    const el = document.getElementById('apply')
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(([e]) => setFormInView(e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <SEOMeta
        title="University of Moh': apply for one-on-one sales training"
        description="One-on-one sales training from Millionaire Contracts. Learn appointment setting or closing, practise in role-plays, and learn how to find contracts."
        path="/university-of-moh/apply"
        schema={schema}
      />
      <Navbar />

      <section className="bg-mc-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'linear-gradient(#d8920e 1px, transparent 1px), linear-gradient(90deg, #d8920e 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <span className="section-label mb-4 block">University of Moh&apos; by Millionaire Contracts</span>
            <h1 className="font-headline text-4xl md:text-6xl font-black text-white leading-tight mb-5">
              Learn to sell, one on one, from the people who <span className="text-mc-gold">sell for a living</span>
            </h1>
            <p className="font-body text-gray-200 text-xl leading-relaxed mb-6">
              We train you as an appointment setter or a closer, practise real calls with you until it feels natural, then show you how to find contracts and prep you personally when you land one
            </p>
            <ul className="space-y-2 mb-8">
              {['Built for beginners. We start from the first lesson', 'Training is one on one, booked around your life', 'Payment plans on every track', 'Full refund if nothing has been set up yet'].map((t) => (
                <li key={t} className="flex gap-3 font-body text-gray-200"><span className="text-mc-gold font-bold">✓</span><span>{t}</span></li>
              ))}
            </ul>
            <a href="#apply" className="btn-primary inline-block">Apply in 2 minutes</a>
            <p className="font-body text-gray-400 text-sm mt-4">More than 15 students have been through University of Moh&apos;</p>
            <p className="font-body text-gray-500 text-sm mt-3 max-w-xl">
              Paid one-on-one sales training from R5,000, not a job offer. Private coaching, not an accredited qualification. No guarantee of employment or income
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mc-cream py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="section-label mb-3 block">Sound familiar?</span>
          <ul className="space-y-4 mb-8">
            {pains.map((t) => (
              <li key={t} className="flex gap-3 font-body text-gray-700 text-lg"><span className="text-mc-gold font-bold">•</span><span>{t}</span></li>
            ))}
          </ul>
          <p className="font-headline text-2xl font-black text-mc-teal leading-tight">
            Sales is a skill, and skills are learned by practising with someone who can show you what good sounds like. That is exactly what this is
          </p>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-screen-lg mx-auto">
          <span className="section-label mb-3 block">What you get</span>
          <h2 className="font-headline text-3xl md:text-4xl font-black text-mc-teal leading-tight mb-10">
            Everything you need to go from first lesson to first contract call
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {stack.map(([t, d]) => (
              <div key={t} className="flex gap-4 rounded-2xl border border-gray-200 p-5">
                <span className="text-mc-gold font-black text-xl leading-none mt-1">✓</span>
                <div>
                  <p className="font-headline font-bold text-mc-teal text-lg">{t}</p>
                  <p className="font-body text-gray-600">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mc-dark py-20 px-6">
        <div className="max-w-screen-lg mx-auto">
          <span className="section-label mb-3 block">Past students</span>
          <h2 className="font-headline text-3xl md:text-4xl font-black text-white leading-tight mb-3">
            Hear from past students
          </h2>
          <p className="font-body text-gray-400 mb-10 max-w-2xl">
            Two people who trained with us, talking about the training in their own words
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              ['/media/moh/miense-training.mp4', '/media/moh/miense-testimonial.jpg', 'Miense'],
              ['/media/moh/busi-testimonial-short.mp4', '/media/moh/busi-testimonial.jpg', 'Busi'],
            ].map(([src, poster, name]) => (
              <div key={name} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <video
                  src={src}
                  poster={poster}
                  controls
                  playsInline
                  preload="none"
                  className="w-full max-w-[320px] mx-auto rounded-xl bg-black aspect-[9/16] object-cover"
                />
                <p className="font-headline font-bold text-mc-gold text-center mt-4">{name}</p>
              </div>
            ))}
          </div>
          <p className="font-body text-sm text-gray-400 mt-8 border-l-2 border-mc-gold pl-3 max-w-2xl">
            Each student&apos;s experience is their own, and yours will depend on the work you put in. No guarantee of employment or income
          </p>
        </div>
      </section>

      <section className="bg-mc-cream py-20 px-6">
        <div className="max-w-screen-lg mx-auto">
          <span className="section-label mb-3 block">Choose your track</span>
          <h2 className="font-headline text-3xl md:text-4xl font-black text-mc-teal leading-tight mb-10">
            Setter, closer, or both
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {tracks.map((t) => (
              <div key={t.label} className={`rounded-2xl p-6 border ${t.best ? 'border-mc-gold bg-mc-cream' : 'border-gray-200 bg-white'}`}>
                {t.best && <p className="font-body text-xs uppercase tracking-widest text-mc-gold font-semibold mb-2">Best value</p>}
                <p className="font-headline text-xl font-black text-mc-teal">{t.label}</p>
                <p className="font-headline text-3xl font-black text-mc-gold my-2">{t.price}</p>
                <p className="font-body text-sm text-gray-500 mb-4">{t.time}</p>
                <p className="font-body text-gray-700 mb-4">{t.blurb}</p>
                <ul className="space-y-1.5">
                  {t.modules.map((m) => (
                    <li key={m} className="flex gap-2 font-body text-sm text-gray-600"><span className="text-mc-gold font-bold">✓</span>{m}</li>
                  ))}
                  <li className="flex gap-2 font-body text-sm text-gray-600"><span className="text-mc-gold font-bold">✓</span>Finding contracts</li>
                </ul>
              </div>
            ))}
          </div>
          <p className="font-body text-sm text-gray-500 mt-6">Payment plans available on every track</p>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="section-label mb-3 block">How it works</span>
          <h2 className="font-headline text-3xl md:text-4xl font-black text-mc-teal leading-tight mb-10">
            From first lesson to first contract call
          </h2>
          <ol className="space-y-6">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-mc-teal text-mc-gold font-headline font-black flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-headline font-bold text-mc-teal text-lg">{t}</p>
                  <p className="font-body text-gray-600">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mc-cream py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="section-label mb-3 block">Who it&apos;s for</span>
          <h2 className="font-headline text-3xl font-black text-mc-teal leading-tight mb-8">
            For people ready to do the work
          </h2>
          <ul className="space-y-3 mb-8">
            {forYou.map((t) => (
              <li key={t} className="flex gap-3 font-body text-gray-700"><span className="text-mc-gold font-bold">✓</span><span>{t}</span></li>
            ))}
          </ul>
          <p className="font-body text-gray-600">
            It isn&apos;t for anyone looking for guaranteed income without effort. We say that up front because the people who do well here are the ones who practise, send the proposals and follow up
          </p>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="section-label mb-3 block">Questions</span>
          <h2 className="font-headline text-3xl font-black text-mc-teal leading-tight mb-8">Before you apply</h2>
          <div className="space-y-4">
            {faqs.map(([q, a]) => (
              <details key={q} className="bg-white rounded-xl border border-gray-200 p-5">
                <summary className="font-headline font-bold text-mc-teal cursor-pointer">{q}</summary>
                <p className="font-body text-gray-600 mt-3">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mc-dark py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="section-label mb-3 block">Low risk, on purpose</span>
          <h2 className="font-headline text-3xl font-black text-white leading-tight mb-6">
            We make it easy to say yes, and honest to say no
          </h2>
          <ul className="space-y-3 font-body text-gray-200">
            <li className="flex gap-3"><span className="text-mc-gold font-bold">✓</span><span><strong className="text-white">Full refund</strong> if nothing has been set up yet</span></li>
            <li className="flex gap-3"><span className="text-mc-gold font-bold">✓</span><span><strong className="text-white">Payment plans</strong> on every track, so the fee never has to be a barrier</span></li>
            <li className="flex gap-3"><span className="text-mc-gold font-bold">✓</span><span><strong className="text-white">A real conversation first.</strong> We read every application and tell you honestly if it is not the right fit, even if that means you do not join</span></li>
            <li className="flex gap-3"><span className="text-mc-gold font-bold">✓</span><span><strong className="text-white">Clear terms up front.</strong> Once module 1 starts a partial refund applies, and after module 3 there is no refund. It is all in your agreement before you pay</span></li>
          </ul>
          <a href="#apply" className="btn-primary inline-block mt-8">Apply in 2 minutes</a>
        </div>
      </section>

      <section id="apply" className="bg-mc-teal py-20 px-6">
        <div className="max-w-xl mx-auto">
          <h2 className="font-headline text-3xl font-black text-white leading-tight mb-3 text-center">Ready to learn to sell?</h2>
          <p className="font-body text-gray-300 mb-8 text-center">Tell us about you. Two minutes. We read every application ourselves and reply within one working day</p>
          <MohApplyForm />
        </div>
      </section>

      <Footer />

      <div className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-mc-dark/95 border-t border-white/10 px-4 py-3 transition-opacity ${formInView ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <a href="#apply" className="btn-primary block text-center w-full">Apply in 2 minutes</a>
      </div>
    </div>
  )
}
