// // src/features/dashboard/DashboardHome.jsx
// import React from "react";

// export default function DashboardHome() {
//   return (
//     <div>
//       <h2 className="text-lg font-semibold mb-4 text-white-800">Overview</h2>
//       <p className="text-sm text-white-600 mb-4">
//         Welcome to your admin control center. Manage API keys, CSV datasets,
//         and monitor your data services from here.
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="bg-dark rounded-lg shadow p-4">
//           <div className="text-xs text-white-500 mb-1">API Keys</div>
//           <div className="text-2xl font-semibold text-white-800">—</div>
//           <div className="text-[11px] text-white-500 mt-1">
//             (Wire real stats later from /api-keys)
//           </div>
//         </div>
//         <div className="bg-white rounded-lg shadow p-4">
//           <div className="text-xs text-white-500 mb-1">Requests today</div>
//           <div className="text-2xl font-semibold text-white-800">—</div>
//           <div className="text-[11px] text-white-500 mt-1">
//             (Use UsageLog once gateway logging is added)
//           </div>
//         </div>
//         <div className="bg-white rounded-lg shadow p-4">
//           <div className="text-xs text-white-500 mb-1">Active clients</div>
//           <div className="text-2xl font-semibold text-white-800">—</div>
//           <div className="text-[11px] text-white-500 mt-1">
//             (Later: group by API key usage)
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// src/features/dashboard/DashboardHome.jsx
// import React, { useEffect, useState } from "react";
// import { adminApi } from "../../api/adminApi";

// export default function DashboardHome() {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     totalProjects: 0,
//     totalApiKeys: 0,
//     totalCalls: 0,
//   });

//   useEffect(() => {
//     const load = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         // Pull first page of users with decent limit
//         const res = await adminApi.listUsers({ page: 1, limit: 200 });

//         if (!res.ok) {
//           setError(res.error || "Failed to load dashboard stats");
//           return;
//         }

//         const users = res.data || [];
//         const totalUsers =
//           res.pagination?.total != null
//             ? res.pagination.total
//             : users.length;

//         const totalProjects = users.reduce(
//           (sum, u) => sum + (u.projectCount || 0),
//           0
//         );
//         const totalApiKeys = users.reduce(
//           (sum, u) => sum + (u.apiKeyCount || 0),
//           0
//         );
//         const totalCalls = users.reduce(
//           (sum, u) => sum + (u.totalCalls || 0),
//           0
//         );

//         setStats({
//           totalUsers,
//           totalProjects,
//           totalApiKeys,
//           totalCalls,
//         });
//       } catch (err) {
//         const msg = err.response?.data?.error || err.message || "Failed to load dashboard stats";
//         setError(msg);
//       } finally {
//         setLoading(false);
//       }
//     };

//     load();
//   }, []);

//   return (
//     <div>
//       <h2 className="text-lg font-semibold mb-2 text-slate-100">
//         Overview
//       </h2>
//       <p className="text-sm text-slate-400 mb-4">
//         High-level summary of your platform usage: users, projects, and API keys.
//       </p>

//       {error && (
//         <div className="rounded-md bg-red-900/40 border border-red-700 px-3 py-2 text-[11px] text-red-200 mb-3">
//           {error}
//         </div>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//         <StatCard
//           label="Total users"
//           value={stats.totalUsers}
//           helper="Registered developer accounts"
//           loading={loading}
//         />
//         <StatCard
//           label="Projects"
//           value={stats.totalProjects}
//           helper="Across all users"
//           loading={loading}
//         />
//         <StatCard
//           label="API keys"
//           value={stats.totalApiKeys}
//           helper="Keys currently issued"
//           loading={loading}
//         />
//         <StatCard
//           label="Total requests"
//           value={stats.totalCalls}
//           helper="From all keys (approx.)"
//           loading={loading}
//         />
//       </div>
//     </div>
//   );
// }

// function StatCard({ label, value, helper, loading }) {
//   return (
//     <div className="bg-slate-950/70 rounded-xl shadow border border-slate-800 p-4 flex flex-col gap-1">
//       <div className="text-[11px] uppercase tracking-[0.12em] text-slate-500">
//         {label}
//       </div>
//       <div className="text-2xl font-semibold text-slate-100">
//         {loading ? "…" : value}
//       </div>
//       {helper && (
//         <div className="text-[11px] text-slate-500 mt-1">
//           {helper}
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { adminApi } from "../../api/adminApi";

