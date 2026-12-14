import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaUsers,
  FaPaw,
  FaCheckCircle,
  FaIdCard,
  FaArrowRight,
  FaHandsHelping,
  FaShieldAlt,
} from 'react-icons/fa';
import { fetchWildlife } from '../redux/actions/wildlifeActions';
import { registerVolunteer, toggleAdoptedSpecies } from '../redux/actions/userActions';
import { validateVolunteerForm, formatAadhaar } from '../utils/validation';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi (NCT)',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const CONNECTED_PEOPLE = [
  {
    name: 'Rajeshwari Devi',
    designation: 'Forest Beat Officer — Jim Corbett Division',
    department: 'Uttarakhand Forest Department',
    impact: 'Led 42+ rapid wildlife rescues and trained 600 village eco-watchers.',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Dr. Harishankar Verma',
    designation: 'Senior Wildlife Veterinarian',
    department: 'Subordinate Govt. Rescue Wing, Madhya Pradesh',
    impact: 'Rehabilitated 180+ injured birds of prey, sloth bears, and deer.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Pranav Kulkarni',
    designation: 'Regional Citizen Volunteer Coordinator',
    department: 'Western Ghats Biodiversity Network',
    impact: 'Organized 35 plastic-free sanctuary drives with 1,800+ youth volunteers.',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Meenakshi Sundaram',
    designation: 'Coastal Turtle Conservation Officer',
    department: 'Odisha Coastal Forest Division',
    impact: 'Protected over 220,000 Olive Ridley hatchlings across Rushikulya.',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
  },
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  age: '',
  state: '',
  interest: 'Wildlife Rescue & Rapid Response',
  availability: 'Weekends',
  citizenship: 'India',
  aadhaarNumber: '',
  passportOrId: '',
  motivation: '',
  agreeTerms: false,
};

