// src/api/dataApi.js
import gatewayClient from "./gatewayClient";

/**
 * Pincode APIs via gateway → address-service
 */
export const dataApi = {
  /**
   * Get paginated pincode list
   * @param {Object} params
   * @param {number} params.page
   * @param {number} params.limit
   * @param {Object} params.filters
   * @param {string} apiKey - API key to send to gateway in x-api-key
   */
  async listPincodes({ page = 1, limit = 50, filters = {} } = {}, apiKey) {
    if (!apiKey) {
      throw new Error("Missing API key for gateway request");
    }

    const query = new URLSearchParams();
    query.set("page", page);
    query.set("limit", limit);

    if (filters.pincode) query.set("pincode", filters.pincode);
    if (filters.state) query.set("state", filters.state);
    if (filters.district) query.set("district", filters.district);
    if (filters.officeName) query.set("officeName", filters.officeName);

    const res = await gatewayClient.get(
      `/address/pincodes?${query.toString()}`,
      {
        headers: {
          "x-api-key": apiKey,
        },
      }
    );

    return res.data; // { ok, page, limit, total, totalPages, hasMore, data }
  },

  /**
   * IFSC search via gateway → ifsc-service
   * supports: IFSC code direct, bank, state, district, city, pagination
   */
  async searchIfsc(
    { page = 1, limit = 50, filters = {} } = {},
    apiKey
  ) {
    if (!apiKey) {
      throw new Error("Missing API key for gateway request");
    }

    const query = new URLSearchParams();
    query.set("page", page);
    query.set("limit", limit);

    // optional filters
    if (filters.ifsc) query.set("ifsc", filters.ifsc);
    if (filters.bank) query.set("bank", filters.bank);
    if (filters.state) query.set("state", filters.state);
    if (filters.district) query.set("district", filters.district);
    if (filters.city) query.set("city", filters.city);

    const res = await gatewayClient.get(
      `/ifsc?${query.toString()}`,
      {
        headers: { "x-api-key": apiKey },
      }
    );

    return res.data; // { ok, page, limit, total, totalPages, hasMore, data }
  },
};
