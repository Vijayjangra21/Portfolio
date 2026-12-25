import {
  siPython,
  siJavascript,
  siPytorch,
  siOpencv,
  siNvidia,
  siLinux,
  siGit,
  siGithub,
  siReact,
} from "simple-icons";
import { CodeXml, BrainCircuit, ScanEye, Cpu, Camera, Blocks, Cloud } from "@lucide/astro";

export const topics = [
  [
    "Industrial Artificial Intelligence",
    "How can a model account for the physical limits of a production line?",
  ],
  ["Smart Manufacturing", "How can a visual inspection event inform the next step on a line?"],
  ["Edge Intelligence", "Which decisions should stay on the device when connectivity varies?"],
  [
    "Intelligent Visual Inspection",
    "How do optics and illumination affect the visibility of subtle defects?",
  ],
  ["Real-Time Computer Vision", "Where does time go between image capture and an actionable decision?"],
  [
    "AI Model Optimization",
    "Which optimization choices preserve the details that matter for a given task?",
  ],
  [
    "AI Product Engineering",
    "How should an operator review uncertain predictions and give useful feedback?",
  ],
  ["Scalable AI Architectures", "Which interfaces make it easier to add another camera or model?"],
  ["Emerging AI Technologies", "How can new models be evaluated against a specific industrial need?"],
];
export const stack = [
  { name: "Programming", icon: CodeXml, items: ["Python", "JavaScript", "SQL"] },
  {
    name: "Artificial Intelligence",
    icon: BrainCircuit,
    items: ["Machine Learning", "Deep Learning", "PyTorch", "YOLO"],
  },
  {
    name: "Computer Vision",
    icon: ScanEye,
    items: ["OpenCV", "Object Detection", "Object Tracking", "Image Segmentation", "Image Processing"],
  },
  { name: "Edge Computing", icon: Cpu, items: ["NVIDIA Jetson", "TensorRT", "ONNX", "CUDA", "Linux"] },
  {
    name: "Industrial Machine Vision",
    icon: Camera,
    items: [
      "Industrial Cameras",
      "Basler Camera Integration",
      "Industrial Optics",
      "Image Acquisition",
      "Camera Calibration",
      "Hardware Integration",
    ],
  },
  {
    name: "Software Engineering",
    icon: Blocks,
    items: ["Git", "GitHub", "API Integration", "System Architecture", "Software Development"],
  },
  {
    name: "Cloud and Web Technologies",
    icon: Cloud,
    items: ["Amazon Web Services", "React.js", "Web Application Development"],
  },
];
export const logos: Record<string, { path: string }> = {
  Python: siPython,
  JavaScript: siJavascript,
  PyTorch: siPytorch,
  OpenCV: siOpencv,
  "NVIDIA Jetson": siNvidia,
  Linux: siLinux,
  Git: siGit,
  GitHub: siGithub,
  "React.js": siReact,
};
export const hiddenTechnologies: string[] = [];
