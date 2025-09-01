import React from "react";
import UrlForm from "./components/UrlForm";
import UrlList from "./components/UrlList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">BeShorter - URL Shortener</h1>
      <UrlForm />
      <UrlList />
    </div>
  );
};

export default App;
