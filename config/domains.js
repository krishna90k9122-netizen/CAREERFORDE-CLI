export const DOMAINS = [
  "Full Stack",
  "Frontend",
  "Backend",
  "Python",
  "Java",
  "AI/ML",
  "Data Science",
  "Data Engineering",
  "DevOps & Cloud",
  "Cybersecurity",
  "Android Development",
  "iOS Development",
  "Flutter / Mobile",
  "Blockchain / Web3",
  "QA / Test Automation",
  "UI/UX Engineering",
  "Embedded / IoT",
  "Game Development"
];

export const EXPERIENCE_LEVELS = [
  "Student / Fresher",
  "0-2 Years",
  "2-5 Years",
  "5+ Years"
];

export const DREAM_COMPANIES = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Netflix",
  "Atlassian",
  "High-Growth Startup",
  "Custom"
];

export const DOMAIN_PROFILES = {
  "Full Stack": {
    coreSkills: [
      "javascript",
      "typescript",
      "react",
      "node.js",
      "express",
      "sql",
      "mongodb",
      "git",
      "rest",
      "html",
      "css"
    ],
    bonusSkills: ["next.js", "docker", "redis", "graphql", "aws", "ci/cd", "testing"],
    targetRole: "Full Stack Engineer",
    roadmap: [
      {
        phase: "Phase 1: Core Web & Backend Foundations",
        items: [
          "Master modern JavaScript/TypeScript, async patterns, and HTTP fundamentals",
          "Build responsive UI components with React and accessible semantic HTML/CSS",
          "Design RESTful APIs in Node.js/Express with input validation and auth"
        ]
      },
      {
        phase: "Phase 2: Databases, Testing & Production Patterns",
        items: [
          "Model relational (PostgreSQL) and document (MongoDB) schemas with indexing",
          "Add unit/integration tests and structured error handling",
          "Containerize an app with Docker and deploy with CI/CD"
        ]
      },
      {
        phase: "Phase 3: System Design & Portfolio Polish",
        items: [
          "Implement caching (Redis), rate limiting, and observability",
          "Ship 2 end-to-end deployed full-stack projects with live demos and clean READMEs",
          "Practice DSA + full-stack system design interviews"
        ]
      }
    ]
  },
  Frontend: {
    coreSkills: [
      "javascript",
      "typescript",
      "react",
      "html",
      "css",
      "tailwind",
      "git",
      "rest",
      "state management",
      "responsive"
    ],
    bonusSkills: ["next.js", "redux", "accessibility", "testing", "vite", "webpack", "performance"],
    targetRole: "Frontend Engineer",
    roadmap: [
      {
        phase: "Phase 1: Modern UI & JavaScript Mastery",
        items: [
          "Deep-dive into closures, event loop, DOM, and TypeScript",
          "Master Flexbox, Grid, responsive design, and Tailwind/CSS architecture",
          "Build reusable React hooks and state management patterns"
        ]
      },
      {
        phase: "Phase 2: Performance, Testing & Accessibility",
        items: [
          "Optimize Core Web Vitals, bundle splitting, and memoization",
          "Write component tests with Vitest/Jest and Playwright",
          "Audit WCAG accessibility (keyboard navigation, ARIA, contrast)"
        ]
      },
      {
        phase: "Phase 3: Architecture & Showcase",
        items: [
          "Build a Next.js SSR/ISR app with clean design system components",
          "Document UI architecture and before/after performance metrics on GitHub",
          "Practice frontend machine coding and browser internals interviews"
        ]
      }
    ]
  },
  Backend: {
    coreSkills: [
      "node.js",
      "sql",
      "postgresql",
      "mongodb",
      "rest",
      "authentication",
      "docker",
      "git",
      "api",
      "microservices"
    ],
    bonusSkills: ["redis", "kafka", "kubernetes", "aws", "graphql", "grpc", "ci/cd"],
    targetRole: "Backend Engineer",
    roadmap: [
      {
        phase: "Phase 1: APIs, Auth & Databases",
        items: [
          "Design clean REST APIs with JWT/OAuth2, pagination, and error contracts",
          "Master SQL joins, transactions, ACID properties, and query optimization",
          "Implement structured logging and centralized error middleware"
        ]
      },
      {
        phase: "Phase 2: Caching, Queues & Containers",
        items: [
          "Add Redis caching and background job queues for async workloads",
          "Containerize services with Docker Compose and write integration tests",
          "Explore message brokers (RabbitMQ/Kafka) and rate limiting"
        ]
      },
      {
        phase: "Phase 3: Distributed Systems & Scale",
        items: [
          "Practice system design (load balancing, sharding, idempotency)",
          "Deploy scalable services on AWS/GCP with health checks and metrics",
          "Document architecture diagrams and load-test benchmarks in your repos"
        ]
      }
    ]
  },
  Python: {
    coreSkills: [
      "python",
      "django",
      "fastapi",
      "flask",
      "sql",
      "postgresql",
      "rest",
      "git",
      "pytest",
      "docker"
    ],
    bonusSkills: ["pandas", "celery", "redis", "aws", "asyncio", "pydantic", "ci/cd"],
    targetRole: "Python Developer",
    roadmap: [
      {
        phase: "Phase 1: Pythonic Core & Web APIs",
        items: [
          "Master Python data structures, OOP, decorators, and async/await",
          "Build typed APIs using FastAPI + Pydantic or Django REST Framework",
          "Write clean unit tests with pytest and type hints (mypy)"
        ]
      },
      {
        phase: "Phase 2: Data Persistence & Background Workers",
        items: [
          "Use SQLAlchemy/Django ORM efficiently without N+1 queries",
          "Implement Celery + Redis background tasks and caching",
          "Package and containerize apps with Docker"
        ]
      },
      {
        phase: "Phase 3: Production Readiness",
        items: [
          "Add OpenAPI docs, structured logging, and automated CI checks",
          "Build and deploy 2 real-world Python services with benchmarks",
          "Practice Python coding rounds and backend system design"
        ]
      }
    ]
  },
  Java: {
    coreSkills: [
      "java",
      "spring boot",
      "spring",
      "sql",
      "mysql",
      "postgresql",
      "rest",
      "microservices",
      "git",
      "junit"
    ],
    bonusSkills: ["hibernate", "jpa", "docker", "kafka", "maven", "redis", "aws"],
    targetRole: "Java Backend Engineer",
    roadmap: [
      {
        phase: "Phase 1: Core Java & Collections",
        items: [
          "Master OOP, Streams API, concurrency/multithreading, and JVM memory",
          "Practice DSA heavily using Java Collections Framework",
          "Build clean layered architecture with Maven/Gradle"
        ]
      },
      {
        phase: "Phase 2: Spring Boot & Persistence",
        items: [
          "Build production REST APIs with Spring Boot, Validation, and Spring Security",
          "Master Spring Data JPA / Hibernate mappings and SQL tuning",
          "Write unit & slice tests with JUnit 5 and Mockito"
        ]
      },
      {
        phase: "Phase 3: Microservices & Cloud",
        items: [
          "Implement service discovery, Kafka events, and Dockerized deployments",
          "Add Actuator monitoring and OpenAPI Swagger documentation",
          "Prepare for LLD (SOLID, design patterns) and HLD interviews"
        ]
      }
    ]
  },
  "AI/ML": {
    coreSkills: [
      "python",
      "machine learning",
      "deep learning",
      "pytorch",
      "tensorflow",
      "pandas",
      "numpy",
      "scikit-learn",
      "sql",
      "nlp"
    ],
    bonusSkills: ["llm", "rag", "langchain", "fastapi", "docker", "mlops", "hugging face"],
    targetRole: "AI / ML Engineer",
    roadmap: [
      {
        phase: "Phase 1: Math, Python & Classical ML",
        items: [
          "Strengthen linear algebra, probability, and NumPy/Pandas data pipelines",
          "Implement supervised & unsupervised models in scikit-learn with proper evaluation",
          "Master feature engineering and cross-validation without data leakage"
        ]
      },
      {
        phase: "Phase 2: Deep Learning & Generative AI",
        items: [
          "Build neural nets and fine-tuning workflows in PyTorch",
          "Create an end-to-end LLM/RAG application with vector search and evals",
          "Serve models behind a FastAPI inference service"
        ]
      },
      {
        phase: "Phase 3: MLOps & Portfolio Impact",
        items: [
          "Track experiments, containerize inference with Docker, and benchmark latency",
          "Publish clean notebooks + reproducible repos with model cards and metrics",
          "Practice ML system design and coding interviews"
        ]
      }
    ]
  },
  "Data Science": {
    coreSkills: [
      "python",
      "sql",
      "pandas",
      "numpy",
      "statistics",
      "scikit-learn",
      "tableau",
      "power bi",
      "matplotlib",
      "a/b testing"
    ],
    bonusSkills: ["r", "seaborn", "jupyter", "feature engineering", "hypothesis testing", "excel", "storytelling"],
    targetRole: "Data Scientist",
    roadmap: [
      {
        phase: "Phase 1: Statistics, SQL & Data Wrangling",
        items: [
          "Master probability distributions, hypothesis testing, and A/B testing",
          "Write complex SQL queries using window functions, CTEs, and aggregations",
          "Clean and explore real datasets with Pandas and NumPy"
        ]
      },
      {
        phase: "Phase 2: Predictive Modeling & Visualization",
        items: [
          "Build regression, classification, and clustering models with scikit-learn",
          "Create executive dashboards in Power BI, Tableau, or Plotly",
          "Communicate business impact clearly using precision, recall, and uplift metrics"
        ]
      },
      {
        phase: "Phase 3: Case Studies & Portfolio",
        items: [
          "Publish 3 end-to-end data case studies (churn, forecasting, experimentation)",
          "Practice SQL + product metrics + ML intuition interviews"
        ]
      }
    ]
  },
  "Data Engineering": {
    coreSkills: [
      "python",
      "sql",
      "spark",
      "airflow",
      "kafka",
      "etl",
      "data warehouse",
      "aws",
      "docker",
      "postgresql"
    ],
    bonusSkills: ["snowflake", "dbt", "bigquery", "redshift", "databricks", "terraform", "parquet"],
    targetRole: "Data Engineer",
    roadmap: [
      {
        phase: "Phase 1: SQL, Modeling & Python ETL",
        items: [
          "Master dimensional modeling (star/snowflake schemas) and SCD Type 2",
          "Build reliable batch ETL/ELT scripts in Python with schema validation",
          "Understand columnar formats like Parquet and partitioning strategies"
        ]
      },
      {
        phase: "Phase 2: Distributed Processing & Orchestration",
        items: [
          "Process large datasets with PySpark and optimize shuffles/joins",
          "Orchestrate DAGs with Apache Airflow and transform with dbt",
          "Stream real-time events using Apache Kafka"
        ]
      },
      {
        phase: "Phase 3: Cloud Lakehouse & Production",
        items: [
          "Build a lakehouse pipeline on AWS S3 + Snowflake/BigQuery",
          "Add data quality checks, lineage, and CI/CD for pipelines"
        ]
      }
    ]
  },
  "DevOps & Cloud": {
    coreSkills: [
      "linux",
      "docker",
      "kubernetes",
      "aws",
      "terraform",
      "ci/cd",
      "git",
      "bash",
      "github actions",
      "networking"
    ],
    bonusSkills: ["prometheus", "grafana", "ansible", "helm", "gcp", "azure", "nginx"],
    targetRole: "DevOps / Cloud Engineer",
    roadmap: [
      {
        phase: "Phase 1: Linux, Networking & Containers",
        items: [
          "Master Linux administration, shell scripting, DNS, TLS, and reverse proxies",
          "Build multi-stage Dockerfiles and Docker Compose stacks",
          "Automate build/test/deploy workflows with GitHub Actions"
        ]
      },
      {
        phase: "Phase 2: Infrastructure as Code & Kubernetes",
        items: [
          "Provision cloud infrastructure cleanly using Terraform modules",
          "Deploy, scale, and debug workloads on Kubernetes (Deployments, Ingress, Helm)",
          "Configure IAM least-privilege roles and secrets management"
        ]
      },
      {
        phase: "Phase 3: Observability & SRE Practices",
        items: [
          "Set up Prometheus + Grafana dashboards, alerts, and centralized logging",
          "Design blue-green/canary deployments and disaster recovery drills"
        ]
      }
    ]
  },
  Cybersecurity: {
    coreSkills: [
      "networking",
      "linux",
      "owasp",
      "penetration testing",
      "python",
      "burp suite",
      "wireshark",
      "siem",
      "cryptography",
      "vulnerability"
    ],
    bonusSkills: ["nmap", "metasploit", "iam", "cloud security", "soc", "incident response", "bash"],
    targetRole: "Security Engineer",
    roadmap: [
      {
        phase: "Phase 1: Networking, OS & Security Fundamentals",
        items: [
          "Master TCP/IP, HTTP/TLS internals, DNS, and Linux permissions",
          "Understand CIA triad, symmetric/asymmetric cryptography, and IAM",
          "Analyze packet captures in Wireshark and automate scans with Python"
        ]
      },
      {
        phase: "Phase 2: AppSec & Defensive Monitoring",
        items: [
          "Practice OWASP Top 10 vulnerabilities (SQLi, XSS, SSRF, IDOR) ethically on labs",
          "Use Burp Suite and Nmap for structured security assessments",
          "Learn SIEM log correlation, threat detection, and incident response playbooks"
        ]
      },
      {
        phase: "Phase 3: DevSecOps & Portfolio",
        items: [
          "Integrate SAST/DAST and dependency scanning into CI/CD pipelines",
          "Document responsible CTF writeups and security hardening guides on GitHub"
        ]
      }
    ]
  },
  "Android Development": {
    coreSkills: [
      "kotlin",
      "android",
      "jetpack compose",
      "mvvm",
      "coroutines",
      "room",
      "retrofit",
      "git",
      "rest",
      "firebase"
    ],
    bonusSkills: ["hilt", "dagger", "junit", "espresso", "gradle", "material design", "play store"],
    targetRole: "Android Developer",
    roadmap: [
      {
        phase: "Phase 1: Kotlin & Modern Android UI",
        items: [
          "Master Kotlin null-safety, extension functions, and Coroutines/Flow",
          "Build declarative UIs with Jetpack Compose and Material 3",
          "Understand Android Activity/Fragment lifecycle and Navigation"
        ]
      },
      {
        phase: "Phase 2: Architecture, Offline & Networking",
        items: [
          "Implement Clean Architecture + MVVM with ViewModel and StateFlow",
          "Consume REST APIs via Retrofit and cache locally using Room",
          "Inject dependencies cleanly with Hilt"
        ]
      },
      {
        phase: "Phase 3: Testing, Performance & Release",
        items: [
          "Profile memory/jank, write ViewModel unit tests and UI tests",
          "Publish a polished app with CI builds and Play Store-ready docs"
        ]
      }
    ]
  },
  "iOS Development": {
    coreSkills: [
      "swift",
      "swiftui",
      "uikit",
      "xcode",
      "mvvm",
      "combine",
      "core data",
      "git",
      "rest",
      "xctest"
    ],
    bonusSkills: ["async/await", "swiftdata", "spm", "instruments", "push notifications", "testflight", "firebase"],
    targetRole: "iOS Developer",
    roadmap: [
      {
        phase: "Phase 1: Swift & Declarative UI",
        items: [
          "Master Swift optionals, protocols, value types, and async/await concurrency",
          "Build responsive interfaces with SwiftUI and understand UIKit interoperability",
          "Manage navigation, state, and dark mode cleanly in Xcode"
        ]
      },
      {
        phase: "Phase 2: Architecture & Persistence",
        items: [
          "Structure apps with MVVM and Combine/Observation frameworks",
          "Build URLSession networking layers and local persistence with Core Data/SwiftData",
          "Secure tokens using iOS Keychain"
        ]
      },
      {
        phase: "Phase 3: Profiling & App Store Readiness",
        items: [
          "Fix retain cycles/ARC leaks using Xcode Instruments",
          "Write XCTest suites and ship a TestFlight-ready portfolio app"
        ]
      }
    ]
  },
  "Flutter / Mobile": {
    coreSkills: [
      "flutter",
      "dart",
      "bloc",
      "riverpod",
      "provider",
      "firebase",
      "rest",
      "git",
      "sqlite",
      "responsive"
    ],
    bonusSkills: ["animations", "platform channels", "ci/cd", "codemagic", "testing", "push notifications", "graphql"],
    targetRole: "Flutter Mobile Engineer",
    roadmap: [
      {
        phase: "Phase 1: Dart & Flutter Widget Tree",
        items: [
          "Master Dart async/Streams, sound null safety, and immutability",
          "Build adaptive cross-platform layouts, theming, and custom widgets",
          "Understand widget lifecycle and BuildContext internals"
        ]
      },
      {
        phase: "Phase 2: State Management & Native Features",
        items: [
          "Architect scalable apps with Riverpod or BLoC pattern",
          "Integrate REST/Firebase backends, offline caching, and deep linking",
          "Bridge native Android/iOS APIs using Platform Channels"
        ]
      },
      {
        phase: "Phase 3: Performance & Deployment",
        items: [
          "Eliminate frame drops using Flutter DevTools and write widget/integration tests",
          "Automate Android APK/AAB and iOS builds with CI/CD"
        ]
      }
    ]
  },
  "Blockchain / Web3": {
    coreSkills: [
      "solidity",
      "ethereum",
      "web3",
      "smart contracts",
      "hardhat",
      "ethers.js",
      "javascript",
      "typescript",
      "git",
      "foundry"
    ],
    bonusSkills: ["wagmi", "ipfs", "erc20", "erc721", "security", "defi", "subgraph"],
    targetRole: "Blockchain / Smart Contract Engineer",
    roadmap: [
      {
        phase: "Phase 1: EVM & Solidity Fundamentals",
        items: [
          "Understand Ethereum EVM, gas mechanics, ABI encoding, and wallets",
          "Write ERC-20/ERC-721 smart contracts in Solidity with clean access control",
          "Test contracts locally with Hardhat or Foundry"
        ]
      },
      {
        phase: "Phase 2: Smart Contract Security & dApp Frontend",
        items: [
          "Prevent reentrancy, integer/precision bugs, and signature replay attacks",
          "Connect React/TypeScript frontends using ethers.js/viem + wagmi",
          "Store decentralized metadata on IPFS and index events with The Graph"
        ]
      },
      {
        phase: "Phase 3: Auditing & Mainnet-Grade Projects",
        items: [
          "Write fuzz/invariant tests in Foundry and run Slither static analysis",
          "Deploy verified testnet contracts with full architecture docs"
        ]
      }
    ]
  },
  "QA / Test Automation": {
    coreSkills: [
      "selenium",
      "playwright",
      "cypress",
      "testing",
      "api testing",
      "postman",
      "javascript",
      "java",
      "ci/cd",
      "git"
    ],
    bonusSkills: ["pytest", "testng", "junit", "k6", "jmeter", "docker", "bdd"],
    targetRole: "SDET / QA Automation Engineer",
    roadmap: [
      {
        phase: "Phase 1: Testing Foundations & API Validation",
        items: [
          "Master test pyramid, boundary analysis, and bug lifecycle documentation",
          "Automate REST API contract and negative tests using Postman/Newman or Supertest",
          "Write reliable assertions and test data builders"
        ]
      },
      {
        phase: "Phase 2: E2E Browser & Performance Automation",
        items: [
          "Build flaky-resistant Page Object Model suites in Playwright or Cypress",
          "Run cross-browser tests in parallel inside Docker containers",
          "Benchmark endpoint throughput and latency with k6 or JMeter"
        ]
      },
      {
        phase: "Phase 3: CI Quality Gates",
        items: [
          "Wire automated test suites and HTML allure reports into GitHub Actions",
          "Track flaky tests and shift-left quality metrics"
        ]
      }
    ]
  },
  "UI/UX Engineering": {
    coreSkills: [
      "figma",
      "design systems",
      "html",
      "css",
      "javascript",
      "react",
      "accessibility",
      "prototyping",
      "responsive",
      "user research"
    ],
    bonusSkills: ["tailwind", "storybook", "framer motion", "wcag", "usability testing", "wireframing", "tokens"],
    targetRole: "Design Engineer / UI-UX Developer",
    roadmap: [
      {
        phase: "Phase 1: UX Principles & Figma Craft",
        items: [
          "Master visual hierarchy, typography, spacing grids, and color contrast",
          "Build interactive Figma prototypes with Auto Layout and design tokens",
          "Conduct heuristic evaluations and lightweight usability tests"
        ]
      },
      {
        phase: "Phase 2: Design Systems in Code",
        items: [
          "Translate Figma components into accessible React + CSS/Tailwind primitives",
          "Document component states and variants in Storybook",
          "Ensure full keyboard navigation and WCAG AA compliance"
        ]
      },
      {
        phase: "Phase 3: Micro-interactions & Case Studies",
        items: [
          "Craft smooth 60fps transitions with reduced-motion support",
          "Publish 2 before/after UX + live code case studies"
        ]
      }
    ]
  },
  "Embedded / IoT": {
    coreSkills: [
      "c",
      "c++",
      "embedded",
      "rtos",
      "microcontrollers",
      "uart",
      "spi",
      "i2c",
      "mqtt",
      "linux"
    ],
    bonusSkills: ["esp32", "stm32", "arduino", "freertos", "cmake", "python", "ble"],
    targetRole: "Embedded Systems / IoT Engineer",
    roadmap: [
      {
        phase: "Phase 1: Embedded C/C++ & Hardware Interfaces",
        items: [
          "Master pointers, bit manipulation, volatile, interrupts, and memory maps",
          "Interface sensors and actuators over GPIO, UART, SPI, and I2C",
          "Debug firmware with logic analyzers, serial monitors, and GDB"
        ]
      },
      {
        phase: "Phase 2: RTOS & IoT Connectivity",
        items: [
          "Schedule concurrent tasks safely using FreeRTOS queues and semaphores",
          "Stream telemetry over MQTT/HTTP from ESP32/STM32 or Embedded Linux",
          "Optimize power consumption and watchdog recovery"
        ]
      },
      {
        phase: "Phase 3: OTA & Production Firmware",
        items: [
          "Implement OTA firmware updates, unit tests on host, and CMake builds",
          "Document wiring schematics, state machines, and benchmarks on GitHub"
        ]
      }
    ]
  },
  "Game Development": {
    coreSkills: [
      "unity",
      "c#",
      "unreal",
      "c++",
      "game loop",
      "physics",
      "shaders",
      "3d math",
      "git",
      "oop"
    ],
    bonusSkills: ["godot", "blender", "multiplayer", "networking", "optimization", "ai pathfinding", "ui"],
    targetRole: "Game Developer",
    roadmap: [
      {
        phase: "Phase 1: Engine Core & Game Math",
        items: [
          "Master vectors, quaternions, dot/cross products, and fixed-timestep game loops",
          "Build core gameplay mechanics in Unity (C#) or Unreal Engine (C++)",
          "Structure clean entity/component scripts and input systems"
        ]
      },
      {
        phase: "Phase 2: Physics, AI & Rendering",
        items: [
          "Implement collision layers, A* pathfinding, and state-machine enemy AI",
          "Create custom shaders/lighting and responsive game HUD/audio feedback",
          "Use object pooling to avoid GC spikes during gameplay"
        ]
      },
      {
        phase: "Phase 3: Profiling & Playable Ship",
        items: [
          "Profile frame times/draw calls and package playable Windows/WebGL builds",
          "Publish 2 polished playable demos with gameplay GIFs on itch.io & GitHub"
        ]
      }
    ]
  }
};

export function getDomainProfile(domain) {
  return DOMAIN_PROFILES[domain] || DOMAIN_PROFILES["Full Stack"];
}
