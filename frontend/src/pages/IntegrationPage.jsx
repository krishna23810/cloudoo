import React, { useState } from "react";
import { useCloud } from "../context/CloudContext.jsx";
import SnippetsTab from "../components/dashboard/SnippetsTab.jsx";

export default function IntegrationPage() {
  const { apiKeys } = useCloud();
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const handleCopySnippet = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section className="max-w-[1060px] mx-auto px-6 py-10 flex-1">
      <SnippetsTab
        apiKey={apiKeys[0]?.key}
        copiedSnippet={copiedSnippet}
        onCopySnippet={handleCopySnippet}
      />
    </section>
  );
}
