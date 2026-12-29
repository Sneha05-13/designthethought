import { LearnSubject } from "./types";

export const iotSubject: LearnSubject = {
  slug: "iot",
  title: "Internet of Things (IoT) & Embedded Edge Systems",
  shortTitle: "IoT",
  domain: "Applied Engineering & Careers",
  tagline: "Discover how smart sensors measure the physical world, run cleanly on tiny chips, and talk reliably to cloud dashboards.",
  description: "A practical, end-to-end guide to Internet of Things engineering. Learn the 4-tier IoT system layout, compare microcontrollers (ESP32, Arduino) against Raspberry Pi computers, understand GPIO/ADC/I2C hardware pins, master lightweight MQTT protocols, and build Edge-resilient, secure connected devices.",
  kicker: "Hardware & Edge",
  accentColor: "border-l-orange-600 dark:border-l-orange-400",
  badge: "Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "The 4-tier IoT pipeline from physical sensor probes up to cloud dashboards",
    "Microcontrollers (ESP32, Arduino) vs. Single-Board Computers (Raspberry Pi)",
    "How hardware talks internally: Digital GPIO, Analog ADC conversion, PWM, I2C, and SPI",
    "Why battery-powered gadgets use MQTT Publish/Subscribe or CoAP instead of heavy HTTP",
    "Edge Computing benefits and protecting connected devices with OTA updates and TLS",
  ],
  prerequisites: [
    "Basic coding familiarity (Python or C/C++ helpful)",
    "Curiosity about physical sensors, Wi-Fi, or electronics",
  ],
  realWorldApplications: [
    {
      domain: "Precision Agriculture & Water Monitoring",
      application: "Solar-powered soil moisture and pressure probes alert farmers to pipe leaks and automate irrigation only where crops actually need water.",
    },
    {
      domain: "Smart Thermostats & Energy Grids",
      application: "Connected home sensors adjust heating cycles dynamically based on occupancy and off-peak grid electricity rates.",
    },
    {
      domain: "Factory Predictive Maintenance",
      application: "Vibration sensors strapped onto motors run tiny Edge anomaly checks locally to catch worn bearings weeks before breakdowns.",
    },
  ],
  chapters: [
    {
      slug: "microcontrollers-mqtt-edge",
      subjectSlug: "iot",
      chapterNumber: "01",
      title: "IoT Architecture, Microcontrollers & Edge Hardware",
      subtitle: "Choosing between tiny battery-sipping chips like the ESP32 and full Linux boards like the Raspberry Pi.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Walk through all four layers of a connected IoT system and learn why tiny microcontrollers dominate battery-powered sensors while Raspberry Pis handle heavy Edge tasks.",
      sections: [
        {
          heading: "1. The 4 Layers Connecting Physical Reality to the Cloud",
          id: "iot-architecture",
          content: [
            "Every connected gadget—from a greenhouse humidity gauge to city air-quality sensors—bridges hardware and cloud through four distinct tiers:",
            "• **1. Sensors & Actuators:** **Sensors** convert physical conditions (heat, moisture, motion, distance) into tiny electrical voltages. **Actuators** turn digital commands back into physical motion (unlocking a smart door deadbolt, spinning a cooling fan).",
            "• **2. Embedded Compute:** A tiny chip reads sensor inputs, filters noisy spikes, and prepares clean readings.",
            "• **3. Connectivity & Broker:** Radios (`Wi-Fi`, `BLE`, `LoRa`, `Cellular`) carry tiny packets efficiently to a cloud broker.",
            "• **4. Cloud Storage & Dashboard:** Stores time-series history (`InfluxDB`, `TimescaleDB`) and triggers alerts on phones."
          ]
        },
        {
          heading: "2. Microcontrollers (ESP32 / Arduino) vs. Raspberry Pi",
          id: "mcu-vs-sbc",
          content: [
            "Beginners often buy a `$60` Raspberry Pi for a simple thermometer that a `$4` **ESP32** handles ten times better on batteries:",
            "• **Microcontroller / MCU (ESP32, Arduino Uno):** Has no operating system like Windows or Linux—it boots in milliseconds, runs one focused C++/MicroPython loop, and enters **Deep Sleep** sipping microamps so two AA batteries can last months!",
            "• **Single-Board Computer / SBC (Raspberry Pi):** A complete mini Linux computer with gigabytes of RAM, HDMI video, and USB ports—ideal as a local **Edge Gateway** handling cameras, local databases, or coordinating 50 tiny ESP32 sensors."
          ],
          keyTakeaways: [
            "Use tiny **Microcontrollers (ESP32)** for simple battery-powered sensors; use **Raspberry Pi (SBCs)** when you need full Linux, cameras, or heavy local gateway work."
          ]
        }
      ]
    },
    {
      slug: "hardware-signals-gpio-i2c-spi",
      subjectSlug: "iot",
      chapterNumber: "02",
      title: "Hardware Interfaces: GPIO, ADC, PWM, I2C & SPI",
      subtitle: "How chips actually talk to buttons, temperature probes, motors, and tiny OLED screens over wires.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Demystify pin labels on development boards: digital On/Off GPIO, reading continuous voltage via ADC, dimming LEDs with PWM, and shared digital buses (`I2C`, `SPI`).",
      sections: [
        {
          heading: "1. Digital Pins, Analog Sensors & PWM",
          id: "signals-gpio-adc-pwm",
          content: [
            "• **GPIO (General-Purpose Input/Output):** Simple binary `ON` (`3.3V` / `1`) or `OFF` (`0V` / `0`) pins—great for checking whether a button is pressed or snapping a relay switch on.",
            "• **ADC (Analog-to-Digital Converter):** Many sensors—like soil moisture probes or light resistors—vary voltage smoothly (`0.0V` to `3.3V`). An **ADC** translates continuous analog voltage into whole numbers (`0–4095` on a 12-bit ESP32 ADC) your code can read.",
            "• **PWM (Pulse-Width Modulation):** Since microcontrollers only output `0V` or `3.3V`, how do they dim an LED smoothly or steer a servo motor? **PWM** flips power on and off thousands of times a second—adjusting the `%` of 'On' time (**Duty Cycle**) creates smooth brightness or motor speed!"
          ]
        },
        {
          heading: "2. Serial Sensor Buses: I2C vs. SPI",
          id: "i2c-vs-spi",
          content: [
            "Smart digital chips (barometers, accelerometers, mini displays) chat using shared serial wires instead of needing 12 pins per sensor:",
            "• **I2C (2 Wires — `SDA` data + `SCL` clock):** Lets you daisy-chain dozens of slower sensors onto the *same* 2 wires by giving each sensor a unique hex address (like `0x76`). Simple and saves pins!",
            "• **SPI (4+ Wires — fast high-speed bus):** Moves megabits per second cleanly for SD card readers and crisp color LCD displays, using an extra Chip-Select wire per attached device."
          ],
          keyTakeaways: [
            "Use **GPIO** for binary switches, **ADC** for smooth voltage probes, and **PWM** to dim lights or control motors.",
            "Pick **I2C** when wiring many slower sensors cleanly on two pins; pick **SPI** when displays or SD cards need high speed."
          ]
        }
      ]
    },
    {
      slug: "iot-protocols-mqtt-ble-lorawan",
      subjectSlug: "iot",
      chapterNumber: "03",
      title: "IoT Protocols: MQTT, CoAP, BLE & LoRaWAN",
      subtitle: "Why tiny devices avoid bulky webpage requests and whisper cleanly over low-power radios.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Compare MQTT Publish/Subscribe against HTTP, understand QoS delivery grades, and match wireless radios (Wi-Fi, BLE, Zigbee, LoRaWAN) to battery and range limits.",
      sections: [
        {
          heading: "1. MQTT Publish/Subscribe Explained",
          id: "mqtt-pubsub",
          content: [
            "Sending a full HTTP web request wastes hundreds of bytes of repeated text headers and forces a device to stay awake waiting on servers. **MQTT** acts like a sleek community bulletin board run by a central **MQTT Broker**:",
            "• A soil sensor wakes up, **publishes** `'38%'` to the topic `farm/zone1/moisture`, and instantly goes back to sleep.",
            "• Your dashboard and automated water valve **subscribe** to `farm/+/moisture` and receive updates within milliseconds—plus MQTT supports 3 **QoS (Quality of Service)** reliability levels (`0`: fire-and-forget, `1`: deliver at least once, `2`: deliver strictly once)."
          ],
          diagram: {
            title: "MQTT Publish / Subscribe Flow",
            content: `  [ Temp Sensor ] --publish("home/temp", "22.5")--> [ MQTT Broker ]
                                                          |
                    +-------------------------------------+---------------------+
                    v                                                           v
          [ Mobile Dashboard ]                                        [ AC Controller ]
       (subscribes "home/temp")                                    (subscribes "home/temp")`,
            caption: "Sensors and listeners never need each other's IP addresses—only the shared topic name through the Broker."
          },
          table: {
            title: "Choosing Wireless Connectivity",
            headers: ["Radio", "Typical Range", "Battery Life", "Best Used For"],
            rows: [
              ["Wi-Fi", "~30–50m indoors", "Short (power-hungry; needs deep sleep or wall outlet)", "Smart plugs, cameras, home devices near power."],
              ["BLE (Bluetooth Low Energy)", "~10–30m", "Months to years on coin batteries", "Wearables, fitness bands, phone-paired sensors."],
              ["LoRaWAN", "2–15 km outdoors!", "Years on small batteries (tiny data rates)", "Farm fields, city water meters, remote weather probes."]
            ]
          },
          keyTakeaways: [
            "**MQTT** decouples sensors from dashboards using lightweight Publish/Subscribe topics.",
            "**Wi-Fi** handles speed near outlets, **BLE** fits nearby wearables, and **LoRaWAN** reaches kilometers on tiny batteries for small payloads."
          ]
        },
        {
          heading: "2. Practical Payload Sizing & Sleep Budgets",
          id: "payload-battery-budgets",
          content: [
            "Turning on a cellular or Wi-Fi radio consumes tens of milliamps compared to microamps in deep sleep. To keep remote sensors running for months on a small battery, pack telemetry cleanly into compact JSON or binary payloads, buffer readings locally across short sleep windows, and enable MQTT Last Will & Testament (**LWT**) alerts so dashboards notice immediately if a field node drops offline unexpectedly."
          ]
        }
      ]
    },
    {
      slug: "edge-computing-security-ota",
      subjectSlug: "iot",
      chapterNumber: "04",
      title: "Edge Computing, Offline Resilience & IoT Security",
      subtitle: "Processing decisions right where sensors sit—and preventing thousands of smart gadgets from being hijacked.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Learn when running smart logic locally at the Edge beats cloud round trips, and master three non-negotiable IoT security practices.",
      sections: [
        {
          heading: "1. Processing Data Locally at the Edge",
          id: "edge-computing",
          content: [
            "Imagine a factory safety camera checking whether workers wear hard hats, or a smart smoke valve shutting gas lines during a leak. Waiting for video to travel to a cloud server—or failing completely if Wi-Fi drops for five minutes—is unacceptable!",
            "**Edge Computing** runs filtering, smoothing, or compact AI alerts directly on the local microcontroller or nearby Raspberry Pi gateway. Only concise alerts or hourly summaries upload to the cloud—cutting bandwidth bills by 90% and working smoothly even offline."
          ]
        },
        {
          heading: "2. Locking Down Physical Devices & Firmware (OTA)",
          id: "iot-security-ota",
          content: [
            "Millions of cheap IoT cameras once got hijacked into giant botnets because makers shipped identical default passwords (`admin/admin`) and unencrypted Wi-Fi traffic. Three rules separate serious products from security liabilities:",
            "• **Unique Per-Device Credentials & TLS:** Never hard-code one shared password across 10,000 gadgets—issue unique device certificates (`mTLS`) over encrypted channels.",
            "• **Secure OTA (Over-The-Air) Updates:** Every physical sensor eventually needs bug and security patches. **A/B Partition OTA** downloads new firmware to a backup flash slot, boots it once, and automatically rolls back to the working version if startup fails so updates never 'brick' hardware sitting miles away."
          ],
          keyTakeaways: [
            "**Edge Computing** lowers latency, saves cellular/cloud costs, and stays resilient when internet links drop.",
            "Secure every connected product with unique credentials, encrypted brokers, and rollback-safe **OTA updates**."
          ]
        },
        {
          heading: "3. Designing Offline Message Buffering Cleanly",
          id: "offline-buffering",
          content: [
            "Rural greenhouses and factory basements lose connectivity routinely. Reliable IoT firmware stores sensor batches briefly inside local flash memory using ring buffers—overwriting oldest stale samples first if storage fills—before flushing queued readings timestamped accurately when upstream MQTT/HTTPS connectivity returns."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Edge Processing vs. Cloud Processing in IoT",
      headers: ["Dimension", "Local Edge Processing", "Cloud Backend Processing"],
      rows: [
        ["Reaction Latency", "Milliseconds (no internet round trip)", "100ms to seconds depending on wireless signal"],
        ["Works Offline?", "Yes—critical shutoffs stay reliable", "Fails if local Wi-Fi or cell tower drops"],
        ["Compute & Storage", "Limited by chip battery & flash size", "Virtually unlimited historical storage & heavy AI"]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Test MQTT Topics Using a Local or Public Sandbox",
      difficulty: "Beginner",
      objective: "Send simulated temperature JSON messages over MQTT using Python (`paho-mqtt`) and watch a second subscriber script print them immediately.",
      steps: [
        "Run two Python scripts using `paho-mqtt` pointed at a local Mosquitto broker (`localhost:1883`) or test sandbox.",
        "Have Script A subscribe to `'study/+/temp'`.",
        "Have Script B publish `'{\"celsius\": 23.4}'` to `'study/desk/temp'` every 2 seconds and verify wildcard matching `+` works."
      ]
    },
    {
      title: "Exercise 02: Smooth Noisy Sensor Readings at the Edge",
      difficulty: "Intermediate",
      objective: "Write a 5-sample **Moving Average** filter in Python or C++ to prevent occasional electrical spikes from triggering false alarms.",
      steps: [
        "Take a sample array `[22.1, 22.3, 89.0, 22.2, 22.0]` containing one single-reading glitch (`89.0`).",
        "Compare a naive threshold check against checking the Median or sliding 5-sample window average."
      ]
    }
  ],
  faqs: [
    {
      question: "Do I need expensive hardware kits to start learning IoT?",
      answer: "No! You can buy an **ESP32** board plus a temperature sensor and breadboard for under `$15`, or practice wiring and code completely free in browser circuit simulators like **Wokwi** before spending a single dollar."
    },
    {
      question: "Should I learn MicroPython or C++ (Arduino/ESP-IDF) for IoT?",
      answer: "**MicroPython** lets beginners get LEDs blinking and sensors publishing MQTT data in minutes if you already know Python. **C/C++** unlocks tighter battery efficiency and access to almost every sensor driver library as projects mature."
    }
  ],
  externalReferences: [
    { title: "MQTT Version 5.0 Specification & OASIS Docs", type: "Specification" },
    { title: "Espressif ESP32 Official Documentation", type: "Official Docs" },
    { title: "OWASP IoT Security Verification Standard", type: "Specification" }
  ]
};
