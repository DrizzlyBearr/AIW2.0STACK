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

const forYou = [
  'You want to learn to sell, whether you are working, between jobs, studying or freelancing',
  'You are comfortable on the phone and on WhatsApp, or ready to get comfortable',
  'You have a laptop, steady internet and about 10 hours a week',
  'You will do the work between sessions: practice, proposals and follow-ups',
]

const faqs = [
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
  return (
    <div className="min-h-screen flex flex-col">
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
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="section-label mb-4 block">By Millionaire Contracts</span>
            <h1 className="font-headline text-4xl md:text-6xl font-black text-white leading-tight mb-5">
              University of <span className="text-mc-gold">Moh&apos;</span>
            </h1>
            <p className="font-body text-gray-200 text-xl leading-relaxed mb-4">
              One-on-one sales training. We teach you to work as an appointment setter or a closer, then show you how to find contracts
            </p>
            <p className="font-body text-gray-400 text-lg leading-relaxed mb-8">
              The same training we use for the people who sell for us, now open to anyone ready to put in the work
            </p>
            <a href="#apply" className="btn-primary inline-block">Apply now</a>
            <p className="font-body text-gray-500 text-sm mt-5 max-w-xl">
              Paid one-on-one sales training from R5,000, not a job offer. Private coaching, not an accredited qualification. No guarantee of employment or income
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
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

      <section className="bg-mc-cream py-20 px-6">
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

      <section className="bg-white py-20 px-6">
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

      <section className="bg-mc-cream py-20 px-6">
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

      <section id="apply" className="bg-mc-teal py-20 px-6">
        <div className="max-w-xl mx-auto">
          <h2 className="font-headline text-3xl font-black text-white leading-tight mb-3 text-center">Apply for University of Moh&apos;</h2>
          <p className="font-body text-gray-300 mb-8 text-center">Two minutes. We read every application and reply within one working day</p>
          <MohApplyForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}
