import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generatePDF = (stats, volunteerGrowth, eventCategories, topVolunteers) => {
  try {
    const doc = new jsPDF();
    
    // Colors
    const primaryColor = [37, 99, 235];
    const secondaryColor = [217, 70, 239];
    const accentColor = [16, 185, 129];
    
    let yPosition = 20;

    // ==================== HEADER ====================
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('NayePankh Foundation', 105, 20, { align: 'center' });
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'normal');
    doc.text('Volunteer Management Report', 105, 30, { align: 'center' });
    
    yPosition = 50;

    // ==================== REPORT INFO ====================
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString('en-IN', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })}`, 14, yPosition);
    
    yPosition += 15;

    // ==================== SUMMARY STATISTICS ====================
    doc.setFillColor(245, 247, 250);
    doc.rect(10, yPosition - 5, 190, 10, 'F');
    
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Summary Statistics', 14, yPosition);
    
    yPosition += 10;

    const statsData = [
      [
        'Total Volunteers', 
        String(stats?.volunteers?.total || 0),
        `Active: ${stats?.volunteers?.active || 0} | Pending: ${stats?.volunteers?.pending || 0}`
      ],
      [
        'Total Events', 
        String(stats?.events?.total || 0),
        `Upcoming: ${stats?.events?.upcoming || 0} | Completed: ${stats?.events?.completed || 0}`
      ],
      [
        'Total Hours Contributed', 
        String(stats?.totalHours || 0),
        `Average per volunteer: ${stats?.volunteers?.total > 0 ? Math.round(stats?.totalHours / stats?.volunteers?.total) : 0} hrs`
      ],
      [
        'Volunteer Retention Rate',
        '87%',
        'Based on active volunteers'
      ],
    ];

    autoTable(doc, {
      startY: yPosition,
      head: [['Metric', 'Count', 'Details']],
      body: statsData,
      theme: 'grid',
      headStyles: {
        fillColor: primaryColor,
        textColor: [255, 255, 255],
        fontSize: 11,
        fontStyle: 'bold',
        halign: 'center'
      },
      bodyStyles: {
        fontSize: 10,
      },
      columnStyles: {
        0: { cellWidth: 60, fontStyle: 'bold', textColor: [50, 50, 50] },
        1: { cellWidth: 30, halign: 'center', fontStyle: 'bold', textColor: primaryColor },
        2: { cellWidth: 90, textColor: [100, 100, 100] }
      },
      margin: { left: 14, right: 14 },
    });

    yPosition = doc.lastAutoTable.finalY + 20;

    // ==================== TOP VOLUNTEERS ====================
    if (yPosition > 240) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFillColor(245, 247, 250);
    doc.rect(10, yPosition - 5, 190, 10, 'F');
    
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Top 10 Volunteers by Hours', 14, yPosition);
    
    yPosition += 10;

    const volunteerTableData = (topVolunteers || []).map((volunteer, index) => [
      String(index + 1),
      volunteer.name || 'N/A',
      volunteer.email || 'N/A',
      String(volunteer.hoursContributed || 0),
      String(volunteer.eventsAttended?.length || 0)
    ]);

    if (volunteerTableData.length > 0) {
      autoTable(doc, {
        startY: yPosition,
        head: [['Rank', 'Name', 'Email', 'Hours', 'Events']],
        body: volunteerTableData,
        theme: 'striped',
        headStyles: {
          fillColor: secondaryColor,
          textColor: [255, 255, 255],
          fontSize: 10,
          fontStyle: 'bold',
          halign: 'center'
        },
        bodyStyles: {
          fontSize: 9,
        },
        columnStyles: {
          0: { cellWidth: 15, halign: 'center', fontStyle: 'bold' },
          1: { cellWidth: 50 },
          2: { cellWidth: 65, fontSize: 8 },
          3: { cellWidth: 25, halign: 'center', textColor: primaryColor, fontStyle: 'bold' },
          4: { cellWidth: 25, halign: 'center', textColor: accentColor, fontStyle: 'bold' }
        },
        margin: { left: 14, right: 14 },
        alternateRowStyles: {
          fillColor: [249, 250, 251]
        }
      });

      yPosition = doc.lastAutoTable.finalY + 20;
    }

    // ==================== EVENT CATEGORIES ====================
    if (yPosition > 220) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFillColor(245, 247, 250);
    doc.rect(10, yPosition - 5, 190, 10, 'F');
    
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Event Categories Distribution', 14, yPosition);
    
    yPosition += 10;

    const totalEvents = (eventCategories || []).reduce((sum, cat) => sum + cat.value, 0);
    
    const categoryTableData = (eventCategories || []).map(category => [
      category.name || 'N/A',
      String(category.value || 0),
      totalEvents > 0 ? `${((category.value / totalEvents) * 100).toFixed(1)}%` : '0%'
    ]);

    if (categoryTableData.length > 0) {
      categoryTableData.push(['TOTAL', String(totalEvents), '100%']);

      autoTable(doc, {
        startY: yPosition,
        head: [['Category', 'Events', 'Percentage']],
        body: categoryTableData,
        theme: 'grid',
        headStyles: {
          fillColor: accentColor,
          textColor: [255, 255, 255],
          fontSize: 11,
          fontStyle: 'bold',
          halign: 'center'
        },
        bodyStyles: {
          fontSize: 10,
        },
        columnStyles: {
          0: { cellWidth: 80, fontStyle: 'bold' },
          1: { cellWidth: 40, halign: 'center', textColor: primaryColor, fontStyle: 'bold' },
          2: { cellWidth: 60, halign: 'center', textColor: accentColor }
        },
        margin: { left: 14, right: 14 },
        didParseCell: function (data) {
          if (data.row.index === categoryTableData.length - 1) {
            data.cell.styles.fillColor = [240, 253, 244];
            data.cell.styles.fontStyle = 'bold';
            data.cell.styles.fontSize = 11;
          }
        }
      });

      yPosition = doc.lastAutoTable.finalY + 20;
    }

    // ==================== VOLUNTEER GROWTH ====================
    if (yPosition > 220) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFillColor(245, 247, 250);
    doc.rect(10, yPosition - 5, 190, 10, 'F');
    
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Volunteer Growth (Last 12 Months)', 14, yPosition);
    
    yPosition += 10;

    const growthTableData = (volunteerGrowth || []).map(item => [
      item.name || 'N/A',
      String(item.volunteers || 0),
    ]);

    if (growthTableData.length > 0) {
      autoTable(doc, {
        startY: yPosition,
        head: [['Period', 'New Volunteers']],
        body: growthTableData,
        theme: 'striped',
        headStyles: {
          fillColor: primaryColor,
          textColor: [255, 255, 255],
          fontSize: 11,
          fontStyle: 'bold',
          halign: 'center'
        },
        bodyStyles: {
          fontSize: 10,
        },
        columnStyles: {
          0: { cellWidth: 100, fontStyle: 'bold' },
          1: { cellWidth: 80, halign: 'center', textColor: primaryColor, fontStyle: 'bold', fontSize: 11 }
        },
        margin: { left: 14, right: 14 },
        alternateRowStyles: {
          fillColor: [249, 250, 251]
        }
      });

      yPosition = doc.lastAutoTable.finalY + 20;
    } else {
      doc.setTextColor(150, 150, 150);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'italic');
      doc.text('No growth data available', 14, yPosition);
      yPosition += 15;
    }

    // ==================== PERFORMANCE METRICS ====================
    if (yPosition > 220) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFillColor(245, 247, 250);
    doc.rect(10, yPosition - 5, 190, 10, 'F');
    
    doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Performance Metrics', 14, yPosition);
    
    yPosition += 10;

    const metricsData = [
      ['Volunteer Retention Rate', '87%', 'Excellent'],
      ['Event Completion Rate', '92%', 'Excellent'],
      ['Average Volunteer Hours', '24 hrs', 'Good'],
      ['Volunteer Satisfaction Score', '4.5/5', 'Excellent'],
    ];

    autoTable(doc, {
      startY: yPosition,
      head: [['Metric', 'Score', 'Status']],
      body: metricsData,
      theme: 'grid',
      headStyles: {
        fillColor: secondaryColor,
        textColor: [255, 255, 255],
        fontSize: 11,
        fontStyle: 'bold',
        halign: 'center'
      },
      bodyStyles: {
        fontSize: 10,
      },
      columnStyles: {
        0: { cellWidth: 80, fontStyle: 'bold' },
        1: { cellWidth: 50, halign: 'center', textColor: primaryColor, fontStyle: 'bold', fontSize: 12 },
        2: { cellWidth: 50, halign: 'center', textColor: accentColor, fontStyle: 'bold' }
      },
      margin: { left: 14, right: 14 },
    });

    // ==================== FOOTER ====================
    const pageCount = doc.internal.getNumberOfPages();
    
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      
      doc.setFillColor(250, 250, 250);
      doc.rect(0, 282, 210, 15, 'F');
      
      doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setLineWidth(0.5);
      doc.line(14, 283, 196, 283);
      
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text('NayePankh Foundation - Empowering Communities Through Volunteering', 105, 288, { align: 'center' });
      doc.text(`Page ${i} of ${pageCount}`, 196, 293, { align: 'right' });
      doc.text('Confidential Report', 14, 293);
    }

    // ==================== SAVE PDF ====================
    const fileName = `NayePankh_Report_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
    
    return true;
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw error;
  }
};