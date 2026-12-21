// [English, 中文]. The first image is the cover. Only set repo for a confirmed project repository.
// media entries may include additional images or videos. The videos illustrate principles.
const projects = [
{
    id: 'lawez',
    name: 'LawEz',
    field: ['Featured project · Legal AI', '重点项目 · 法律 AI'],
    org: ['Co-founder & AI Systems Architect', '联合创始人兼 AI 系统架构师'],
    dates: ['Jan – Aug 2026', '2026.01 – 2026.08'],
    summary: ['I built and deployed an AI agent that reviews legal documents, traces citations to their sources and checks them against Canadian case law.', '我开发并部署了法律文书审查智能体。它能提取文中的引文，在 CanLII 检索加拿大判例，并逐条核对来源。'],
    funding: ['$10,000', '10,000 加元'],
    fundingLabel: ['Investment from The Forge at McMaster University', '麦克马斯特大学 The Forge 加速器投资'],
    focus: ['How I checked the agent’s citations', '我如何核验智能体引用的判例'],
    details: [
      ['LawEz helps people in Canada understand legal information in plain language and organize documents for a lawyer. I built the document review agent with LangGraph and retrieval-augmented generation.', 'LawEz 用通俗语言解释加拿大法律信息，帮助用户为律师整理材料。我用 LangGraph 和检索增强生成技术搭建文书审查智能体。'],
      ['A plausible citation can still point to the wrong case. I built an MCP server to search CanLII and added a separate set of rules to check each citation against the source record.', '看似可信的引文也可能指向错误的判例。我搭建了接入 CanLII 判例检索的 MCP 服务，用独立的规则逐条核对引文与来源记录。'],
      ['I wrote test cases to measure citation accuracy and worked with NLP and AI safety researchers to evaluate the model’s safety boundaries.', '我编写了测试用例，评估引文核验的准确性，并与自然语言处理和 AI 安全领域的研究人员合作，评估模型的安全边界。']
    ],
    tags: ['LangGraph','RAG','MCP','CanLII'],
    profile: 'https://theforge.mcmaster.ca/startups/lawez/',
    media: [
      {type:'image', label:['Citation trace','引文追踪'], src:'lawez.webp', caption:['Workflow illustration. A citation in a document is traced to a CanLII record.', '流程示意图 · 从法律文书中的一条引文追溯到 CanLII 判例记录。']},
      {type:'video', label:['How it works','核验过程'], src:'lawez.mp4?v=cfd76c8407', caption:['Illustrative example. The agent locates a citation, retrieves the source and checks for a match.', '原理动画 · 智能体定位引文，检索判例来源，再核对两者是否匹配。']}
    ]
  },

  {
    id: 'arm',
    name: ['Gaze-Guided Robotic Arm', '眼动引导机械臂'],
    field: ['Assistive robotics', '辅助机器人'],
    dates: ['Capstone','毕业设计'],
    org: ['McMaster University', '麦克马斯特大学'],
    summary: ['Eye-tracking glasses help the user select an object. The arm positions a soft spiral gripper around it.', '使用者通过眼动追踪眼镜选定目标，机械臂带动螺旋软体抓手就位并抓取物体。'],
    focus: ['My work on the soft gripper', '我负责的软体抓手设计与控制'],
    details: [
      ['Our team used eye-tracking glasses as the input to an assistive robotic arm. The system estimates which object the user wants to pick up from their gaze, then positions the gripper to reach it.', '团队用眼动追踪眼镜为辅助机械臂提供输入。系统根据注视信号判断使用者想抓取哪个物体，再由机械臂将抓手移动到目标位置。'],
      ['I modeled the spiral finger in Autodesk Inventor and iterated on TPU prototypes. As the cable tightens, the flexible finger curls around the object.', '我在 Autodesk Inventor 中设计螺旋柔性手指，反复打印并测试 TPU 原型。拉索收紧时，柔性手指沿物体表面弯曲并包覆目标。'],
      ['I built the cable drive around an STM32 controller and combined force and position control to regulate the grasp.', '我搭建了基于 STM32 的拉索驱动系统，通过力位混合控制调节抓取动作。']
    ],
    tags: ['STM32','TPU','Eye tracking','Inventor'],
    repo:'https://github.com/EstelleStar8/Gaze-Guided-Spiral-Soft-Robotic-Grasping-System',
    eyeRepo:'https://github.com/EstelleStar8/EyeTracking-Glass-Team-Capstone2026',
    media: [
      {type:'image', label:['Gripper','抓手'], concept:true, src:'spiral.webp', caption:['AI concept render of the arm’s spiral end effector.', 'AI 概念图 · 机械臂末端的螺旋软体抓手。']},
      {type:'video', label:['Actuation','抓取原理'], src:'spiral.mp4?v=ced5572710', caption:['Mechanism illustration. The flexible finger curls as the tendon shortens.', '原理示意 · 拉索收紧时，柔性手指逐渐弯曲。']},
      {type:'image', label:['Glasses','眼动眼镜'], concept:true, src:'gaze.webp', caption:['AI concept render of the eye-tracking glasses used for target selection.', 'AI 概念图 · 用于机械臂目标选择的眼动追踪眼镜。']},
      {type:'video', label:['Gaze input','眼动输入'], src:'gaze.mp4?v=eff79da8c6', caption:['Input simulation. Pupil motion relative to the corneal reflection estimates the point of gaze for target selection.', '输入原理模拟 · 通过瞳孔与角膜反光点之间的相对运动估算注视点，为机械臂选择抓取目标。']}
    ]
  },
  {
    id: 'medt',
    name: ['Vision-to-Touch Glasses', '视觉转触觉眼镜'],
    field: ['McMaster MedT', '麦克马斯特 MedT'],
    dates: ['Sep 2025 – Apr 2026','2025.09 – 2026.04'],
    org: ['McMaster MedT','麦克马斯特大学 MedT'],
    summary: ['I led camera and signal processing for glasses that turn visual information into tactile cues.', '我负责摄像头与信号处理，带领小组将镜头捕捉的环境信息编码为触觉提示。'],
    focus: ['Camera & Signal Processing Team Lead', '摄像头与信号处理组负责人'],
    details: [
      ['The glasses translate a scene into a pattern the wearer can feel. I compared camera modules and software options against the limits of each camera interface and its available bandwidth.', '眼镜把前方场景中的视觉信息转化为佩戴者能感知的触觉提示。我参与相机模组选型，对比不同接口和带宽限制下的软硬件方案。'],
      ['I designed a low-resolution visual encoder in OpenCV and built the real-time pipeline that converts camera frames into grayscale patterns for tactile feedback.', '我用 OpenCV 设计低分辨率视觉编码算法，搭建端到端的实时图像处理流程，将相机画面编码成用于触觉反馈的灰度图。'],
      ['To compare encoding approaches, I paired each test video with its grayscale output. I archived 10 sets of these results and the test reports so the team could evaluate later revisions against the same scenes.', '我通过多轮对照实验比较不同编码方案，整理并归档了 10 组测试视频、对应的灰度输出和测试报告，供团队在相同场景下验证和迭代算法。']
    ],
    tags: ['OpenCV','Computer vision','Haptics'],
    media: [
      {type:'image', concept:true, src:'medt.webp', caption:['AI concept render of glasses with a forward-facing camera. The hardware layout is illustrative.', 'AI 概念图 · 展示朝向外部场景的摄像头，硬件布局仅作示意。']},
      {type:'video', src:'medt.mp4?v=1ad97e85fe', caption:['Simulation. Follow the moving object from camera image to grayscale grid to tactile pattern. Dot size represents relative intensity in this example.', '原理模拟 · 左侧物体移动，中间显示低分辨率灰度图，右侧用圆点大小表示示例中的触觉强弱。']}
    ]
  }
]

