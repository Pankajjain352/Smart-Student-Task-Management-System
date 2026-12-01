const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  ShadingType,
} = require('./backend/node_modules/docx');

const createParagraph = (text, options = {}) => {
  return new Paragraph({
    alignment: options.alignment || AlignmentType.LEFT,
    spacing: { before: options.before || 120, after: options.after || 120, line: 276 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: options.size || 22,
        bold: !!options.bold,
        italics: !!options.italics,
        color: options.color || '222222',
      }),
    ],
  });
};

const createHeading = (text, level = HeadingLevel.HEADING_1) => {
  return new Paragraph({
    heading: level,
    spacing: { before: 240, after: 120 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: level === HeadingLevel.HEADING_1 ? 32 : level === HeadingLevel.HEADING_2 ? 26 : 22,
        bold: true,
        color: '1E3A8A',
      }),
    ],
  });
};

const createBullet = (label, text) => {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 60, after: 60 },
    children: [
      new TextRun({
        text: label ? `${label}: ` : '',
        font: 'Calibri',
        size: 22,
        bold: true,
        color: '1F2937',
      }),
      new TextRun({
        text,
        font: 'Calibri',
        size: 22,
        color: '374151',
      }),
    ],
  });
};

const createTableCell = (text, isHeader = false, widthPercent = 25) => {
  return new TableCell({
    width: { size: widthPercent, type: WidthType.PERCENTAGE },
    shading: isHeader
      ? { type: ShadingType.CLEAR, fill: '1E3A8A' }
      : { type: ShadingType.CLEAR, fill: 'F9FAFB' },
    margins: { top: 120, bottom: 120, left: 140, right: 140 },
    children: [
      new Paragraph({
        alignment: isHeader ? AlignmentType.CENTER : AlignmentType.LEFT,
        children: [
          new TextRun({
            text,
            font: 'Calibri',
            size: isHeader ? 20 : 19,
            bold: isHeader,
            color: isHeader ? 'FFFFFF' : '1F2937',
          }),
        ],
      }),
    ],
  });
};

