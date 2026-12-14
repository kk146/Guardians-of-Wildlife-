import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  FaSearch,
  FaBookmark,
  FaRegBookmark,
  FaExternalLinkAlt,
  FaClock,
  FaUserEdit,
  FaTimes,
} from 'react-icons/fa';
import { fetchBlogs } from '../redux/actions/blogActions';
import { toggleFavoriteBlog } from '../redux/actions/userActions';
import LoadingSpinner from '../components/LoadingSpinner';

export default function BlogPage() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.blogs);
  const favoriteBlogs = useSelector((state) => state.user.favoriteBlogs);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeBlog, setActiveBlog] = useState(null);

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  const categories = useMemo(() => {
    const set = new Set(items.map((b) => b.category));
    return ['All', ...Array.from(set)];
  }, [items]);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((b) => {
      const matchCat = selectedCategory === 'All' || b.category === selectedCategory;
      const matchSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="rounded-3xl bg-forest-900 px-6 py-10 sm:px-10 text-white shadow-lg">
        <span className="inline-block rounded-full bg-forest-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-100">
          Conservation Journal &amp; Updates
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
          Wildlife Conservation Blogs &amp; Field Stories
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-forest-100/90">
          Stay informed about new government policies, climate-resilient sanctuaries, species
          recovery milestones, and official conservation publications fetched dynamically via API.
        </p>
      </div>

      {loading && <LoadingSpinner label="Loading conservation blogs..." />}

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Filter Bar */}
          <div className="space-y-4">
            <div className="relative max-w-md">
              <FaSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics, or authors..."
                aria-label="Search conservation blogs"
                className="input-field pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    selectedCategory === cat
                      ? 'bg-forest-800 text-white'
                      : 'border border-forest-200 bg-white text-forest-800 hover:bg-forest-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog) => {
              const isBookmarked = favoriteBlogs.includes(blog.id);
              return (
                <article
                  key={blog.id}
                  className="card-hover flex flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-forest-900/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                      {blog.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => dispatch(toggleFavoriteBlog(blog.id))}
                      aria-label={
                        isBookmarked
                          ? `Remove ${blog.title} from bookmarks`
                          : `Bookmark ${blog.title}`
                      }
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest-800 shadow transition hover:scale-110"
                    >
                      {isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span>{blog.publishedDate}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <FaClock className="text-[11px]" /> {blog.readTime}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-lg font-bold text-forest-900">
                      {blog.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-slate-600 line-clamp-3">
                      {blog.excerpt}
                    </p>

                    <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                      <FaUserEdit className="text-forest-600" />
                      <span>
                        <strong>{blog.author}</strong> — {blog.authorRole}
                      </span>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveBlog(blog)}
                        className="btn-primary flex-1 py-2 text-xs"
                      >
                        Read Article
                      </button>
                      {blog.externalUrl && (
                        <a
                          href={blog.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary py-2 px-3 text-xs"
                          title="Visit official source website"
                        >
                          Source <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Article Reader Modal */}
      {activeBlog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="relative h-56">
              <img
                src={activeBlog.image}
                alt={activeBlog.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveBlog(null)}
                aria-label="Close article reader"
                className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
              >
                <FaTimes />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-forest-100 px-2.5 py-0.5 font-bold text-forest-800">
                  {activeBlog.category}
                </span>
                <span>{activeBlog.publishedDate}</span>
                <span>·</span>
                <span>{activeBlog.readTime}</span>
              </div>
              <h2
                id="blog-modal-title"
                className="font-display text-2xl font-extrabold text-forest-900"
              >
                {activeBlog.title}
              </h2>
              <p className="text-xs font-medium text-forest-700">
                By {activeBlog.author} ({activeBlog.authorRole})
              </p>
              <p className="text-sm leading-relaxed text-slate-700">{activeBlog.content}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                {activeBlog.externalUrl && (
                  <a
                    href={activeBlog.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 hover:underline"
                  >
                    Read Full Publication on Official Portal{' '}
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveBlog(null)}
                  className="btn-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
