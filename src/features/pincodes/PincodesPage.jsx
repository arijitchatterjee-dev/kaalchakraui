// // src/features/pincodes/PincodesPage.jsx
// import React, { useEffect, useState } from "react";
// import { dataApi } from "../../api/dataApi";

// const LOCAL_STORAGE_KEY = "gateway_test_api_key";

// export default function PincodesPage() {
//   const [rows, setRows] = useState([]);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(false);
//   const [limit] = useState(50);
//   const [loading, setLoading] = useState(false);
//   const [initialLoaded, setInitialLoaded] = useState(false);
//   const [error, setError] = useState("");

//   const [filters, setFilters] = useState({
//     pincode: "",
//     state: "",
//     district: "",
//     officeName: "",
//   });

//   const [apiKeyInput, setApiKeyInput] = useState(
//     () => localStorage.getItem(LOCAL_STORAGE_KEY) || ""
//   );
//   const [activeApiKey, setActiveApiKey] = useState(
//     () => localStorage.getItem(LOCAL_STORAGE_KEY) || ""
//   );

//   const handleSaveApiKey = (e) => {
//     e && e.preventDefault();
//     localStorage.setItem(LOCAL_STORAGE_KEY, apiKeyInput.trim());
//     setActiveApiKey(apiKeyInput.trim());
//     // reset and reload
//     setRows([]);
//     fetchPage({ pageToLoad: 1, append: false, apiKey: apiKeyInput.trim() });
//   };

//   const fetchPage = async ({ pageToLoad, append = false, apiKey }) => {
//     if (!apiKey) {
//       setError("Please set an API key to query gateway.");
//       return;
//     }

//     setLoading(true);
//     setError("");

//     try {
//       const data = await dataApi.listPincodes(
//         { page: pageToLoad, limit, filters },
//         apiKey
//       );

//       if (!data.ok) {
//         setError(data.error || "Failed to load pincodes");
//         return;
//       }

//       setPage(data.page);
//       setHasMore(data.hasMore);

//       if (append) {
//         setRows((prev) => [...prev, ...(data.data || [])]);
//       } else {
//         setRows(data.data || []);
//       }
//     } catch (err) {
//       console.error("Pincodes fetch error:", err);
//       const msg =
//         err.response?.data?.error ||
//         err.message ||
//         "Failed to load pincodes from gateway";
//       setError(msg);
//     } finally {
//       setLoading(false);
//       setInitialLoaded(true);
//     }
//   };

//   useEffect(() => {
//     if (activeApiKey) {
//       fetchPage({ pageToLoad: 1, append: false, apiKey: activeApiKey });
//     } else {
//       setInitialLoaded(true);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleFilterSubmit = (e) => {
//     e.preventDefault();
//     if (!activeApiKey) {
//       setError("Please set an API key first.");
//       return;
//     }
//     setRows([]);
//     fetchPage({ pageToLoad: 1, append: false, apiKey: activeApiKey });
//   };

//   const handleLoadMore = () => {
//     if (!hasMore || !activeApiKey) return;
//     fetchPage({ pageToLoad: page + 1, append: true, apiKey: activeApiKey });
//   };

//   const handleFilterChange = (field, value) => {
//     setFilters((f) => ({ ...f, [field]: value }));
//   };

//   return (
//     <div>
//       <h2 className="text-lg font-semibold mb-4 text-gray-800">
//         Pincode Data (via Gateway)
//       </h2>

//       {/* API Key input */}
//       <form
//         onSubmit={handleSaveApiKey}
//         className="mb-4 p-4 bg-white rounded shadow space-y-2"
//       >
//         <h3 className="text-sm font-medium text-gray-700">
//           Gateway Test API Key
//         </h3>
//         <p className="text-xs text-gray-500 mb-1">
//           Paste any active API key generated from the Admin Panel. This key will
//           be used in <code className="font-mono">x-api-key</code> header for
//           gateway calls.
//         </p>
//         <div className="flex flex-col md:flex-row gap-2 items-stretch md:items-center">
//           <input
//             type="text"
//             className="flex-1 border rounded px-2 py-1 text-xs md:text-sm font-mono"
//             placeholder="Paste your API key here"
//             value={apiKeyInput}
//             onChange={(e) => setApiKeyInput(e.target.value)}
//           />
//           <button
//             type="submit"
//             className="px-3 py-1.5 text-xs md:text-sm rounded bg-gray-900 text-white hover:bg-black"
//           >
//             Use this key
//           </button>
//         </div>
//         {activeApiKey && (
//           <p className="text-[11px] text-green-700 mt-1">
//             Active key set. Stored in browser (localStorage) for this admin
//             panel.
//           </p>
//         )}
//       </form>

