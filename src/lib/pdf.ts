import { jsPDF } from "jspdf";
import { format } from "date-fns";

export interface ChatMessage {
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export function downloadChatAsPDF(messages: ChatMessage[], birthDetails: { date: string; time: string; place: string }) {
  const doc = new jsPDF();
  let y = 20;
  const margin = 20;
  const pageWidth = doc.internal.pageSize.getWidth();
  const contentWidth = pageWidth - 2 * margin;

  // Title
  doc.setFontSize(22);
  doc.setTextColor(90, 90, 64); // Olive color from Recipe 6
  doc.text("Jyotish AI - Astrology Reading", margin, y);
  y += 15;

  // Birth Details
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text(`Birth Date: ${birthDetails.date}`, margin, y);
  y += 7;
  doc.text(`Birth Time: ${birthDetails.time}`, margin, y);
  y += 7;
  doc.text(`Birth Place: ${birthDetails.place}`, margin, y);
  y += 15;

  doc.setDrawColor(200, 200, 200);
  doc.line(margin, y - 5, pageWidth - margin, y - 5);

  // Messages
  messages.forEach((msg) => {
    const role = msg.role === "user" ? "You" : "Jyotish AI";
    const dateStr = format(msg.timestamp, "MMM d, yyyy HH:mm");
    
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    
    // Check for page break before message header
    if (y > doc.internal.pageSize.getHeight() - margin - 15) {
      doc.addPage();
      y = 20;
    }

    doc.text(`${role} (${dateStr}):`, margin, y);
    y += 7;

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    // Split text to fit page width
    const lines = doc.splitTextToSize(msg.text, contentWidth);
    
    // Print lines one by one to handle pagination correctly
    lines.forEach((line: string) => {
      if (y > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, margin, y);
      y += 7;
    });
    y += 5; // Extra space between messages
  });

  doc.save(`Astrology_Reading_${format(new Date(), "yyyyMMdd_HHmm")}.pdf`);
}
