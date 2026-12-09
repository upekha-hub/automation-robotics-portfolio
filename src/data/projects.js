// ============================================================
// PROJECT DATA FILE - THE MAIN FILE YOU WILL EDIT
//
// HOW TO ADD IMAGES / VIDEOS / PDFs:
//   1. Copy your file into the matching folder under public/...
//      e.g.  public/images/projects/gaze-robot/my-photo.jpg
//   2. Add the filename to the list below (paths are relative to public/).
//
// HOW TO ADD A NEW PROJECT:
//   1. Add a new object to the array below with a unique id.
//   2. The projects section and gallery update automatically.
// ============================================================

export const projects = [
  {
    id: 'gaze-robot',
    num: '01',
    title: 'Gaze-Controlled Mobile Robot for Surveillance and Telepresence Applications',
    short:
      'A mobile robot controlled through eye-gaze detection, designed for remote surveillance and telepresence applications.',
    problem:
      'Remote surveillance and telepresence require intuitive, hands-free control. ' +
      'Conventional joystick or keyboard control limits usability in situations where a user cannot use their hands.',
    objectives: [
      'Develop a real-time eye-gaze detection pipeline for robot control.',
      'Design and fabricate a compact mobile robot platform with wireless video streaming.',
      'Demonstrate reliable gaze-driven navigation for surveillance and telepresence.',
    ],
    contribution:
      'Designed the complete system, built the robot body (SolidWorks design and laser-cut acrylic), ' +
      'implemented the gaze detection pipeline with OpenCV and MediaPipe, and integrated wireless video streaming.',
    process: [
      'Mechanical design of the robot chassis in SolidWorks; laser-cut acrylic body.',
      'Eye-gaze detection using Python, OpenCV and MediaPipe Face Mesh.',
      'Wireless video streaming and robot command transmission.',
      'Field testing of gaze-driven navigation and system tuning.',
    ],
    results:
      'A working gaze-controlled mobile robot demonstrating hands-free telepresence operation. ' +
      'Replace this text with your measured results (accuracy, latency, range, etc.).',
    tech: ['Python', 'OpenCV', 'MediaPipe Face Mesh', 'Computer Vision', 'Robotics', 'Wireless Video Streaming'],
    // Images: add your filenames to these lists (paths relative to public/)
    images: [
      { src: 'images/projects/gaze-robot/robot-design.jpg', caption: 'SolidWorks robot design' },
      { src: 'images/projects/gaze-robot/robot-final.jpg', caption: 'Laser-cut acrylic robot body' },
      { src: 'images/projects/gaze-robot/eye-tracking.jpg', caption: 'Eye-tracking demonstration' },
    ],
    videos: [
      { src: 'videos/gaze-robot/robot-demo.mp4', caption: 'Working robot demonstration' },
      { src: 'videos/gaze-robot/eye-tracking-demo.mp4', caption: 'Eye-tracking demo video' },
    ],
    documents: [], // e.g. { src: 'documents/project-reports/gaze-robot-report.pdf', label: 'Project Report' }
    featured: true,
  },
  {
    id: 'arrow-detection',
    num: '02',
    title: 'AI-Based Industrial Arrow Detection and Repeat Counting System',
    short:
      'An industrial machine-vision system that detects and counts white arrow markings on moving textile lace/web material.',
    problem:
      'Manufacturers of textile lace/web material need reliable counting of repeat markings (white arrows) on moving material ' +
      'for quality control and production tracking, which manual counting cannot provide at line speed.',
    objectives: [
      'Build a dataset of arrow markings on moving textile material using Roboflow.',
      'Train a YOLOv8 object detection model on an NVIDIA GPU.',
      'Deploy real-time detection and repeat counting using an industrial camera.',
    ],
    contribution:
      'Collected and annotated the dataset, managed model training with YOLOv8 on GPU, ' +
      'and built the real-time detection and counting pipeline with OpenCV.',
    process: [
      'Industrial camera setup for image capture on the moving web.',
      'Dataset preparation and augmentation in Roboflow.',
      'YOLOv8 training and evaluation on NVIDIA GPU.',
      'Real-time detection, tracking and counting integration.',
    ],
    results:
      'Real-time detection and counting of arrow markings on moving material. ' +
      'Replace this text with your final accuracy / counting error figures.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Roboflow', 'NVIDIA GPU', 'Industrial Camera'],
    images: [
      { src: 'images/projects/arrow-detection/camera-setup.jpg', caption: 'Industrial camera setup' },
      { src: 'images/projects/arrow-detection/dataset.jpg', caption: 'Dataset samples' },
      { src: 'images/projects/arrow-detection/detection-result.jpg', caption: 'Real-time detection screenshot' },
    ],
    videos: [
      { src: 'videos/arrow-detection/detection-demo.mp4', caption: 'Real-time detection and counting' },
    ],
    documents: [],
    featured: true,
  },
  {
    id: 'machine-allocation',
    num: '03',
    title: 'Industrial Machine Allocation Management Web Application',
    short:
      'A web-based machine and workforce allocation system supporting production management across machines, zones and shifts.',
    problem:
      'Production facilities need a clear, always-up-to-date view of which machines are running, ' +
      'which workers are assigned, and how shifts are planned across zones — often tracked on paper or spreadsheets.',
    objectives: [
      'Design a dashboard showing machine status across zones.',
      'Implement machine allocation and worker assignment interfaces.',
      'Support shift management with a persistent database backend.',
    ],
    contribution:
      'Designed and developed the full-stack application: React front-end, Supabase database ' +
      'with auth, and the allocation / assignment / shift workflows.',
    process: [
      'Requirements analysis with production workflow mapping.',
      'Database schema design in Supabase.',
      'React dashboard and management interface development.',
      'Deployment and demonstration of the complete workflow.',
    ],
    results:
      'A working web application demonstrating dashboard views, machine allocation, worker assignment and shift management. ' +
      'Replace this text with deployment results or user feedback.',
    tech: ['React', 'JavaScript', 'Supabase', 'Database Management', 'Web Development'],
    images: [
      { src: 'images/projects/machine-allocation/dashboard.jpg', caption: 'Main dashboard' },
      { src: 'images/projects/machine-allocation/allocation.jpg', caption: 'Machine allocation interface' },
    ],
    videos: [
      { src: 'videos/machine-allocation/application-demo.mp4', caption: 'Application demonstration' },
    ],
    documents: [],
    featured: true,
  },
  // ---- ADD MORE PROJECTS HERE (PLC, HMI/SCADA, pneumatics, Arduino, simulations, CAD) ----
]
