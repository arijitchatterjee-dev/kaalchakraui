// import React, { useState } from "react";
// import { adminApi } from "../../api/adminApi";

// export default function UploadPage() {
//   const [addressFile, setAddressFile] = useState(null);
//   const [ifscFile, setIfscFile] = useState(null);
//   const [msg, setMsg] = useState("");
//   const [error, setError] = useState("");
//   const [loadingType, setLoadingType] = useState(null);

//   const upload = async (type) => {
//     try {
//       setMsg("");
//       setError("");
//       setLoadingType(type);

//       const file = type === "address" ? addressFile : ifscFile;
//       if (!file) {
//         setError("Please select a CSV file first.");
//         return;
//       }

//       let data;
//       if (type === "address") {
//         data = await adminApi.uploadAddressCsv(file);
//       } else {
//         data = await adminApi.uploadIfscCsv(file);
//       }

//       if (data?.ok) {
//         setMsg(
//           `${type.toUpperCase()} upload success. Records processed: ${
//             data.records
//           }`
//         );
//       } else {
//         setError(data?.error || "Upload failed");
//       }
//     } catch (err) {
//       console.error("Upload error:", err);
//       setError(err.response?.data?.error || "Upload failed");
//     } finally {
//       setLoadingType(null);
//     }
//   };

//   return (
//     <div>
//       <h2 className="text-lg font-semibold mb-4 text-gray-800">CSV Uploads</h2>

//       {msg && (
//         <div className="mb-3 text-sm text-green-700 bg-green-50 px-3 py-2 rounded">
//           {msg}
//         </div>
//       )}
//       {error && (
//         <div className="mb-3 text-sm text-red-700 bg-red-50 px-3 py-2 rounded">
//           {error}
//         </div>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Address CSV */}
//         <div className="bg-white rounded shadow p-4 space-y-3">
//           <h3 className="font-medium text-gray-700 text-sm">
//             Address Pincode CSV
//           </h3>
//           <p className="text-xs text-gray-500">
//             Expected columns: pincode, statename, district, divisionname,
//             regionname, circlename, officename, officetype, delivery, latitude,
//             longitude
//           </p>
//           <input
//             type="file"
//             accept=".csv"
//             onChange={(e) => setAddressFile(e.target.files[0] || null)}
//             className="text-sm"
//           />
//           <button
//             onClick={() => upload("address")}
//             disabled={loadingType === "address"}
//             className="px-3 py-1.5 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
//           >
//             {loadingType === "address" ? "Uploading..." : "Upload Address CSV"}
//           </button>
//         </div>

//         {/* IFSC CSV */}
//         <div className="bg-white rounded shadow p-4 space-y-3">
//           <h3 className="font-medium text-gray-700 text-sm">IFSC CSV</h3>
//           <p className="text-xs text-gray-500">
//             Expected columns: IFSC, BANK, BRANCH, ADDRESS, CITY, DISTRICT,
//             STATE, CONTACT
//           </p>
//           <input
//             type="file"
//             accept=".csv"
//             onChange={(e) => setIfscFile(e.target.files[0] || null)}
//             className="text-sm"
//           />
//           <button
//             onClick={() => upload("ifsc")}
//             disabled={loadingType === "ifsc"}
//             className="px-3 py-1.5 text-sm rounded bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
//           >
//             {loadingType === "ifsc" ? "Uploading..." : "Upload IFSC CSV"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import { adminApi } from "../../api/adminApi";

/**
 * Admin CSV Upload page
 * - Allows uploading pincode/address data CSV
 * - Allows uploading IFSC data CSV
 * - Clean dark theme, matches admin layout
 */
