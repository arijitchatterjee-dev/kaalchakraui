// // src/features/ifsc/IfscPage.jsx
// import React, { useEffect, useState } from "react";
// import { dataApi } from "../../api/dataApi";

// const LOCAL_STORAGE_KEY = "gateway_test_api_key"; // same as Pincode page

// export default function IfscPage() {
//   const [rows, setRows] = useState([]);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(false);
//   const [limit] = useState(50); // per page size
//   const [loading, setLoading] = useState(false);
//   const [initialLoaded, setInitialLoaded] = useState(false);
//   const [error, setError] = useState("");

//   // Filters for server-side search
//   const [filters, setFilters] = useState({
//     ifsc: "",
//     bank: "",
//     state: "",
//     district: "",
//     city: "",
//   });

//   // API key input & active
//   const [apiKeyInput, setApiKeyInput] = useState(
//     () => localStorage.getItem(LOCAL_STORAGE_KEY) || ""
//   );
//   const [activeApiKey, setActiveApiKey] = useState(
//     () => localStorage.getItem(LOCAL_STORAGE_KEY) || ""
//   );

//   // Save key + fetch first page
//   const handleSaveApiKey = (e) => {
//     e && e.preventDefault();
//     const trimmed = apiKeyInput.trim();
//     localStorage.setItem(LOCAL_STORAGE_KEY, trimmed);
//     setActiveApiKey(trimmed);
//     setRows([]);
//     // Immediately load first page
//     fetchPage({ pageToLoad: 1, append: false, apiKey: trimmed });
//   };

//   /**
//    * Core pagination fetcher
//    * - append = true for "Load more"
//    * - append = false for fresh search / filter change
//    */
//   const fetchPage = async ({ pageToLoad, append = false, apiKey }) => {
//     if (!apiKey) {
//       setError("Please set an API key to query gateway.");
//       return;
//     }

//     setLoading(true);
//     setError("");

//     try {
//       const data = await dataApi.searchIfsc(
//         { page: pageToLoad, limit, filters },
//         apiKey
//       );

//       if (!data.ok) {
//         setError(data.error || "Failed to load IFSC data");
//         return;
//       }

//       setPage(data.page);
//       setHasMore(data.hasMore);

//       if (append) {
//         // Lazy load: append new result set with previous rows
//         setRows((prev) => [...prev, ...(data.data || [])]);
//       } else {
//         // Fresh load: replace data
//         setRows(data.data || []);
//       }
//     } catch (err) {
//       console.error("IFSC fetch error:", err);
//       const msg =
//         err.response?.data?.error ||
//         err.message ||
//         "Failed to load IFSC data from gateway";
//       setError(msg);
//     } finally {
//       setLoading(false);
//       setInitialLoaded(true);
//     }
//   };

//   // Initial load (if key is already stored)
//   useEffect(() => {
//     if (activeApiKey) {
//       fetchPage({ pageToLoad: 1, append: false, apiKey: activeApiKey });
//     } else {
//       setInitialLoaded(true);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const handleFilterChange = (field, value) => {
//     setFilters((prev) => ({ ...prev, [field]: value }));
//   };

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

//   return (
//     <div>
//       <h2 className="text-lg font-semibold mb-4 text-gray-800">
//         IFSC Data (via Gateway)
//       </h2>

//       {/* API Key setup (reuse same key as Pincode page) */}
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
//           IFSC microservice calls through the gateway.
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

//         <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">IFSC</label>
//             <input
//               type="text"
//               value={filters.ifsc}
//               onChange={(e) => handleFilterChange("ifsc", e.target.value)}
//               className="w-full border rounded px-2 py-1 text-sm font-mono"
//               placeholder="ABHY0065003"
//             />
//           </div>
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">Bank</label>
//             <input
//               type="text"
//               value={filters.bank}
//               onChange={(e) => handleFilterChange("bank", e.target.value)}
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="State Bank of India"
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
//               onChange={(e) => handleFilterChange("district", e.target.value)}
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="Hooghly"
//             />
//           </div>
//           <div>
//             <label className="block text-xs mb-1 text-gray-600">City</label>
//             <input
//               type="text"
//               value={filters.city}
//               onChange={(e) => handleFilterChange("city", e.target.value)}
//               className="w-full border rounded px-2 py-1 text-sm"
//               placeholder="Kolkata"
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
//               <th className="px-3 py-2 text-left">IFSC</th>
//               <th className="px-3 py-2 text-left">Bank</th>
//               <th className="px-3 py-2 text-left">Branch</th>
//               <th className="px-3 py-2 text-left">Address</th>
//               <th className="px-3 py-2 text-left">City</th>
//               <th className="px-3 py-2 text-left">District</th>
//               <th className="px-3 py-2 text-left">State</th>
//               <th className="px-3 py-2 text-left">Contact</th>
//             </tr>
//           </thead>
//           <tbody>
//             {!initialLoaded && loading ? (
//               <tr>
//                 <td
//                   colSpan={8}
//                   className="px-3 py-4 text-center text-gray-500"
//                 >
//                   Loading...
//                 </td>
//               </tr>
//             ) : rows.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={8}
//                   className="px-3 py-4 text-center text-gray-500"
//                 >
//                   No data found.
//                 </td>
//               </tr>
//             ) : (
//               rows.map((row) => (
//                 <tr key={row._id} className="border-b last:border-b-0">
//                   <td className="px-3 py-2 font-mono">{row.ifsc}</td>
//                   <td className="px-3 py-2">{row.bank}</td>
//                   <td className="px-3 py-2">{row.branch || "-"}</td>
//                   <td className="px-3 py-2 max-w-xs truncate">
//                     {row.address || "-"}
//                   </td>
//                   <td className="px-3 py-2">{row.city || "-"}</td>
//                   <td className="px-3 py-2">{row.district || "-"}</td>
//                   <td className="px-3 py-2">{row.state || "-"}</td>
//                   <td className="px-3 py-2">{row.contact || "-"}</td>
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


