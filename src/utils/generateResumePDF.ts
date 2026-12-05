import {
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  EXPERIENCES,
  FEATURED_PROJECTS,
  CERTIFICATIONS,
  ACTIVITIES,
} from '../data/portfolioData';

export const downloadResumePDF = async () => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 16;

  let y = 16;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > bottomLimit) {
      doc.addPage();
      y = 18;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(14);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(title.toUpperCase(), marginX, y);
    doc.setLineWidth(0.5);
    doc.setDrawColor(79, 70, 229); // #4f46e5 Indigo
    doc.line(marginX, y + 2, pageWidth - marginX, y + 2);
    y += 7;
  };

  // Header Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 38, 'F');

  // Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text(PERSONAL_INFO.name, marginX, 15);

  // Subtitle
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(129, 140, 248);
  doc.text(`${PERSONAL_INFO.title} — ${PERSONAL_INFO.subtitle}`, marginX, 22);

  // Contact Info bar
  doc.setFontSize(8.2);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Email: ${PERSONAL_INFO.contact.email}  |  Phone: +91 ${PERSONAL_INFO.contact.phone}  |  ${PERSONAL_INFO.contact.location}`,
    marginX,
    28
  );
  doc.text(
    `GitHub: ${PERSONAL_INFO.contact.github}  |  LinkedIn: ${PERSONAL_INFO.contact.linkedin}`,
    marginX,
    33.5
  );

  y = 46;

  // 1. Profile Summary
  drawSectionHeader('Profile Summary');
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  const summaryLines: string[] = doc.splitTextToSize(PERSONAL_INFO.heroDescription, contentWidth);
  ensureSpace(summaryLines.length * 4.5 + 4);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 4.5 + 5;

  // 2. Education
  drawSectionHeader('Education');
  ensureSpace(14);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(PERSONAL_INFO.education.degree, marginX, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(79, 70, 229);
  doc.text(PERSONAL_INFO.education.period, pageWidth - marginX, y, { align: 'right' });
  y += 5;
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(`${PERSONAL_INFO.education.college} (${PERSONAL_INFO.education.status})`, marginX, y);
  y += 8;

  // 3. Technical Skills
  drawSectionHeader('Technical Skills');
  SKILL_CATEGORIES.forEach((cat) => {
    const labelWidth = 42;
    const skillList = cat.skills.map((s) => s.name).join(', ');
    const wrappedSkills: string[] = doc.splitTextToSize(skillList, contentWidth - labelWidth);

    ensureSpace(wrappedSkills.length * 4.5 + 2);
    doc.setFontSize(8.8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`${cat.title}:`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(wrappedSkills, marginX + labelWidth, y);
    y += wrappedSkills.length * 4.5 + 1.5;
  });
  y += 4;

  // 4. Internship Experience
  drawSectionHeader('Internship Experience');
  EXPERIENCES.forEach((exp) => {
    ensureSpace(16);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`${exp.role} — ${exp.company}`, marginX, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(79, 70, 229);
    doc.text(exp.duration, pageWidth - marginX, y, { align: 'right' });
    y += 5;

    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    exp.description.forEach((resp) => {
      const wrappedBullet: string[] = doc.splitTextToSize(`• ${resp}`, contentWidth - 4);
      ensureSpace(wrappedBullet.length * 4.2 + 1);
      doc.text(wrappedBullet, marginX + 2, y);
      y += wrappedBullet.length * 4.2 + 0.8;
    });

    if (exp.skills.length > 0) {
      const techLine: string[] = doc.splitTextToSize(
        `Skills: ${exp.skills.join(', ')}`,
        contentWidth - 4
      );
      ensureSpace(techLine.length * 4 + 3);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(79, 70, 229);
      doc.text(techLine, marginX + 2, y);
      doc.setFont('helvetica', 'normal');
      y += techLine.length * 4 + 3;
    } else {
      y += 3;
    }
  });

  // 5. Key Projects
  drawSectionHeader('Key Projects');
  FEATURED_PROJECTS.forEach((proj) => {
    const projDescLines: string[] = doc.splitTextToSize(
      proj.fullDetails ? `${proj.description} ${proj.fullDetails}` : proj.description,
      contentWidth
    );
    const techLines: string[] = doc.splitTextToSize(
      `Tech: ${proj.tags.join(', ')}  |  Repo: ${proj.github}${proj.playStore ? `  |  Google Play: ${proj.playStore}` : ''}`,
      contentWidth
    );

    ensureSpace(6 + projDescLines.length * 4 + techLines.length * 4 + 4);

    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`${proj.title} [${proj.category}]`, marginX, y);
    y += 4.2;

    doc.setFontSize(8.4);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(projDescLines, marginX, y);
    y += projDescLines.length * 4 + 0.5;

    doc.setTextColor(79, 70, 229);
    doc.text(techLines, marginX, y);
    y += techLines.length * 4 + 3;
  });

  // 6. Certifications & Achievements
  drawSectionHeader('Certifications & Achievements');
  CERTIFICATIONS.forEach((cert) => {
    const certLine: string[] = doc.splitTextToSize(
      `• ${cert.title} — ${cert.issuer} (${cert.date})`,
      contentWidth
    );
    ensureSpace(certLine.length * 4.2 + 1);
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(certLine, marginX, y);
    y += certLine.length * 4.2 + 1;
  });

  ACTIVITIES.forEach((act) => {
    const actLine: string[] = doc.splitTextToSize(
      `• ${act.title} (${act.organization}): ${act.description}`,
      contentWidth
    );
    ensureSpace(actLine.length * 4.2 + 1);
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(actLine, marginX, y);
    y += actLine.length * 4.2 + 1;
  });

  doc.save('Kiruthikeyan_S_Resume.pdf');
};
