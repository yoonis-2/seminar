import React from 'react';
import { Printer, Download, Copy, ArrowLeft, Check } from 'lucide-react';

interface ResultActionsProps {
  studentId: string;
  onBack: () => void;
}

const ResultActions: React.FC<ResultActionsProps> = ({ studentId, onBack }) => {
  const [copied, setCopied] = React.useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    // In a real application, this would generate and download a PDF
    alert('PDF download functionality would be implemented here');
  };

  const handleCopyLink = async () => {
    const resultUrl = `${window.location.origin}?id=${encodeURIComponent(studentId)}`;
    
    try {
      await navigator.clipboard.writeText(resultUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = resultUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center mt-8 print:hidden">
      <button
        onClick={handlePrint}
        className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
        aria-label="Print result"
      >
        <Printer className="h-4 w-4 mr-2" />
        Print
      </button>
      
      <button
        onClick={handleDownloadPdf}
        className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        aria-label="Download PDF"
      >
        <Download className="h-4 w-4 mr-2" />
        Download PDF
      </button>
      
      <button
        onClick={handleCopyLink}
        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label="Copy result link"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 mr-2" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 mr-2" />
            Copy Link
          </>
        )}
      </button>
      
      <button
        onClick={onBack}
        className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        aria-label="Go back to search"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </button>
    </div>
  );
};

export default ResultActions;