// src/features/ifsc/IfscPage.jsx
import React, { useEffect, useState } from "react";
import { adminApi } from "../../api/adminApi";

/**
 * Admin IFSC Data page
 * - Uses adminApi (JWT) instead of x-api-key
 * - Server-side filters + pagination
 * - Dark theme matching rest of admin panel
 */
export default function IfscPage() {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [limit] = useState(50);
  const [loading, setLoading] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    ifsc: "",
    bank: "",
    state: "",
    district: "",
    city: "",
  });

  const fetchPage = async ({ pageToLoad, append = false }) => {
    setLoading(true);
    setError("");

    try {
      const data = await adminApi.listIfsc({
        page: pageToLoad,
        limit,
        filters,
      });

      if (!data?.ok) {
        setError(data?.error || "Failed to load IFSC data");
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
      console.error("IFSC fetch error:", err);
      const msg =
        err.response?.data?.error ||
        err.message ||
        "Failed to load IFSC data (admin)";
      setError(msg);
    } finally {
      setLoading(false);
      setInitialLoaded(true);
    }
  };

  useEffect(() => {
    fetchPage({ pageToLoad: 1, append: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setRows([]);
    fetchPage({ pageToLoad: 1, append: false });
  };

  const handleClearFilters = () => {
    setFilters({
      ifsc: "",
      bank: "",
      state: "",
      district: "",
      city: "",
    });
  };

  const handleLoadMore = () => {
    if (!hasMore) return;
    fetchPage({ pageToLoad: page + 1, append: true });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold mb-1 text-slate-100">
          IFSC Data
        </h2>
        <p className="text-sm text-slate-400">
          Search and browse IFSC records. All data is fetched through the admin
          API using your admin session (no API key required here).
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
            onClick={handleClearFilters}
            className="text-[11px] text-slate-400 hover:text-slate-200"
          >
            Clear filters
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              IFSC
            </label>
            <input
              type="text"
              value={filters.ifsc}
              onChange={(e) => handleFilterChange("ifsc", e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="ABHY0065003"
            />
          </div>
          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              Bank
            </label>
            <input
              type="text"
              value={filters.bank}
              onChange={(e) => handleFilterChange("bank", e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="State Bank of India"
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
              onChange={(e) => handleFilterChange("district", e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Hooghly"
            />
          </div>
          <div>
            <label className="block text-[11px] mb-1 text-slate-500">
              City
            </label>
            <input
              type="text"
              value={filters.city}
              onChange={(e) => handleFilterChange("city", e.target.value)}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Kolkata"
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
      <div className="bg-slate-950/70 rounded-xl border border-slate-800 overflow-x-auto">
        <table className="min-w-full text-left text-[11px] md:text-xs text-slate-200">
          <thead className="bg-slate-900/80 border-b border-slate-800 text-[10px] uppercase tracking-[0.12em] text-slate-500">
            <tr>
              <th className="px-3 py-2">IFSC</th>
              <th className="px-3 py-2">Bank</th>
              <th className="px-3 py-2">Branch</th>
              <th className="px-3 py-2">Address</th>
              <th className="px-3 py-2">City</th>
              <th className="px-3 py-2">District</th>
              <th className="px-3 py-2">State</th>
              <th className="px-3 py-2">Contact</th>
            </tr>
          </thead>
          <tbody>
            {!initialLoaded && loading ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-3 py-4 text-center text-slate-500"
                >
                  Loading...
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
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
                  <td className="px-3 py-2 font-mono">{row.ifsc}</td>
                  <td className="px-3 py-2">{row.bank}</td>
                  <td className="px-3 py-2">{row.branch || "-"}</td>
                  <td className="px-3 py-2 max-w-xs truncate">
                    {row.address || "-"}
                  </td>
                  <td className="px-3 py-2">{row.city || "-"}</td>
                  <td className="px-3 py-2">{row.district || "-"}</td>
                  <td className="px-3 py-2">{row.state || "-"}</td>
                  <td className="px-3 py-2">{row.contact || "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Lazy load more */}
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
