"use client";

import { useState } from "react";
import {
  BlockEditor,
  BlockRenderer,
  Block,
  createBlock,
  createTextSegment,
} from "block-text";
import { FaSave, FaEye, FaPlus, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export default function CreatePage() {
  const [blocks, setBlocks] = useState<Block[]>([
    createBlock("heading", { level: 1 }, [
      createTextSegment("Documentation Title"),
    ]),
    createBlock("paragraph", "", [
      createTextSegment(
        "Write a brief description of what this documentation covers..."
      ),
    ]),
    createBlock("heading", { level: 2 }, [
      createTextSegment("Getting Started"),
    ]),
    createBlock("paragraph", "", [
      createTextSegment("Explain the basics and prerequisites..."),
    ]),
    createBlock("heading", { level: 2 }, [createTextSegment("Examples")]),
    createBlock("code", { language: "javascript" }, [
      createTextSegment("// Add your code examples here"),
    ]),
    createBlock("heading", { level: 2 }, [createTextSegment("Conclusion")]),
    createBlock("paragraph", "", [
      createTextSegment("Wrap up with key takeaways and next steps..."),
    ]),
  ]);

  const [showPreview, setShowPreview] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [docTitle, setDocTitle] = useState("");
  const [docCategory, setDocCategory] = useState("");
  const [docDescription, setDocDescription] = useState("");

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log("Saving documentation:", {
      title: docTitle,
      category: docCategory,
      description: docDescription,
      blocks,
    });
    alert("Documentation saved! (This is a demo)");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <FaArrowLeft className="text-sm" />
                <span>Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-lg font-semibold text-gray-800">
                Create Documentation
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FaEye className="text-sm" />
                {showPreview ? "Edit" : "Preview"}
              </button>

              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FaSave className="text-sm" />
                Save
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sidebar - Document Info */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Document Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="Enter document title..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a category</option>
                    <option value="programming">Programming</option>
                    <option value="design">Design</option>
                    <option value="devops">DevOps</option>
                    <option value="data">Data Science</option>
                    <option value="tools">Tools</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={docDescription}
                    onChange={(e) => setDocDescription(e.target.value)}
                    placeholder="Brief description of this documentation..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">
                    Quick Actions
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() =>
                        setBlocks([
                          ...blocks,
                          createBlock("heading", { level: 2 }, [
                            createTextSegment("New Section"),
                          ]),
                        ])
                      }
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <FaPlus className="text-xs" />
                      Add Section
                    </button>
                    <button
                      onClick={() =>
                        setBlocks([
                          ...blocks,
                          createBlock("code_block", "// Code example", {
                            language: "javascript",
                          }),
                        ])
                      }
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <FaPlus className="text-xs" />
                      Add Code Block
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {showPreview ? (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {docTitle || "Untitled Documentation"}
                  </h1>
                  {docDescription && (
                    <p className="text-gray-600 mt-2">{docDescription}</p>
                  )}
                </div>
                <BlockRenderer blocks={blocks} />
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-800 mb-2">
                    Content Editor
                  </h2>
                  <p className="text-sm text-gray-600">
                    Use the editor below to create your documentation. You can
                    add different types of blocks like headings, paragraphs,
                    code examples, and more.
                  </p>
                </div>

                <BlockEditor
                  blocks={blocks}
                  onChange={setBlocks}
                  isDarkMode={isDarkMode}
                  className="min-h-[600px]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
