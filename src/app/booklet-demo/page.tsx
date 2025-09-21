"use client";

import { useState, useEffect } from "react";
import {
  MultiPageEditor,
  MultiPageRenderer,
  Document,
  Page,
  Block,
  createDocument,
  createPage,
  createBlock,
  createTextSegment,
} from "block-text";
import { FaEye, FaEdit, FaSave, FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export default function BookletDemoPage() {
  const [document, setDocument] = useState<Document | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Load saved document or create a sample one
    const saved = localStorage.getItem("booklet-demo-document");
    if (saved) {
      try {
        setDocument(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to load saved document:", error);
        createSampleDocument();
      }
    } else {
      createSampleDocument();
    }

    // Initialize dark mode
    const savedTheme = localStorage.getItem("booklet-demo-theme");
    if (savedTheme) {
      setIsDarkMode(savedTheme === "dark");
    } else {
      setIsDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
  }, []);

  const createSampleDocument = () => {
    const sampleDocument = createDocument("Complete React Guide", [
      createPage("Introduction", [
        createBlock("heading", { level: 1 }, [
          createTextSegment("Complete React Guide"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Welcome to this comprehensive guide to React development. This booklet covers everything from basic concepts to advanced patterns."
          ),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("What You'll Learn"),
        ]),
        createBlock("bullet_list", {
          children: [
            createBlock("paragraph", "", [
              createTextSegment(
                "React fundamentals and component architecture"
              ),
            ]),
            createBlock("paragraph", "", [
              createTextSegment("State management and lifecycle methods"),
            ]),
            createBlock("paragraph", "", [
              createTextSegment("Advanced patterns and best practices"),
            ]),
            createBlock("paragraph", "", [
              createTextSegment("Real-world project examples"),
            ]),
          ],
        }),
        createBlock("callout", { type: "info", icon: "💡" }, [
          createTextSegment(
            "This is a multi-page document. Use the navigation to move between pages!"
          ),
        ]),
      ]),

      createPage("Getting Started", [
        createBlock("heading", { level: 1 }, [
          createTextSegment("Getting Started with React"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "React is a JavaScript library for building user interfaces. Let's start with the basics."
          ),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Installation"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment("You can add React to your project using npm:"),
        ]),
        createBlock("code", { language: "bash" }, [
          createTextSegment("npm install react react-dom"),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Your First Component"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment("Here's a simple React component:"),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="World" />
    </div>
  );
}`),
        ]),
      ]),

      createPage("Components Deep Dive", [
        createBlock("heading", { level: 1 }, [
          createTextSegment("Components Deep Dive"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Components are the building blocks of React applications. Let's explore them in detail."
          ),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Functional Components"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Functional components are JavaScript functions that return JSX:"
          ),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`function MyComponent({ title, children }) {
  return (
    <div className="component">
      <h2>{title}</h2>
      {children}
    </div>
  );
}`),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Class Components"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Class components use ES6 classes and have access to lifecycle methods:"
          ),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`class MyClassComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}`),
        ]),
      ]),

      createPage("State Management", [
        createBlock("heading", { level: 1 }, [
          createTextSegment("State Management"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "State allows components to manage and respond to changes in data."
          ),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("useState Hook"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "The useState hook is the most common way to add state to functional components:"
          ),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("useEffect Hook"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "The useEffect hook allows you to perform side effects in functional components:"
          ),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`import { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/data')
      .then(response => response.json())
      .then(data => setData(data));
  }, []); // Empty dependency array means this runs once

  return <div>{data ? data.title : 'Loading...'}</div>;
}`),
        ]),
      ]),

      createPage("Advanced Patterns", [
        createBlock("heading", { level: 1 }, [
          createTextSegment("Advanced Patterns"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Once you master the basics, these advanced patterns will help you build more complex applications."
          ),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Custom Hooks"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Custom hooks let you extract component logic into reusable functions:"
          ),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

function Counter() {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}`),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Context API"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Context provides a way to pass data through the component tree without having to pass props down manually at every level:"
          ),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`const ThemeContext = React.createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className={theme}
    >
      Toggle Theme
    </button>
  );
}`),
        ]),
      ]),

      createPage("Best Practices", [
        createBlock("heading", { level: 1 }, [
          createTextSegment("Best Practices"),
        ]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Following these best practices will help you write maintainable and performant React code."
          ),
        ]),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Component Design"),
        ]),
        createBlock("bullet_list", {
          children: [
            createBlock("paragraph", "", [
              createTextSegment(
                "Keep components small and focused on a single responsibility"
              ),
            ]),
            createBlock("paragraph", "", [
              createTextSegment(
                "Use descriptive names for components and props"
              ),
            ]),
            createBlock("paragraph", "", [
              createTextSegment("Extract reusable logic into custom hooks"),
            ]),
          ],
        }),
        createBlock("heading", { level: 2 }, [
          createTextSegment("Performance Optimization"),
        ]),
        createBlock("bullet_list", {
          children: [
            createBlock("paragraph", "", [
              createTextSegment("Use React.memo for expensive components"),
            ]),
            createBlock("paragraph", "", [
              createTextSegment("Implement proper key props for lists"),
            ]),
            createBlock("paragraph", "", [
              createTextSegment(
                "Avoid creating objects and functions in render"
              ),
            ]),
          ],
        }),
        createBlock("heading", { level: 2 }, [createTextSegment("Testing")]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Write tests for your components using React Testing Library:"
          ),
        ]),
        createBlock("code", { language: "jsx" }, [
          createTextSegment(`import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('increments counter when button is clicked', () => {
  render(<Counter />);
  const button = screen.getByRole('button', { name: /increment/i });
  fireEvent.click(button);
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});`),
        ]),
      ]),

      createPage("Conclusion", [
        createBlock("heading", { level: 1 }, [createTextSegment("Conclusion")]),
        createBlock("paragraph", "", [
          createTextSegment(
            "Congratulations! You've learned the fundamentals of React development."
          ),
        ]),
        createBlock("heading", { level: 2 }, [createTextSegment("Next Steps")]),
        createBlock("bullet_list", {
          children: [
            createBlock("paragraph", "", [
              createTextSegment("Build your first React application"),
            ]),
            createBlock("paragraph", "", [
              createTextSegment("Explore React Router for navigation"),
            ]),
            createBlock("paragraph", "", [
              createTextSegment(
                "Learn about state management libraries like Redux"
              ),
            ]),
            createBlock("paragraph", "", [
              createTextSegment("Practice with real-world projects"),
            ]),
          ],
        }),
        createBlock("callout", { type: "success", icon: "🎉" }, [
          createTextSegment(
            "You're now ready to build amazing React applications!"
          ),
        ]),
      ]),
    ]);

    setDocument(sampleDocument);
  };

  const saveDocument = () => {
    if (document) {
      localStorage.setItem("booklet-demo-document", JSON.stringify(document));
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    localStorage.setItem("booklet-demo-theme", newDarkMode ? "dark" : "light");
  };

  if (!document) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-gray-50"
      }`}
    >
      {/* Header */}
      <header
        className={`border-b ${
          isDarkMode
            ? "bg-gray-800 border-gray-700"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <FaArrowLeft className="text-gray-600" />
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">SD</span>
              </div>
              <h1
                className={`text-xl font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-800"
                }`}
              >
                Simple Docx
              </h1>
            </Link>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowPreview(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    !showPreview
                      ? "bg-blue-600 text-white"
                      : isDarkMode
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <FaEdit size={12} />
                  Edit
                </button>
                <button
                  onClick={() => setShowPreview(true)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    showPreview
                      ? "bg-blue-600 text-white"
                      : isDarkMode
                      ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <FaEye size={12} />
                  Preview
                </button>
              </div>
              <button
                onClick={saveDocument}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <FaSave size={12} />
                Save
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1
            className={`text-3xl font-bold mb-2 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {document.title}
          </h1>
          <p className={`${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
            Multi-page document demo - {document.pages.length} pages
          </p>
        </div>

        {showPreview ? (
          <MultiPageRenderer document={document} className="min-h-screen" />
        ) : (
          <MultiPageEditor
            document={document}
            onChange={setDocument}
            className="min-h-screen"
            isDarkMode={isDarkMode}
          />
        )}
      </div>
    </div>
  );
}
