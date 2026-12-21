// 中英文顺序固定为 [英文, 中文]。media 第一张图用作封面，首个视频对应播放键。
// 追加图片或视频只需在 media 中增加一项。src 使用相对 index.html 的路径。
const projects = [
  {
    id: 'spiral',
    name: ['Spiral Soft Gripper', '螺旋软体抓手'],
    field: ['Soft robotics', '软体机器人'],
    repo: 'https://github.com/EstelleStar8/Gaze-Guided-Spiral-Soft-Robotic-Grasping-System',
    summary: ['A cable-driven gripper that curls around objects for people with limited hand mobility.', '为手部精细动作受限的人设计的辅助抓手，通过拉索驱动柔性结构包覆物体。'],
    focus: ['My work on the gripper', '我负责的抓手设计'],
    details: [
      ['I modeled the spiral in Autodesk Inventor and printed successive TPU prototypes on a Bambu Lab X1C. The shape lets one flexible finger wrap around an object as the cable shortens.', '我在 Autodesk Inventor 中设计螺旋结构，用 Bambu Lab X1C 反复打印 TPU 原型。拉索收紧时，柔性手指逐渐弯曲，贴合物体表面。'],
      ['I built the STM32 cable drive and combined force and position control. The team’s wider capstone pairs the gripper with gaze tracking so a user can indicate what to pick up by looking at it.', '我搭建了基于 STM32 的拉索驱动系统，结合力与位置控制。毕业设计团队还将抓手与眼动追踪结合，让使用者通过注视选择抓取目标。']
    ],
    tags: ['STM32', 'C/C++', 'TPU', 'Inventor'],
    media: [
      {type: 'image', concept: true, src: 'spiral.webp', caption: ['AI concept render · Cable routing along a compliant gripper', 'AI 概念图 · 柔性抓手的拉索走向']},
      {type: 'video', src: 'spiral.mp4', caption: ['Schematic animation · Pulling the cable bends the gripper. Releasing it lets the finger straighten.', '原理动画 · 收紧拉索使抓手弯曲，松开后柔性手指回弹。']}
    ]
  },
  {
    id: 'gaze',
    name: ['Eye-Tracking Glasses', '眼动追踪眼镜'],
    field: ['Computer vision', '计算机视觉'],
    repo: 'https://github.com/EstelleStar8/EyeTracking-Glass-Team-Capstone2026',
    summary: ['An eye-tracking prototype that maps pupil movement to a point on a screen.', '通过瞳孔与角膜反光点的相对运动，估算使用者注视的屏幕位置。'],
    focus: ['Inside the team’s vision pipeline', '团队的视觉处理流程'],
    details: [
      ['This capstone subsystem explores hands-free input for the grasping project. The team’s OpenCV pipeline locates a dark pupil and a bright corneal reflection, then tracks the vector between them.', '这是辅助抓取项目的输入子系统。团队用 OpenCV 定位较暗的瞳孔与明亮的角膜反光点，计算两点之间的向量。'],
      ['Calibration maps that vector to screen coordinates. Averaging recent positions steadies the cursor, and retaining the last valid position keeps it from jumping during blinks.', '标定后，系统将向量映射到屏幕坐标。对近期位置取平均可以减小光标抖动，眨眼时则保留上一次有效位置，避免光标跳变。']
    ],
    tags: ['Python', 'OpenCV', 'NumPy', 'Pygame'],
    media: [
      {type: 'image', concept: true, src: 'gaze.webp', caption: ['AI concept render · Frame-mounted camera layout', 'AI 概念图 · 镜框摄像头布局']},
      {type: 'video', src: 'gaze.mp4', caption: ['Schematic animation · A simulated pupil and glint drive the screen cursor.', '原理动画 · 模拟瞳孔与反光点的位置，带动屏幕光标移动。']}
    ]
  },
  {
    id: 'knee',
    name: ['QuietStep', 'QuietStep 膝关节监测'],
    field: ['Wearable sensing', '可穿戴传感'],
    repo: 'https://github.com/EstelleStar8/AI_Hackathon_Challengers',
    summary: ['A hackathon demo that tracks changes in knee movement against a personal baseline.', '黑客松项目，通过对比个人基线，观察膝关节活动范围的持续变化。'],
    focus: ['From IMU samples to a motion trend', '从惯性传感数据到活动趋势'],
    details: [
      ['A single unusual step says little about someone’s normal movement. QuietStep groups knee motion data into sliding windows and compares range of motion over time with a personal baseline band.', '单次异常步态很难说明长期变化。QuietStep 用滑动窗口处理膝关节运动数据，将活动范围随时间的变化与个人基线区间进行比较。'],
      ['The Python pipeline exports time series for a browser dashboard. The demo uses simulated motion to show how a sustained shift differs from a brief fluctuation.', 'Python 流程导出时间序列，供网页仪表盘显示。演示使用模拟数据，展示持续偏移和短时波动的差别。']
    ],
    tags: ['IMU', 'Python', 'pandas', 'NumPy'],
    media: [
      {type: 'image', concept: true, src: 'knee.webp', caption: ['AI concept render · Tracking knee flexion with an inertial sensor', 'AI 概念图 · 用惯性传感器追踪膝关节屈曲']},
      {type: 'video', src: 'knee.mp4', caption: ['Simulated data · Range of motion drifts outside the reference band over time.', '模拟数据 · 关节活动范围随时间逐渐偏离基线区间。']}
    ]
  }
]

