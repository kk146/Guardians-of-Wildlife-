import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaPhoneAlt,
  FaBuilding,
  FaCalendarAlt,
  FaMapMarkedAlt,
  FaHandsHelping,
} from 'react-icons/fa';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { fetchPrograms } from '../redux/actions/programActions';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ProgramDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.programs);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchPrograms());
    }
  }, [dispatch, items.length]);

  const program = items.find((p) => p.id === id);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <LoadingSpinner label="Loading program details..." />
      </div>
    );
  }

  if (!program) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-forest-900">Program Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested conservation program could not be located.
        </p>
        <Link to="/programs" className="btn-primary mt-6">
          <FaArrowLeft /> Back to All Programs
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <Link
        to="/programs"
        className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-900"
      >
        <FaArrowLeft /> Back to Government Programs
      </Link>

      {/* Hero Banner */}
      <div className="overflow-hidden rounded-3xl border border-forest-100 bg-white shadow-md">
        <div className="relative h-64 sm:h-80">
          <img src={program.image} alt={program.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="rounded-full bg-forest-500/30 border border-forest-300/40 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              {program.category} · {program.status}
            </span>
            <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold">
              {program.title}
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-100 bg-forest-50/60 p-5 text-sm">
          <div>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <FaCalendarAlt className="text-forest-600" /> Launched
            </p>
            <p className="mt-0.5 font-bold text-forest-900">{program.launchYear}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <FaMapMarkedAlt className="text-forest-600" /> Coverage
            </p>
            <p className="mt-0.5 font-bold text-forest-900">{program.statesCovered} States/UTs</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Annual Budget</p>
            <p className="mt-0.5 font-bold text-forest-900">₹{program.budgetCrores} Crores</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <FaPhoneAlt className="text-forest-600" /> Dedicated Helpline
            </p>
            <p className="mt-0.5 font-bold text-amberAlert-600">{program.helpline}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-600">
              <FaBuilding /> Lead Agency: {program.leadAgency}
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-forest-900">
              Mission Overview
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {program.fullDescription}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-forest-900">Key Objectives</h2>
            <ul className="mt-3 space-y-2.5">
              {program.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <FaCheckCircle className="mt-1 shrink-0 text-forest-600" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Impact Chart */}
          <div className="rounded-2xl border border-forest-100 bg-earth-50/70 p-5">
            <h2 className="font-display text-lg font-bold text-forest-900">
              Multi-Year Impact Trajectory
            </h2>
            <p className="text-xs text-slate-500">
              Cumulative animals protected, corridors secured, or rescues completed
            </p>
            <div className="mt-4 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={program.impactMetrics}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="rescued"
                    name="Impact Count"
                    stroke="#1b4332"
                    fill="#74c69d"
                    fillOpacity={0.45}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Participation CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-forest-900 p-6 text-white">
            <div>
              <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                <FaHandsHelping className="text-forest-400" /> How You Can Participate
              </h3>
              <p className="mt-1 text-sm text-forest-100/90">{program.howToParticipate}</p>
            </div>
            <div className="flex shrink-0 gap-3">
              <Link to="/join-team" className="btn-primary bg-forest-500 hover:bg-forest-400 text-forest-900 font-bold">
                Join Team
              </Link>
              <Link
                to="/contact"
                className="rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Report / Query
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
