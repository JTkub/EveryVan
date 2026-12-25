import { request } from "../../http/request";
import { mapTransaction } from "../../mappers/mapTransaction";

export const listTransactions = () => request<{
    transactions: any[];
}>("/reports/daily").then((r) => r.transactions.map(mapTransaction));
