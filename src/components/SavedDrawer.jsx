import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FaTimes, FaHeart, FaPaw, FaBookmark, FaTrash } from 'react-icons/fa';
import {
  toggleFavoriteSpecies,
  toggleFavoriteBlog,
  toggleAdoptedSpecies,
} from '../redux/actions/userActions';

export default function SavedDrawer({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { favoriteSpecies, favoriteBlogs, adoptedSpecies } = useSelector((state) => state.user);
  const wildlife = useSelector((state) => state.wildlife.items);
  const blogs = useSelector((state) => state.blogs.items);

  if (!isOpen) return null;

  const savedSpeciesList = wildlife.filter((item) => favoriteSpecies.includes(item.id));
  const savedBlogList = blogs.filter((item) => favoriteBlogs.includes(item.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Favorites and Adoptions"
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-forest-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <FaHeart className="text-amberAlert-500" />
            <h2 className="font-display text-lg font-bold">My Conservation List</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved items drawer"
            className="rounded-lg p-1.5 text-forest-200 hover:bg-forest-800 hover:text-white"
          >
            <FaTimes />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Adopted Animals */}
          <section>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-700">
              <FaPaw /> Adopted Animals ({adoptedSpecies.length})
            </h3>
            {adoptedSpecies.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                No animals adopted yet. Visit{' '}
                <Link to="/join-team" onClick={onClose} className="text-forest-700 underline">
                  Join Team
                </Link>{' '}
                to symbolically adopt an endangered species.
              </p>
            ) : (
              <ul className="mt-2.5 space-y-2">
                {adoptedSpecies.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-forest-100 bg-forest-50/70 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-forest-900">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        {item.category} · Adopted {item.adoptedOn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(toggleAdoptedSpecies(item))}
                      aria-label={`Remove ${item.name} from adoptions`}
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <FaTrash className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Favorite Species */}
          <section>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-700">
              <FaHeart /> Saved Species ({favoriteSpecies.length})
            </h3>
            {favoriteSpecies.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Tap the heart icon on any animal in the{' '}
                <Link to="/wildlife" onClick={onClose} className="text-forest-700 underline">
                  Wildlife Directory
                </Link>{' '}
                to bookmark it here.
              </p>
            ) : (
              <ul className="mt-2.5 space-y-2">
                {(savedSpeciesList.length > 0
                  ? savedSpeciesList
                  : favoriteSpecies.map((id) => ({ id, name: id, category: 'Saved Species' }))
                ).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(toggleFavoriteSpecies(item.id))}
                      aria-label={`Remove ${item.name} from favorites`}
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <FaTrash className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Bookmarked Blogs */}
          <section>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-700">
              <FaBookmark /> Bookmarked Blogs ({favoriteBlogs.length})
            </h3>
            {favoriteBlogs.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Save conservation stories from the{' '}
                <Link to="/blog" onClick={onClose} className="text-forest-700 underline">
                  Blog
                </Link>{' '}
                to read later.
              </p>
            ) : (
              <ul className="mt-2.5 space-y-2">
                {(savedBlogList.length > 0
                  ? savedBlogList
                  : favoriteBlogs.map((id) => ({ id, title: id, category: 'Article' }))
                ).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5"
                  >
                    <div className="pr-2">
                      <p className="text-sm font-semibold text-slate-800 line-clamp-1">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500">{item.category}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(toggleFavoriteBlog(item.id))}
                      aria-label={`Remove ${item.title} from bookmarks`}
                      className="text-slate-400 hover:text-red-600 p-1"
                    >
                      <FaTrash className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <div className="border-t border-slate-200 bg-earth-50 px-5 py-3 text-xs text-slate-500">
          Your saved species, bookmarks, and symbolic adoptions are persisted in your browser&apos;s
          Local Storage.
        </div>
      </div>
    </div>
  );
}
