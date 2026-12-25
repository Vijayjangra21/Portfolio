type Link = { label: string; href?: string; commercial?: boolean };
type Metric = { label: string; value: string; verified: boolean };
type Education = { degree: string; university?: string; specialization?: string; year?: string };

export const profile = {
  name: "Vijay Jangra",
  role: "AI Engineer",
  location: "India",
  title: "AI & Computer Vision Professional",
  tagline: "Building Intelligent Systems. Engineering Real-World Impact.",
  mission: "Bridging Artificial Intelligence, Engineering and Business Value.",
  intro:
    "I design and develop intelligent, scalable and reliable AI systems that transform complex real-world problems into practical technology solutions. My expertise spans computer vision, industrial automation, edge AI deployment, system architecture and end-to-end AI product engineering.",
  education: { degree: "Bachelor of Technology (B.Tech)" } as Education,
  photo: "", // root-relative public image, e.g. /portrait.webp
  email: "vijay.jangra2002@gmail.com",
  phone: "+91 93548 24759",
  allowCommercial: false,
  platforms: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vijayjangra-ai/" },
    { label: "GitHub" },
    { label: "YouTube" },
    { label: "Upwork", commercial: true },
    { label: "Fiverr", commercial: true },
  ] as Link[],
  metrics: [] as Metric[],
  showCurrentTenure: false,
};

export const jobs = [
  {
    company: "INGSOL",
    title: profile.role,
    start: "2025-12",
    current: true,
    location: "Noida, Uttar Pradesh, India",
    type: "Full-time",
    summary:
      "I lead computer vision function development, technical strategy and team building for industrial AI products.",
    work: [
      "Translate client requirements into reusable AI product architectures and plan projects with management, clients, vendors and engineering teams.",
      "Design machine vision systems, from camera configurations, optics and lighting to hardware and software integration.",
      "Develop detection and segmentation models for defect detection and visual inspection. Optimize and deploy models on NVIDIA Jetson and other edge platforms.",
      "Lead feasibility studies, R&D, validation and deployment for AI products and intelligent automation.",
    ],
  },
  {
    company: "BEQ Imaging Solutions India Pvt. Ltd.",
    title: "AI Application Engineer",
    start: "2024-06",
    end: "", // Add confirmed YYYY-MM only. An empty end does not imply a current role.
    type: "Full-time",
    summary:
      "I developed computer vision applications for automated inspection and real-time visual analysis.",
    work: [
      "Built pipelines for object detection, classification, tracking and image processing.",
      "Trained and evaluated models, optimized inference using TensorRT and CUDA, and deployed on NVIDIA Jetson.",
      "Integrated industrial cameras and hardware, tested complete systems and supported application deployment.",
    ],
  },
  {
    company: "BEQ Imaging Solutions India Pvt. Ltd.",
    title: "AI Engineering Intern",
    start: "2024-02",
    end: "2024-05",
    summary: "I worked on YOLO object detection pipelines and embedded vision systems.",
    work: [
      "Developed and optimized detection pipelines, trained and validated models, and assisted with NVIDIA Jetson deployment.",
      "Supported testing and calibration of embedded computer vision systems.",
    ],
  },
];
export const currentJob = jobs.find((job) => job.current)!;
export const phoneHref = "tel:" + profile.phone.replace(/[\s()-]/g, "");
export const links = profile.platforms.filter(
  (item): item is Link & { href: string } =>
    !!item.href && item.href.startsWith("https://") && (!item.commercial || profile.allowCommercial),
);

export function verifiedMetrics() {
  const metrics = profile.metrics.filter((metric) => metric.verified && metric.value.trim());
  if (profile.showCurrentTenure) {
    const today = new Date();
    const [year, month] = currentJob.start.split("-").map(Number);
    const months = (today.getUTCFullYear() - year) * 12 + today.getUTCMonth() + 1 - month;
    if (months > 0)
      metrics.unshift({
        label: "Months at " + currentJob.company,
        value: String(months),
        verified: true,
      });
  }
  return metrics;
}