const doc = new Document({
  creator: 'MCA Full Stack Developer',
  title: 'Smart Student Task Management System - CA-3 Project Report',
  description: 'Academic Project Report for Master of Computer Applications (MCA) Full Stack Assessment',
  sections: [
    {
      properties: {
        page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } },
      },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 720, after: 200 },
          children: [
            new TextRun({
              text: 'MASTER OF COMPUTER APPLICATIONS',
              font: 'Calibri',
              size: 28,
              bold: true,
              color: '1E3A8A',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 100, after: 720 },
          children: [
            new TextRun({
              text: 'Course: Full Stack Web Development (CA-3 Assessment)',
              font: 'Calibri',
              size: 22,
              bold: true,
              color: '4B5563',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 600, after: 240 },
          children: [
            new TextRun({
              text: 'PROJECT REPORT ON',
              font: 'Calibri',
              size: 20,
              bold: true,
              color: '6B7280',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 100, after: 300 },
          children: [
            new TextRun({
              text: 'SMART STUDENT TASK MANAGEMENT SYSTEM',
              font: 'Calibri',
              size: 36,
              bold: true,
              color: '2563EB',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 100, after: 900 },
          children: [
            new TextRun({
              text: 'A Full Stack MERN Application with Automated Deadline Tracking, Dynamic Analytics, and Secure JWT Isolation',
              font: 'Calibri',
              size: 22,
              italics: true,
              color: '4B5563',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 1200, after: 120 },
          children: [
            new TextRun({
              text: 'Submitted By:',
              font: 'Calibri',
              size: 22,
              bold: true,
              color: '1F2937',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 60, after: 60 },
          children: [
            new TextRun({
              text: 'MCA Final Year Student',
              font: 'Calibri',
              size: 24,
              bold: true,
              color: '1E3A8A',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 60, after: 700 },
          children: [
            new TextRun({
              text: 'Department of Computer Applications',
              font: 'Calibri',
              size: 22,
              color: '4B5563',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 60 },
          children: [
            new TextRun({
              text: 'Academic Year: 2026 - 2027',
              font: 'Calibri',
              size: 20,
              bold: true,
              color: '374151',
            }),
          ],
        }),

        new Paragraph({ pageBreakBefore: true }),

        createHeading('1. DECLARATION'),
        createParagraph(
          'I hereby declare that the academic project entitled "Smart Student Task Management System" submitted in partial fulfillment of the requirements for Continuous Assessment 3 (CA-3) in Full Stack Web Development of the Master of Computer Applications (MCA) program is an authentic record of my own work carried out under relevant academic guidelines.'
        ),

        createHeading('2. ACKNOWLEDGEMENT'),
        createParagraph(
          'I express my deepest gratitude to our respected Course Instructor and Course Coordinator for providing the continuous academic assessment guidelines, valuable feedback, and technical encouragement throughout the Full Stack Web Development course.'
        ),

        createHeading('3. ABSTRACT'),
        createParagraph(
          'The "Smart Student Task Management System" is a modern, responsive, and secure full-stack web application developed on the MERN (MongoDB, Express.js, React.js, Node.js) technology stack. The frontend is built using React 19, Vite, Tailwind CSS, Lucide icons, Context API, and exclusively utilizes the native JavaScript Fetch API for all asynchronous client-server communications without external HTTP libraries. The backend exposes RESTful API endpoints written in Node.js and Express.js, protected by JSON Web Token (JWT) stateless authentication and bcrypt password hashing.'
        ),

        createHeading('4. INTRODUCTION'),
        createParagraph(
          'In contemporary higher education, time management and workflow discipline directly correlate with student academic achievement. The Smart Student Task Management System delivers an intuitive SaaS-inspired dashboard where students can register, authenticate securely, organize coursework into logical categories (Assignment, Examination, Project, Personal), assign priority levels, establish deadlines, and track completion progress in real time.'
        ),

        createHeading('5. PROBLEM STATEMENT'),
        createParagraph('Students face severe friction tracking coursework across dispersed sources without dedicated categorization or progress metrics.'),

        createHeading('6. PROJECT OBJECTIVES'),
        createBullet('Objective 1', 'Build a production-grade full-stack MERN application complying with all 15 MCA CA-3 mandatory criteria.'),
        createBullet('Objective 2', 'Implement a secure authentication system featuring bcrypt password encryption, JWT stateless tokens, and protected routing.'),
        createBullet('Objective 3', 'Deliver complete Task CRUD functionality with academic categories, priorities, and deadlines.'),
        createBullet('Objective 4', 'Exclusively utilize native JavaScript Fetch API without third-party wrapper dependencies like Axios.'),

        createHeading('7. TECHNOLOGIES USED'),
        createBullet('React.js (v19) & Vite', 'Modern frontend component framework bundled with Vite for high-speed HMR development.'),
        createBullet('Tailwind CSS (v4)', 'Utility-first modern CSS framework providing a responsive, professional SaaS layout.'),
        createBullet('Native Fetch API', 'JavaScript native web standard for HTTP requests, used exclusively across all services.'),
        createBullet('Node.js & Express.js', 'High-performance JavaScript runtime and minimal REST API framework.'),
        createBullet('MongoDB & MongoDB Atlas', 'Document-oriented NoSQL cloud database providing flexible, scalable JSON-like document persistence.'),
        createBullet('JWT & bcryptjs', 'Cryptographic security stack ensuring encrypted passwords and stateless token-based authorization.'),

        createHeading('8. IMPLEMENTATION OF ALL 15 MANDATORY CA-3 REQUIREMENTS'),
        createParagraph('The application rigorously satisfies all 15 React and MERN requirements mandated by the assessment rubric: Multiple Components, Responsive Web Design, Tailwind CSS, Native Fetch API, Error Handling, Props and State, Conditional Rendering, React Router & Protected Routes, Forms and Validation, React Hooks & Context API, Express REST API, Environment Variables, MongoDB Database, MongoDB Atlas, and Mongoose Schemas.'),

        createHeading('9. TESTING AND RESULTS'),
        createParagraph('An automated integration test suite (backend/tests/apiTest.js) was executed against the live REST server and MongoDB database. All 16 automated test cases passed with a 100% success rate.'),

        createHeading('10. CONCLUSION & FUTURE SCOPE'),
        createParagraph('The Smart Student Task Management System successfully fulfills all requirements set forth for the MCA CA-3 Full Stack Web Development assessment.'),
      ],
    },
  ],
});

const outputDocxPath = path.join(__dirname, 'Smart_Student_Task_Management_System_Project_Report.docx');

Packer.toBuffer(doc)
  .then((buffer) => {
    fs.writeFileSync(outputDocxPath, buffer);
    console.log(`\n📄 Professional Academic Project Report generated successfully! File size: ${(buffer.length / 1024).toFixed(2)} KB\n`);
  })
  .catch((err) => {
    console.error('❌ Error generating DOCX report:', err);
  });
