export interface Project {
    name: string;
    url: string;
    startDate: string;
    endDate: string;
    keywords: string;
    description: string;
}

export const projects: Project[] = [
    {
        name: "Portfolio Website",
        url: "/",
        startDate: "Nov 2025",
        endDate: "Dec 2025",
        keywords: "Next.js, TypeScript",
        description: "You are looking at it right now!"
    },
    {
        name: "Vocab Master",
        url: "https://vocabmaster.runasp.net/",
        startDate: "Jan 2025",
        endDate: "Aug 2025",
        keywords: "ASP.NET, C#, JavaScript, AJAX, Kotlin, XML, Firebase",
        description: "Built a cross-platform GRE study app serving 100+ users, enabling vocab practice and a multiplayer word game"
    },
    {
        name: "AWS-Powered Application for Image Recognition",
        url: "/",
        startDate: "Aug 2024",
        endDate: "Dec 2024",
        keywords: "Java, Linux, Algorithms, Git",
        description: "Developed an application that identifies famous personalities from videos by configuring an AWS EC2 instance to split videos using ffmpeg, and run through a deep learning recognition model."
    },
    {
        name: "Analyzing Chest X-Rays using Image Processing",
        url: "/",
        startDate: "Aug 2024",
        endDate: "May 2024",
        keywords: "Python, Image Processing",
        description: "Worked on classifying the basic lung diseases on the CheXpert dataset using models like ImageIntern, ConvNext to establish SOTA baselines, after pre-processing the large datasets on the university’s Slurm supercomputer."
    },
    {
        name: "Minibase Software Modification",
        url: "/",
        startDate: "Jan 2024",
        endDate: "May 2024",
        keywords: "Java, Linux, Algorithms, Git",
        description: "Extended Minibase (Java DBMS on Linux) with column-store support and bitmap indexes, for efficient querying."
    },
    {
        name: "Taiga API Extraction",
        url: "https://github.com/SER516-Clever/SER516-Team-Clever",
        startDate: "Jan 2024",
        endDate: "May 2024",
        keywords: "React, FastAPI, Recharts, Node.js, Docker",
        description: "Developed a Taiga project analytics tool delivering project analysis metrics to improve sprint efficiency."
    }
];