//       {/* Filters */}
//       <form
//         onSubmit={handleFilterSubmit}
//         className="mb-4 p-4 bg-white rounded shadow space-y-3"
//       >
//         <h3 className="text-sm font-medium text-gray-700">
//           Filters (server-side)
//         </h3>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">Pincode</label>
//             <input
//               type="text"
//               value={filters.pincode}
//               onChange={(e) =>
//                 handleFilterChange("pincode", e.target.value)
//               }
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="110001"
//             />
//           </div>
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">State</label>
//             <input
//               type="text"
//               value={filters.state}
//               onChange={(e) => handleFilterChange("state", e.target.value)}
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="West Bengal"
//             />
//           </div>
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">
//               District
//             </label>
//             <input
//               type="text"
//               value={filters.district}
//               onChange={(e) =>
//                 handleFilterChange("district", e.target.value)
//               }
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="Hooghly"
//             />
//           </div>
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">
//               Post Office Name
//             </label>
//             <input
//               type="text"
//               value={filters.officeName}
//               onChange={(e) =>
//                 handleFilterChange("officeName", e.target.value)
//               }
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="Konnagar"
//             />
//           </div>
//         </div>

//         <button
//           type="submit"
//           className="px-4 py-1.5 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700"
//         >
//           Apply Filters
//         </button>
//       </form>

//       {error && (
//         <div className="mb-3 text-sm text-red-600 bg-red-50 px-3 py-2 rounded">
//           {error}
//         </div>
//       )}

//       {/* Table */}
//       <div className="bg-white rounded shadow overflow-x-auto">
//         <table className="min-w-full text-xs md:text-sm">
//           <thead className="bg-gray-100 border-b">
//             <tr>
//               <th className="px-3 py-2 text-left">Pincode</th>
//               <th className="px-3 py-2 text-left">Office</th>
//               <th className="px-3 py-2 text-left">District</th>
//               <th className="px-3 py-2 text-left">State</th>
//               <th className="px-3 py-2 text-left">Region</th>
//               <th className="px-3 py-2 text-left">Circle</th>
//               <th className="px-3 py-2 text-left">Delivery</th>
//             </tr>
//           </thead>
//           <tbody>
//             {!initialLoaded && loading ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="px-3 py-4 text-center text-gray-500"
//                 >
//                   Loading...
//                 </td>
//               </tr>
//             ) : rows.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="px-3 py-4 text-center text-gray-500"
//                 >
//                   No data found.
//                 </td>
//               </tr>
//             ) : (
//               rows.map((row) => (
//                 <tr key={row._id} className="border-b last:border-b-0">
//                   <td className="px-3 py-2 font-mono">{row.pincode}</td>
//                   <td className="px-3 py-2">{row.officeName}</td>
//                   <td className="px-3 py-2">{row.district}</td>
//                   <td className="px-3 py-2">{row.state}</td>
//                   <td className="px-3 py-2">{row.region}</td>
//                   <td className="px-3 py-2">{row.circle}</td>
//                   <td className="px-3 py-2">
//                     {row.delivery ? (
//                       <span className="px-2 py-0.5 rounded bg-green-100 text-green-700 text-[11px]">
//                         Delivery
//                       </span>
//                     ) : (
//                       <span className="px-2 py-0.5 rounded bg-gray-200 text-gray-700 text-[11px]">
//                         Non-delivery
//                       </span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Lazy load more */}
//       {hasMore && (
//         <div className="mt-4 flex justify-center">
//           <button
//             onClick={handleLoadMore}
//             disabled={loading}
//             className="px-4 py-1.5 rounded bg-gray-800 text-white text-sm hover:bg-gray-900 disabled:opacity-60"
//           >
//             {loading ? "Loading..." : "Load more"}
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }


// src/features/pincodes/PincodesPage.jsx
import React, { useEffect, useState } from "react";
import { adminApi } from "../../api/adminApi";

/**
 * Admin Pincode Data page
 * - Uses adminApi (JWT) instead of x-api-key
 * - Server-side filters + pagination
 * - Dark theme matching rest of admin panel
 */