export default function UploadPage() {
  const [addressFile, setAddressFile] = useState(null);
  const [ifscFile, setIfscFile] = useState(null);

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loadingType, setLoadingType] = useState(null); // "address" | "ifsc" | null

  const resetMessages = () => {
    setMsg("");
    setError("");
  };

  const handleFileChange = (type, file) => {
    // Jab user naya file choose kare, messages clear kar do
    resetMessages();

    if (type === "address") {
      setAddressFile(file || null);
    } else {
      setIfscFile(file || null);
    }
  };

  const upload = async (type) => {
    try {
      resetMessages();
      setLoadingType(type);

      const file = type === "address" ? addressFile : ifscFile;

      // Edge case: file select nahi kiya
      if (!file) {
        setError("Please select a CSV file first.");
        setLoadingType(null); // loading ko immediately reset karna zaroori hai
        return;
      }

      let data;

      // Address / Pincode CSV upload call
      if (type === "address") {
        // NOTE: make sure adminApi.uploadPincodeCsv exists
        data = await adminApi.uploadPincodeCsv(file);
      } else {
        // IFSC CSV upload call
        data = await adminApi.uploadIfscCsv(file);
      }

      if (data?.ok) {
        const processed = data.records ?? data.count ?? "unknown";

        setMsg(
          `${type === "address" ? "Pincode" : "IFSC"} CSV uploaded successfully. Records processed: ${processed}`
        );
      } else {
        setError(data?.error || "Upload failed");
      }
    } catch (err) {
      console.error("Upload error:", err);
      const backendError = err.response?.data?.error;
      setError(backendError || "Upload failed");
    } finally {
      setLoadingType(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Page title + description */}
      <div>
        <h2 className="text-lg font-semibold mb-1 text-slate-100">
          CSV Uploads
        </h2>
        <p className="text-sm text-slate-400">
          Upload bulk data for pincodes and IFSC details. Existing records will be
          updated or inserted based on your backend logic.
        </p>
      </div>

      {/* Success / error messages */}
      {msg && (
        <div className="rounded-md border border-emerald-700/60 bg-emerald-900/40 px-3 py-2 text-[11px] text-emerald-100">
          {msg}
        </div>
      )}
      {error && (
        <div className="rounded-md border border-red-700/60 bg-red-900/40 px-3 py-2 text-[11px] text-red-100">
          {error}
        </div>
      )}

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Address / Pincode CSV card */}
        <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-3">
          <div>
            <h3 className="text-sm font-medium text-slate-100">
              Pincode / Address CSV
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">
              Expected columns in order:
              <span className="block text-[11px] text-slate-400 mt-1">
                <code className="font-mono">
                  pincode, statename, district, divisionname, regionname,
                  circlename, officename, officetype, delivery, latitude,
                  longitude
                </code>
              </span>
            </p>
          </div>

          <div className="space-y-2">
            <input
              type="file"
              accept=".csv"
              onChange={(e) =>
                handleFileChange("address", e.target.files[0] || null)
              }
              className="block w-full text-[11px] text-slate-200 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-medium file:bg-slate-800 file:text-slate-100 hover:file:bg-slate-700"
            />
            {addressFile && (
              <p className="text-[10px] text-slate-500">
                Selected:{" "}
                <span className="text-slate-200 font-medium">
                  {addressFile.name}
                </span>
              </p>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => upload("address")}
              disabled={loadingType === "address"}
              className="inline-flex items-center justify-center px-3 py-1.5 text-[11px] rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {loadingType === "address" ? "Uploading..." : "Upload Pincode CSV"}
            </button>
          </div>
        </div>

        {/* IFSC CSV card */}
        <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 space-y-3">
          <div>
            <h3 className="text-sm font-medium text-slate-100">
              IFSC CSV
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">
              Expected columns in order:
              <span className="block text-[11px] text-slate-400 mt-1">
                <code className="font-mono">
                  IFSC, BANK, BRANCH, ADDRESS, CITY, DISTRICT, STATE, CONTACT
                </code>
              </span>
            </p>
          </div>

          <div className="space-y-2">
            <input
              type="file"
              accept=".csv"
              onChange={(e) => handleFileChange("ifsc", e.target.files[0] || null)}
              className="block w-full text-[11px] text-slate-200 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-medium file:bg-slate-800 file:text-slate-100 hover:file:bg-slate-700"
            />
            {ifscFile && (
              <p className="text-[10px] text-slate-500">
                Selected:{" "}
                <span className="text-slate-200 font-medium">
                  {ifscFile.name}
                </span>
              </p>
            )}
          </div>

          <div>
            <button
              type="button"
              onClick={() => upload("ifsc")}
              disabled={loadingType === "ifsc"}
              className="inline-flex items-center justify-center px-3 py-1.5 text-[11px] rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {loadingType === "ifsc" ? "Uploading..." : "Upload IFSC CSV"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
