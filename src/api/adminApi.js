// // src/api/adminApi.js
// import httpClient from "./httpClient";

// /**
//  * Auth APIs
//  */
// export const adminApi = {
//   /**
//    * Login admin user
//    * @param {string} username
//    * @param {string} password
//    */
//   async login(username, password) {
//     const res = await httpClient.post("/auth/login", { username, password });
//     return res.data; // { ok, token }
//   },

//   /**
//    * Get all API keys
//    */
//   async getApiKeys() {
//     const res = await httpClient.get("/api-keys");
//     return res.data; // { ok, data: [...] }
//   },

//   /**
//    * Create new API key
//    * payload: { label, validTill?, dailyLimit? }
//    */
//   async createApiKey(payload) {
//     const res = await httpClient.post("/api-keys", payload);
//     return res.data;
//   },

//   /**
//    * Update existing API key
//    * updates: { label?, isActive?, validTill?, dailyLimit? }
//    */
//   async updateApiKey(id, updates) {
//     const res = await httpClient.patch(`/api-keys/${id}`, updates);
//     return res.data;
//   },

//   /**
//    * Delete API key
//    */
//   async deleteApiKey(id) {
//     const res = await httpClient.delete(`/api-keys/${id}`);
//     return res.data;
//   },

//   /**
//    * Upload address CSV
//    */
//   async uploadAddressCsv(file) {
//     const formData = new FormData();
//     formData.append("file", file);

//     const res = await httpClient.post("/upload/address", formData, {
//       headers: { "Content-Type": "multipart/form-data" },
//     });

//     return res.data;
//   },

//   /**
//    * Upload IFSC CSV
//    */
//   async uploadIfscCsv(file) {
//     const formData = new FormData();
//     formData.append("file", file);

//     const res = await httpClient.post("/upload/ifsc", formData, {
//       headers: { "Content-Type": "multipart/form-data" },
//     });

//     return res.data;
//   },
// };


// src/api/adminApi.js
import httpClient from "./httpClient";

/**
 * Admin side APIs
 * - Base URL: ADMIN_API_BASE_URL (from Vite env)
 * - All requests automatically attach admin JWT via httpClient interceptor
 */
export const adminApi = {
  /**
   * Login admin user
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    const res = await httpClient.post("/auth/login", { username, password });
    return res.data; // { ok, token }
  },

  // =======================
  // USERS (via /admin/users)
  // =======================

  /**
   * List users with aggregated stats
   * Backend: GET /admin/users?page=&limit=&q=
   */
  async listUsers({ page = 1, limit = 20, q = "" } = {}) {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));
    if (q) params.set("q", q);

    const res = await httpClient.get(`/admin/users?${params.toString()}`);
    return res.data; // { ok, data: [...], pagination: {...} }
  },

  /**
   * Get single user with projects + api keys
   * Backend: GET /admin/users/:userId
   */
  async getUserDetails(userId) {
    const res = await httpClient.get(`/admin/users/${userId}`);
    return res.data; // { ok, data: { user, stats, projects } }
  },

  // =======================
  // API Keys (if you need later)
  // =======================

  /**
   * Example: list all api-keys (if you implement endpoint later)
   * Kept here for future extension.
   */
  // async listApiKeys({ page = 1, limit = 50 } = {}) {
  //   const params = new URLSearchParams();
  //   params.set("page", String(page));
  //   params.set("limit", String(limit));
  //   const res = await httpClient.get(`/api-keys?${params.toString()}`);
  //   return res.data;
  // },

  // =======================
  // CSV Uploads
  // =======================

  async listPincodes({ page = 1, limit = 50, filters = {} } = {}) {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));

    if (filters.pincode) params.set("pincode", filters.pincode.trim());
    if (filters.state) params.set("state", filters.state.trim());
    if (filters.district) params.set("district", filters.district.trim());
    if (filters.officeName) params.set("officeName", filters.officeName.trim());

    const res = await httpClient.get(`/admin/pincodes?${params.toString()}`);
    return res.data; // expect { ok, data, page, hasMore, total, limit }
  },

  async listIfsc({ page = 1, limit = 50, filters = {} } = {}) {
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", String(limit));

    if (filters.ifsc) params.set("ifsc", filters.ifsc.trim());
    if (filters.bank) params.set("bank", filters.bank.trim());
    if (filters.state) params.set("state", filters.state.trim());
    if (filters.district) params.set("district", filters.district.trim());
    if (filters.city) params.set("city", filters.city.trim());

    const res = await httpClient.get(`/admin/ifsc?${params.toString()}`);
    return res.data; // expect { ok, data, page, hasMore, total, limit }
  },
  /**
   * Upload pincode CSV to admin-service
   */
  async uploadPincodeCsv(file) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await httpClient.post("/upload/pincodes", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  },

  /**
   * Upload IFSC CSV
   */
  async uploadIfscCsv(file) {
    const formData = new FormData();
    formData.append("file", file);

    const res = await httpClient.post("/upload/ifsc", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return res.data;
  },

  /**
   * List all API keys (admin)
   * Backend: GET /api-keys
   */
  async getApiKeys() {
    const res = await httpClient.get("/api-keys");
    return res.data; // { ok, data: [...] }
  },

  /**
   * Create API key (admin)
   * payload: { label, validTill?, dailyLimit?, userId?, projectId?, allowedServices? }
   */
  async createApiKey(payload) {
    const res = await httpClient.post("/api-keys", payload);
    return res.data; // { ok, data: {...} }
  },

  /**
   * Update key (admin)
   * payload: any subset of { label, isActive, allowedServices, validTill, dailyLimit }
   */
  async updateApiKey(id, payload) {
    const res = await httpClient.patch(`/api-keys/${id}`, payload);
    return res.data; // { ok, data: {...} }
  },

  /**
   * Delete key (admin)
   */
  async deleteApiKey(id) {
    const res = await httpClient.delete(`/api-keys/${id}`);
    return res.data; // { ok: true }
  },

  async getUsageStats() {
    const res = await httpClient.get("/admin/usage-stats");
    return res.data;
  },

  async getRecentActivity() {
    const res = await httpClient.get("/admin/recent-activity");
    return res.data;
  },
};
