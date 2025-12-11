// import React, { useEffect, useState } from "react";
// import { adminApi } from "../../api/adminApi";

// export default function ApiKeysPage() {
//   const [keys, setKeys] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [creating, setCreating] = useState(false);
//   const [error, setError] = useState("");
//   const [form, setForm] = useState({
//     label: "",
//     validTill: "",
//     dailyLimit: 10000,
//   });

//   const loadKeys = async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const data = await adminApi.getApiKeys();
//       setKeys(data.data || []);
//     } catch (err) {
//       console.error("Fetch keys error:", err);
//       setError(err.response?.data?.error || "Failed to load API keys");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadKeys();
//   }, []);

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     setCreating(true);
//     setError("");
//     try {
//       const payload = {
//         label: form.label,
//         dailyLimit: Number(form.dailyLimit) || 10000,
//       };
//       if (form.validTill) payload.validTill = form.validTill;

//       await adminApi.createApiKey(payload);
//       setForm({ label: "", validTill: "", dailyLimit: 10000 });
//       await loadKeys();
//     } catch (err) {
//       console.error("Create key error:", err);
//       setError(err.response?.data?.error || "Failed to create API key");
//     } finally {
//       setCreating(false);
//     }
//   };

//   const toggleActive = async (id, current) => {
//     try {
//       await adminApi.updateApiKey(id, { isActive: !current });
//       await loadKeys();
//     } catch (err) {
//       console.error("Toggle key error:", err);
//       setError("Failed to update key");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this key?")) return;
//     try {
//       await adminApi.deleteApiKey(id);
//       await loadKeys();
//     } catch (err) {
//       console.error("Delete key error:", err);
//       setError("Failed to delete key");
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-lg font-semibold mb-4 text-gray-800">API Keys</h2>

//       {error && (
//         <div className="mb-3 text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
//           {error}
//         </div>
//       )}

//       {/* Create new key */}
//       <form
//         onSubmit={handleCreate}
//         className="mb-6 p-4 bg-white rounded shadow space-y-3"
//       >
//         <h3 className="font-medium text-gray-700 text-sm mb-1">
//           Create new API key
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">Label</label>
//             <input
//               type="text"
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="e.g. Public Free Key"
//               value={form.label}
//               onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
//             />
//           </div>
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">
//               Valid Till (optional)
//             </label>
//             <input
//               type="date"
//               className="w-full border rounded px-2 py-1 text-sm"
//               value={form.validTill}
//               onChange={(e) =>
//                 setForm((f) => ({ ...f, validTill: e.target.value }))
//               }
//             />
//           </div>
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">
//               Daily Limit
//             </label>
//             <input
//               type="number"
//               className="w-full border rounded px-2 py-1 text-sm"
//               value={form.dailyLimit}
//               onChange={(e) =>
//                 setForm((f) => ({ ...f, dailyLimit: e.target.value }))
//               }
//             />
//           </div>
//         </div>
//         <button
//           type="submit"
//           disabled={creating}
//           className="px-4 py-1.5 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
//         >
//           {creating ? "Creating..." : "Create Key"}
//         </button>
//       </form>

