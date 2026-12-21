const projects = [
  {
    id: 1,
    name: "Website Bán Hàng",
    budget: 15000000,
    status: "completed",
    deadline: "2026-10-15",
  },
  {
    id: 2,
    name: "App Quản Lý Chi Tiêu",
    budget: 8000000,
    status: "in-progress",
    deadline: "2026-12-25",
  },
  {
    id: 3,
    name: "Hệ Thống Đặt Vé",
    budget: 25000000,
    status: "in-progress",
    deadline: "2026-11-30",
  },
  {
    id: 4,
    name: "Landing Page Sự Kiện",
    budget: 5000000,
    status: "completed",
    deadline: "2026-09-01",
  },
  {
    id: 5,
    name: "Nền Tảng Học Trực Tuyến",
    budget: 40000000,
    status: "pending",
    deadline: "2027-02-10",
  },
];
// cau 1
console.log("Cau 1");
projects.forEach((item) => {
  console.log(`Dự án: ${item.name} - Ngân sách: ${item.budget} VNĐ`);
});
// cau 2
console.log("Cau 2");
const projectSummaries = projects.map((item) => {
  return {
    name: item.name,
    isHighBudget: item.budget >= 15000000,
  };
});
console.log(projectSummaries);
//cau 3
console.log("Cau 3");
const status = projects.filter((item) => {
  if ((item.status === "in-progress") & (item.budget >= 10000000)) {
    return item.name;
  }
});
console.log(status);
//cau 4
console.log("Cau 4");
const fiind = projects.find((item) => item.status === "completed");
console.log(fiind);
//cau 5
console.log("Cau 5");
const same = projects.some((item) => item.status === "pending");
console.log(same);
//cau 6
console.log("Cau 6");
const check = projects.every((item) => item.budget >= 5000000);
console.log(check);
//cau 7
console.log("Cau 7");
const swap = [...projects];
swap.sort((a, b) => b.budget - a.budget);
console.log(swap);
//Cau 8
console.log("Cau 8");
const ytam = projects.filter((item) => {
  if (
    (item.status !== "completed") &
    (new Date(item.deadline) > new Date("2026-12-14"))
  ) {
    return item.name;
  }
});
console.log(ytam);
//cau 9
console.log("Cau 9");
console.log(Object.entries(projects[0]));