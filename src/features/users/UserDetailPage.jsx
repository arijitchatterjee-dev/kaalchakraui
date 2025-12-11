// src/features/users/UserDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { adminApi } from "../../api/adminApi";

/**
 * User detail page:
 * - Shows single user info
 * - Aggregated stats
 * - Projects with nested API keys
 */
export default function UserDetailPage() {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null); // { user, stats, projects }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUser = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await adminApi.getUserDetails(userId);

      if (!res.ok) {
        setError(res.error || "Failed to load user details");
        return;
      }

      setData(res.data);
    } catch (err) {
      const msg = err.response?.data?.error || err.message || "Failed to load user details";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const handleBack = () => {
    navigate("/users");
  };

  if (loading && !data) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={handleBack}
          className="text-[11px] text-slate-400 hover:text-slate-200 mb-2"
        >
          ← Back to users
        </button>
        <div className="rounded-xl bg-slate-950/60 border border-slate-800 px-4 py-3 text-[11px] text-slate-400">
          Loading user details...
        </div>
      </div>
    );
  }

  if (!loading && !data) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={handleBack}
          className="text-[11px] text-slate-400 hover:text-slate-200 mb-2"
        >
          ← Back to users
        </button>
        <div className="rounded-xl bg-red-900/40 border border-red-700 px-4 py-3 text-[11px] text-red-200">
          {error || "User not found"}
        </div>
      </div>
    );
  }

  const { user, stats, projects } = data || {
    user: null,
    stats: {},
    projects: [],
  };

  return (
    <div className="space-y-4">
      {/* Header + back */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={handleBack}
            className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 mb-1"
          >
            <span>←</span>
            <span>Back to users</span>
          </button>
          <h2 className="text-base font-semibold text-slate-100">
            {user?.name || "Unnamed user"}
          </h2>
          <p className="text-xs text-slate-400">
            {user?.email}
          </p>
        </div>

        <div className="flex flex-col items-end gap-1 text-[11px]">
          <span
            className={`inline-flex rounded-full px-2 py-[2px] ${
              user?.status === "active"
                ? "bg-emerald-900/40 text-emerald-300 border border-emerald-700/50"
                : "bg-slate-900 text-slate-400 border border-slate-700/60"
            }`}
          >
            {user?.status || "unknown"}
          </span>
          <span className="text-slate-500">
            Plan:{" "}
            <span className="text-slate-100 font-medium">
              {user?.plan || "—"}
            </span>
          </span>
          {user?.planExpiresAt && (
            <span className="text-slate-500">
              Plan expires on{" "}
              <span className="text-slate-100">
                {new Date(user.planExpiresAt).toLocaleDateString()}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <StatCard
          label="Projects"
          value={stats?.projectCount ?? 0}
          helper="Total projects created by this user"
        />
        <StatCard
          label="API keys"
          value={stats?.apiKeyCount ?? 0}
          helper="Total keys across all projects"
        />
        <StatCard
          label="Total requests"
          value={stats?.totalCalls ?? 0}
          helper="Sum of calls from all keys"
        />
      </div>

      {/* Projects + keys */}
      <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-4 space-y-3">
        <div className="flex items-center justify-between gap-3 mb-2">
          <h3 className="text-sm font-semibold text-slate-100">
            Projects & API keys
          </h3>
          <span className="text-[11px] text-slate-500">
            {projects?.length || 0} project(s)
          </span>
        </div>

        {projects && projects.length > 0 ? (
          <div className="space-y-3">
            {projects.map((project) => (
              <div
                key={project._id}
                className="rounded-lg border border-slate-800 bg-slate-950/80 p-3"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-100">
                        {project.name || "Unnamed project"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        ({project.apiKeyCount ?? 0} keys)
                      </span>
                    </div>
                    {project.description && (
                      <p className="text-[11px] text-slate-400 mt-1">
                        {project.description}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-start md:items-end text-[10px] text-slate-500">
                    <span>
                      Plan:{" "}
                      <span className="text-slate-100">
                        {project.plan || "—"}
                      </span>
                    </span>
                    {project.planExpiresAt && (
                      <span>
                        Expires on{" "}
                        <span className="text-slate-100">
                          {new Date(project.planExpiresAt).toLocaleDateString()}
                        </span>
                      </span>
                    )}
                    {project.createdAt && (
                      <span>
                        Created{" "}
                        <span className="text-slate-100">
                          {new Date(project.createdAt).toLocaleDateString()}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Keys list */}
                <div className="mt-2">
                  {project.apiKeys && project.apiKeys.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-left text-[10px] text-slate-300">
                        <thead className="border-b border-slate-800 text-[9px] uppercase tracking-[0.12em] text-slate-500">
                          <tr>
                            <th className="px-2 py-1">Label</th>
                            <th className="px-2 py-1">Key</th>
                            <th className="px-2 py-1">Status</th>
                            <th className="px-2 py-1">Total calls</th>
                            <th className="px-2 py-1">Last used</th>
                          </tr>
                        </thead>
                        <tbody>
                          {project.apiKeys.map((k) => (
                            <tr
                              key={k._id}
                              className="border-t border-slate-800/60"
                            >
                              <td className="px-2 py-1">
                                {k.label || "Untitled key"}
                              </td>
                              <td className="px-2 py-1 font-mono text-[9px] text-slate-400 max-w-[200px] truncate">
                                {k.key}
                              </td>
                              <td className="px-2 py-1">
                                <span
                                  className={`inline-flex rounded-full px-2 py-[1px] text-[9px] ${
                                    k.isActive
                                      ? "bg-emerald-900/40 text-emerald-300 border border-emerald-700/40"
                                      : "bg-slate-900 text-slate-400 border border-slate-700/50"
                                  }`}
                                >
                                  {k.isActive ? "Active" : "Inactive"}
                                </span>
                              </td>
                              <td className="px-2 py-1">
                                {k.totalCalls ?? 0}
                              </td>
                              <td className="px-2 py-1 text-slate-400">
                                {k.lastUsedAt
                                  ? new Date(k.lastUsedAt).toLocaleString()
                                  : "—"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-[10px] text-slate-500">
                      No keys created for this project yet.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-slate-500">
            This user has not created any projects yet.
          </p>
        )}
      </div>

      {/* Extra: quick link to API Keys page if you want cross navigation */}
      <div className="text-[10px] text-slate-500">
        Need to inspect keys globally?{" "}
        <Link
          to="/api-keys"
          className="text-indigo-400 hover:text-indigo-300 underline"
        >
          Go to API Keys page
        </Link>
      </div>
    </div>
  );
}

function StatCard({ label, value, helper }) {
  return (
    <div className="rounded-xl bg-slate-950/70 border border-slate-800 px-3 py-3 flex flex-col gap-1">
      <span className="text-[10px] uppercase tracking-[0.12em] text-slate-500">
        {label}
      </span>
      <span className="text-xl font-semibold text-slate-100">
        {value}
      </span>
      {helper && (
        <span className="text-[10px] text-slate-500">
          {helper}
        </span>
      )}
    </div>
  );
}
