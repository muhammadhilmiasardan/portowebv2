import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../styles/Home.module.css';
import MagicCard from './MagicCard';
import ProjectModal from './ProjectModal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const ProjectsSection = () => {
    const sectionRef = useRef(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [[activeCategory, direction], setCategory] = useState(['Web & UI/UX', 0]);

    const categories = ['Web & UI/UX', 'System Analysis', 'Graphic Design'];

    const handleCategoryChange = (newCategory) => {
        const currentIndex = categories.indexOf(activeCategory);
        const nextIndex = categories.indexOf(newCategory);
        const newDirection = nextIndex > currentIndex ? 1 : -1;
        setCategory([newCategory, newDirection]);
    };

    const handleCardClick = (project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const projects = [
        {
            name: "DashAlert",
            category: "Web & UI/UX",
            company: "PUSDATIN (Pusat Data dan Teknologi Informasi) PUPR Intern Project",
            date: "Mar 2026",
            desc: "An employee management platform for HR Division of the Ministry of PUPR to automate monitoring.",
            image: "/assets/Dashalertpreview.png",
            roles: ["UI/UX Designer", "FrontEnd Dev"],
            tech: ["Figma", "Tailwind", "Vite", "Blade"],
            overview: "DashAlert is an Employee Compliance & Notification Dashboard designed for the HR Division of the Ministry of PUPR to automate monitoring for critical career milestones and eliminate administrative oversight.",
            roleDetails: "Role: <strong>UI/UX Designer & Frontend Developer</strong><br/><br/>Key Responsibilities:<ul><li>Translate complex bureaucratic workflows into intuitive, user-centric dashboards using Figma (Prototyping & Wireframing).</li><li>Construct high-performance, responsive interfaces using Tailwind CSS and Vite for instantaneous rendering.</li><li>Integrate the frontend UI with Laravel backend modules to ensure real-time data synchronization and notification accuracy.</li></ul>",
            docScale: "Executed over a rigorous 5-month hybrid internship at PUSDATIN (Ministry of PUPR), this project involved modernizing the digital infrastructure for a massive workforce ecosystem.",
            problem: "In previous years, employee monitoring at the Ministry was a standard manual and reactive operation with low efficiency. When I joined the team, I identified a core issue: Administrative Oversight. HR staff were overwhelmed, struggling to track thousands of concurrent deadlines for Rank Promotions and Salary Increments, which led to frequent errors and stalled career progression.<br/><br/>However, implementing this solution created a challenge: The Information Overload Dilemma. We needed to map six complex 'Failure Modules' (Rank, Salary, Competency, etc.) into a single screen. We risked having a cluttered, unintuitive interface that non-tech-savvy HR staff would reject, ultimately defeating the purpose of automation.",
            solutionHighlight: "Modular Dashboard Architecture & Reactive Frontend Ecosystem",
            solutions: [
                "<strong>We adopted a Modular Dashboard Architecture.</strong> I designed a clean, card-based UI in Figma that strictly separates alerts by category (Rank vs. Salary), drastically reducing cognitive load and making complex data instantly digestible for non-technical users.",
                "<strong>I engineered a Reactive Frontend Engine.</strong> By leveraging Tailwind CSS and Vite, I built a high-speed notification system that loads alerts instantly without heavy page refreshes, integrated seamlessly with the Laravel backend for real-time precision.",
                "<strong>We prioritized Hybrid-Ready Accessibility.</strong> I optimized the platform for various viewports, ensuring HR staff can monitor compliance effectively and maintain productivity whether they are working from the office or remotely."
            ],
            impact: "This strategic overhaul is projected to drive a massive shift in operational efficiency, achieving a >90% Document Compliance Rate across the division. Beyond the metrics, we successfully transformed the core HR workflow from laborious 'Manual Checking' to sleek 'Automated Supervision,' ensuring rock-solid system stability and zero missed deadlines for civil servant career progression."
        },
        {
            name: "Star Cashier",
            category: "Web & UI/UX",
            company: "Retail and Groceries Freelance Final Project Web Development",
            date: "Dec 2025",
            desc: "A Retail Management & POS Digitalization platform for Wholesale & Retail Business Owners (MSMEs).",
            image: "/assets/starkasirpreview.png",
            roles: ["BackEnd Dev"],
            tech: ["Laravel", "JavaScript", "MySQL"],
            overview: "Star Cashier is a Retail Management & Point of Sale Digitalization platform designed for Wholesale & Retail Business Owners (MSMEs) to transform manual cash registers into a data-driven system with automated inventory tracking and complex pricing logic.",
            roleDetails: "Role: <strong>Backend Developer</strong><br/><br/>Key Responsibilities:<ul><li>Design normalized MySQL schemas to handle complex relationships between products, member tiers, and transaction history.</li><li>Develop the 'Dynamic Pricing Engine' using Laravel 10 to calculate costs based on quantity breaks and membership levels automatically.</li><li>Implement Role-Based Access Control (RBAC) to secure Admin vs. Cashier dashboards and manage data flow via Eloquent ORM.</li></ul>",
            docScale: "Executed over a focused 5-month timeline as a client-based Final Project, this initiative was delivered by a specialized team of 4 developers to modernize a real-world retail operation.",
            problem: "In previous years, the client's operation was a standard manual bookkeeping system relying heavily on memory for pricing. When I joined the team, I identified a core issue: Operational Fragility. Human errors were rampant due to complex pricing models, leading to slow transaction speeds and frequent stock discrepancies that drained revenue.<br/><br/>However, implementing this solution created a challenge: The 'Multi-Tier' Logic Nightmare. The client required a pricing system where Product A has a different price depending on User Level (Gold/Silver) AND Quantity Purchased (Wholesale/Retail). Hardcoding this logic or using simple conditionals risked creating massive calculation errors and system lag during peak transaction hours.",
            solutionHighlight: "Dynamic Pricing Engine & Scalable Database Architecture",
            solutions: [
                "<strong>I engineered a Scalable Database Design.</strong> I moved away from rigid structures and created a flexible MySQL schema that treats 'Prices' as separate entities linked to 'Member Tiers' and 'Quantity Ranges,' allowing the admin to adjust pricing rules dynamically without touching a single line of code.",
                "<strong>I developed an Automated Pricing Service.</strong> Using Laravel 10, I built a dedicated Service Class that intercepts the 'Add to Cart' action. It instantly analyzes the customer's tier and quantity, fetching the correct price in milliseconds using optimized Eloquent queries.",
                "<strong>I implemented an Audit Trail System.</strong> To solve the 'missing stock' issue, I built a strict 'Stock Adjustment' feature complete with timestamps and user logs, ensuring every item added or removed is fully accountable."
            ],
            impact: "The deployment of this system slashed transaction processing time by 50%, effectively shifting the business from manual calculation to high-speed auto-calculation. Crucially, we successfully eliminated pricing errors entirely, allowing the client to serve tiered customers instantly while the new 'Stock History' feature provided 100% transparency on inventory movement."
        },
        {
            name: "SepatuStore",
            category: "Web & UI/UX",
            company: "Final Project Software Engineering",
            date: "Jun 2025",
            desc: "An Online Retail Platform & Inventory System with a seamless and responsive shopping experience.",
            image: "/assets/sepatustorepreview.png",
            roles: ["FrontEnd Dev"],
            tech: ["Tailwind", "Vite", "Blade"],
            overview: "SepatuStore is an Online Retail Platform & Inventory System designed for General Consumers and Store Administrators to provide a seamless, secure, and responsive online shopping experience.",
            roleDetails: "Role: <strong>Frontend Developer</strong><br/><br/>Key Responsibilities:<ul><li>Translate wireframes into functional, high-fidelity code using Laravel Blade templates and Bootstrap.</li><li>Ensure the shopping cart and checkout flows operate flawlessly across mobile and desktop interfaces through rigorous responsive design.</li><li>Develop the frontend logic for dynamic 'Search & Filter' mechanisms (Category, Price, Brand) using JavaScript.</li></ul>",
            docScale: "Executed over a semester-long timeline as a Final Project, this initiative was driven by a collaborative team of 4 to simulate a full-scale digital retail environment.",
            problem: "In many academic e-commerce initiatives, the focus is often heavily skewed toward backend logic, leaving the frontend feeling generic and unresponsive. When I joined the team, I identified a core issue: User Friction. The standard user journey was confusing; customers would get lost trying to filter products or view their cart, resulting in a disjointed experience.<br/><br/>However, implementing this solution created a challenge: The Information Density Dilemma. With a large catalog of shoes involving images, prices, sizes, and specs, the UI risked becoming cluttered and overwhelming. We risked falling into the 'Bootstrap Trap'—creating a site that functioned technically but looked indistinguishable from a generic template, lacking any unique brand identity.",
            solutionHighlight: "Visual Hierarchy Strategy & Dynamic Blade Architecture",
            solutions: [
                "<strong>I implemented a strict Visual Hierarchy Strategy.</strong> I customized standard Bootstrap components by overriding CSS variables to forge a distinct brand identity, prioritizing 'Product Cards' with clear typography and whitespace to drastically reduce visual noise.",
                "<strong>I architected Dynamic Blade Components.</strong> Instead of redundant coding, I built reusable Laravel Blade components for product listings and modals, ensuring absolute UI consistency across the Login, Catalog, and Checkout ecosystems.",
                "<strong>I engineered a Mobile-First Checkout Flow.</strong> Realizing that modern users primarily browse via mobile, I redesigned the 'Cart & Checkout' tables to be fully responsive with collapsible views, preventing layout breakage on smaller screens."
            ],
            impact: "This frontend overhaul achieved 100% UI Responsiveness across all tested devices (Mobile, Tablet, Desktop) during the final stress test. Furthermore, we delivered a 'Market-Ready' interface that was lauded by evaluators for its intuitive navigation and professional aesthetic, clearly distinguishing the platform from standard academic prototypes."
        },
        {
            name: "Travelin",
            category: "Web & UI/UX",
            company: "Final Project Entrepreneurship",
            date: "May 2025",
            desc: "A Trust-Based Accommodation Platform for Gen Z Travelers to solve the 'trust deficit'.",
            image: "/assets/Travelinpreview.png",
            roles: ["UI/UX Designer", "System Analyst"],
            tech: ["Figma", "Draw.io", "DBeaver", "Notion", "GitHub"],
            overview: "Travelin is a Trust-Based Accommodation Platform designed for Gen Z Travelers and Budget-Conscious Families to solve the 'trust deficit' in travel booking through verified listings and secure escrow payments.",
            roleDetails: "Role: <strong>UI/UX Designer & System Analyst</strong><br/><br/>Key Responsibilities:<ul><li>Architect the logical backbone (DFD, Flowchart, ERD) to support complex features like 'Escrow Payment' and 'Double-Verification' protocols.</li><li>Translate business requirements into Low-Fidelity wireframes and High-Fidelity interactive prototypes using Figma.</li><li>Craft a 'Preference-Based Search' interface that filters accommodation by 'Vibe' and strict budget constraints.</li></ul>",
            docScale: "Developed over a semester-long Entrepreneurship Course, this project focused on the rigorous Conceptual & Prototyping Phase within a lean team of 2 to validate a high-potential startup model.",
            problem: "In the current market, giants like Traveloka or Agoda focus heavily on quantity over quality transparency. When I analyzed the landscape, I identified a core issue: The 'Trust Deficit.' Users were constantly facing 'Catfishing' scenarios where photos didn't match reality, leading to a pervasive fear of scams when booking affordable, non-hotel accommodations.<br/><br/>However, designing this solution created a challenge: The 'Trust vs. Friction' Paradox. As a System Analyst, I needed a rigorous security flow involving AI verification and manual checks. We risked creating a user experience so strict and tedious that it would annoy users, effectively killing conversion rates before they even started.",
            solutionHighlight: "Verified Visual Language & Escrow Logic Architecture",
            solutions: [
                "<strong>We established a 'Verified' Visual Language.</strong> I designed a UI that prioritizes 'Trust Signals' over mere aesthetics. Instead of just prices, the interface highlights 'Verified Badges' and 'Escrow Protection Status' prominently, giving users immediate peace of mind without requiring extra clicks.",
                "<strong>I engineered the Escrow Logic Flow.</strong> Acting as the System Analyst, I mapped a detailed Data Flow Diagram (DFD) where funds are held in a temporary system and only released to the host after the guest successfully checks in, strictly eliminating the risk of fraud.",
                "<strong>We introduced a Personalized 'Vibe' Search.</strong> Unlike competitors who filter strictly by price, I designed a search algorithm concept that filters by 'Experience' (e.g., WFH-friendly, Instagrammable, Quiet), directly targeting the specific psychographics of our Gen Z early adopters."
            ],
            impact: "We successfully completed 100% of the Product Blueprint, spanning from complex System Analysis (ERD/DFD) to a High-Fidelity Interactive Prototype. This comprehensive groundwork validated a sustainable Business Model (10% Commission) and resulted in a Pitch-Ready MVP that directly addresses the market gap for safe, transparent, and personalized travel booking."
        },
        {
            name: "Konshare",
            category: "Web & UI/UX",
            company: "Final Project Information Systems Analysis",
            date: "Dec 2024",
            desc: "An Enterprise Ticketing System Blueprint for High-Traffic Event Organizers.",
            image: "/assets/konsharepreview.png",
            roles: ["UI/UX Designer", "System Analyst"],
            tech: ["Figma", "Draw.io", "DBeaver", "Notion", "GitHub"],
            overview: "Konshare is an Enterprise Ticketing System Blueprint designed for High-Traffic Event Organizers to architect a fail-proof transaction logic that handles 'War Ticket' scenarios without system crashes or double-bookings.",
            roleDetails: "Role: <strong>UI/UX Designer & System Analyst</strong><br/><br/>Key Responsibilities:<ul><li>Analyze and visualize critical booking workflows using Flowcharts to identify process bottlenecks.</li><li>Design normalized Entity Relationship Diagrams (ERD) to guarantee database integrity and efficiency.</li><li>Map comprehensive system scope via Context Diagrams and Data Flow Diagrams (DFD) to trace input/output logic between users and payment gateways.</li></ul>",
            docScale: "Executed over a rigorous 1-semester Information Systems Analysis Course, this project focused on the high-stakes Conceptual Design Phase within a lean team of 2 to validate complex transaction logic.",
            problem: "In previous years, many existing ticketing platforms suffered from 'Race Conditions' during high-traffic events like concerts. The core issue wasn't just server capacity, but poor business logic—systems allowed two users to book the same seat simultaneously, causing transaction failures and immense user frustration.<br/><br/>However, designing this solution created a challenge: The 'Concurrency' Nightmare. We had to design a logic flow capable of handling thousands of requests per second. The critical risk was finding a way to 'lock' a seat instantly upon selection without crashing the database under the weight of excessive simultaneous queries.",
            solutionHighlight: "Concurrency Logic & Normalized Data Architecture",
            solutions: [
                "<strong>I introduced the 'Temporary Lock' Mechanism.</strong> In the Flowchart and DFD, I engineered a 'Reservation State' process where selecting a seat triggers a strict 10-minute lock. If payment is not received within this window, the seat is automatically released, effectively neutralizing the double-booking issue.",
                "<strong>I designed a Normalized ERD Structure.</strong> I created a relational database model that intentionally decouples 'Seat Inventory' from 'Transaction History.' This ensures that reading seat availability remains lightning-fast for users, while writing transaction data happens securely in the background.",
                "<strong>We utilized the Waterfall Methodology.</strong> I argued for a rigid development plan for the system design document, asserting that for financial and transaction-heavy systems, requirements must be fixed and immutable before any code is written to ensure absolute security."
            ],
            impact: "This architectural rigor resulted in the delivery of 100% Comprehensive System Documentation (Flowchart, ERD, DFD Level 0-2). We successfully validated the logic against theoretical 'War Ticket' scenarios, providing a clear, error-free blueprint that a development team could immediately use to build a robust production system."
        },
        {
            name: "TalentHive",
            category: "Web & UI/UX",
            company: "Gemastik XVII Competition Idea",
            date: "May 2024",
            desc: "An AI-Powered Talent Development App to uncover hidden academic potentials.",
            image: "/assets/Talenthivepreview.png",
            roles: ["UI/UX Designer"],
            tech: ["Figma"],
            overview: "TalentHive is an AI-Powered Talent Development App designed for Gen Z Students to democratize career guidance (SDG 4) by leveraging Machine Learning to uncover and nurture hidden academic potentials.",
            roleDetails: "Role: <strong>UI/UX Designer</strong><br/><br/>Key Responsibilities:<ul><li>Conduct User Research & Empathy Mapping to identify the specific pain points of students experiencing 'educational paralysis.'</li><li>Translate complex 'Machine Learning recommendations' into an intuitive, human-centric interface that simplifies data for non-technical users.</li><li>Create High-Fidelity prototypes for critical features like the 'ATS CV Generator' and 'Project Collaboration Hub' using Figma.</li></ul>",
            docScale: "Developed over a semester for the prestigious GEMASTIK XVII competition, this project involved a lean team of 3 working to validate a high-impact social innovation model.",
            problem: "In previous years, career guidance was a privilege limited by cost and accessibility, while existing educational apps were merely 'Course Catalogs'—static lists that failed to explain why a student should take a specific class. When I joined the team, I identified a core issue: The Direction Gap. Students were graduating with degrees but zero understanding of their true professional potential or how to articulate it.<br/><br/>However, implementing this solution created a challenge: The 'Black Box' UX Challenge. We aimed to use Machine Learning to analyze grades and interests, but raw data is intimidating. The design challenge was presenting this complex analysis to a teenager without overwhelming them. If the UI looked too technical or robotic, our Gen Z audience would immediately disengage.",
            solutionHighlight: "Gamified AI Interface & Automated Professionalism",
            solutions: [
                "<strong>We pioneered the 'Gamified Growth' Interface.</strong> I pivoted the design philosophy from a static 'Dashboard' to a dynamic 'Journey Map.' Instead of presenting AI recommendations as a checklist, I visualized them as 'Quests' to be unlocked, effectively gamifying the self-discovery process to maintain high user engagement.",
                "<strong>I designed for 'One-Click Professionalism.'</strong> Recognizing that students struggle with corporate formatting, I created a seamless flow where the app auto-converts a user's 'Activity Log' into a strictly formatted, recruiter-friendly ATS CV, bridging the critical gap between casual education and serious employment.",
                "<strong>We integrated Collaborative Matchmaking.</strong> To solve the isolation of online learning, I designed a 'Project Partner Finder' feature. This social-first approach encourages peer-to-peer soft skill development, allowing users to find teammates based on complementary skill sets rather than just social circles."
            ],
            impact: "This innovative approach secured a Top 10 Finalist position in the prestigious GEMASTIK XVII competition internal selection. Qualitatively, the prototype successfully validated that Gen Z students crave 'Personalized Guidance' over generic learning platforms, proving the viability of our holistic solution for SDG 4."
        },
        {
            name: "DashAlert (Architect)",
            category: "System Analysis",
            company: "PUSDATIN (Pusat Data dan Teknologi Informasi) PUPR Intern Project",
            date: "Mar 2026",
            desc: "Automated compliance ecosystem architecture for monitoring critical career milestones.",
            image: "/assets/systemanalyst/Flowchat_DashAlert-Preview.png",
            roles: ["System Analyst"],
            tech: ["Draw.io", "Notion", "GitHub"],
            overview: "DashAlert is an automated compliance ecosystem designed for the HR Division of the Ministry of PUPR. This system acts as the architectural backbone for monitoring critical career milestones, eliminating administrative oversight through strict logic validation.",
            roleDetails: "Role: <strong>System Analyst</strong><br/><br/>Key Responsibilities:<ul><li>Designed the \"To-Be\" automated process architecture, replacing manual workflows with a logic-driven notification engine.</li><li>Defined the functional specifications for six complex \"Failure Modules\" (Rank, Salary, Competency, etc.), ensuring the system logic covered all bureaucratic compliance variables.</li><li>Architected the API data flow requirements to bridge the frontend dashboard with legacy Laravel backend modules, ensuring real-time synchronization.</li></ul>",
            docScale: "Executed over a rigorous 5-month hybrid internship at PUSDATIN (Ministry of PUPR), this project involved re-architecting the digital infrastructure for a massive workforce ecosystem.",
            problem: "In previous years, the Ministry's monitoring architecture was fragmented and manual. I identified a core structural issue: <strong>Process Latency & Data Silos.</strong> HR staff struggled to track thousands of concurrent deadlines, leading to critical administrative failures.<br/><br/>The architectural challenge was <strong>The Logic Complexity Dilemma.</strong> We needed to map six distinct \"Failure Modules\" into a unified system without creating a \"spaghetti code\" mess. The risk was building a system so complex that it became unusable for non-technical staff.",
            solutionHighlight: "Modular Logic Architecture & Reactive Data Design",
            solutions: [
                "<strong>I architected a Modular Data Structure.</strong> I designed the system to strictly categorize alert logic into isolated segments (Rank vs. Salary). This architectural decision reduced cognitive load and ensured that data retrieval queries were optimized for specific modules.",
                "<strong>I defined Reactive Notification Rules.</strong> Instead of passive checks, I authored the logic for an event-driven notification engine. I specified the non-functional requirements for latency, ensuring that database triggers would push alerts instantly to the dashboard.",
                "<strong>I optimized Hybrid-Workflow Constraints.</strong> I analyzed the system's usage patterns to define \"Hybrid-Ready\" architectural constraints, ensuring the data delivery pipeline remained stable and fast whether accessed via the internal office intranet or public networks."
            ],
            impact: "This architectural overhaul drove a massive shift in operational efficiency, achieving a >90% Document Compliance Rate. We successfully transformed the system from a \"Passive Repository\" into an \"Active Supervisory Engine,\" ensuring rock-solid stability and zero missed deadlines."
        },
        {
            name: "Star Cashier (Architect)",
            category: "System Analysis",
            company: "Retail and Groceries Freelance Final Project",
            date: "Dec 2025",
            desc: "Normalized database architecture and multi-variable pricing engine design.",
            image: "/assets/systemanalyst/StarCashier-ERD-Preview.png",
            roles: ["System Analyst"],
            tech: ["MySQL", "Draw.io", "DBeaver"],
            overview: "Star Cashier is a Retail Management Platform designed to transform manual POS operations into a data-driven architecture. The system focuses on automated inventory tracking and a complex, multi-variable pricing engine.",
            roleDetails: "Role: <strong>System Analyst</strong><br/><br/>Key Responsibilities:<ul><li>Designed normalized MySQL Entity Relationship Diagrams (ERD) to manage complex dependencies between products, member tiers, and transaction logs.</li><li>Modeled the \"Dynamic Pricing Engine,\" defining the mathematical algorithms for cost calculations based on quantity breaks and membership levels.</li><li>Defined the Role-Based Access Control (RBAC) matrix to secure the system architecture, ensuring strict separation between Admin and Cashier privileges.</li></ul>",
            docScale: "Executed over a focused 5-month timeline, this project was delivered by a specialized team of 4 to modernize the transactional architecture of a real-world retail operation.",
            problem: "The client's previous operation relied on fragile manual bookkeeping. I identified a core architectural flaw: <strong>Logic Scalability.</strong> The client’s complex pricing model (tiered members + quantity discounts) was impossible to sustain without a robust computational engine.<br/><br/>The challenge was <strong>The \"Multi-Tier\" Logic Nightmare.</strong> Hardcoding these variables would create a rigid, error-prone system. I had to architect a database and logic flow that could handle dynamic pricing variables without performance degradation.",
            solutionHighlight: "Dynamic Logic Modeling & Scalable Schema Design",
            solutions: [
                "<strong>I engineered a Scalable Data Schema.</strong> I moved away from rigid table structures and designed a flexible MySQL schema. I treated \"Prices\" as separate relational entities linked to \"Member Tiers\" and \"Quantity Ranges,\" allowing the system to adapt to new rules dynamically.",
                "<strong>I specified the Automated Pricing Service Logic.</strong> I documented the precise algorithmic flow for the \"Add to Cart\" interception. I defined how the system must cross-reference customer tier IDs with cart quantity to query the correct price point in milliseconds.",
                "<strong>I designed the Audit Trail Workflow.</strong> To ensure data integrity, I mapped the \"Stock Adjustment\" process flow. I mandated a system architecture that logs timestamps and user IDs for every single inventory mutation."
            ],
            impact: "The deployment of this architecture slashed transaction processing time by 50%. Crucially, the robust logic design eliminated pricing errors entirely, while the \"Stock History\" architecture provided 100% transparency on inventory movement."
        },
        {
            name: "SepatuStore (Architect)",
            category: "System Analysis",
            company: "Final Project Software Engineering",
            date: "Jun 2025",
            desc: "Structured information architecture and use case modeling for e-commerce.",
            image: "/assets/systemanalyst/UML-Sepatutore_preview.png",
            roles: ["System Analyst"],
            tech: ["UML", "Draw.io", "Notion"],
            overview: "SepatuStore is an E-Commerce Ecosystem designed to provide a seamless and secure transaction environment. The project focused on architecting a responsive data flow between the user interface and the inventory database.",
            roleDetails: "Role: <strong>System Analyst</strong><br/><br/>Key Responsibilities:<ul><li>Translated user requirements into detailed Use Case Diagrams and specifications for critical modules like the Shopping Cart and Checkout.</li><li>Designed the data hierarchy and filtering logic for the \"Search & Filter\" engine, optimizing query performance for high-volume product catalogs.</li><li>Established strict data validation protocols for the checkout process to ensure database integrity across different client devices.</li></ul>",
            docScale: "Executed over a semester-long timeline, this initiative involved simulating a full-scale digital retail architecture within a collaborative team of 4.",
            problem: "Many academic projects prioritize code quantity over structural quality, leading to disjointed user flows. I identified a core issue: <strong>Process Fragmentation.</strong> The user journey was broken due to undefined data pathways, causing customers to get lost during filtration and checkout.<br/><br/>The architectural challenge was <strong>The Information Density Dilemma.</strong> The system had to manage heavy data loads (images, prices, specs). The challenge was structuring this data architecture without overwhelming the user or the server.",
            solutionHighlight: "Structured Information Architecture & Logic Standardization",
            solutions: [
                "<strong>I implemented a Strict Information Architecture.</strong> I defined the data attributes for \"Product Cards\" to prioritize essential information. This ensured the frontend architecture only requested and displayed relevant data, optimizing payload sizes.",
                "<strong>I standardized Component Logic.</strong> I created specifications for reusable logic modules (Login, Catalog, Checkout). This ensured consistent data handling behavior across the entire platform, reducing bugs and simplifying maintenance.",
                "<strong>I defined Mobile-First Logic Constraints.</strong> I specified adaptive requirements for the \"Cart & Checkout\" data tables. I mandated a responsive data view logic that collapses non-essential columns on smaller screens."
            ],
            impact: "This analytical approach achieved 100% functional consistency across all device architectures. We delivered a \"Market-Ready\" system structure that was lauded for its logical navigation and robust data handling."
        },
        {
            name: "Travelin (Architect)",
            category: "System Analysis",
            company: "Final Project Entrepreneurship",
            date: "May 2025",
            desc: "Trust-based verification backbone and secure escrow payment logic architecture.",
            image: "/assets/systemanalyst/RootCauseAnalysis-Travelin-Preview.png",
            roles: ["System Analyst"],
            tech: ["Figma", "Draw.io", "Notion"],
            overview: "Travelin is a Trust-Based Accommodation Platform architected to solve the \"trust deficit\" in travel booking. The system design focuses on a \"Double-Verification\" backbone and a secure Escrow payment logic.",
            roleDetails: "Role: <strong>System Analyst</strong><br/><br/>Key Responsibilities:<ul><li>Architected the logical backbone (DFD, Flowchart, ERD) to support complex \"Escrow Payment\" flows and \"Host Verification\" protocols.</li><li>Mapped the business rules for the \"Verification Engine,\" defining the strict database conditions required to validate a host.</li><li>Defined the parameters for the \"Preference-Based Search\" logic, translating abstract \"Vibes\" into queryable database attributes.</li></ul>",
            docScale: "Developed over a semester, this project focused on the rigorous Conceptual Architecture & Prototyping Phase to validate a high-potential startup model.",
            problem: "The market suffered from a \"Trust Deficit\" due to a lack of validation architecture. Existing platforms lacked the backend logic to verify listing authenticity effectively.<br/><br/>The challenge was <strong>The \"Trust vs. Friction\" Paradox.</strong> I needed to design a rigorous security architecture (AI verification + manual checks) without creating a process so complex that it became a barrier to entry for users.",
            solutionHighlight: "Verification Workflow & Escrow Data Modeling",
            solutions: [
                "<strong>I established the \"Trust Signal\" Logic.</strong> I defined the system rules for awarding \"Verified Badges.\" I architected a conditional logic flow where these statuses were only granted after specific database fields returned positive values.",
                "<strong>I engineered the Escrow Logic Flow.</strong> I mapped a detailed Data Flow Diagram (DFD) for the payment gateway. I designed a \"Holding State\" in the system where funds are locked and only released after a successful check-in event.",
                "<strong>I structured the \"Vibe\" Data Attributes.</strong> I converted abstract concepts (e.g., \"Instagrammable\") into structured database tags. This allowed the search algorithm to perform complex filtering based on Gen Z psychographics."
            ],
            impact: "We successfully completed 100% of the Product Blueprint, spanning from complex System Analysis (ERD/DFD) to High-Fidelity Logic validation. This comprehensive groundwork validated the Business Model and resulted in a Pitch-Ready MVP."
        },
        {
            name: "Konshare (Architect)",
            category: "System Analysis",
            company: "Final Project Information Systems Analysis",
            date: "Dec 2024",
            desc: "Fail-proof transaction logic and concurrency management for high-traffic ticketing.",
            image: "/assets/systemanalyst/cd_tiket_bisokop_preview.png",
            roles: ["System Analyst"],
            tech: ["Draw.io", "DBeaver", "Notion", "GitHub"],
            overview: "Konshare is an Enterprise Ticketing System Blueprint designed to architect a fail-proof transaction logic. The focus was on handling \"War Ticket\" scenarios (high concurrency) without system crashes or double-bookings.",
            roleDetails: "Role: <strong>System Analyst</strong><br/><br/>Key Responsibilities:<ul><li>Visualized critical booking workflows using Flowcharts to identify and eliminate process bottlenecks during high-traffic surges.</li><li>Designed normalized Entity Relationship Diagrams to guarantee database integrity and efficiency under heavy load.</li><li>Mapped comprehensive system scope via Context Diagrams and DFDs to trace input/output logic between users, payment gateways, and the database.</li></ul>",
            docScale: "Executed over a rigorous 1-semester Information Systems Analysis Course, this project focused on the high-stakes Conceptual Design Phase to validate complex transaction logic.",
            problem: "Many ticketing platforms suffer from \"Race Conditions\" where poor business logic allows two users to book the same seat simultaneously. The core architectural issue was <strong>Concurrency Management.</strong><br/><br/>The challenge was <strong>The \"Concurrency\" Nightmare.</strong> I had to design a logic flow capable of handling thousands of requests per second without crashing the database with excessive locking queries.",
            solutionHighlight: "Concurrency Logic & Normalized Data Architecture",
            solutions: [
                "<strong>I introduced the \"Temporary Lock\" Mechanism.</strong> In the Flowchart and DFD, I engineered a \"Reservation State\" process. I defined a logic rule where selecting a seat triggers a strict 10-minute database lock.",
                "<strong>I designed a Normalized ERD Structure.</strong> I decoupled \"Seat Inventory\" from \"Transaction History\" in the database model. This architectural decision ensured that reading seat availability remains lightning-fast.",
                "<strong>I enforced a rigid requirements phase.</strong> I argued that for financial transaction systems, the system architecture and logic must be immutable and fully validated before any code is written."
            ],
            impact: "This architectural rigor resulted in the delivery of 100% Comprehensive System Documentation (Flowchart, ERD, DFD Level 0-2). We successfully validated the logic against theoretical \"War Ticket\" scenarios."
        }
    ];

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0,
            scale: 0.95
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 100 : -100,
            opacity: 0,
            scale: 0.95
        })
    };

    const filteredProjects = projects.filter(proj => proj.category === activeCategory);

    useEffect(() => {
        if (typeof window === 'undefined' || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            const section = sectionRef.current;

            // Section header parallax entrance
            gsap.fromTo(section.querySelector(`.${styles.sectionHeader}`),
                { opacity: 0, y: 50 },
                {
                    opacity: 1, y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        toggleActions: 'play none none none',
                    },
                }
            );

            // Filter tabs spring bounce in
            gsap.fromTo(section.querySelectorAll(`.${styles.filterTab}`),
                { opacity: 0, y: 20, scale: 0.9 },
                {
                    opacity: 1, y: 0, scale: 1,
                    duration: 0.5,
                    stagger: 0.1,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: section.querySelector(`.${styles.filterTagsContainer}`),
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" className={styles.section} ref={sectionRef}>
            <div className={styles.sectionHeader} style={{ opacity: 0 }}>
                <h2 className={styles.sectionTitle}>Featured Projects</h2>
                <p className={styles.sectionSubtitle}>A showcase of my engineering works across various disciplines</p>
            </div>

            <div className={styles.filterTagsContainer}>
                <div className={styles.filterTabs}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`${styles.filterTab} ${activeCategory === cat ? styles.activeTab : ''}`}
                            onClick={() => handleCategoryChange(cat)}
                        >
                            {cat}
                            {activeCategory === cat && (
                                <motion.div
                                    layoutId="activeTabGlow"
                                    className={styles.activeTabGlow}
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.swipeContainer}>
                <AnimatePresence custom={direction} mode='wait'>
                    <motion.div
                        key={activeCategory}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 }
                        }}
                        className={styles.cardGrid}
                    >
                        {filteredProjects.length > 0 ? (
                            filteredProjects.map((proj) => (
                                <div
                                    key={proj.name}
                                    onClick={() => handleCardClick(proj)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <MagicCard className={styles.modernCard}>
                                        <div className={styles.certImage} style={{ marginBottom: '1.5rem', borderRadius: '12px' }}>
                                            <img src={proj.image} alt={proj.name} />
                                        </div>
                                        <div style={{ marginBottom: '0.5rem' }}>
                                            <span className={styles.badge} style={{ fontSize: '0.7rem', padding: '0.3rem 0.8rem', marginBottom: '0.5rem' }}>{proj.date}</span>
                                            <h3 className={styles.cardTitle}>{proj.name}</h3>
                                        </div>
                                        <p className={styles.cardDesc}>{proj.desc}</p>

                                        <div className={styles.projectTags}>
                                            <div className={styles.tagGroup}>
                                                {proj.roles.map((role, i) => (
                                                    <span key={i} className={styles.roleTag}>{role}</span>
                                                ))}
                                            </div>
                                            <div className={styles.tagGroup} style={{ marginBottom: 0 }}>
                                                {proj.tech.map((t, i) => (
                                                    <span key={i} className={styles.techTag}>{t}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </MagicCard>
                                </div>
                            ))
                        ) : (
                            <div className={styles.emptyState}>
                                <p>More exciting projects coming soon in this category!</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            <ProjectModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </section>
    );
};

export default ProjectsSection;
