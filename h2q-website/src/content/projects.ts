import type { ProjectItem } from "@/types/content";

/**
 * Illustrative sector stories only — not claimed completed client cases.
 * Real project names, areas and outcomes: update when H2Q provides records.
 * Cover images: Unsplash (awesome-web-design → Images).
 */
export const projects: ProjectItem[] = [
  {
    slug: "nha-xuong-logistics-binh-duong",
    title: {
      vi: "Nhà xưởng logistics (minh họa)",
      en: "Logistics factory (illustrative)",
    },
    summary: {
      vi: "Kiểu dự án mở rộng kho khi dây chuyền vẫn phải chạy.",
      en: "A typical expansion while the live line must keep running.",
    },
    problem: {
      vi: "Chủ đầu tư cần thêm diện tích sàn mà không dừng vận hành hiện hữu.",
      en: "The owner needs more floor area without stopping current operations.",
    },
    work: {
      vi: "Tách giai đoạn theo ca, siết ranh giới an toàn, điều phối MEP song song với kết cấu.",
      en: "Phase works by shift, tighten safety boundaries, coordinate MEP in parallel with structure.",
    },
    outcome: {
      vi: "Giảm xung đột giữa các thầu phụ; tiến độ neo theo mốc vận hành đã chốt.",
      en: "Fewer trade clashes; schedule anchored to locked operating milestones.",
    },
    sector: { vi: "Nhà xưởng & logistics", en: "Factories & logistics" },
    pillars: ["design", "build", "pm"],
    location: { vi: "Bình Dương (minh họa)", en: "Binh Duong (illustrative)" },
    year: null,
    areaM2: null,
    valueLabel: { vi: "Gói tổng thầu", en: "Main contract package" },
    coverImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "van-phong-doanh-nghiep-quan-1",
    title: {
      vi: "Trụ sở văn phòng (minh họa)",
      en: "Headquarters office (illustrative)",
    },
    summary: {
      vi: "Kiểu cải tạo kết cấu nhẹ và hoàn thiện cho không gian làm việc.",
      en: "A typical light structural upgrade and fit-out for a working HQ.",
    },
    problem: {
      vi: "Mặt bằng cũ không còn khớp mật độ nhân sự và tiêu chuẩn vận hành.",
      en: "The existing floorplate no longer matches headcount or ops standards.",
    },
    work: {
      vi: "Thiết kế lại công năng, thi công ca đêm khi cần, kiểm soát thay đổi nội thất chặt.",
      en: "Replan the programme, night-shift build when needed, tight FF&E change control.",
    },
    outcome: {
      vi: "Đưa vào dùng theo lịch đã khóa; phát sinh đi qua bước duyệt trước khi làm.",
      en: "Occupy to a locked date; variations approved before work starts.",
    },
    sector: { vi: "Văn phòng & trụ sở", en: "Offices & headquarters" },
    pillars: ["design", "build"],
    location: { vi: "TP. Hồ Chí Minh (minh họa)", en: "Ho Chi Minh City (illustrative)" },
    year: null,
    areaM2: null,
    valueLabel: { vi: "Thiết kế + thi công", en: "Design + build" },
    coverImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
  {
    slug: "showroom-thuong-mai-ha-noi",
    title: {
      vi: "Showroom thương mại (minh họa)",
      en: "Commercial showroom (illustrative)",
    },
    summary: {
      vi: "Kiểu dự án đồng bộ mặt dựng và MEP với lịch khai trương cố định.",
      en: "A typical facade–MEP alignment to a fixed opening date.",
    },
    problem: {
      vi: "Ngày marketing đã khóa trong khi hồ sơ kỹ thuật còn chưa đồng bộ.",
      en: "The marketing date is locked while technical documents are still misaligned.",
    },
    work: {
      vi: "PM điều phối tư vấn và thầu phụ; chốt giao diện kỹ thuật theo nhịp tuần.",
      en: "PM coordinates consultants and trades; lock technical interfaces on a weekly rhythm.",
    },
    outcome: {
      vi: "Khai trương theo ngày đã công bố; giảm phải làm lại mặt dựng.",
      en: "Open on the announced day; less facade rework.",
    },
    sector: { vi: "Thương mại & showroom", en: "Retail & showrooms" },
    pillars: ["pm", "build"],
    location: { vi: "Hà Nội (minh họa)", en: "Hanoi (illustrative)" },
    year: null,
    areaM2: null,
    valueLabel: { vi: "PM + thi công", en: "PM + construction" },
    coverImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects() {
  return projects.filter((p) => p.featured);
}
