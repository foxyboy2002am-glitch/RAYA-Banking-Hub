export type TaskStatus = "In Progress" | "Pending" | "Completed" | "Overdue";
export type TicketStatus = "Open" | "Waiting for DN" | "In Progress" | "Resolved";

export const banks = [
  { name: "National Bank of Egypt", short: "NBE", projects: 4, openTickets: 3, status: "Active", color: "blue" },
  { name: "Banque Misr", short: "BM", projects: 3, openTickets: 2, status: "Active", color: "red" },
  { name: "Commercial International Bank", short: "CIB", projects: 5, openTickets: 4, status: "Active", color: "teal" },
  { name: "Banque du Caire", short: "BDC", projects: 2, openTickets: 1, status: "Active", color: "orange" },
  { name: "AlexBank", short: "AB", projects: 2, openTickets: 0, status: "Monitoring", color: "purple" },
  { name: "Arab African International Bank", short: "AAIB", projects: 3, openTickets: 1, status: "Active", color: "green" }
];

export const tasks: { title: string; bank: string; owner: string; due: string; status: TaskStatus; priority: "High" | "Medium" | "Low" }[] = [
  { title: "Review ATM monitoring events", bank: "National Bank of Egypt", owner: "Ahmed M.", due: "Today", status: "In Progress", priority: "High" },
  { title: "Validate WebConsole patch in UAT", bank: "Banque Misr", owner: "Omar H.", due: "10 Dec", status: "Pending", priority: "High" },
  { title: "Renew UAT license", bank: "Commercial International Bank", owner: "Mariam A.", due: "12 Dec", status: "Pending", priority: "Medium" },
  { title: "Update deployment documentation", bank: "Banque du Caire", owner: "Youssef K.", due: "14 Dec", status: "Completed", priority: "Low" },
  { title: "Collect ATM diagnostic package", bank: "National Bank of Egypt", owner: "Ahmed M.", due: "08 Dec", status: "Overdue", priority: "High" }
];

export const tickets: { id: string; title: string; bank: string; product: string; status: TicketStatus; owner: string; updated: string }[] = [
  { id: "MSD-238208", title: "BDC WebConsole issue after upgrade", bank: "Banque du Caire", product: "Vynamic View", status: "Waiting for DN", owner: "Ahmed M.", updated: "Today" },
  { id: "MSD-238114", title: "ATM event synchronization delay", bank: "National Bank of Egypt", product: "Vynamic View", status: "In Progress", owner: "Omar H.", updated: "Yesterday" },
  { id: "MSD-237982", title: "Cash management report discrepancy", bank: "Commercial International Bank", product: "Vynamic Cash Management", status: "Open", owner: "Mariam A.", updated: "06 Dec" },
  { id: "MSD-237801", title: "ProAgent service recovery", bank: "Banque Misr", product: "ProAgent", status: "Resolved", owner: "Youssef K.", updated: "04 Dec" }
];

export const products = [
  { name: "Vynamic View", version: "5.11.4", banks: 8, category: "ATM Monitoring" },
  { name: "Vynamic Cash Management", version: "5.11.x", banks: 5, category: "Cash Forecasting" },
  { name: "ProAgent", version: "5.11.0", banks: 7, category: "ATM Monitoring" }
];