//       {/* Keys table */}
//       <div className="bg-white rounded shadow overflow-x-auto">
//         <table className="min-w-full text-sm">
//           <thead className="bg-gray-100 border-b">
//             <tr>
//               <th className="px-3 py-2 text-left">Label</th>
//               <th className="px-3 py-2 text-left">Key</th>
//               <th className="px-3 py-2 text-left">Active</th>
//               <th className="px-3 py-2 text-left">Valid Till</th>
//               <th className="px-3 py-2 text-left">Daily Limit</th>
//               <th className="px-3 py-2 text-left">Total Calls</th>
//               <th className="px-3 py-2 text-right">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td className="px-3 py-4 text-center text-gray-500" colSpan={7}>
//                   Loading...
//                 </td>
//               </tr>
//             ) : keys.length === 0 ? (
//               <tr>
//                 <td className="px-3 py-4 text-center text-gray-500" colSpan={7}>
//                   No API keys yet.
//                 </td>
//               </tr>
//             ) : (
//               keys.map((k) => (
//                 <tr key={k._id} className="border-b last:border-b-0">
//                   <td className="px-3 py-2">{k.label || "-"}</td>
//                   <td className="px-3 py-2 font-mono text-xs break-all">
//                     {k.key}
//                   </td>
//                   <td className="px-3 py-2">
//                     <button
//                       onClick={() => toggleActive(k._id, k.isActive)}
//                       className={`px-2 py-1 text-xs rounded ${
//                         k.isActive
//                           ? "bg-green-100 text-green-700"
//                           : "bg-gray-200 text-gray-600"
//                       }`}
//                     >
//                       {k.isActive ? "Active" : "Inactive"}
//                     </button>
//                   </td>
//                   <td className="px-3 py-2">
//                     {k.validTill
//                       ? new Date(k.validTill).toLocaleDateString()
//                       : "-"}
//                   </td>
//                   <td className="px-3 py-2">{k.dailyLimit}</td>
//                   <td className="px-3 py-2">{k.totalCalls}</td>
//                   <td className="px-3 py-2 text-right">
//                     <button
//                       onClick={() => handleDelete(k._id)}
//                       className="px-2 py-1 text-xs rounded bg-red-100 text-red-700 hover:bg-red-200"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import { adminApi } from "../../api/adminApi";

/**
 * Admin API Keys management page
 * - Lists all API keys with owner user + project + source/env
 * - Can create, toggle active, delete
 */