export default function DashboardHome() {
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingUsage, setLoadingUsage] = useState(true);
  const [loadingActivity, setLoadingActivity] = useState(true);

  const [error, setError] = useState("");
  const [usageError, setUsageError] = useState("");
  const [activityError, setActivityError] = useState("");

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    totalApiKeys: 0,
    totalCalls: 0,
  });

  const [monthlyUsage, setMonthlyUsage] = useState([]); // [{ month, label, totalCalls }]
  const [recentActivity, setRecentActivity] = useState([]); // [{ id, type, ... }]

  useEffect(() => {
    const load = async () => {
      // -------- 1) High-level stats (existing logic) --------
      try {
        setLoadingStats(true);
        setError("");

        const res = await adminApi.listUsers({ page: 1, limit: 200 });

        if (!res.ok) {
          setError(res.error || "Failed to load dashboard stats");
        } else {
          const users = res.data || [];
          const totalUsers =
            res.pagination?.total != null ? res.pagination.total : users.length;

          const totalProjects = users.reduce(
            (sum, u) => sum + (u.projectCount || 0),
            0
          );
          const totalApiKeys = users.reduce(
            (sum, u) => sum + (u.apiKeyCount || 0),
            0
          );
          const totalCalls = users.reduce(
            (sum, u) => sum + (u.totalCalls || 0),
            0
          );

          setStats({
            totalUsers,
            totalProjects,
            totalApiKeys,
            totalCalls,
          });
        }
      } catch (err) {
        const msg =
          err.response?.data?.error ||
          err.message ||
          "Failed to load dashboard stats";
        setError(msg);
      } finally {
        setLoadingStats(false);
      }

      // -------- 2) Monthly usage graph data --------
      try {
        setLoadingUsage(true);
        setUsageError("");

        // NOTE: backend me /admin/usage-stats implement karna hai
        const usageRes = await adminApi.getUsageStats();
        if (!usageRes.ok) {
          setUsageError(usageRes.error || "Failed to load usage stats");
        } else {
          setMonthlyUsage(usageRes.data || []);
        }
      } catch (err) {
        const msg =
          err.response?.data?.error ||
          err.message ||
          "Failed to load usage stats";
        setUsageError(msg);
      } finally {
        setLoadingUsage(false);
      }

      // -------- 3) Recent activity list --------
      try {
        setLoadingActivity(true);
        setActivityError("");

        // NOTE: backend me /admin/recent-activity implement karna hai
        const activityRes = await adminApi.getRecentActivity();
        if (!activityRes.ok) {
          setActivityError(
            activityRes.error || "Failed to load recent activity"
          );
        } else {
          setRecentActivity(activityRes.data || []);
        }
      } catch (err) {
        const msg =
          err.response?.data?.error ||
          err.message ||
          "Failed to load recent activity";
        setActivityError(msg);
      } finally {
        setLoadingActivity(false);
      }
    };

    load();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-lg md:text-xl font-semibold mb-1 text-slate-100">
          Overview
        </h2>
        <p className="text-sm text-slate-400">
          High-level summary of your platform usage: users, projects, keys and
          traffic.
        </p>
      </div>

      {/* Top-level error for stats */}
      {error && (
        <div className="rounded-md bg-red-900/40 border border-red-700 px-3 py-2 text-[11px] text-red-200 mb-1">
          {error}
        </div>
      )}

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          label="Total users"
          value={stats.totalUsers}
          helper="Registered developer accounts"
          loading={loadingStats}
        />
        <StatCard
          label="Projects"
          value={stats.totalProjects}
          helper="Across all users"
          loading={loadingStats}
        />
        <StatCard
          label="API keys"
          value={stats.totalApiKeys}
          helper="Keys currently issued"
          loading={loadingStats}
        />
        <StatCard
          label="Total requests"
          value={stats.totalCalls}
          helper="From all keys (approx.)"
          loading={loadingStats}
        />
      </div>

      {/* Usage graph + recent activity grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr,1.4fr] gap-4">
        {/* Monthly usage / graph card */}
        <UsageChartCard
          loading={loadingUsage}
          error={usageError}
          monthlyUsage={monthlyUsage}
        />

        {/* Recent activity card */}
        <RecentActivityCard
          loading={loadingActivity}
          error={activityError}
          events={recentActivity}
        />
      </div>
    </div>
  );
}

/* ---------- small components ---------- */

function StatCard({ label, value, helper, loading }) {
  return (
    <div className="bg-slate-950/70 rounded-xl shadow border border-slate-800 p-4 flex flex-col gap-1">
      <div className="text-[11px] uppercase tracking-[0.12em] text-slate-500">
        {label}
      </div>
      <div className="text-2xl font-semibold text-slate-100">
        {loading ? "…" : value}
      </div>
      {helper && (
        <div className="text-[11px] text-slate-500 mt-1">{helper}</div>
      )}
    </div>
  );
}

/**
 * Map ratio (0..1) to a Tailwind width class.
 * We declare all possible classes as literals so Tailwind tree-shaking me
 * remove na ho.
 */
const BAR_WIDTH_CLASSES = [
  "w-0",
  "w-1/12",
  "w-2/12",
  "w-3/12",
  "w-4/12",
  "w-5/12",
  "w-6/12",
  "w-7/12",
  "w-8/12",
  "w-9/12",
  "w-10/12",
  "w-11/12",
  "w-full",
];

