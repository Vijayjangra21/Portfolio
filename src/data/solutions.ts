type Solution = {
  title: string;
  problem: string;
  approach: string;
  benefit: string;
  tools: string;
  examples: string;
};

export const solutions: Solution[] = [
  {
    title: "Custom computer vision applications",
    problem: "Operators need to spot small variations in parts under changing conditions.",
    approach:
      "Match lighting, optics and a vision pipeline to the specific part and inspection criteria.",
    benefit: "Give reviewers consistent images and a shorter list of exceptions to inspect.",
    tools: "Industrial cameras, OpenCV, PyTorch",
    examples: "Surface inspection, label verification",
  },
  {
    title: "AI-powered video analytics",
    problem: "Hours of recordings make individual events difficult to find.",
    approach: "Detect events in incoming frames and index them by time and camera.",
    benefit: "Help teams locate relevant footage for process reviews.",
    tools: "Python, YOLO, OpenCV",
    examples: "Production flow analysis, conveyor stoppages",
  },
  {
    title: "Object detection and tracking",
    problem: "Repeated observations can lead to double counting.",
    approach: "Detect items and associate their positions across consecutive frames.",
    benefit: "Provide a clearer picture of material flow.",
    tools: "YOLO, OpenCV, NVIDIA Jetson",
    examples: "Counting cartons, tracking parts between stations",
  },
  {
    title: "Image classification and segmentation",
    problem: "Reviewers need to distinguish a defect type and see how far it extends.",
    approach: "Assign a category to each image and mark relevant regions at pixel level.",
    benefit: "Support consistent grading and more focused manual checks.",
    tools: "PyTorch, OpenCV",
    examples: "Sorting materials, mapping coating gaps",
  },
  {
    title: "Edge AI deployment",
    problem: "Moving full-resolution video to a remote server can strain a site network.",
    approach: "Run optimized inference beside the sensor and send only selected events upstream.",
    benefit: "Limit bandwidth usage and dependence on network availability.",
    tools: "NVIDIA Jetson, TensorRT, Linux",
    examples: "On-device inspection, local machine monitoring",
  },
  {
    title: "AI model optimization",
    problem: "A model that works in development can miss response deadlines on target hardware.",
    approach: "Profile the full pipeline, tune inference and compare outputs against validation data.",
    benefit: "Make trade-offs between speed, resource use and accuracy visible before rollout.",
    tools: "CUDA, TensorRT, ONNX",
    examples: "Embedded inference, multi-camera workloads",
  },
  {
    title: "Python automation",
    problem: "Manual data preparation can introduce inconsistent formatting and missed records.",
    approach: "Build repeatable scripts that validate inputs, transform records and log exceptions.",
    benefit: "Reduce repetitive work and make processing easier to trace.",
    tools: "Python, SQL, APIs",
    examples: "Dataset organization, report preparation",
  },
  {
    title: "AI feasibility assessments",
    problem: "It can be hard to judge whether available data and hardware suit a proposed task.",
    approach: "Test representative inputs against acceptance criteria and document risks.",
    benefit: "Help teams choose a realistic scope for a pilot.",
    tools: "Python, PyTorch, industrial camera tests",
    examples: "Defect visibility trials, device selection",
  },
  {
    title: "AI system architecture",
    problem: "Separate camera, model and application components may fail at their interfaces.",
    approach: "Define data contracts, failure paths and deployment boundaries across the pipeline.",
    benefit: "Give teams clear components to test, replace and maintain.",
    tools: "APIs, Linux, Python, edge computing",
    examples: "Multi-station inspection, distributed inference",
  },
  {
    title: "Technical product development",
    problem: "A working model still needs a reliable workflow for end users.",
    approach: "Connect model outputs to application interfaces and validate the integrated product.",
    benefit: "Find usability and integration gaps early in development.",
    tools: "React, Python, APIs",
    examples: "Inspection review tools, operator interfaces",
  },
  {
    title: "Intelligent monitoring solutions",
    problem: "Constantly watching several processes makes unusual conditions easy to miss.",
    approach: "Combine visual detections with rules for event duration and escalation.",
    benefit: "Direct attention to exceptions while retaining evidence for review.",
    tools: "Industrial cameras, OpenCV, edge AI",
    examples: "Line status monitoring, queue detection",
  },
  {
    title: "AI application prototyping",
    problem: "Stakeholders may have different expectations for how an AI feature should work.",
    approach: "Build a narrow, interactive workflow around representative samples and collect feedback.",
    benefit: "Test a product idea before committing to full integration.",
    tools: "Python, PyTorch, React",
    examples: "Image search concepts, inspection demos",
  },
];
