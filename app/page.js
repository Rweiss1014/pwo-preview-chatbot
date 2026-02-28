"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import ChatPanel from "./components/ChatPanel";

const PdfViewer = dynamic(() => import("./components/PdfViewer"), {
  ssr: false,
  loading: () => <div style={{ padding: 20, color: "#888" }}>Loading PDF...</div>,
});

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const [messages, setMessages] = useState([]);

  return (
    <div className="app">
      <div className="pdf-pane">
        <PdfViewer currentPage={currentPage} onPageChange={setCurrentPage} />
      </div>
      <div className="chat-pane">
        <ChatPanel
          messages={messages}
          setMessages={setMessages}
          onCitationClick={(pageNumber) => setCurrentPage(pageNumber)}
        />
      </div>
    </div>
  );
}
