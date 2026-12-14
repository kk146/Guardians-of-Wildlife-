import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaLeaf,
  FaPaw,
  FaHandHoldingHeart,
  FaCalendarAlt,
  FaGlobeAsia,
  FaTemperatureHigh,
  FaTree,
  FaArrowRight,
  FaCheckCircle,
  FaUsers,
  FaShieldAlt,
} from 'react-icons/fa';
import HeroCarousel from '../components/HeroCarousel';
import { fetchPrograms } from '../redux/actions/programActions';
import { fetchWildlife } from '../redux/actions/wildlifeActions';
import { toggleEventRsvp } from '../redux/actions/userActions';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: 'National Wildlife Conservation Mission',
    title: 'Protecting India’s Wild Heritage for Future Generations',
    description:
      'Discover official government policies, real-time species conservation data, and national programs safeguarding endangered, vulnerable, and reintroduced wildlife.',
    image:
      'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1400&q=80',
    primaryCta: { label: 'Explore Wildlife Data', to: '/wildlife' },
    secondaryCta: { label: 'Join Volunteer Force', to: '/join-team' },
  },
  {
    id: 'slide-2',
    badge: 'Project Cheetah — Imported Species Initiative',
    title: 'Restoring Savannah Ecosystems & Grassland Biodiversity',
    description:
      'Learn how intercontinental species reintroduction from Namibia and South Africa is revitalizing open natural grasslands and supporting local Cheetah Mitras.',
    image:
      'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1400&q=80',
    primaryCta: { label: 'View Govt. Programs', to: '/programs' },
    secondaryCta: { label: 'Read Conservation Blogs', to: '/blog' },
  },
  {
    id: 'slide-3',
    badge: '24/7 Citizen Wildlife Rescue Network',
    title: 'Report Wildlife Cruelty & Protect Vulnerable Habitats',
    description:
      'Every citizen can be a guardian. Report ill-treated or injured wild animals anonymously, adopt a species, or participate in weekend forest corridor drives.',
    image:
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1400&q=80',
    primaryCta: { label: 'Report or Contact Desk', to: '/contact' },
    secondaryCta: { label: 'Explore Programs', to: '/programs' },
  },
];

const UPCOMING_EVENTS = [
  {
    id: 'evt-1',
    title: 'National Wetland & Migratory Bird Census',
    date: 'Jan 18, 2027',
    location: 'Chilika Lake, Odisha & 40 Ramsar Sites',
    organizer: 'MoEFCC & BNHS',
    spots: 'Open for Citizens',
  },
  {
    id: 'evt-2',
    title: 'Olive Ridley Hatchling Protection Drive',
    date: 'Feb 12, 2027',
    location: 'Rushikulya & Gahirmatha Coast, Odisha',
    organizer: 'Coastal Forest Division',
    spots: '250 Volunteers Needed',
  },
  {
    id: 'evt-3',
    title: 'World Wildlife Day Youth Policy Summit',
    date: 'Mar 03, 2027',
    location: 'Vigyan Bhawan, New Delhi & Online',
    organizer: 'National Biodiversity Authority',
    spots: 'Free Registration',
  },
];

