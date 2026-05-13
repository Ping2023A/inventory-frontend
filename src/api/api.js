import axios from "axios";

export const InventoryAPI = axios.create({
  baseURL: "https://inventory-subsystem-api.onrender.com/api",
});

export const SupplierAPI = axios.create({
  baseURL: "https://supplier-management-system-11.onrender.com",
});

export default InventoryAPI;