export default function ApiKeysPage() {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    label: "",
    validTill: "",
    dailyLimit: 10000,
  });

  // Load all keys from backend
  const loadKeys = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await adminApi.getApiKeys();

      if (!data?.ok) {
        setError(data?.error || "Failed to load API keys");
        return;
      }

      setKeys(data.data || []);
    } catch (err) {
      console.error("Fetch keys error:", err);
      setError(
        err.response?.data?.error || err.message || "Failed to load API keys"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadKeys();
  }, []);

  const handleFormChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError("");

    try {
      const payload = {
        label: form.label.trim(),
        dailyLimit: Number(form.dailyLimit) || 10000,
      };

      if (!payload.label) {
        setError("Label is required");
        setCreating(false);
        return;
      }

      if (form.validTill) {
        payload.validTill = form.validTill;
      }

      await adminApi.createApiKey(payload);

      setForm({
        label: "",
        validTill: "",
        dailyLimit: 10000,
      });

      await loadKeys();
    } catch (err) {
      console.error("Create key error:", err);
      setError(
        err.response?.data?.error || err.message || "Failed to create API key"
      );
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (id, current) => {
    setError("");
    try {
      await adminApi.updateApiKey(id, { isActive: !current });
      await loadKeys();
    } catch (err) {
      console.error("Toggle key error:", err);
      setError(
        err.response?.data?.error || "Failed to update key status"
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this key?")) return;
    setError("");
    try {
      await adminApi.deleteApiKey(id);
      await loadKeys();
    } catch (err) {
      console.error("Delete key error:", err);
      setError(err.response?.data?.error || "Failed to delete key");
    }
  };

  const formatDate = (value) => {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString();
  };

  const formatDateTime = (value) => {
    if (!value) return "—";
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleString();
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold mb-1 text-slate-100">
          API Keys
        </h2>
        <p className="text-sm text-slate-400">
          Manage all API keys across the platform. Each row shows which user and
          project the key belongs to, along with usage stats.
        </p>
      </div>

      {/* Error banner */}
      {error && (
        <div className="rounded-md border border-red-700/60 bg-red-900/40 px-3 py-2 text-[11px] text-red-100">
          {error}
        </div>
      )}

      {/* Create new key form */}
      <form
        onSubmit={handleCreate}
        className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3"
      >
        <h3 className="font-medium text-slate-100 text-sm">
          Create new API key
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              Label
            </label>
            <input
              type="text"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="e.g. Public Free Key"
              value={form.label}
              onChange={(e) => handleFormChange("label", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              Valid Till (optional)
            </label>
            <input
              type="date"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              value={form.validTill}
              onChange={(e) => handleFormChange("validTill", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              Daily Limit
            </label>
            <input
              type="number"
              min={1}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              value={form.dailyLimit}
              onChange={(e) =>
                handleFormChange("dailyLimit", e.target.value)
              }
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={creating}
          className="px-4 py-1.5 text-xs md:text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {creating ? "Creating..." : "Create Key"}
        </button>
      </form>

      {/* Keys table */}
      <div className="bg-slate-950/70 rounded-xl border border-slate-800 overflow-x-auto">
        <table className="min-w-full text-left text-[11px] md:text-xs text-slate-200">
          <thead className="bg-slate-900/80 border-b border-slate-800 text-[10px] uppercase tracking-[0.12em] text-slate-500">
            <tr>
              <th className="px-3 py-2">Label</th>
              <th className="px-3 py-2">Key</th>
              <th className="px-3 py-2">User</th>
              <th className="px-3 py-2">Project</th>
              <th className="px-3 py-2">Source</th>
              <th className="px-3 py-2">Env</th>
              <th className="px-3 py-2">Active</th>
              <th className="px-3 py-2">Valid Till</th>
              <th className="px-3 py-2">Daily Limit</th>
              <th className="px-3 py-2">Total Calls</th>
              <th className="px-3 py-2">Last Used</th>
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  className="px-3 py-4 text-center text-slate-500"
                  colSpan={12}
                >
                  Loading...
                </td>
              </tr>
            ) : keys.length === 0 ? (
              <tr>
                <td
                  className="px-3 py-4 text-center text-slate-500"
                  colSpan={12}
                >
                  No API keys yet.
                </td>
              </tr>
            ) : (
              keys.map((k) => (
                <tr
                  key={k._id}
                  className="border-t border-slate-800 hover:bg-slate-900/60 transition-colors"
                >
                  <td className="px-3 py-2">
                    {k.label || "-"}
                  </td>

                  <td className="px-3 py-2 font-mono text-[10px] break-all max-w-xs">
                    {k.key}
                  </td>

                  {/* User info */}
                  <td className="px-3 py-2">
                    {k.ownerUser ? (
                      <div className="flex flex-col">
                        <span className="text-[11px] text-slate-100">
                          {k.ownerUser.name || "—"}
                        </span>
                        <span className="text-[10px] text-slate-400 truncate max-w-[180px]">
                          {k.ownerUser.email}
                        </span>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-500">
                        (no owner)
                      </span>
                    )}
                  </td>

                  {/* Project info */}
                  <td className="px-3 py-2">
                    {k.project?.name || (
                      <span className="text-[10px] text-slate-500">—</span>
                    )}
                  </td>

                  {/* Source (admin / user) */}
                  <td className="px-3 py-2">
                    <span className="inline-flex items-center rounded-full px-2 py-[2px] text-[10px] border border-slate-700 bg-slate-900 text-slate-200">
                      {k.source || "admin"}
                    </span>
                  </td>

                  {/* Env (live / test) */}
                  <td className="px-3 py-2">
                    <span className="inline-flex items-center rounded-full px-2 py-[2px] text-[10px] border border-slate-700 bg-slate-900 text-slate-200">
                      {k.env || "live"}
                    </span>
                  </td>

                  {/* Active toggle */}
                  <td className="px-3 py-2">
                    <button
                      type="button"
                      onClick={() => toggleActive(k._id, k.isActive)}
                      className={`px-2 py-1 text-[10px] rounded-full border ${
                        k.isActive
                          ? "bg-emerald-900/40 text-emerald-200 border-emerald-700/60"
                          : "bg-slate-900 text-slate-300 border-slate-700"
                      }`}
                    >
                      {k.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>

                  <td className="px-3 py-2">
                    {formatDate(k.validTill)}
                  </td>

                  <td className="px-3 py-2">
                    {k.dailyLimit ?? "—"}
                  </td>

                  <td className="px-3 py-2">
                    {k.totalCalls ?? 0}
                  </td>

                  <td className="px-3 py-2">
                    {formatDateTime(k.lastUsedAt)}
                  </td>

                  <td className="px-3 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(k._id)}
                      className="px-2 py-1 text-[10px] rounded-lg bg-red-900/50 text-red-100 border border-red-700/70 hover:bg-red-800 transition-colors"
                    >
                      Delete This
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