function getWidthClass(ratio) {
  if (!Number.isFinite(ratio) || ratio <= 0) return "w-0";
  if (ratio >= 1) return "w-full";

  const index = Math.min(
    BAR_WIDTH_CLASSES.length - 1,
    Math.max(1, Math.round(ratio * (BAR_WIDTH_CLASSES.length - 1)))
  );
  return BAR_WIDTH_CLASSES[index];
}

function UsageChartCard({ loading, error, monthlyUsage }) {
  const data = Array.isArray(monthlyUsage) ? monthlyUsage : [];

  const maxCalls = data.reduce(
    (max, item) => Math.max(max, item.totalCalls || 0),
    0
  );

  return (
    <div className="bg-slate-950/80 rounded-2xl border border-slate-800 p-4 md:p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">
            API usage (last 6–12 months)
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">
            Total gateway requests per month. Helps you see growth + spikes.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-md bg-red-900/30 border border-red-700 px-3 py-2 text-[11px] text-red-200 mb-2">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex-1 flex items-center justify-center text-xs text-slate-400">
          Loading usage…
        </div>
      ) : data.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs text-slate-500">
          No usage data yet. Once API keys start making calls, graphs will
          appear here.
        </div>
      ) : (
        <div className="mt-3 space-y-2">
          {data.map((item) => {
            const calls = item.totalCalls || 0;
            const ratio = maxCalls > 0 ? calls / maxCalls : 0;
            const widthClass = getWidthClass(ratio);

            return (
              <div
                key={item.month || item.label}
                className="flex items-center gap-3"
              >
                <div className="w-20 text-[11px] text-slate-400">
                  {item.label || item.month}
                </div>
                <div className="flex-1">
                  <div className="h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full ${widthClass} bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500`}
                    />
                  </div>
                </div>
                <div className="w-16 text-right text-[11px] text-slate-300 font-mono">
                  {calls.toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function RecentActivityCard({ loading, error, events }) {
  const data = Array.isArray(events) ? events : [];

  return (
    <div className="bg-slate-950/80 rounded-2xl border border-slate-800 p-4 md:p-5 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-slate-100">
          Recent user activity
        </h3>
        <span className="text-[10px] text-slate-500">
          latest {data.length || 0} events
        </span>
      </div>

      <p className="text-[11px] text-slate-400 mb-2">
        See new signups, projects, keys and traffic bursts in one place.
      </p>

      {error && (
        <div className="rounded-md bg-red-900/30 border border-red-700 px-3 py-2 text-[11px] text-red-200 mb-2">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex-1 flex items-center justify-center text-xs text-slate-400">
          Loading activity…
        </div>
      ) : data.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs text-slate-500">
          No activity yet. As users create projects, keys and make calls, you’ll
          see events here.
        </div>
      ) : (
        <ul className="mt-2 space-y-2 text-xs">
          {data.map((evt) => (
            <li
              key={evt.id || evt._id}
              className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <Badge type={evt.type} />
                    <span className="font-medium text-slate-100 truncate">
                      {evt.userName || "Unknown user"}
                    </span>
                    {evt.projectName && (
                      <span className="text-[10px] text-slate-400 truncate">
                        · {evt.projectName}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    {buildEventDescription(evt)}
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 text-right whitespace-nowrap">
                  {formatDateTime(evt.createdAt)}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ----- helpers for activity ----- */

function Badge({ type }) {
  let label = type || "EVENT";
  let color =
    "bg-slate-900/80 border-slate-700 text-slate-100";

  if (type === "USER_CREATED") {
    label = "New user";
    color = "bg-emerald-900/40 border-emerald-600 text-emerald-200";
  } else if (type === "PROJECT_CREATED") {
    label = "New project";
    color = "bg-blue-900/40 border-blue-600 text-blue-200";
  } else if (type === "API_KEY_CREATED") {
    label = "API key created";
    color = "bg-indigo-900/40 border-indigo-600 text-indigo-200";
  } else if (type === "API_CALL") {
    label = "Traffic";
    color = "bg-amber-900/40 border-amber-600 text-amber-200";
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-medium ${color}`}
    >
      {label}
    </span>
  );
}

function buildEventDescription(evt) {
  const type = evt.type;
  const project = evt.projectName;
  const email = evt.email;

  if (type === "USER_CREATED") {
    return `Signed up with ${email || "unknown email"}.`;
  }
  if (type === "PROJECT_CREATED") {
    return project
      ? `Created project “${project}”.`
      : "Created a new project.";
  }
  if (type === "API_KEY_CREATED") {
    const label = evt.meta?.keyLabel || "an API key";
    return project
      ? `Created ${label} for project “${project}”.`
      : `Created ${label}.`;
  }
  if (type === "API_CALL") {
    const count = evt.meta?.calls || 1;
    const svc = evt.meta?.service || "gateway";
    return `Made ${count.toLocaleString()} call${
      count > 1 ? "s" : ""
    } to ${svc}.`;
  }

  // Fallback generic
  return evt.description || "Activity logged.";
}

function formatDateTime(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString();
}
