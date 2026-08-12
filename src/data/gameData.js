export const profile = {
  name: 'Lê Hoàng Anh',
  headline: 'Unity Game Developer Intern',
  shortHeadline: 'Software Engineering Student',
  about:
    'I am a Software Engineering student at FPT University preparing for my On-the-Job Training (OJT) semester. My current focus is Unity game development and C# gameplay programming, with hands-on experience developing ROBOCK, a 3D platforming game centered on fast traversal mechanics.',
  objective:
    'I am seeking a Unity Game Developer Internship where I can strengthen my gameplay programming, testing, debugging, and optimization skills while contributing to real game projects in a professional development environment.',
  education: 'Software Engineering · FPT University',
  studyPeriod: '2025 — 2028 (Expected)',
  location: 'Ho Chi Minh City, Vietnam',
  phone: '0978981705',
  email: 'lehoangem06092006@gmail.com',
  github: 'https://github.com/Aduhahant',
  certification: 'IELTS 6.5 · 2024',
}

export const softwareTools = [
  {
    name: 'Unity',
    usage: 'Game Engine',
    logo: '/assets/images/tools/unity.png',
  },
  {
    name: 'C#',
    usage: 'Unity programming language',
    logo: '/assets/images/tools/csharp.png',
  },
  {
    name: 'Visual Studio Code',
    usage: 'Code editing & development',
    logo: '/assets/images/tools/vscode.png',
  },
  {
    name: 'Git',
    usage: 'Version control',
    logo: '/assets/images/tools/git.png',
  },
  {
    name: 'GitHub',
    usage: 'Repository hosting & source management',
    logo: '/assets/images/tools/github.png',
  },
]

export const skillGroups = [
  {
    title: 'Game Development',
    level: 'Primary Focus',
    skills: [
      'Unity',
      'C#',
      'Gameplay Programming',
      'Player Movement',
      'Dashing',
      'Grappling Mechanics',
      'Gameplay UI',
    ],
  },
  {
    title: 'Unity Systems',
    level: 'Project Experience',
    skills: [
      'CharacterController',
      'Unity Physics',
      'Raycasting',
      'Collision / Trigger',
      'LineRenderer',
      'Animation State Changes',
      'Game-state Interactions',
    ],
  },
  {
    title: 'Development Practice',
    level: 'Workflow',
    skills: [
      'Gameplay Testing',
      'Debugging',
      'Object-Oriented Programming',
      'Git / GitHub',
      'Version Control',
      'Problem Solving',
      'Iterative Development',
    ],
  },
]

export const gameInfo = {
  title: 'ROBOCK',
  subtitle: 'FUTURISTIC 3D PLATFORMER',
  description:
    'ROBOCK is a futuristic Unity platformer built around fast traversal. The player combines movement, sprinting, dashing, and a grappling hook to overcome obstacles and complete four different levels.',
  engine: 'Unity',
  language: 'C#',
  projectType: 'FPT University Project',
  role: 'Unity Game Developer',
  period: 'May 2026 — July 2026',
  levels: '4 playable levels',
  repository: 'https://github.com/Aduhahant/FGU_Project',
  gameplayVideo: '/assets/videos/gameplay.mp4',
}

export const gameplayLoop = [
  'MOVE',
  'SPRINT / DASH',
  'GRAPPLE',
  'COMBINE MOVEMENT',
  'REACH THE GOAL',
]

