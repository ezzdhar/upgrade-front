/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { apiClient } from "@/core/api/api-client";
import { toast } from "react-hot-toast";

const PREDEFINED_ENDPOINTS = [
  { path: "/social-login", method: "POST", summary: "Social Login" },
  { path: "/register", method: "POST", summary: "Register" },
  { path: "/login", method: "POST", summary: "Login" },
  { path: "/categories", method: "GET", summary: "Categories" },
  { path: "/sub-categories", method: "GET", summary: "Sub Categories" },
  { path: "/banners", method: "GET", summary: "Banners" },
  { path: "/notifications", method: "GET", summary: "Get Notifications" },
  { path: "/profile", method: "GET", summary: "User Profile" },
  { path: "/data", method: "GET", summary: "Site Data (About/Legal)" },
  { path: "/data/faqs", method: "GET", summary: "FAQs" },
  { path: "/courses", method: "GET", summary: "Courses List" },
  {
    path: "/courses/adar-almsharyaa-alahtrafy-pmp",
    method: "GET",
    summary: "Course Details (Sample)",
  },
  {
    path: "/courses/reviews/adar-almsharyaa-alahtrafy-pmp",
    method: "GET",
    summary: "Course Reviews",
  },
  { path: "/courses/add/review", method: "POST", summary: "Add Review" },
  { path: "/favorites", method: "GET", summary: "Get Favorites" },
  { path: "/favorites/toggle", method: "POST", summary: "Toggle Favorite" },
];

export default function ApiTestPlayground() {
  const [method, setMethod] = useState("GET");
  const [endpoint, setEndpoint] = useState("");
  const [requestBody, setRequestBody] = useState("");
  const [authToken, setAuthToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<unknown>(null);
  const [error, setError] = useState<any>(null);

  const handleRun = async () => {
    setLoading(true);
    setResponse(null);
    setError(null);

    try {
      let body = undefined;
      if (method !== "GET" && requestBody.trim()) {
        try {
          body = JSON.parse(requestBody);
        } catch {
          toast.error("Invalid JSON in Request Body");
          setLoading(false);
          return;
        }
      }

      const res = await apiClient({
        endpoint,
        method,
        body: body ? JSON.stringify(body) : undefined,
        authToken: authToken.trim() || undefined,
      });

      setResponse(res);
      toast.success("Request Successful!");
    } catch (err: any) {
      console.error("API Test Error:", err);
      setError(err);
      toast.error(err.message || "Request Failed");
    } finally {
      setLoading(false);
    }
  };

  const selectEndpoint = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = PREDEFINED_ENDPOINTS.find(
      (ep) => ep.path === e.target.value,
    );
    if (selected) {
      setEndpoint(selected.path);
      setMethod(selected.method);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="border-b pb-6">
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">
            API Test <span className="text-blue-600">Playground</span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Test any backend endpoint with custom payloads and authentication.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Form Section */}
          <section className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
              <span className="w-2 h-6 bg-blue-600 rounded-full" />
              Request Configuration
            </h2>

            {/* Predefined Selection */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Predefined Routes
              </label>
              <select
                onChange={selectEndpoint}
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="">Select an endpoint...</option>
                {PREDEFINED_ENDPOINTS.map((ep) => (
                  <option key={ep.path} value={ep.path}>
                    {ep.method} - {ep.summary} ({ep.path})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex gap-4">
              {/* Method */}
              <div className="w-1/3">
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Method
                </label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 font-bold"
                >
                  <option>GET</option>
                  <option>POST</option>
                  <option>PUT</option>
                  <option>DELETE</option>
                </select>
              </div>

              {/* Endpoint */}
              <div className="flex-1">
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Endpoint URL
                </label>
                <input
                  type="text"
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                  placeholder="/api/v1/..."
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Auth Token Override */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Bearer Token Override (Optional)
              </label>
              <input
                type="text"
                value={authToken}
                onChange={(e) => setAuthToken(e.target.value)}
                placeholder="Leave blank to use current auth cookie"
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono"
              />
            </div>

            {/* Request Body */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Request Body (JSON)
              </label>
              <textarea
                value={requestBody}
                onChange={(e) => setRequestBody(e.target.value)}
                rows={6}
                placeholder='{ "key": "value" }'
                className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <button
              onClick={handleRun}
              disabled={loading || !endpoint}
              className={`w-full h-14 rounded-2xl font-black text-lg transition-all shadow-lg active:scale-95 ${
                loading
                  ? "bg-slate-300"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {loading ? "Running Request..." : "FIRE REQUEST 🚀"}
            </button>
          </section>

          {/* Response Section */}
          <section className="bg-[#1E293B] p-8 rounded-3xl shadow-xl border border-slate-800 min-h-[600px] flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-2 h-6 bg-emerald-500 rounded-full" />
                Response Console
              </h2>
              {response && (
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/30">
                  SUCCESS
                </span>
              )}
              {error && (
                <span className="px-3 py-1 bg-rose-500/20 text-rose-400 text-xs font-bold rounded-lg border border-rose-500/30">
                  ERROR {error.status}
                </span>
              )}
            </div>

            <div className="flex-1 bg-slate-900/50 rounded-2xl p-6 font-mono text-xs overflow-auto relative">
              {loading ? (
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mr-3" />
                  Waiting for backend...
                </div>
              ) : response ? (
                <pre className="text-emerald-400 whitespace-pre-wrap">
                  {JSON.stringify(response, null, 2)}
                </pre>
              ) : error ? (
                <div className="text-rose-400">
                  <p className="font-bold text-sm mb-2">Error Message:</p>
                  <pre className="whitespace-pre-wrap mb-4">
                    {error.message}
                  </pre>
                  {error.errors && (
                    <>
                      <p className="font-bold text-sm mb-2 text-rose-300">
                        Validation Errors:
                      </p>
                      <pre className="text-xs">
                        {JSON.stringify(error.errors, null, 2)}
                      </pre>
                    </>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-600 text-center uppercase tracking-widest font-bold">
                  NO REQUEST EXECUTED
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