export default function PincodesPage() {
  const [rows, setRows] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [limit] = useState(50);

  const [loading, setLoading] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    pincode: "",
    state: "",
    district: "",
    officeName: "",
  });

  const fetchPage = async ({ pageToLoad, append = false }) => {
    setLoading(true);
    setError("");

    try {
      const data = await adminApi.listPincodes({
        page: pageToLoad,
        limit,
        filters,
      });

      if (!data?.ok) {
        setError(data?.error || "Failed to load pincodes");
        return;
      }

      setPage(data.page || pageToLoad);
      setHasMore(Boolean(data.hasMore));

      if (append) {
        setRows((prev) => [...prev, ...(data.data || [])]);
      } else {
        setRows(data.data || []);
      }
    } catch (err) {
      console.error("Pincodes fetch error:", err);
      const msg =
        err.response?.data?.error ||
        err.message ||
        "Failed to load pincodes (admin API)";
      setError(msg);
    } finally {
      setLoading(false);
      setInitialLoaded(true);
    }
  };

  useEffect(() => {
    // Initial load
    fetchPage({ pageToLoad: 1, append: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setRows([]);
    fetchPage({ pageToLoad: 1, append: false });
  };

  const handleLoadMore = () => {
    if (!hasMore) return;
    fetchPage({ pageToLoad: page + 1, append: true });
  };

  const handleFilterChange = (field, value) => {
    setFilters((f) => ({ ...f, [field]: value }));
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold mb-1 text-slate-100">
          Pincode Data
        </h2>
        <p className="text-sm text-slate-400">
          Browse and filter pincode data. All data is fetched via the admin API
          using your admin session (no API key needed here).
        </p>
      </div>

      {/* Filters */}
      <form
        onSubmit={handleFilterSubmit}
        className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-medium text-slate-100">
            Filters (server-side)
          </h3>
          <button
            type="button"
            onClick={() =>
              setFilters({
                pincode: "",
                state: "",
                district: "",
                officeName: "",
              })
            }
            className="text-[11px] text-slate-400 hover:text-slate-200"
          >
            Clear filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              Pincode
            </label>
            <input
              type="text"
              value={filters.pincode}
              onChange={(e) => handleFilterChange("pincode", e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="110001"
            />
          </div>

          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              State
            </label>
            <input
              type="text"
              value={filters.state}
              onChange={(e) => handleFilterChange("state", e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="West Bengal"
            />
          </div>

          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              District
            </label>
            <input
              type="text"
              value={filters.district}
              onChange={(e) =>
                handleFilterChange("district", e.target.value)
              }
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Hooghly"
            />
          </div>

          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              Post Office Name
            </label>
            <input
              type="text"
              value={filters.officeName}
              onChange={(e) =>
                handleFilterChange("officeName", e.target.value)
              }
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Konnagar"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-4 py-1.5 text-xs md:text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          {loading ? "Applying..." : "Apply Filters"}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="rounded-md border border-red-700/60 bg-red-900/40 px-3 py-2 text-[11px] text-red-100">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="rounded-xl bg-slate-950/70 border border-slate-800 overflow-x-auto">
        <table className="min-w-full text-left text-[11px] md:text-xs text-slate-200">
          <thead className="bg-slate-900/80 border-b border-slate-800 text-[10px] uppercase tracking-[0.12em] text-slate-500">
            <tr>
              <th className="px-3 py-2">Pincode</th>
              <th className="px-3 py-2">Office</th>
              <th className="px-3 py-2">District</th>
              <th className="px-3 py-2">State</th>
              <th className="px-3 py-2">Region</th>
              <th className="px-3 py-2">Circle</th>
              <th className="px-3 py-2">Delivery</th>
            </tr>
          </thead>
          <tbody>
            {!initialLoaded && loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  Loading...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  No data found.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row._id}
                  className="border-t border-slate-800 hover:bg-slate-900/60 transition-colors"
                >
                  <td className="px-3 py-2 font-mono text-[11px]">
                    {row.pincode}
                  </td>
                  <td className="px-3 py-2">{row.officeName}</td>
                  <td className="px-3 py-2">{row.district}</td>
                  <td className="px-3 py-2">{row.state}</td>
                  <td className="px-3 py-2">{row.region}</td>
                  <td className="px-3 py-2">{row.circle}</td>
                  <td className="px-3 py-2">
                    {row.delivery ? (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-900/50 text-emerald-200 border border-emerald-700/60 text-[10px]">
                        Delivery
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-700 text-[10px]">
                        Non-delivery
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Load more */}
      {hasMore && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loading}
            className="px-4 py-1.5 rounded-lg bg-slate-900 text-white text-xs md:text-sm hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Loading..." : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
}