const experience = [
  {
    dates:['Sep 2026 – Present','2026.09 – 至今'],
    org:['Aerial robotics research','空中机器人联合研究'],
    role:['Robotic Arm Development Engineer & Research Assistant','机械臂开发工程师与研究助理'],
    result:['Working with a CASIA advisor, I built a drone-mounted arm for vision-language-action research. I printed a SpiRobs-inspired TPU end effector and implemented real-time force and position control with a DJI C Board and Damiao motors.', '与中科院自动化所导师合作，搭建无人机搭载的软体机械臂，用于视觉语言动作模型研究。我设计并打印了仿 SpiRobs 的 TPU 末端执行器，使用 DJI C 板和达妙电机实现实时力位混合控制。']
  },
  {
    dates:['Jan 2026 – Aug 2026','2026.01 – 2026.08'],
    org:['LawEz','LawEz'],
    role:['Co-founder & AI Systems Architect','联合创始人兼 AI 系统架构师'],
    result:['I worked with lawyers to define what the review agent needed to do, delivered features through REST APIs and maintained the CI/CD pipeline. I also built a test suite to track citation accuracy across releases.', '我和律师一起梳理文书审查需求，通过 REST API 交付功能，并维护持续集成与部署流程。我还编写了测试用例，跟踪不同版本的引文核验准确性。']
  },
  {
    dates:['Sep 2025 – Jul 2026','2025.09 – 2026.07'],
    org:['McMaster DJI RoboMaster Team','麦克马斯特大学 DJI RoboMaster 战队'],
    role:['Control Team Member','电控组成员'],
    result:['I tuned the gimbal’s PID controllers using step-response tests, reducing overshoot by 25% and settling time by 20%. I also wrote STM32 firmware in C, implemented CAN communication and integrated an MPU6050 IMU for attitude estimation. Our team placed eighth in the North American ARCC Engineering Challenge.', '我通过阶跃响应测试整定云台 PID 参数，将超调量降低 25%，调节时间缩短 20%。我还用 C 编写 STM32 固件，实现 CAN 总线通信，并集成 MPU6050 惯性测量单元进行姿态估计。团队获得北美 ARCC 工程挑战赛第八名。']
  },
  {
    dates:['Apr 2025 – Aug 2025','2025.04 – 2025.08'],
    org:['McMaster Smart Home for Aging-in-Place','麦克马斯特大学居家养老智能家居研究'],
    role:['Research Assistant','研究助理'],
    result:['I built a Python and MediaPipe pipeline that tracked joint motion at 30 FPS. On Wear OS, I fused accelerometer and gyroscope readings with a Kalman filter and sent updates asynchronously to reduce power use.', '我用 Python 和 MediaPipe 搭建每秒处理 30 帧的多关节运动追踪流程。在 Wear OS 上，通过卡尔曼滤波融合加速度计和陀螺仪数据，用异步传输降低持续监测时的功耗。']
  }
]
