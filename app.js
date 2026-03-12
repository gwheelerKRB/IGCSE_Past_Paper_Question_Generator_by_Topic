const QUESTION_BANK = [
  {
    id: "dr-1",
    topic: "Data Representation",
    aliases: ["data rep", "binary", "denary", "hex", "bits", "bytes", "binary shifts"],
    difficulty: "foundation",
    marks: 4,
    sourceStyle: "Paper 1 style short answer",
    type: "short",
    prompt: "A sensor stores the denary value 45 in binary. Write the 8-bit binary value and state why fixed-length binary is useful in computer systems.",
    answerGuide: {
      summary: "45 in 8-bit binary is 00101101. Fixed-length values are easier to process, compare, store, and validate.",
      markPoints: ["00101101", "Each value has the same number of bits", "Storage and processing are more consistent", "It reduces ambiguity when data is transmitted or checked"]
    }
  },
  {
    id: "dr-2",
    topic: "Data Representation",
    aliases: ["data rep", "binary", "hex", "nibble", "colour depth"],
    difficulty: "core",
    marks: 3,
    sourceStyle: "Paper 1 explanation",
    type: "mcq",
    prompt: "Which statement best explains why hexadecimal is often used when writing memory addresses?",
    options: [
      "It uses fewer symbols than binary but still maps neatly to groups of 4 bits.",
      "It is easier for a computer to process than binary.",
      "It stores more data than binary in the same number of bits.",
      "It prevents invalid addresses from being entered."
    ],
    correctAnswer: [0],
    answerGuide: {
      summary: "Hexadecimal is compact for humans and converts directly to binary in groups of four bits.",
      markPoints: ["Correct choice: option 1", "One hex digit represents 4 bits", "Long binary addresses become shorter and easier to read"]
    }
  },
  {
    id: "dr-3",
    topic: "Data Representation",
    aliases: ["data rep", "sound", "sampling", "bit depth", "audio"],
    difficulty: "core",
    marks: 5,
    sourceStyle: "Paper 2 structured response",
    type: "short",
    prompt: "Describe how increasing the sampling rate and bit depth affects the quality and file size of a digital sound file.",
    answerGuide: {
      summary: "Higher sampling rate captures sound more often. Higher bit depth stores more possible values. Both improve quality but increase file size.",
      markPoints: ["Sampling rate is how often the sound is measured", "A higher sampling rate gives a more accurate representation", "Bit depth is the number of bits used for each sample", "A higher bit depth allows a wider range of values", "Both changes increase file size because more data is stored"]
    }
  },
  {
    id: "dr-4",
    topic: "Data Representation",
    aliases: ["data rep", "image", "bitmap", "resolution", "colour depth"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 1 applied maths",
    type: "dropdown",
    prompt: "Choose the best completion for each statement about bitmap images.",
    dropdowns: [
      { label: "Increasing image resolution usually makes the file size", options: ["smaller", "larger", "unchanged"], correct: "larger" },
      { label: "Colour depth determines how many", options: ["pixels are sampled", "colours can be represented", "compression methods are used"], correct: "colours can be represented" }
    ],
    answerGuide: {
      summary: "Higher resolution means more pixels. Colour depth controls the number of colours available.",
      markPoints: ["larger", "colours can be represented"]
    }
  },
  {
    id: "dr-5",
    topic: "Data Representation",
    aliases: ["data rep", "ascii", "unicode", "text"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 comparison",
    type: "multi",
    prompt: "Select all valid reasons why Unicode is used instead of ASCII in many modern systems.",
    options: [
      "It can represent a much wider range of characters.",
      "It always uses less storage than ASCII.",
      "It supports many languages and symbols.",
      "It removes the need for text encoding."
    ],
    correctAnswer: [0, 2],
    answerGuide: {
      summary: "Unicode supports far more characters and symbols than ASCII.",
      markPoints: ["Correct selections: 1 and 3", "Unicode can represent many more characters", "Useful for multiple languages and symbols"]
    }
  },
  {
    id: "dr-6",
    topic: "Data Representation",
    aliases: ["binary", "binary addition", "overflow", "data rep"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 1 binary skills",
    type: "short",
    prompt: "Add the 4-bit binary numbers 1011 and 0110. State the result and explain whether overflow occurs.",
    answerGuide: {
      summary: "1011 + 0110 = 10001. Overflow occurs in 4-bit storage because the answer needs 5 bits.",
      markPoints: ["10001", "4-bit registers can only store 4 bits", "The answer requires 5 bits", "Therefore overflow occurs"]
    }
  },
  {
    id: "dr-7",
    topic: "Data Representation",
    aliases: ["hex", "hexadecimal", "data rep", "conversion", "binary"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 conversion question",
    type: "short",
    prompt: "Convert the hexadecimal value 3F into binary. Give your answer as an 8-bit number.",
    answerGuide: {
      summary: "3F in hexadecimal is 00111111 in binary.",
      markPoints: ["3 = 0011", "F = 1111", "Answer: 00111111"]
    }
  },
  {
    id: "dr-8",
    topic: "Data Representation",
    aliases: ["hex", "hexadecimal", "data rep", "denary"],
    difficulty: "foundation",
    marks: 2,
    sourceStyle: "Paper 1 conversion question",
    type: "short",
    prompt: "Convert the hexadecimal value A7 into denary.",
    answerGuide: {
      summary: "A7 hexadecimal equals 167 denary.",
      markPoints: ["A = 10 so (10 x 16) + 7", "Answer: 167"]
    }
  },
  {
    id: "dr-9",
    topic: "Data Representation",
    aliases: ["hex", "hexadecimal", "data rep", "memory"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 explanation",
    type: "short",
    prompt: "State two reasons why programmers and technicians often use hexadecimal when reading machine-level data.",
    answerGuide: {
      summary: "Hexadecimal is shorter than binary and still converts neatly to groups of four bits.",
      markPoints: ["Shorter / less error-prone than binary", "Easier for humans to read", "Direct conversion to and from binary", "Useful for addresses / machine code / colour values"]
    }
  },
  {
    id: "dr-10",
    topic: "Data Representation",
    aliases: ["hex", "hexadecimal", "binary", "data rep"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 select all",
    type: "multi",
    prompt: "Tick the statements that are correct about hexadecimal.",
    options: [
      "One hexadecimal digit can represent 4 bits.",
      "Hexadecimal uses the symbols 0 to 9 and A to F.",
      "Every denary value can only be written in hexadecimal using two digits.",
      "Hexadecimal is a base-16 number system."
    ],
    correctAnswer: [0, 1, 3],
    answerGuide: {
      summary: "Hexadecimal is base 16 and maps 1 digit to 4 bits using 0-9 and A-F.",
      markPoints: ["Correct selections: 1, 2 and 4"]
    }
  },
  {
    id: "dr-11",
    topic: "Data Representation",
    aliases: ["hex", "hexadecimal", "data rep", "conversion"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 2 applied conversion",
    type: "short",
    prompt: "A colour value in an image is stored as the hexadecimal number 7C. Convert this value to denary and explain one reason why colour values are often shown in hexadecimal.",
    answerGuide: {
      summary: "7C hexadecimal equals 124 denary. Hexadecimal is compact and easier to read than long binary values.",
      markPoints: ["7C = (7 x 16) + 12", "Answer: 124", "Hex is shorter than binary", "Still converts directly to binary"]
    }
  },
  {
    id: "dr-12",
    topic: "Data Representation",
    aliases: ["binary", "data rep", "conversion", "denary"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 conversion question",
    type: "short",
    prompt: "Convert the denary number 156 into 8-bit binary.",
    answerGuide: {
      summary: "156 denary is 10011100 in binary.",
      markPoints: ["128 + 16 + 8 + 4", "Correct bits selected", "Answer: 10011100"]
    }
  },
  {
    id: "dr-13",
    topic: "Data Representation",
    aliases: ["binary", "data rep", "units", "bytes", "kilobytes"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 knowledge question",
    type: "dropdown",
    prompt: "Complete the statements about binary units.",
    dropdowns: [
      { label: "8 bits are equal to one", options: ["byte", "nibble", "kilobyte"], correct: "byte" },
      { label: "A nibble is made up of", options: ["2 bits", "4 bits", "16 bits"], correct: "4 bits" }
    ],
    answerGuide: {
      summary: "A byte is 8 bits and a nibble is 4 bits.",
      markPoints: ["byte", "4 bits"]
    }
  },
  {
    id: "dr-14",
    topic: "Data Representation",
    aliases: ["binary", "data rep", "shifts", "multiply", "divide"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 2 binary manipulation",
    type: "short",
    prompt: "Explain the effect of shifting the binary number 00101100 one place to the left.",
    answerGuide: {
      summary: "A left shift moves each bit left, adds 0 on the right, and usually multiplies the value by 2 if no overflow occurs.",
      markPoints: ["Bits move one place to the left", "0 is added on the right", "Value becomes 01011000", "The denary value is doubled if no important bit is lost"]
    }
  },
  {
    id: "dr-15",
    topic: "Data Representation",
    aliases: ["image", "bitmap", "hex", "colour depth", "data rep"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 explanation",
    type: "short",
    prompt: "Explain why increasing colour depth can improve image quality.",
    answerGuide: {
      summary: "Higher colour depth allows more colours to be stored, so the image can show smoother shading and more detail.",
      markPoints: ["More bits are used for each pixel", "More colours can be represented", "This gives more accurate shades/tones", "Image quality can improve"]
    }
  },
  {
    id: "lg-1",
    topic: "Logic Gates",
    aliases: ["logic", "logic gates", "and", "or", "not", "nand", "nor"],
    difficulty: "foundation",
    marks: 2,
    sourceStyle: "Paper 1 truth table",
    type: "mcq",
    prompt: "A logic gate outputs 1 only when both inputs are 1. Which gate is this?",
    options: ["OR", "AND", "NOT", "XOR"],
    correctAnswer: [1],
    answerGuide: {
      summary: "An AND gate only outputs 1 when both inputs are 1.",
      markPoints: ["Correct choice: AND"]
    }
  },
  {
    id: "lg-2",
    topic: "Logic Gates",
    aliases: ["logic", "truth table", "xor", "logic gates"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 2 reasoning",
    type: "short",
    prompt: "Explain how the output of an XOR gate differs from the output of an OR gate for the inputs 1 and 1.",
    answerGuide: {
      summary: "OR outputs 1 if at least one input is 1, so 1 and 1 gives 1. XOR outputs 1 only when the inputs are different, so 1 and 1 gives 0.",
      markPoints: ["OR with inputs 1 and 1 gives output 1", "XOR gives output 1 only if the inputs are different", "For 1 and 1 the inputs are the same", "So XOR outputs 0"]
    }
  },
  {
    id: "lg-3",
    topic: "Logic Gates",
    aliases: ["logic", "truth table", "not", "nand", "nor"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 select all",
    type: "multi",
    prompt: "Tick the statements that are correct.",
    options: [
      "A NOT gate has one input.",
      "A NAND gate is an AND gate followed by a NOT gate.",
      "An OR gate outputs 0 when one input is 1.",
      "A NOR gate can output 1 when both inputs are 0."
    ],
    correctAnswer: [0, 1, 3],
    answerGuide: {
      summary: "NOT uses one input. NAND = AND then NOT. NOR can output 1 only when both inputs are 0.",
      markPoints: ["Correct selections: 1, 2 and 4"]
    }
  },
  {
    id: "lg-4",
    topic: "Logic Gates",
    aliases: ["logic", "logic gates", "truth table", "gate diagram"],
    difficulty: "challenge",
    marks: 5,
    sourceStyle: "Paper 2 application",
    type: "dropdown",
    prompt: "A security system should only sound an alarm when the door sensor is 1 and the override switch is 0. Complete the statements.",
    dropdowns: [
      { label: "The override switch should first pass through a", options: ["NOT gate", "OR gate", "XOR gate"], correct: "NOT gate" },
      { label: "The final gate combining the door sensor and override output should be an", options: ["AND gate", "OR gate", "NOR gate"], correct: "AND gate" }
    ],
    answerGuide: {
      summary: "Invert the override value first, then use AND so the alarm sounds only in the required case.",
      markPoints: ["NOT gate", "AND gate"]
    }
  },
  {
    id: "lg-5",
    topic: "Logic Gates",
    aliases: ["logic", "gates", "truth table", "binary"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 short answer",
    type: "short",
    prompt: "State the output of a NOR gate when the inputs are 0 and 0. Give a reason for your answer.",
    answerGuide: {
      summary: "The output is 1 because OR would output 0, and NOR is the opposite of OR.",
      markPoints: ["Output is 1", "OR gives 0 for 0 and 0", "NOR is the negated OR output"]
    }
  },
  {
    id: "cpu-1",
    topic: "CPU and Fetch-Decode-Execute",
    aliases: ["cpu", "fde", "fetch decode execute", "processor", "registers"],
    difficulty: "core",
    marks: 5,
    sourceStyle: "Paper 1 sequence explanation",
    type: "short",
    prompt: "Describe the fetch-decode-execute cycle. Include the role of the program counter and the memory data register.",
    answerGuide: {
      summary: "The address of the next instruction is fetched using the program counter, the instruction is decoded, then executed. Registers help store the address and data during the cycle.",
      markPoints: ["Program counter stores the address of the next instruction", "Address is sent to memory", "Instruction/data is brought back and stored in a register such as MDR", "Instruction is decoded by the control unit", "Instruction is executed and program counter is updated"]
    }
  },
  {
    id: "cpu-2",
    topic: "CPU and Fetch-Decode-Execute",
    aliases: ["cpu", "registers", "alu", "control unit"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 matching",
    type: "dropdown",
    prompt: "Choose the correct component for each description.",
    dropdowns: [
      { label: "Performs arithmetic and logical operations", options: ["ALU", "Cache", "SSD"], correct: "ALU" },
      { label: "Controls timing and sends signals around the processor", options: ["Control unit", "Input device", "Optical drive"], correct: "Control unit" }
    ],
    answerGuide: {
      summary: "ALU handles calculations. The control unit manages control signals and timing.",
      markPoints: ["ALU", "Control unit"]
    }
  },
  {
    id: "cpu-3",
    topic: "CPU and Fetch-Decode-Execute",
    aliases: ["cpu", "cache", "processor speed", "cores"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 2 extended response",
    type: "short",
    prompt: "Explain why increasing cache memory can improve processor performance.",
    answerGuide: {
      summary: "Cache stores frequently used data and instructions closer to the CPU, reducing the need to access slower main memory.",
      markPoints: ["Cache is very fast memory close to the CPU", "Frequently used instructions/data can be stored there", "The CPU spends less time waiting for RAM access", "Overall performance can improve"]
    }
  },
  {
    id: "cpu-4",
    topic: "CPU and Fetch-Decode-Execute",
    aliases: ["cpu", "clock speed", "processor speed", "gigahertz"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 definition and effect",
    type: "short",
    prompt: "State what is meant by clock speed and explain how a higher clock speed can affect processor performance.",
    answerGuide: {
      summary: "Clock speed is the number of cycles per second. A higher speed can allow more instructions to be processed each second.",
      markPoints: ["Clock speed is measured in hertz / cycles per second", "More cycles can occur each second", "This can increase the rate of instruction processing"]
    }
  },
  {
    id: "cpu-5",
    topic: "CPU and Fetch-Decode-Execute",
    aliases: ["cpu", "cores", "multicore", "processor speed"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 2 performance reasoning",
    type: "mcq",
    prompt: "Why can a multicore processor improve the performance of a computer system?",
    options: [
      "Each core stores all files permanently.",
      "Different tasks or instruction streams can be processed at the same time.",
      "It removes the need for RAM.",
      "It always reduces power consumption to zero."
    ],
    correctAnswer: [1],
    answerGuide: {
      summary: "Multiple cores allow parallel processing of tasks or processes.",
      markPoints: ["Correct choice: different tasks can be processed simultaneously", "This can improve overall performance"]
    }
  },
  {
    id: "ms-1",
    topic: "Memory and Storage",
    aliases: ["memory", "storage", "ram", "rom", "ssd", "hard disk", "optical"],
    difficulty: "foundation",
    marks: 4,
    sourceStyle: "Paper 1 compare and contrast",
    type: "short",
    prompt: "Give one difference between RAM and ROM. Then state one use of ROM.",
    answerGuide: {
      summary: "RAM is volatile and can be changed. ROM is non-volatile and usually stores firmware or start-up instructions.",
      markPoints: ["RAM is volatile / ROM is non-volatile", "RAM can be changed easily / ROM is read-only or harder to alter", "ROM stores firmware / bootstrap instructions / BIOS"]
    }
  },
  {
    id: "ms-2",
    topic: "Memory and Storage",
    aliases: ["storage", "backup", "media", "ssd", "optical", "magnetic"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 multiple choice",
    type: "mcq",
    prompt: "Which storage medium is best for distributing a film to customers because it is cheap to mass-produce and difficult to accidentally overwrite?",
    options: ["RAM", "Optical disc", "Cache memory", "Register"],
    correctAnswer: [1],
    answerGuide: {
      summary: "Optical discs are suited to mass distribution and are read-only in many cases.",
      markPoints: ["Correct choice: optical disc"]
    }
  },
  {
    id: "ms-3",
    topic: "Memory and Storage",
    aliases: ["storage", "backup", "magnetic", "solid state", "media"],
    difficulty: "core",
    marks: 5,
    sourceStyle: "Paper 2 explanation",
    type: "multi",
    prompt: "Select the features that usually apply to solid-state storage.",
    options: ["No moving parts", "Faster access than magnetic hard disks", "Stores data using pits and lands", "More resistant to physical shock"],
    correctAnswer: [0, 1, 3],
    answerGuide: {
      summary: "Solid-state storage has no moving parts, is usually faster, and resists shock better than magnetic disks.",
      markPoints: ["Correct selections: 1, 2 and 4"]
    }
  },
  {
    id: "ms-4",
    topic: "Memory and Storage",
    aliases: ["storage", "backup", "cloud", "off-site"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 2 backup strategy",
    type: "short",
    prompt: "Explain why keeping an off-site backup is important for a school.",
    answerGuide: {
      summary: "If the main site is damaged or data is stolen, the off-site backup is still available for recovery.",
      markPoints: ["Backup is stored away from the main building", "Protects against fire, flood, theft, or major hardware failure", "Data can still be recovered", "Supports business continuity / school operations"]
    }
  },
  {
    id: "ms-5",
    topic: "Memory and Storage",
    aliases: ["storage", "media", "magnetic", "hard disk", "optical", "solid state"],
    difficulty: "foundation",
    marks: 4,
    sourceStyle: "Paper 1 comparison",
    type: "dropdown",
    prompt: "Complete the statements about storage media.",
    dropdowns: [
      { label: "A traditional hard disk stores data magnetically on", options: ["spinning platters", "laser lenses", "processor cores"], correct: "spinning platters" },
      { label: "An SSD is usually", options: ["slower than RAM but faster than a magnetic hard disk", "a type of optical media", "used only for output"], correct: "slower than RAM but faster than a magnetic hard disk" }
    ],
    answerGuide: {
      summary: "Magnetic hard disks use spinning platters. SSDs are solid-state and are usually faster than hard disks.",
      markPoints: ["spinning platters", "slower than RAM but faster than a magnetic hard disk"]
    }
  },
  {
    id: "ns-1",
    topic: "Networks and Internet",
    aliases: ["network", "internet", "lan", "wan", "router", "protocol", "browser"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 short answer",
    type: "short",
    prompt: "State what is meant by a LAN and give one advantage of using a LAN in a school.",
    answerGuide: {
      summary: "LAN means local area network. It connects devices over a small geographic area and allows resource sharing.",
      markPoints: ["Local Area Network", "Covers a small area such as one building or site", "Advantage such as sharing files, printers, internet connection, or central management"]
    }
  },
  {
    id: "ns-2",
    topic: "Networks and Internet",
    aliases: ["network", "protocol", "ip", "mac", "internet"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 compare",
    type: "short",
    prompt: "Explain the difference between an IP address and a MAC address.",
    answerGuide: {
      summary: "An IP address identifies a device on a network for communication and can change. A MAC address is a unique hardware address assigned to the network interface.",
      markPoints: ["IP is used for locating devices across networks", "IP can change depending on the network", "MAC is a unique hardware address", "MAC is assigned to the network interface card"]
    }
  },
  {
    id: "ns-3",
    topic: "Networks and Internet",
    aliases: ["network", "protocol", "http", "https", "security"],
    difficulty: "core",
    marks: 3,
    sourceStyle: "Paper 1 multiple choice",
    type: "mcq",
    prompt: "Why is HTTPS safer than HTTP for submitting a password on a website?",
    options: ["HTTPS automatically blocks all malware.", "HTTPS encrypts data sent between browser and server.", "HTTPS removes the need for strong passwords.", "HTTPS hides the website address."],
    correctAnswer: [1],
    answerGuide: {
      summary: "HTTPS uses encryption so intercepted data is much harder to read.",
      markPoints: ["Correct choice: encryption of data in transit"]
    }
  },
  {
    id: "ns-4",
    topic: "Networks and Internet",
    aliases: ["network", "router", "switch", "hardware"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 2 device roles",
    type: "dropdown",
    prompt: "Complete the statements using the correct networking device.",
    dropdowns: [
      { label: "Connects different networks together and forwards packets", options: ["Router", "Keyboard", "Microphone"], correct: "Router" },
      { label: "Usually connects devices within the same LAN", options: ["Switch", "Projector", "Scanner"], correct: "Switch" }
    ],
    answerGuide: {
      summary: "Routers connect networks. Switches connect devices on the same local network.",
      markPoints: ["Router", "Switch"]
    }
  },
  {
    id: "ns-5",
    topic: "Networks and Internet",
    aliases: ["network", "dns", "domain name system", "internet"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 1 internet services",
    type: "short",
    prompt: "State the purpose of the Domain Name System (DNS) when a user types a website address into a browser.",
    answerGuide: {
      summary: "DNS translates the human-readable domain name into an IP address so the browser can find the web server.",
      markPoints: ["Takes the domain name / URL", "Finds or translates it to an IP address", "The browser/device uses the IP address to locate the server", "This means users do not need to remember numerical IP addresses"]
    }
  },
  {
    id: "cy-1",
    topic: "Cyber Security",
    aliases: ["cyber", "security", "phishing", "malware", "firewall", "encryption"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 identification",
    type: "mcq",
    prompt: "A user receives an email asking them to click a link and enter their bank details. What type of attack is this?",
    options: ["Phishing", "Defragmentation", "Compression", "Validation"],
    correctAnswer: [0],
    answerGuide: {
      summary: "This is phishing because it tricks the user into revealing sensitive data.",
      markPoints: ["Correct choice: phishing"]
    }
  },
  {
    id: "cy-2",
    topic: "Cyber Security",
    aliases: ["cyber", "security", "firewall", "antivirus", "malware"],
    difficulty: "core",
    marks: 5,
    sourceStyle: "Paper 2 explanation",
    type: "short",
    prompt: "Explain how a firewall helps protect a computer network.",
    answerGuide: {
      summary: "A firewall monitors incoming and outgoing traffic and applies rules to allow or block connections.",
      markPoints: ["Checks data packets/traffic entering or leaving the network", "Applies security rules", "Blocks unauthorised access or suspicious traffic", "Can allow approved traffic through", "Helps reduce risk of attack"]
    }
  },
  {
    id: "cy-3",
    topic: "Cyber Security",
    aliases: ["cyber", "security", "password", "authentication"],
    difficulty: "foundation",
    marks: 4,
    sourceStyle: "Paper 1 select all",
    type: "multi",
    prompt: "Tick the methods that would improve account security.",
    options: ["Using a long password with mixed character types", "Sharing the password with a friend in case you forget it", "Turning on two-factor authentication", "Using the same password on every website"],
    correctAnswer: [0, 2],
    answerGuide: {
      summary: "Strong passwords and 2FA improve account security.",
      markPoints: ["Correct selections: 1 and 3"]
    }
  },
  {
    id: "cy-4",
    topic: "Cyber Security",
    aliases: ["cyber", "security", "encryption", "https", "data"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 1 short explanation",
    type: "short",
    prompt: "State what encryption does to data and explain why this is useful when sending private files across a network.",
    answerGuide: {
      summary: "Encryption converts readable data into coded form so only authorised users with the key can access it.",
      markPoints: ["Turns plaintext into coded/cipher text", "Unauthorised users cannot easily read it", "Useful if data is intercepted", "Helps keep private information confidential"]
    }
  },
  {
    id: "cy-5",
    topic: "Cyber Security",
    aliases: ["cyber", "security", "malware", "virus", "trojan", "worm"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 malware knowledge",
    type: "short",
    prompt: "Give one characteristic of a virus and one characteristic of a worm.",
    answerGuide: {
      summary: "A virus attaches to a host file or program. A worm is self-replicating and spreads independently across networks.",
      markPoints: ["Virus attaches to a file/program or needs a host", "Virus often activates when the host is run", "Worm can self-replicate", "Worm spreads through networks without attaching to a host file"]
    }
  },
  {
    id: "ap-1",
    topic: "Algorithms and Programming",
    aliases: ["algorithm", "programming", "trace table", "flowchart", "pseudocode", "validation"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 2 concept check",
    type: "mcq",
    prompt: "Which method checks that a field is not left empty?",
    options: ["Presence check", "Range check", "Type check", "Format check"],
    correctAnswer: [0],
    answerGuide: {
      summary: "A presence check ensures data has been entered.",
      markPoints: ["Correct choice: presence check"]
    }
  },
  {
    id: "ap-2",
    topic: "Algorithms and Programming",
    aliases: ["algorithm", "programming", "validation", "verification"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 compare",
    type: "short",
    prompt: "Explain the difference between validation and verification.",
    answerGuide: {
      summary: "Validation checks whether data is sensible or reasonable. Verification checks whether data has been copied or entered correctly.",
      markPoints: ["Validation checks data follows rules / is sensible", "Example such as range or format check", "Verification checks data matches the original", "Example such as double entry or visual check"]
    }
  },
  {
    id: "ap-3",
    topic: "Algorithms and Programming",
    aliases: ["algorithm", "programming", "sequence", "selection", "iteration"],
    difficulty: "core",
    marks: 5,
    sourceStyle: "Paper 2 structured response",
    type: "multi",
    prompt: "Select the statements that are true about the three basic programming constructs.",
    options: ["Sequence means instructions are executed in order.", "Selection means a decision is made.", "Iteration means instructions are repeated.", "Sequence means a condition must always be tested."],
    correctAnswer: [0, 1, 2],
    answerGuide: {
      summary: "Sequence = order, selection = decision, iteration = repetition.",
      markPoints: ["Correct selections: 1, 2 and 3"]
    }
  },
  {
    id: "ap-4",
    topic: "Algorithms and Programming",
    aliases: ["algorithm", "programming", "trace table", "variables"],
    difficulty: "challenge",
    marks: 5,
    sourceStyle: "Paper 2 pseudocode",
    type: "short",
    prompt: "A variable TOTAL starts at 0. A loop runs 4 times and each time the user enters a number which is added to TOTAL. State the value of TOTAL if the inputs are 3, 5, 2 and 6. Explain your working.",
    answerGuide: {
      summary: "TOTAL becomes 16 because the values are added: 3 + 5 + 2 + 6.",
      markPoints: ["Running total shown correctly", "Final answer 16", "Explanation that each input is added once in the loop"]
    }
  },
  {
    id: "ap-5",
    topic: "Algorithms and Programming",
    aliases: ["algorithm", "programming", "flowchart", "decision", "selection"],
    difficulty: "foundation",
    marks: 4,
    sourceStyle: "Paper 2 algorithm design",
    type: "short",
    prompt: "A program inputs a test score. If the score is 50 or more it outputs PASS, otherwise it outputs FAIL. Describe how selection is used in this algorithm.",
    answerGuide: {
      summary: "Selection checks the condition score >= 50 and follows one of two paths depending on whether it is true or false.",
      markPoints: ["A condition is tested", "The condition compares the score with 50", "If true, output PASS", "If false, output FAIL"]
    }
  },
  {
    id: "db-1",
    topic: "Databases",
    aliases: ["database", "field", "record", "table", "primary key", "query"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 definitions",
    type: "dropdown",
    prompt: "Choose the correct database term.",
    dropdowns: [
      { label: "A single item of data, such as Surname", options: ["Field", "Record", "File"], correct: "Field" },
      { label: "A collection of related fields for one person", options: ["Record", "Command", "Formula"], correct: "Record" }
    ],
    answerGuide: {
      summary: "A field is one item of data. A record is a full set of fields for one entity.",
      markPoints: ["Field", "Record"]
    }
  },
  {
    id: "db-2",
    topic: "Databases",
    aliases: ["database", "primary key", "query", "sorting"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 1 explanation",
    type: "short",
    prompt: "Explain why a primary key is needed in a database table.",
    answerGuide: {
      summary: "A primary key uniquely identifies each record and prevents duplicates or confusion between records.",
      markPoints: ["Uniquely identifies each record", "No two records should have the same primary key", "Helps with searching, sorting, and linking", "Prevents confusion/duplication"]
    }
  },
  {
    id: "db-3",
    topic: "Databases",
    aliases: ["database", "query", "search", "criteria"],
    difficulty: "challenge",
    marks: 4,
    sourceStyle: "Paper 2 application",
    type: "short",
    prompt: "A school database stores student surname, tutor group, and year level. Describe a query that would find all students in Year 10 from tutor group 10B.",
    answerGuide: {
      summary: "Use criteria on both fields, such as YearLevel = 10 AND TutorGroup = 10B.",
      markPoints: ["Reference to using a query/search", "Criterion for year level = 10", "Criterion for tutor group = 10B", "Use AND because both conditions must be true"]
    }
  },
  {
    id: "db-4",
    topic: "Databases",
    aliases: ["database", "sort", "search", "records"],
    difficulty: "foundation",
    marks: 3,
    sourceStyle: "Paper 1 database operations",
    type: "mcq",
    prompt: "What is the purpose of sorting records in a database?",
    options: [
      "To arrange records into a chosen order, such as alphabetical or numerical.",
      "To permanently delete duplicate records.",
      "To encrypt all stored data.",
      "To convert the table into an image."
    ],
    correctAnswer: [0],
    answerGuide: {
      summary: "Sorting arranges records into a selected order to make viewing or finding data easier.",
      markPoints: ["Correct choice: arrange records into a chosen order"]
    }
  },
  {
    id: "db-5",
    topic: "Databases",
    aliases: ["database", "data type", "field", "design"],
    difficulty: "core",
    marks: 4,
    sourceStyle: "Paper 2 table design",
    type: "short",
    prompt: "Explain why choosing an appropriate data type for each field is important when designing a database.",
    answerGuide: {
      summary: "Correct data types improve validation, storage efficiency, and accuracy of entered data.",
      markPoints: ["Ensures values are stored in a suitable form", "Supports appropriate validation", "Can save storage space / improve efficiency", "Reduces errors or invalid data entry"]
    }
  }
];

const TOPIC_OVERVIEW = [
  { name: "Data Representation", description: "Binary, hexadecimal, images, sound, text encodings" },
  { name: "Logic Gates", description: "Truth tables, gate selection, gate combinations" },
  { name: "CPU and Fetch-Decode-Execute", description: "Registers, ALU, control unit, cache" },
  { name: "Memory and Storage", description: "RAM, ROM, storage media, backup ideas" },
  { name: "Networks and Internet", description: "LAN/WAN, IP/MAC, protocols, hardware" },
  { name: "Cyber Security", description: "Phishing, encryption, firewalls, authentication" },
  { name: "Algorithms and Programming", description: "Validation, constructs, trace-style questions" },
  { name: "Databases", description: "Fields, records, primary keys, queries" }
];

const QUICK_SEARCHES = ["data rep", "binary", "logic gates", "cpu", "storage", "network", "phishing", "validation", "database"];
const SEARCH_GROUPS = [
  {
    family: "Data Representation",
    keywords: ["data rep", "binary", "denary", "hex", "hexadecimal", "bitmap", "image", "sound", "sampling", "unicode", "ascii", "overflow", "byte", "nibble"]
  },
  {
    family: "Logic Gates",
    keywords: ["logic", "logic gates", "and", "or", "not", "xor", "nand", "nor", "truth table"]
  },
  {
    family: "CPU and Fetch-Decode-Execute",
    keywords: ["cpu", "processor", "fde", "fetch decode execute", "register", "alu", "control unit", "cache", "clock speed", "core", "cores"]
  },
  {
    family: "Memory and Storage",
    keywords: ["memory", "storage", "ram", "rom", "ssd", "hard disk", "backup", "magnetic", "optical", "solid state"]
  },
  {
    family: "Networks and Internet",
    keywords: ["network", "internet", "lan", "wan", "router", "switch", "dns", "ip", "mac", "http", "https", "protocol"]
  },
  {
    family: "Cyber Security",
    keywords: ["cyber", "security", "phishing", "firewall", "encryption", "virus", "worm", "authentication", "password", "malware"]
  },
  {
    family: "Algorithms and Programming",
    keywords: ["algorithm", "programming", "validation", "verification", "trace", "flowchart", "pseudocode", "iteration", "selection", "sequence"]
  },
  {
    family: "Databases",
    keywords: ["database", "field", "record", "primary key", "query", "sort", "table", "criteria"]
  }
];

const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const difficultyFilter = document.querySelector("#difficulty-filter");
const questionCount = document.querySelector("#question-count");
const worksheetBody = document.querySelector("#worksheet-body");
const worksheetHeading = document.querySelector("#worksheet-heading");
const questionTotal = document.querySelector("#question-total");
const markTotal = document.querySelector("#mark-total");
const setTitle = document.querySelector("#set-title");
const setSummary = document.querySelector("#set-summary");
const topicList = document.querySelector("#topic-list");
const quickTags = document.querySelector("#quick-tags");
const emptyState = document.querySelector("#empty-state");
const questionTemplate = document.querySelector("#question-template");
const searchFamily = document.querySelector("#search-family");
const bankSize = document.querySelector("#bank-size");
const bankMatch = document.querySelector("#bank-match");
const progressLabel = document.querySelector("#progress-label");
const progressNote = document.querySelector("#progress-note");
const progressFill = document.querySelector("#progress-fill");
const questionNav = document.querySelector("#question-nav");

let currentQuestions = [];
let answersVisible = false;

function normalise(text) {
  return text.toLowerCase().trim();
}

function getSearchProfile(searchTerm) {
  const term = normalise(searchTerm);
  if (!term) {
    return { term, families: [], expandedKeywords: [] };
  }

  const matchingGroups = SEARCH_GROUPS.filter((group) =>
    group.keywords.some((keyword) => keyword.includes(term) || term.includes(keyword))
  );

  return {
    term,
    families: matchingGroups.map((group) => group.family),
    expandedKeywords: matchingGroups.flatMap((group) => group.keywords)
  };
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function buildQuickTags() {
  quickTags.innerHTML = "";
  QUICK_SEARCHES.forEach((topic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quick-tag";
    button.textContent = topic;
    button.addEventListener("click", () => {
      searchInput.value = topic;
      generateWorksheet();
    });
    quickTags.appendChild(button);
  });
}

function buildTopicList() {
  topicList.innerHTML = "";
  TOPIC_OVERVIEW.forEach((topic) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "topic-chip";
    button.innerHTML = `<strong>${topic.name}</strong><br>${topic.description}`;
    button.addEventListener("click", () => {
      searchInput.value = topic.name;
      generateWorksheet();
    });
    topicList.appendChild(button);
  });
}

function matchesSearch(question, searchTerm) {
  if (!searchTerm) {
    return true;
  }

  const profile = getSearchProfile(searchTerm);
  const termsToCheck = [profile.term, ...profile.expandedKeywords].filter(Boolean);
  const haystack = [question.topic, question.prompt, question.sourceStyle, ...(question.aliases || [])].join(" ").toLowerCase();
  const familyMatch = profile.families.includes(question.topic);

  return familyMatch || termsToCheck.some((term) => haystack.includes(term));
}

function filterQuestions() {
  const term = searchInput.value;
  const difficulty = difficultyFilter.value;

  return QUESTION_BANK.filter((question) => {
    const searchMatch = matchesSearch(question, term);
    const difficultyMatch = difficulty === "all" || question.difficulty === difficulty;
    return searchMatch && difficultyMatch;
  });
}

function updateSearchSupport(matchCount, searchTerm) {
  bankSize.textContent = `${QUESTION_BANK.length} questions available`;

  if (!searchTerm.trim()) {
    searchFamily.innerHTML = `Searches such as <strong>hex</strong>, <strong>binary</strong>, <strong>sound</strong>, or <strong>validation</strong> will pull from the wider matching topic family.`;
    bankMatch.textContent = "Search to see how many questions match your topic.";
    return;
  }

  const profile = getSearchProfile(searchTerm);
  if (profile.families.length) {
    searchFamily.innerHTML = `Your search <strong>${searchTerm}</strong> maps to <strong>${profile.families.join(", ")}</strong>, so students get a fuller set of genuinely related questions.`;
  } else {
    searchFamily.innerHTML = `Your search <strong>${searchTerm}</strong> is using direct keyword matching across prompts, styles, and topic aliases.`;
  }

  bankMatch.textContent = `${matchCount} question${matchCount === 1 ? "" : "s"} match this search before the worksheet is built.`;
}

function balanceQuestionSet(pool, requestedCount) {
  if (pool.length <= requestedCount) {
    return shuffle(pool);
  }

  const byTopic = new Map();
  pool.forEach((question) => {
    const existing = byTopic.get(question.topic) || [];
    existing.push(question);
    byTopic.set(question.topic, existing);
  });

  const balanced = [];
  const topicBuckets = shuffle([...byTopic.values()].map((bucket) => shuffle(bucket)));

  while (balanced.length < requestedCount) {
    let added = false;
    for (const bucket of topicBuckets) {
      if (bucket.length && balanced.length < requestedCount) {
        balanced.push(bucket.pop());
        added = true;
      }
    }
    if (!added) {
      break;
    }
  }

  return shuffle(balanced).slice(0, requestedCount);
}

function createBadge(text) {
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = text;
  return badge;
}

function buildQuestionNav(questions) {
  questionNav.innerHTML = "";
  questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "question-nav__button";
    button.textContent = `Q${index + 1}`;
    button.dataset.target = question.id;
    button.addEventListener("click", () => {
      document.querySelector(`[data-question-id="${question.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    questionNav.appendChild(button);
  });
}

function isQuestionAnswered(question, card) {
  if (!card) {
    return false;
  }

  if (question.type === "short") {
    return Boolean(card.querySelector("textarea")?.value.trim());
  }

  if (question.type === "mcq" || question.type === "multi") {
    return card.querySelectorAll("input:checked").length > 0;
  }

  if (question.type === "dropdown") {
    return [...card.querySelectorAll("select")].every((select) => Boolean(select.value));
  }

  return false;
}

function updateProgress() {
  const answered = currentQuestions.filter((question) => {
    const card = document.querySelector(`[data-question-id="${question.id}"]`);
    return isQuestionAnswered(question, card);
  }).length;

  const total = currentQuestions.length;
  const percent = total ? (answered / total) * 100 : 0;
  progressLabel.textContent = `${answered} of ${total} answered`;
  progressNote.textContent = total ? "Progress updates live as students type or select answers." : "Answer boxes, tick boxes, and dropdowns update this automatically.";
  progressFill.style.width = `${percent}%`;

  currentQuestions.forEach((question, index) => {
    const button = questionNav.children[index];
    const card = document.querySelector(`[data-question-id="${question.id}"]`);
    if (button) {
      button.classList.toggle("question-nav__button--done", isQuestionAnswered(question, card));
    }
  });
}

function renderResponseArea(question) {
  const wrapper = document.createElement("div");

  if (question.type === "short") {
    wrapper.className = `response-control ${question.marks <= 3 ? "response-control--short" : ""}`.trim();
    const textarea = document.createElement("textarea");
    textarea.placeholder = "Write your answer here...";
    wrapper.appendChild(textarea);
    return wrapper;
  }

  if (question.type === "mcq" || question.type === "multi") {
    wrapper.className = question.type === "mcq" ? "question-options" : "tick-grid";
    const inputType = question.type === "mcq" ? "radio" : "checkbox";
    question.options.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = question.type === "mcq" ? "option-card" : "tick-option";
      label.innerHTML = `<input type="${inputType}" name="${question.id}" value="${index}"><span>${option}</span>`;
      wrapper.appendChild(label);
    });
    return wrapper;
  }

  if (question.type === "dropdown") {
    wrapper.className = "response-control";
    question.dropdowns.forEach((dropdown) => {
      const field = document.createElement("label");
      field.className = "field";
      const select = document.createElement("select");
      select.innerHTML = `<option value="">Choose an answer</option>${dropdown.options.map((option) => `<option value="${option}">${option}</option>`).join("")}`;
      field.innerHTML = `<span>${dropdown.label}</span>`;
      field.appendChild(select);
      wrapper.appendChild(field);
    });
    return wrapper;
  }

  return wrapper;
}

function renderMarkScheme(question, card) {
  const markScheme = card.querySelector(".mark-scheme");
  const content = card.querySelector(".mark-scheme__content");
  content.innerHTML = "";

  const summary = document.createElement("p");
  summary.textContent = question.answerGuide.summary;
  content.appendChild(summary);

  if (question.answerGuide.markPoints?.length) {
    const list = document.createElement("ul");
    list.className = "mark-points";
    question.answerGuide.markPoints.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      list.appendChild(item);
    });
    content.appendChild(list);
  }

  markScheme.hidden = !answersVisible;
}

function renderQuestions(questions, label) {
  currentQuestions = questions;
  worksheetBody.innerHTML = "";
  buildQuestionNav(questions);

  if (!questions.length) {
    emptyState.hidden = false;
    worksheetHeading.textContent = "No matching questions found";
    questionTotal.textContent = "0 questions";
    markTotal.textContent = "0 marks";
    setTitle.textContent = "No results yet";
    setSummary.textContent = "Try a broader search term such as binary, CPU, network, or validation.";
    updateProgress();
    return;
  }

  emptyState.hidden = true;
  const totalMarks = questions.reduce((sum, question) => sum + question.marks, 0);
  worksheetHeading.textContent = `${label} practice set`;
  questionTotal.textContent = `${questions.length} question${questions.length === 1 ? "" : "s"}`;
  markTotal.textContent = `${totalMarks} marks`;
  setTitle.textContent = `${label} worksheet ready`;
  setSummary.textContent = "A balanced practice set has been generated with interactive response areas, sample answers, and teacher export tools.";

  questions.forEach((question, index) => {
    const card = questionTemplate.content.firstElementChild.cloneNode(true);
    card.dataset.questionId = question.id;
    card.id = `question-${index + 1}`;
    card.querySelector(".question-meta").textContent = `Question ${index + 1}`;
    card.querySelector(".question-title").textContent = question.prompt;

    const badges = card.querySelector(".question-badges");
    badges.appendChild(createBadge(question.topic));
    badges.appendChild(createBadge(`${question.marks} marks`));
    badges.appendChild(createBadge(question.difficulty));

    const body = card.querySelector(".question-body");
    const styleNote = document.createElement("div");
    styleNote.className = "prompt-block";
    styleNote.innerHTML = `<strong>Style:</strong> ${question.sourceStyle}`;
    body.appendChild(styleNote);
    body.appendChild(renderResponseArea(question));

    card.addEventListener("input", updateProgress);
    card.addEventListener("change", updateProgress);

    renderMarkScheme(question, card);
    worksheetBody.appendChild(card);
  });

  updateProgress();
}

function collectResponses() {
  return currentQuestions.map((question) => {
    const card = document.querySelector(`[data-question-id="${question.id}"]`);
    if (!card) {
      return { questionId: question.id, response: "" };
    }

    if (question.type === "short") {
      return {
        questionId: question.id,
        response: card.querySelector("textarea")?.value.trim() || ""
      };
    }

    if (question.type === "mcq" || question.type === "multi") {
      const selected = [...card.querySelectorAll("input:checked")]
        .map((input) => question.options[Number(input.value)]);
      return {
        questionId: question.id,
        response: selected.join("; ")
      };
    }

    if (question.type === "dropdown") {
      const selected = [...card.querySelectorAll("select")]
        .map((select, index) => `${question.dropdowns[index].label}: ${select.value || "[no answer]"}`);
      return {
        questionId: question.id,
        response: selected.join(" | ")
      };
    }

    return { questionId: question.id, response: "" };
  });
}

function generateWorksheet() {
  const pool = filterQuestions();
  const count = Number(questionCount.value);
  const searchLabel = searchInput.value.trim() || "Mixed-topic";
  updateSearchSupport(pool.length, searchLabel);
  const selection = balanceQuestionSet(pool, count);
  renderQuestions(selection, searchLabel);
}

function revealAnswers(visible) {
  answersVisible = visible;
  document.querySelectorAll(".mark-scheme").forEach((section) => {
    section.hidden = !visible;
  });
}

function exportToWord() {
  if (!currentQuestions.length) {
    window.alert("Generate a worksheet first so there is something to export.");
    return;
  }

  const title = setTitle.textContent;
  const responses = collectResponses();
  const html = `
    <html>
      <head>
        <meta charset="utf-8">
        <title>${title}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; color: #1d2430; }
          h1 { color: #102542; }
          .question { margin-bottom: 24px; border: 1px solid #d6dce6; padding: 16px; border-radius: 12px; }
          .meta { color: #b5122b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; }
          .answer { margin-top: 12px; background: #f6f8fc; padding: 12px; }
          ul { margin-top: 8px; }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <p>Creator - G Wheeler 2026</p>
        ${currentQuestions.map((question, index) => `
          <div class="question">
            <div class="meta">Question ${index + 1} | ${question.topic} | ${question.marks} marks</div>
            <h2>${question.prompt}</h2>
            <p><strong>Style:</strong> ${question.sourceStyle}</p>
            <p><strong>Student response:</strong> ${responses[index].response || "[no response entered]"}</p>
            <div class="answer">
              <p><strong>Sample answer:</strong> ${question.answerGuide.summary}</p>
              <ul>${question.answerGuide.markPoints.map((point) => `<li>${point}</li>`).join("")}</ul>
            </div>
          </div>
        `).join("")}
      </body>
    </html>
  `;

  const blob = new Blob([html], { type: "application/msword" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = `${title.replace(/\s+/g, "-").toLowerCase()}.doc`;
  link.click();
  URL.revokeObjectURL(url);
}

function printWorksheet() {
  if (!currentQuestions.length) {
    window.alert("Generate a worksheet first so there is something to print.");
    return;
  }
  window.print();
}

function resetWorkspace() {
  searchForm.reset();
  worksheetBody.innerHTML = "";
  questionNav.innerHTML = "";
  currentQuestions = [];
  answersVisible = false;
  emptyState.hidden = false;
  worksheetHeading.textContent = "No questions generated yet";
  questionTotal.textContent = "0 questions";
  markTotal.textContent = "0 marks";
  setTitle.textContent = "Ready for your first search";
  setSummary.textContent = "Search a topic to create a balanced worksheet with a mark total, answer spaces, and sample responses.";
  updateSearchSupport(QUESTION_BANK.length, "");
  updateProgress();
}

document.querySelector("#generate-random").addEventListener("click", () => {
  const topics = shuffle(TOPIC_OVERVIEW);
  searchInput.value = topics[0].name;
  difficultyFilter.value = "all";
  questionCount.value = "5";
  generateWorksheet();
});

document.querySelector("#clear-work").addEventListener("click", resetWorkspace);
document.querySelector("#reveal-answers").addEventListener("click", () => revealAnswers(true));
document.querySelector("#hide-answers").addEventListener("click", () => revealAnswers(false));
document.querySelector("#export-word").addEventListener("click", exportToWord);
document.querySelector("#print-pdf").addEventListener("click", printWorksheet);
searchInput.addEventListener("input", () => {
  const pool = filterQuestions();
  updateSearchSupport(pool.length, searchInput.value.trim());
});
difficultyFilter.addEventListener("change", () => {
  const pool = filterQuestions();
  updateSearchSupport(pool.length, searchInput.value.trim());
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  generateWorksheet();
});

buildQuickTags();
buildTopicList();
updateSearchSupport(QUESTION_BANK.length, "");
updateProgress();
