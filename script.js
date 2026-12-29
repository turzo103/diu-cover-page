// Course Title -> Course Code Auto-mapping
const courseCodeMap = {
  "Artificial Intelligence": "CSE316",
  "Machine Learning": "CSE328",
  "Compiler Design": "CSE324",
  "Computer Networks": "CSE326",
  "Operating Systems": "CSE323"
};

// Elements
const docType = document.getElementById("docType");
const courseTitle = document.getElementById("courseTitle");
const courseCode = document.getElementById("courseCode");
const topicName = document.getElementById("topicName");
const teacherName = document.getElementById("teacherName");
const designation = document.getElementById("designation");
const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");
const section = document.getElementById("section");
const semester = document.getElementById("semester");
const submissionDate = document.getElementById("submissionDate");

// Output Elements
const outDocType = document.getElementById("outDocType");
const outCourseCode = document.getElementById("outCourseCode");
const outCourseTitle = document.getElementById("outCourseTitle");
const outTopicName = document.getElementById("outTopicName");
const outTeacherName = document.getElementById("outTeacherName");
const outDesignation = document.getElementById("outDesignation");
const outStudentName = document.getElementById("outStudentName");
const outStudentId = document.getElementById("outStudentId");
const outSection = document.getElementById("outSection");
const outSemester = document.getElementById("outSemester");
const outDate = document.getElementById("outDate");

// Live Updates
docType.addEventListener("change", () => {
  outDocType.textContent = docType.value || "ASSIGNMENT";
});

courseTitle.addEventListener("change", () => {
  const selected = courseTitle.value;
  outCourseTitle.textContent = selected;
  const code = courseCodeMap[selected] || "";
  courseCode.value = code;
  outCourseCode.textContent = code;
});

topicName.addEventListener("input", () => {
  outTopicName.textContent = topicName.value;
});

teacherName.addEventListener("input", () => {
  outTeacherName.textContent = teacherName.value;
});

designation.addEventListener("change", () => {
  outDesignation.textContent = designation.value;
});

studentName.addEventListener("input", () => {
  outStudentName.textContent = studentName.value;
});

studentId.addEventListener("input", () => {
  outStudentId.textContent = studentId.value;
});

section.addEventListener("input", () => {
  outSection.textContent = section.value;
});

semester.addEventListener("change", () => {
  outSemester.textContent = semester.value;
});

// Date Format: DD-MM-YYYY
submissionDate.addEventListener("change", () => {
  if (!submissionDate.value) {
    outDate.textContent = "";
    return;
  }
  const [year, month, day] = submissionDate.value.split("-");
  outDate.textContent = `${day}-${month}-${year}`;
});

// Download as PNG
document.getElementById("downloadPng").addEventListener("click", () => {
  const coverPage = document.getElementById("coverPage");
  html2canvas(coverPage, { scale: 3, useCORS: true }).then((canvas) => {
    const link = document.createElement("a");
    link.download = "DIU-Cover-Page.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

// Download as PDF
document.getElementById("downloadPdf").addEventListener("click", () => {
  const coverPage = document.getElementById("coverPage");
  html2canvas(coverPage, { scale: 3, useCORS: true }).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("DIU-Cover-Page.pdf");
  });
});