const CONSERVATION_LEADERS = [
  {
    name: 'Dr. Rameshwar Kulkarni, IFS',
    role: 'Director General of Forests & Special Secretary',
    quote:
      'Biodiversity conservation is not a barrier to development—it is the ecological foundation that sustains clean water, climate stability, and human prosperity.',
    avatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Dr. Nandini Krishnan',
    role: 'Chief Wildlife Ecologist, Wildlife Institute of India',
    quote:
      'Science-driven corridors and citizen vigilance together have helped India lead the world in wild tiger and greater one-horned rhino recovery.',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Arjun Singh Chauhan',
    role: 'Lead Ranger & Anti-Poaching Taskforce Commander',
    quote:
      'When local villagers and urban volunteers stand with forest guards, poachers have nowhere to hide and injured animals get rescued in time.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
];

export default function HomePage() {
  const dispatch = useDispatch();
  const programs = useSelector((state) => state.programs.items);
  const wildlife = useSelector((state) => state.wildlife.items);
  const { rsvpEvents, volunteers } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchPrograms());
    dispatch(fetchWildlife());
  }, [dispatch]);

  const totalVolunteers = 20450 + volunteers.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-16">
      {/* Hero Carousel */}
      <HeroCarousel slides={HERO_SLIDES} />

      {/* National Conservation Impact Stats */}
      <section aria-label="Key Conservation Metrics" className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Protected Sanctuaries & Parks', value: '1,014+', icon: FaTree },
          { label: 'Wild Bengal Tigers', value: '3,682', icon: FaPaw },
          { label: 'Active Citizen Volunteers', value: `${totalVolunteers.toLocaleString()}+`, icon: FaUsers },
          { label: 'National Policies & Programs', value: `${programs.length || 6} Flagship`, icon: FaShieldAlt },
        ].map((stat) => (
          <div
            key={stat.label}
            className="card-hover rounded-2xl border border-forest-100 bg-white p-5 shadow-sm"
          >
            <stat.icon className="h-6 w-6 text-forest-600" aria-hidden="true" />
            <p className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-forest-900">
              {stat.value}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* What is Wildlife Conservation & Why It Matters */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2 items-center">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
            <FaLeaf aria-hidden="true" /> Why Wildlife Conservation Matters
          </span>
          <h2 className="font-display text-3xl font-extrabold text-forest-900 sm:text-4xl">
            Every Species Plays an Irreplaceable Role in Our Ecosystem
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Rapid urbanization and population growth place unprecedented pressure on forests,
            wetlands, and grasslands. Wildlife conservation protects wild species and their
            natural habitats so ecosystems remain resilient, rivers stay clean, pollinators sustain
            agriculture, and food webs stay balanced.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              {
                title: 'Biodiversity Balance',
                desc: 'Apex predators and herbivores regulate forest regeneration naturally.',
              },
              {
                title: 'Extinct & Imported Insights',
                desc: 'Learning from extinct species while responsibly managing reintroductions.',
              },
              {
                title: 'Legal Safeguards',
                desc: 'Enforcing the Wildlife Protection Act, 1972 and Anti-Poaching frameworks.',
              },
              {
                title: 'Community Livelihoods',
                desc: 'Sustainable eco-tourism and forest stewardship empowering rural families.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-forest-100 bg-white p-4">
                <h3 className="font-display text-sm font-bold text-forest-900">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Climate Change & Sustainability Card */}
        <div className="rounded-3xl bg-gradient-to-br from-forest-800 to-forest-900 p-7 sm:p-9 text-white shadow-lg">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <FaTemperatureHigh /> Climate Change & Sustainability
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold">
            How Climate Change Affects Wildlife
          </h3>
          <p className="mt-3 text-sm text-forest-100/90 leading-relaxed">
            Rising temperatures, glacial melt, erratic monsoons, and coastal erosion are altering
            migration timelines and shrinking habitats from Himalayan snow leopard peaks to
            Sundarbans tiger mangroves.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-forest-100">
            <li className="flex items-start gap-2.5">
              <FaGlobeAsia className="mt-1 shrink-0 text-forest-400" />
              <span>
                <strong>Habitat Shift:</strong> Alpine zones warming 2x faster push high-altitude
                species toward narrower peaks.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <FaTree className="mt-1 shrink-0 text-forest-400" />
              <span>
                <strong>Carbon Sinks:</strong> Intact wildlife forests sequester millions of tonnes
                of CO₂ annually.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <FaShieldAlt className="mt-1 shrink-0 text-forest-400" />
              <span>
                <strong>Govt. Climate Action:</strong> Solar forest waterholes, mangrove
                restoration, and 50M+ native saplings planted under Green Corridors.
              </span>
            </li>
          </ul>
          <div className="mt-6">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 rounded-lg bg-forest-500 px-4 py-2.5 text-sm font-bold text-forest-900 hover:bg-forest-400 transition"
            >
              Explore Sustainability Programs <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Government Programs Preview */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-forest-600">
              Government Policies & Initiatives
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-forest-900">
              Flagship Conservation Programs
            </h2>
          </div>
          <Link to="/programs" className="btn-secondary">
            View All Programs <FaArrowRight />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {programs.slice(0, 3).map((program) => (
            <article
              key={program.id}
              className="card-hover flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm"
            >
              <img
                src={program.image}
                alt={program.title}
                className="h-44 w-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-full bg-forest-100 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
                  {program.category}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-forest-900">
                  {program.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 line-clamp-3">
                  {program.shortDescription}
                </p>
                <Link
                  to={`/programs/${program.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 hover:text-forest-900"
                >
                  Program Details <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How You Can Contribute */}
      <section className="rounded-3xl border border-forest-100 bg-forest-50/70 p-7 sm:p-10">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-600">
            Citizen Participation
          </span>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-forest-900">
            How You Can Contribute Today
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Conservation succeeds when government action meets citizen dedication. Choose how you
            want to make an impact.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Become a Volunteer',
              desc: 'Join 20,000+ citizens aiding awareness drives, censuses, and habitat restoration.',
              to: '/join-team',
              cta: 'Register Now',
            },
            {
              title: 'Adopt an Animal',
              desc: 'Symbolically adopt an endangered species and track conservation updates.',
              to: '/join-team',
              cta: 'Adopt a Species',
            },
            {
              title: 'Report Wildlife Cruelty',
              desc: 'Use our anonymous program to alert rapid-response forest rescue units.',
              to: '/contact',
              cta: 'Report Incident',
            },
            {
              title: 'Learn & Share Data',
              desc: `Explore ${wildlife.length || 12} profiled species including endangered, imported & extinct animals.`,
              to: '/wildlife',
              cta: 'Explore Wildlife',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="card-hover flex flex-col rounded-2xl bg-white p-5 shadow-sm border border-forest-100"
            >
              <FaHandHoldingHeart className="h-6 w-6 text-forest-600" aria-hidden="true" />
              <h3 className="mt-3 font-display text-base font-bold text-forest-900">
                {card.title}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{card.desc}</p>
              <Link
                to={card.to}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-forest-700 hover:text-forest-900"
              >
                {card.cta} <FaArrowRight />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Government Events */}
      <section>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-600">
          <FaCalendarAlt /> Upcoming Government Events
        </div>
        <h2 className="mt-1 font-display text-3xl font-extrabold text-forest-900">
          Participate in Upcoming Drives & Summits
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {UPCOMING_EVENTS.map((evt) => {
            const isRegistered = rsvpEvents.includes(evt.id);
            return (
              <div
                key={evt.id}
                className="card-hover flex flex-col justify-between rounded-2xl border border-forest-100 bg-white p-5 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-md bg-earth-100 px-2.5 py-1 text-xs font-bold text-earth-600">
                    {evt.date}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-forest-900">
                    {evt.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600">{evt.location}</p>
                  <p className="mt-1 text-xs font-medium text-forest-700">
                    Organizer: {evt.organizer} · {evt.spots}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch(toggleEventRsvp(evt.id))}
                  className={`mt-5 w-full rounded-lg px-4 py-2 text-xs font-bold transition inline-flex items-center justify-center gap-1.5 ${
                    isRegistered
                      ? 'bg-forest-100 text-forest-900 hover:bg-forest-200'
                      : 'bg-forest-700 text-white hover:bg-forest-800'
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <FaCheckCircle /> Registered (Click to Cancel)
                    </>
                  ) : (
                    'Express Interest / RSVP'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reputed Experts & Leaders */}
      <section>
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-600">
            Reputed Experts & Leaders
          </span>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-forest-900">
            Leaders Standing With Guardians of Wildlife
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CONSERVATION_LEADERS.map((leader) => (
            <div
              key={leader.name}
              className="card-hover rounded-2xl border border-forest-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src={leader.avatar}
                  alt={leader.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-forest-200"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-forest-900">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-medium text-forest-600">{leader.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm italic leading-relaxed text-slate-600">
                &ldquo;{leader.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
