export const profile = {
  name: "Vijay Jangra",
  role: "AI Engineer",
  location: "India",
  title: "AI & Computer Vision Professional",
  tagline: "Building Intelligent Systems. Engineering Real-World Impact.",
  mission: "Bridging Artificial Intelligence, Engineering and Business Value.",
  intro:
    "I design and develop intelligent, scalable and reliable AI systems that transform complex real-world problems into practical technology solutions. My expertise spans computer vision, industrial automation, edge AI deployment, system architecture and end-to-end AI product engineering.",
  education: "Bachelor of Technology (B.Tech)",
  email: "vijay.jangra2002@gmail.com",
  phone: "+91 93548 24759",
  linkedin: "https://www.linkedin.com/in/vijayjangra-ai/",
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
