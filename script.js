const bindings = [
  ['docType', 'outDocType'],
  ['topicName', 'outTopicName'],
  ['teacherName', 'outTeacherName'],
  ['teacherDesignation', 'outTeacherDesignation'],
  ['studentName', 'outStudentName'],
  ['studentId', 'outStudentId'],
  ['studentSection', 'outStudentSection'],
  ['studentSemester', 'outStudentSemester'],
];

// Live text updates
bindings.forEach(([inputId, outputId]) => {
  const input = document.getElementById(inputId);
  const output = document.getElementById(outputId);

  input.addEventListener('input', () => {
    output.textContent = input.value;
  });

  if (input.tagName === 'SELECT') {
    input.addEventListener('change', () => {
      output.textContent = input.value;
    });
  }
});

// Auto-fill Course Code based on selected Course Title
const courseTitleSelect = document.getElementById('courseTitle');
const courseCodeInput = document.getElementById('courseCode');
const outCourseTitle = document.getElementById('outCourseTitle');
const outCourseCode = document.getElementById('outCourseCode');

function syncCourseInfo() {
  const selectedOption = courseTitleSelect.options[courseTitleSelect.selectedIndex];
  if (!selectedOption || !selectedOption.value) {
    courseCodeInput.value = '';
    outCourseTitle.textContent = '';
    outCourseCode.textContent = '';
    return;
  }
  const title = selectedOption.value;
  const code = selectedOption.getAttribute('data-code') || '';

  courseCodeInput.value = code;
  outCourseTitle.textContent = title;
  outCourseCode.textContent = code;
}

courseTitleSelect.addEventListener('change', syncCourseInfo);
syncCourseInfo();

// Format date as DD/MM/YYYY
const dateInput = document.getElementById('submissionDate');
const dateOutput = document.getElementById('outSubmissionDate');

function updateDate() {
  if (!dateInput.value) {
    dateOutput.textContent = '';
    return;
  }
  const [year, month, day] = dateInput.value.split('-');
  dateOutput.textContent = `${day}-${month}-${year}`;
}

dateInput.addEventListener('input', updateDate);
updateDate();

// Download as PNG
document.getElementById('downloadImgBtn').addEventListener('click', async () => {
  const coverPage = document.getElementById('coverPage');
  const canvas = await html2canvas(coverPage, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  });

  const link = document.createElement('a');
  link.download = `DIU-Cover-Page-${document.getElementById('courseCode').value || 'Document'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
});

// Download as A4 PDF
document.getElementById('downloadPdfBtn').addEventListener('click', async () => {
  const { jsPDF } = window.jspdf;
  const coverPage = document.getElementById('coverPage');

  const canvas = await html2canvas(coverPage, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(`DIU-Cover-Page-${document.getElementById('courseCode').value || 'Document'}.pdf`);
});