export const mechanics = [
  {
    id: 1,
    number: '01',
    title: 'PLAYER MOVEMENT',
    description:
      'First-person traversal with walking, sprinting, jumping, gravity, and movement-state animation changes.',
    implementation: 'CharacterController · C# · Input Axis · Gravity',
    purpose: 'Establish the base movement layer used by every traversal mechanic.',
    mediaType: 'video',
    video: '/assets/videos/movement.mp4',
    tags: ['C#', 'CharacterController', 'Sprint', 'Jump'],
  },
  {
    id: 2,
    number: '02',
    title: 'DASHING',
    description:
      'A short directional burst that lets the player rapidly reposition and clear platforming gaps.',
    implementation: 'Directional Input · Timed State · CharacterController.Move',
    purpose: 'Create fast horizontal repositioning and responsive traversal.',
    mediaType: 'video',
    video: '/assets/videos/dashing.mp4',
    tags: ['Dash', 'Movement State', 'Camera Feedback'],
  },
  {
    id: 3,
    number: '03',
    title: 'GRAPPLING HOOK',
    description:
      'A camera-directed grappling system that detects a target point, pulls the player toward it, and renders a visible rope.',
    implementation: 'Raycast · CharacterController · LineRenderer',
    purpose: 'Enable fast vertical and long-distance traversal between platforms.',
    mediaType: 'video',
    video: '/assets/videos/grappling-hook.mp4',
    tags: ['Raycast', 'LineRenderer', 'Traversal'],
  },
  {
    id: 4,
    number: '04',
    title: 'JUMP BOOST DURING GRAPPLING',
    description:
      'A traversal combination that gives the player additional vertical reach when transitioning between grappling and jumping.',
    implementation: 'Movement Combination · Vertical Velocity · Grapple State',
    purpose: 'Open more advanced aerial routes and platforming sequences.',
    mediaType: 'video',
    video: '/assets/videos/grappling-jump-boost.mp4',
    tags: ['Grappling', 'Jump Boost', 'Aerial Movement'],
  },
  {
    id: 5,
    number: '05',
    title: 'MAIN GAME UI / CHOOSE LEVEL UI',
    description:
      'Interface showcase for the in-game HUD and level-selection flow.',
    implementation: 'Unity UI · Scene / Level Flow',
    purpose: 'Give the player clear navigation and game-state information.',
    mediaType: 'gallery',
    images: [
      {
        src: '/assets/images/ui/main-game-ui.png',
        alt: 'ROBOCK Main Game UI screenshot',
        label: 'MAIN GAME UI',
      },
      {
        src: '/assets/images/ui/choose-level-ui.png',
        alt: 'ROBOCK Choose Level UI screenshot',
        label: 'CHOOSE LEVEL UI',
      },
    ],
    tags: ['Unity UI', 'HUD', 'Level Select'],
  },
  {
    id: 6,
    number: '06',
    title: 'DEATH UI / WIN UI',
    description:
      'Game-state interfaces displayed when the player fails a run or completes a level.',
    implementation: 'Game State · Time Scale · Cursor State · Unity UI',
    purpose: 'Provide clear feedback for failure and level completion.',
    mediaType: 'gallery',
    images: [
      {
        src: '/assets/images/ui/death-ui.png',
        alt: 'ROBOCK Death UI screenshot',
        label: 'DEATH UI',
      },
      {
        src: '/assets/images/ui/win-ui.png',
        alt: 'ROBOCK Win UI screenshot',
        label: 'WIN UI',
      },
    ],
    tags: ['Unity UI', 'Death State', 'Win State'],
  },
]

export const systemNodes = [
  {
    title: 'PLAYER INPUT',
    detail: 'Movement · Jump · Sprint · Dash · Grapple',
  },
  {
    title: 'PLAYER CONTROLLER',
    detail: 'CharacterController movement, gravity, jump and dash state',
  },
  {
    title: 'GRAPPLING HOOK',
    detail: 'Raycast targeting, pull movement and rope rendering',
  },
  {
    title: 'CAMERA FEEDBACK',
    detail: 'Head bob and dash camera response',
  },
  {
    title: 'GAME STATE',
    detail: 'Fall / damage handling and win / lose UI flow',
  },
]

