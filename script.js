// Course Title -> Course Code Auto-mapping
const courseCodeMap = {
  "Artificial intelligence": "CSE316",
  "Introduction to data science": "CSE328",
  "Operating system lab": "CSE324",
  "Social and professional issues in computing": "CSE326",
  "Operating system": "CSE323"
};

// Input Elements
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

const coverPage = document.getElementById("coverPage");
const previewArea = document.querySelector(".preview-area");

// Auto-scale A4 Preview for Mobile Screens
function scalePreviewForMobile() {
  const screenWidth = window.innerWidth;
  if (screenWidth < 830) {
    const availableWidth = screenWidth - 20;
    const scale = availableWidth / 794;
    coverPage.style.transform = `scale(${scale})`;
    previewArea.style.height = `${1123 * scale + 40}px`;
  } else {
    coverPage.style.transform = "scale(1)";
    previewArea.style.height = "auto";
  }
}

window.addEventListener("load", scalePreviewForMobile);
window.addEventListener("resize", scalePreviewForMobile);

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

// Helper: Temporarily reset scale before capture so mobile exports are full A4 size
async function captureCoverPage() {
  const oldTransform = coverPage.style.transform;
  coverPage.style.transform = "scale(1)";

  const canvas = await html2canvas(coverPage, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    width: 794,
    height: 1123,
    windowWidth: 1024
  });

  coverPage.style.transform = oldTransform;
  return canvas;
}

// Download as PNG
document.getElementById("downloadPng").addEventListener("click", async () => {
  const btn = document.getElementById("downloadPng");
  const originalText = btn.textContent;
  btn.textContent = "Generating Image...";
  btn.disabled = true;

  try {
    const canvas = await captureCoverPage();
    const link = document.createElement("a");
    link.download = "DIU-Cover-Page.png";
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    alert("Could not generate PNG. Please try again.");
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
});

// Download as PDF
document.getElementById("downloadPdf").addEventListener("click", async () => {
  const btn = document.getElementById("downloadPdf");
  const originalText = btn.textContent;
  btn.textContent = "Generating PDF...";
  btn.disabled = true;

  try {
    const canvas = await captureCoverPage();
    const imgData = canvas.toDataURL("image/png");
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("DIU-Cover-Page.pdf");
  } catch (err) {
    alert("Could not generate PDF. Please try again.");
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
});