const experience = [
  {
    dates: ['Sep 2026 — Present', '2026.09 — 至今'],
    org: ['Creality 3D', '创想三维'],
    role: ['Embedded Software Engineer Intern', '嵌入式软件工程实习生'],
    result: ['I implemented a seven-segment S-curve motion profile and verified step timing with a logic analyzer. Switching STM32H7 UART reception to idle-line DMA cut receive interrupts by over 95%.', '我实现了七段式 S 曲线运动规划，用逻辑分析仪验证步进时序。将 STM32H7 的 UART 接收改为 DMA 配合空闲中断后，接收中断次数下降了 95% 以上。']
  },
  {
    dates: ['Apr 2026 — Aug 2026', '2026.04 — 2026.08'],
    org: ['LawEz', 'LawEz'],
    role: ['Co-founder & AI Engineer', '联合创始人兼 AI 工程师'],
    result: ['I built and deployed a multilingual legal search tool using retrieval-augmented generation. Our team received a $10,000 investment award from McMaster Forge.', '我开发并部署了基于检索增强生成的多语言法律查询工具。团队获得了麦克马斯特大学 Forge 孵化器的 10,000 加元投资奖励。']
  },
  {
    dates: ['Sep 2025 — Jul 2026', '2025.09 — 2026.07'],
    org: ['McMaster RoboMaster', '麦克马斯特大学 RoboMaster 战队'],
    role: ['Control Team Member', '电控组成员'],
    result: ['I built the FreeRTOS gimbal controller and tuned its PID loops with step-response tests. Overshoot fell by 25% and settling time by 20%.', '我基于 FreeRTOS 开发云台控制器，通过阶跃响应测试整定 PID 参数，超调量下降 25%，调节时间缩短 20%。']
  },
  {
    dates: ['Apr 2025 — Aug 2025', '2025.04 — 2025.08'],
    org: ['McMaster Smart Home', '麦克马斯特大学智能家居研究项目'],
    role: ['Research Assistant', '研究助理'],
    result: ['I built a 30 FPS pose-tracking pipeline and a Wear OS module that fused IMU data with a Kalman filter. I checked joint estimates against sensor measurements and recovered dropped samples.', '我搭建了每秒 30 帧的姿态跟踪流程，在 Wear OS 上用卡尔曼滤波融合 IMU 数据，并对照传感器测量值验证关节估计、处理丢帧。']
  }
]

