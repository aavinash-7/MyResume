import React, { useRef } from "react";
import ReactToPrint from "react-to-print";

function Resume() {
  const resumeRef = useRef();

  return (
    <div>
      <ReactToPrint
        trigger={() => <button>Download PDF</button>}
        content={() => resumeRef.current}
      />

      <div ref={resumeRef}>
        {/* YOUR EXISTING RESUME CODE */}
      </div>
    </div>
  );
}

export default Resume;