export default function JoinTeamPage({ onOpenLegal }) {
  const dispatch = useDispatch();
  const wildlife = useSelector((state) => state.wildlife.items);
  const { adoptedSpecies, volunteers } = useSelector((state) => state.user);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  useEffect(() => {
    dispatch(fetchWildlife());
  }, [dispatch]);

  const adoptableSpecies = wildlife.filter((w) => !w.isExtinct).slice(0, 4);
  const totalVolunteerCount = 20000 + 450 + volunteers.length;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let nextVal = type === 'checkbox' ? checked : value;

    if (name === 'aadhaarNumber') {
      nextVal = formatAadhaar(value);
    }

    setFormData((prev) => ({ ...prev, [name]: nextVal }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateVolunteerForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        aadhaarMasked:
          formData.citizenship === 'India'
            ? `XXXX-XXXX-${formData.aadhaarNumber.replace(/\D/g, '').slice(-4)}`
            : null,
      };
      delete payload.aadhaarNumber;

      const result = await dispatch(registerVolunteer(payload));
      setSubmissionResult(result);
      setFormData(INITIAL_FORM);
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
      {/* Motivational Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-forest-900 via-forest-800 to-forest-700 px-6 py-10 sm:px-10 text-white shadow-xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-center">
          <div className="lg:col-span-2 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 border border-amber-300/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
              <FaUsers /> {totalVolunteerCount.toLocaleString()}+ Volunteers Joined Nationwide
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Stand With Our Forests. Become a Guardian of Wildlife Today.
            </h1>
            <p className="text-sm sm:text-base text-forest-100/90 max-w-2xl">
              Join government-backed conservation drives, symbolically adopt endangered wildlife,
              and work alongside forest officers to protect India&apos;s irreplaceable ecosystems.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href="#volunteer-form" className="btn-primary bg-forest-500 hover:bg-forest-400 text-forest-900 font-bold">
                <FaHandsHelping /> Sign Up as Volunteer
              </a>
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                Explore Our Work <FaArrowRight />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm border border-white/15 space-y-3 text-sm">
            <p className="font-display text-lg font-bold text-amber-200">
              Volunteer Impact Snapshot
            </p>
            <div className="flex justify-between border-b border-white/15 pb-2">
              <span className="text-forest-100">Registered Citizens</span>
              <span className="font-bold">{totalVolunteerCount.toLocaleString()}+</span>
            </div>
            <div className="flex justify-between border-b border-white/15 pb-2">
              <span className="text-forest-100">Active Forest Divisions</span>
              <span className="font-bold">28 States &amp; UTs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-forest-100">Your Adopted Animals</span>
              <span className="font-bold">{adoptedSpecies.length}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Adopt an Animal Section */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-forest-600">
              Symbolic Wildlife Adoption
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-forest-900">
              Adopt an Animal &amp; Support Habitat Care
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Choose a species to add to your persistent Conservation List and receive sanctuary
              progress updates.
            </p>
          </div>
          <Link to="/wildlife" className="text-sm font-bold text-forest-700 hover:underline">
            Browse all species →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {adoptableSpecies.map((animal) => {
            const isAdopted = adoptedSpecies.some((a) => a.id === animal.id);
            return (
              <div
                key={animal.id}
                className="card-hover flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm"
              >
                <img
                  src={animal.image}
                  alt={animal.name}
                  className="h-36 w-full object-cover"
                  loading="lazy"
                />
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[11px] font-bold uppercase text-forest-600">
                    {animal.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-forest-900">
                    {animal.name}
                  </h3>
                  <p className="mt-1 flex-1 text-xs text-slate-500 line-clamp-2">
                    {animal.region}
                  </p>
                  <button
                    type="button"
                    onClick={() => dispatch(toggleAdoptedSpecies(animal))}
                    className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                      isAdopted
                        ? 'bg-forest-100 text-forest-900'
                        : 'bg-forest-700 text-white hover:bg-forest-800'
                    }`}
                  >
                    <FaPaw />
                    {isAdopted ? 'Adopted — In Your List ✓' : 'Adopt This Animal'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Volunteer Registration Form */}
      <section id="volunteer-form" className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl border border-forest-100 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="font-display text-2xl font-extrabold text-forest-900">
            Volunteer Registration Form
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Complete the validated form below to join government conservation drives. Indian
            citizens are required to provide their 12-digit India Identity Card (Aadhaar) for
            forest-division verification.
          </p>

          {submissionResult && (
            <div
              role="status"
              className="mt-5 rounded-2xl border border-forest-300 bg-forest-50 p-4 text-sm text-forest-900"
            >
              <div className="flex items-start gap-2.5">
                <FaCheckCircle className="mt-0.5 shrink-0 text-forest-600 text-lg" />
                <div>
                  <p className="font-bold">
                    Welcome aboard, {submissionResult.record.fullName}! Registration Confirmed.
                  </p>
                  <p className="mt-1 text-xs text-forest-800">
                    Volunteer ID: <strong>{submissionResult.record.id}</strong> · Saved via{' '}
                    {submissionResult.source === 'api' ? 'Official API' : 'Local Storage'}.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold text-slate-700">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Aarav Sharma"
                  className="input-field mt-1"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-700">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="aarav@example.com"
                  className="input-field mt-1"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="phone" className="block text-xs font-bold text-slate-700">
                  Mobile Number (10 digits) *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  className="input-field mt-1"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="age" className="block text-xs font-bold text-slate-700">
                  Age (18–80) *
                </label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="18"
                  max="80"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="24"
                  className="input-field mt-1"
                />
                {errors.age && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.age}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="block text-xs font-bold text-slate-700">
                  State / UT *
                </label>
                <select
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="input-field mt-1"
                >
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {errors.state && (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {errors.state}
                  </p>
                )}
              </div>
            </div>

            {/* Citizenship & Conditional Aadhaar Verification */}
            <div className="rounded-2xl border border-forest-200 bg-forest-50/60 p-4 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-800">
                <FaIdCard /> Identity Verification
              </div>

              <div className="flex flex-wrap gap-6">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="citizenship"
                    value="India"
                    checked={formData.citizenship === 'India'}
                    onChange={handleChange}
                    className="h-4 w-4 accent-forest-700"
                  />
                  Citizen of India
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="citizenship"
                    value="Other"
                    checked={formData.citizenship === 'Other'}
                    onChange={handleChange}
                    className="h-4 w-4 accent-forest-700"
                  />
                  International / Non-Indian Volunteer
                </label>
              </div>

              {formData.citizenship === 'India' ? (
                <div>
                  <label htmlFor="aadhaarNumber" className="block text-xs font-bold text-slate-700">
                    India Identity Card (Aadhaar Number — 12 digits) *
                  </label>
                  <input
                    id="aadhaarNumber"
                    name="aadhaarNumber"
                    type="text"
                    inputMode="numeric"
                    value={formData.aadhaarNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012"
                    className="input-field mt-1 font-mono"
                  />
                  <p className="mt-1 text-[11px] text-slate-500">
                    Required for Indian citizens participating in forest reserve drives. Stored
                    masked for your privacy.
                  </p>
                  {errors.aadhaarNumber && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.aadhaarNumber}
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label htmlFor="passportOrId" className="block text-xs font-bold text-slate-700">
                    Passport / National ID Number *
                  </label>
                  <input
                    id="passportOrId"
                    name="passportOrId"
                    type="text"
                    value={formData.passportOrId}
                    onChange={handleChange}
                    placeholder="e.g. P9823412"
                    className="input-field mt-1"
                  />
                  {errors.passportOrId && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.passportOrId}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="interest" className="block text-xs font-bold text-slate-700">
                  Area of Interest *
                </label>
                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="input-field mt-1"
                >
                  <option value="Wildlife Rescue & Rapid Response">
                    Wildlife Rescue &amp; Rapid Response
                  </option>
                  <option value="Forest Corridor & Afforestation">
                    Forest Corridor &amp; Afforestation
                  </option>
                  <option value="Coastal & Marine Turtle Protection">
                    Coastal &amp; Marine Turtle Protection
                  </option>
                  <option value="Community Awareness & School Workshops">
                    Community Awareness &amp; School Workshops
                  </option>
                  <option value="Veterinary & Rehabilitation Support">
                    Veterinary &amp; Rehabilitation Support
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="availability" className="block text-xs font-bold text-slate-700">
                  Availability
                </label>
                <select
                  id="availability"
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  className="input-field mt-1"
                >
                  <option value="Weekends">Weekends Only</option>
                  <option value="Weekdays">Weekdays</option>
                  <option value="Full-Time Internship">Full-Time Conservation Fellowship</option>
                  <option value="Emergency On-Call">Emergency Rescue On-Call</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="motivation" className="block text-xs font-bold text-slate-700">
                Why do you want to join Guardians of Wildlife? *
              </label>
              <textarea
                id="motivation"
                name="motivation"
                rows={3}
                value={formData.motivation}
                onChange={handleChange}
                placeholder="Share your interest in wildlife conservation or any prior volunteering experience..."
                className="input-field mt-1"
              />
              {errors.motivation && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.motivation}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 accent-forest-700"
                />
                <span>
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="font-bold text-forest-700 underline"
                  >
                    Privacy Policy
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="font-bold text-forest-700 underline"
                  >
                    Terms &amp; Conditions
                  </button>{' '}
                  for government wildlife volunteer participation.
                </span>
              </label>
              {errors.agreeTerms && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.agreeTerms}
                </p>
              )}
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
              {submitting ? 'Submitting Registration...' : 'Submit Volunteer Application'}
            </button>
          </form>
        </div>

        {/* Recent Local Registrations Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-forest-900">
              <FaShieldAlt className="text-forest-600" /> Why Volunteer With Us?
            </h3>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
              <li>• Official Government of India Eco-Volunteer Certificate after 20 field hours.</li>
              <li>• Guided field training with State Forest Range Officers and wildlife vets.</li>
              <li>• Direct participation in national bird censuses, coastal patrols, and tree drives.</li>
              <li>• Zero registration fee — 100% citizen-driven public conservation mission.</li>
            </ul>
          </div>

          {volunteers.length > 0 && (
            <div className="rounded-2xl border border-forest-200 bg-forest-50/70 p-5">
              <h3 className="font-display text-sm font-bold text-forest-900">
                Your Submitted Applications ({volunteers.length})
              </h3>
              <ul className="mt-3 space-y-2.5">
                {volunteers.slice(0, 3).map((v) => (
                  <li key={v.id} className="rounded-xl bg-white p-3 text-xs shadow-xs">
                    <p className="font-bold text-forest-900">{v.fullName}</p>
                    <p className="text-slate-500">
                      {v.id} · {v.interest}
                    </p>
                    {v.aadhaarMasked && (
                      <p className="mt-0.5 font-mono text-[11px] text-forest-700">
                        Aadhaar: {v.aadhaarMasked}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>

      {/* People Already Connected (Subordinate Government & Community Heroes) */}
      <section>
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-forest-600">
            People Already Connected
          </span>
          <h2 className="mt-1 font-display text-3xl font-extrabold text-forest-900">
            Subordinate Government Officers &amp; Conservation Champions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Meet dedicated forest officers, wildlife veterinarians, and citizen coordinators
            actively protecting our environment across India.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CONNECTED_PEOPLE.map((person) => (
            <div
              key={person.name}
              className="card-hover rounded-2xl border border-forest-100 bg-white p-5 shadow-sm text-center"
            >
              <img
                src={person.avatar}
                alt={person.name}
                className="mx-auto h-20 w-20 rounded-full object-cover ring-4 ring-forest-100"
                loading="lazy"
              />
              <h3 className="mt-4 font-display text-base font-bold text-forest-900">
                {person.name}
              </h3>
              <p className="text-xs font-semibold text-forest-700">{person.designation}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">{person.department}</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">{person.impact}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