export const codeHighlights = [
  {
    number: '01',
    title: 'DASH MOVEMENT',
    file: 'PlayerController.cs',
    description:
      'The dash stores a direction, temporarily switches the player into a dashing state, then moves the CharacterController at dash speed for a short duration.',
    code: `if (isDashing)\n{\n    controller.Move(dashDirection * dashSpeed * Time.deltaTime);\n    dashTimer -= Time.deltaTime;\n}`,
  },
  {
    number: '02',
    title: 'GRAPPLE TARGETING',
    file: 'GrapplingHook.cs',
    description:
      'The grapple casts forward from the camera, stores the hit point, and enables the grappling state when a valid surface is detected.',
    code: `if (Physics.Raycast(cameraTransform.position,\n    cameraTransform.forward, out hit, maxGrappleDistance))\n{\n    grapplePoint = hit.point;\n    isGrappling = true;\n}`,
  },
  {
    number: '03',
    title: 'DEATH STATE',
    file: 'PlayerController.cs / PlayerHealth.cs',
    description:
      'When the player dies, the game displays the death interface, pauses gameplay time, and releases the cursor so the UI can be used.',
    code: `deathScreenUI.SetActive(true);\nTime.timeScale = 0f;\nCursor.lockState = CursorLockMode.None;\nCursor.visible = true;`,
  },
]

export const challenges = [
  {
    number: '01',
    title: 'MOVEMENT VS. GRAPPLING CONTROL',
    challenge:
      'Normal movement and grappling both need to control the same player object, which can create conflicting motion when both systems run at once.',
    solution:
      'While grappling is active, regular PlayerController movement is temporarily suspended so GrapplingHook can control traversal cleanly.',
  },
  {
    number: '02',
    title: 'CLEAR GRAPPLE TARGETING',
    challenge:
      'The game needs a predictable way to determine where the player can grapple and when the pull should stop.',
    solution:
      'A forward camera raycast stores the grapple point, while a stop-distance check ends the grapple before the player reaches the exact hit position.',
  },
  {
    number: '03',
    title: 'MAKING DASH FEEL RESPONSIVE',
    challenge:
      'A fast positional burst can feel disconnected if the camera and animation do not communicate the change in speed.',
    solution:
      'The dash state is shared with animation and FPS camera feedback so movement and presentation react together during the burst.',
  },
]

export const levels = [
  { number: '01', title: 'LEVEL 01', video: '/assets/videos/levels/level-01.mp4' },
  { number: '02', title: 'LEVEL 02', video: '/assets/videos/levels/level-02.mp4' },
  { number: '03', title: 'LEVEL 03', video: '/assets/videos/levels/level-03.mp4' },
  { number: '04', title: 'LEVEL 04', video: '/assets/videos/levels/level-04.mp4' },
]

export const testingAreas = [
  {
    number: '01',
    title: 'TRAVERSAL INTEGRATION',
    items: [
      'Walk / sprint / jump transitions',
      'Directional dash behavior',
      'Grapple start, pull and release',
      'Transitions between traversal mechanics',
    ],
  },
  {
    number: '02',
    title: 'GAME STATE & COLLISION',
    items: [
      'Falling below the level threshold',
      'Hazard and collision behavior',
      'Death-state UI activation',
      'Cursor and time-scale state after failure',
    ],
  },
  {
    number: '03',
    title: 'PLAYTESTING & STABILITY',
    items: [
      'Repeated traversal-route testing',
      'Gameplay bug reproduction and fixes',
      'Level completion flow checks',
      'Basic stability / performance observation',
    ],
  },
]

export const learnings = [
  {
    number: '01',
    title: 'SYSTEMS INTEGRATION',
    text:
      'Learned how separate traversal mechanics need clear ownership of player movement so movement, dash, jump, and grappling can work together without competing for control.',
  },
  {
    number: '02',
    title: 'UNITY PHYSICS & RAYCASTING',
    text:
      'Improved my understanding of CharacterController movement, gravity, raycasting, collision-based interactions, and using a LineRenderer to support a gameplay mechanic.',
  },
  {
    number: '03',
    title: 'DEBUGGING THROUGH ITERATION',
    text:
      'Gained practical experience reproducing gameplay issues, adjusting logic, and repeatedly testing traversal and game-state transitions until they behaved consistently.',
  },
]
