// src/features/users/UsersPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../../api/adminApi";

/**
 * Admin Users list page
 * - Shows all users with aggregated stats (projects, keys, totalCalls)
 * - Supports basic search by name/email
 */
export default function UsersPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 1,
  });

  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUsers = async (page = 1, q = "") => {
    try {
      setLoading(true);
      setError("");

      const res = await adminApi.listUsers({ page, limit: pagination.limit, q });

      if (!res.ok) {
        setError(res.error || "Failed to load users");
        return;
      }

      setUsers(res.data || []);
      setPagination({
        page: res.pagination?.page || page,
        limit: res.pagination?.limit || pagination.limit,
        total: res.pagination?.total || (res.data || []).length,
        totalPages: res.pagination?.totalPages || 1,
      });
    } catch (err) {
      const msg = err.response?.data?.error || err.message || "Failed to load users";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers(1, "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setAppliedSearch(search.trim());
    loadUsers(1, search.trim());
  };

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > pagination.totalPages) return;
    loadUsers(nextPage, appliedSearch);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-100">
            Users
          </h2>
          <p className="text-xs text-slate-400">
            View all registered users, their projects, and API usage.
          </p>
        </div>
      </div>

      {/* Search + summary */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center gap-2 w-full md:w-auto"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by email or name..."
            className="w-full md:w-64 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3 py-2 text-xs font-medium text-white transition-colors"
          >
            Search
          </button>
        </form>

        <div className="text-[11px] text-slate-400">
          Total users: <span className="font-semibold text-slate-100">{pagination.total}</span>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-md bg-red-900/40 border border-red-700 px-3 py-2 text-[11px] text-red-200">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="rounded-xl bg-slate-950/60 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-[11px] text-slate-300">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-[10px] uppercase tracking-[0.12em] text-slate-500">
              <tr>
                <th className="px-4 py-2">User</th>
                <th className="px-4 py-2">Plan</th>
                <th className="px-4 py-2">Projects</th>
                <th className="px-4 py-2">API Keys</th>
                <th className="px-4 py-2">Total calls</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="px-4 py-4 text-center text-slate-500" colSpan={7}>
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td className="px-4 py-4 text-center text-slate-500" colSpan={7}>
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr
                    key={u.id}
                    className="border-t border-slate-800 hover:bg-slate-900/60 transition-colors"
                  >
                    <td className="px-4 py-2">
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-slate-100">
                          {u.name || "—"}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate max-w-[220px]">
                          {u.email}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex flex-col">
                        <span className="text-[11px] capitalize">
                          {u.plan || "—"}
                        </span>
                        <span
                          className={`inline-flex rounded-full px-2 py-[2px] text-[9px] mt-1 ${
                            u.status === "active"
                              ? "bg-emerald-900/40 text-emerald-300 border border-emerald-700/50"
                              : "bg-slate-900 text-slate-400 border border-slate-700/60"
                          }`}
                        >
                          {u.status || "unknown"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2 text-xs">
                      {u.projectCount ?? 0}
                    </td>
                    <td className="px-4 py-2 text-xs">
                      {u.apiKeyCount ?? 0}
                    </td>
                    <td className="px-4 py-2 text-xs">
                      {u.totalCalls ?? 0}
                    </td>
                    <td className="px-4 py-2 text-[10px] text-slate-400">
                      {u.createdAt
                        ? new Date(u.createdAt).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="px-4 py-2 text-right">
                      <button
                        type="button"
                        onClick={() => navigate(`/users/${u.id}`)}
                        className="rounded-lg bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-[10px] text-slate-100 border border-slate-700 transition-colors"
                      >
                        View details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-2 border-t border-slate-800 text-[10px] text-slate-400">
            <span>
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page <= 1}
                className="px-2 py-1 rounded bg-slate-900 border border-slate-700 disabled:opacity-40 disabled:cursor-default hover:bg-slate-800 text-[10px]"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page >= pagination.totalPages}
                className="px-2 py-1 rounded bg-slate-900 border border-slate-700 disabled:opacity-40 disabled:cursor-default hover:bg-slate-800 text-[10px]"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
