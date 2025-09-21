"use client";

import { useState } from "react";
import {
  BlockRenderer,
  Block,
  createBlock,
  createTextSegment,
} from "block-text";
import {
  FaHeart,
  FaShare,
  FaBookmark,
  FaArrowLeft,
  FaCode,
  FaUser,
  FaCalendar,
  FaEye,
} from "react-icons/fa";
import Link from "next/link";

export default function SampleDocPage() {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Sample documentation content using block-text
  const sampleBlocks: Block[] = [
    createBlock("heading", { level: 1 }, [
      createTextSegment("Getting Started with React"),
    ]),
    createBlock(
      "paragraph",
      "React is a powerful JavaScript library for building user interfaces. This guide will walk you through the basics of React development, from setting up your first project to understanding core concepts like components, props, and state."
    ),

    createBlock("heading", { level: 2 }, [createTextSegment("What is React?")]),
    createBlock(
      "paragraph",
      "React is a library created by Facebook (now Meta) that makes it easy to build interactive user interfaces. Instead of manipulating the DOM directly, you describe what your UI should look like, and React efficiently updates and renders the components when your data changes."
    ),

    createBlock("heading2", "Prerequisites"),
    createBlock("bullet_list", "", {
      children: [
        createBlock(
          "paragraph",
          "Basic knowledge of HTML, CSS, and JavaScript"
        ),
        createBlock("paragraph", "Node.js installed on your computer"),
        createBlock("paragraph", "A code editor like VS Code"),
        createBlock("paragraph", "A modern web browser"),
      ],
    }),

    createBlock("heading2", "Setting Up Your First React App"),
    createBlock(
      "paragraph",
      "The easiest way to create a new React application is using Create React App. This tool sets up your development environment so you can use the latest JavaScript features, provides a nice developer experience, and optimizes your app for production."
    ),

    createBlock("heading3", "Step 1: Create a New React App"),
    createBlock(
      "code_block",
      `npx create-react-app my-first-app
cd my-first-app
npm start`,
      { language: "bash" }
    ),

    createBlock(
      "paragraph",
      "This command creates a new React app in a folder called 'my-first-app' and starts the development server. You should see your app running at http://localhost:3000."
    ),

    createBlock("heading3", "Step 2: Understanding the Project Structure"),
    createBlock(
      "code_block",
      `my-first-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js
│   ├── index.js
│   └── App.css
├── package.json
└── README.md`,
      { language: "text" }
    ),

    createBlock("heading2", "Understanding Components"),
    createBlock(
      "paragraph",
      "Components are the building blocks of React applications. A component is a reusable piece of UI that can accept input (called props) and return React elements describing what should appear on the screen."
    ),

    createBlock("heading3", "Function Components"),
    createBlock(
      "code_block",
      `function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Usage
<Welcome name="Sara" />`,
      { language: "jsx" }
    ),

    createBlock("heading3", "Class Components"),
    createBlock(
      "code_block",
      `class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}`,
      { language: "jsx" }
    ),

    createBlock("heading2", "Props and State"),
    createBlock(
      "paragraph",
      "Props and state are two important concepts in React that help you manage data in your application."
    ),

    createBlock("heading3", "Props"),
    createBlock(
      "paragraph",
      "Props (short for properties) are how you pass data from parent components to child components. Props are read-only and cannot be modified by the child component."
    ),

    createBlock(
      "code_block",
      `function UserCard(props) {
  return (
    <div className="user-card">
      <h2>{props.name}</h2>
      <p>Email: {props.email}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}

// Usage
<UserCard name="John Doe" email="john@example.com" age={25} />`,
      { language: "jsx" }
    ),

    createBlock("heading3", "State"),
    createBlock(
      "paragraph",
      "State is data that can change over time. Unlike props, state is managed within the component and can be updated using the setState function (in class components) or useState hook (in function components)."
    ),

    createBlock(
      "code_block",
      `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`,
      { language: "jsx" }
    ),

    createBlock("heading2", "Handling Events"),
    createBlock(
      "paragraph",
      "React events are named using camelCase, rather than lowercase. With JSX you pass a function as the event handler, rather than a string."
    ),

    createBlock(
      "code_block",
      `function Button() {
  function handleClick() {
    alert('Button clicked!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}`,
      { language: "jsx" }
    ),

    createBlock("heading2", "Conditional Rendering"),
    createBlock(
      "paragraph",
      "In React, you can create distinct components that encapsulate behavior you need. Then, you can render only some of them, depending on the state of your application."
    ),

    createBlock(
      "code_block",
      `function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  }
  return <h1>Please sign up.</h1>;
}`,
      { language: "jsx" }
    ),

    createBlock("heading2", "Lists and Keys"),
    createBlock(
      "paragraph",
      "When rendering lists in React, you need to provide a unique 'key' prop for each item. This helps React identify which items have changed, are added, or are removed."
    ),

    createBlock(
      "code_block",
      `function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
}`,
      { language: "jsx" }
    ),

    createBlock("heading2", "Best Practices"),
    createBlock("bullet_list", "", {
      children: [
        createBlock(
          "paragraph",
          "Keep components small and focused on a single responsibility"
        ),
        createBlock(
          "paragraph",
          "Use meaningful names for your components and props"
        ),
        createBlock("paragraph", "Always provide keys when rendering lists"),
        createBlock(
          "paragraph",
          "Use functional components with hooks for new code"
        ),
        createBlock(
          "paragraph",
          "Keep state as close to where it's used as possible"
        ),
      ],
    }),

    createBlock("heading2", "Common Mistakes to Avoid"),
    createBlock(
      "callout",
      "Don't mutate state directly! Always use setState or the setter function from useState.",
      { icon: "!" }
    ),

    createBlock(
      "code_block",
      `// ❌ Wrong - Don't do this
this.state.count = this.state.count + 1;

// ✅ Correct - Do this instead
this.setState({ count: this.state.count + 1 });

// Or with hooks
setCount(count + 1);`,
      { language: "javascript" }
    ),

    createBlock("heading2", "Next Steps"),
    createBlock(
      "paragraph",
      "Now that you understand the basics of React, here are some topics to explore next:"
    ),

    createBlock("bullet_list", "", {
      children: [
        createBlock(
          "paragraph",
          "Learn about React Hooks (useEffect, useContext, useReducer)"
        ),
        createBlock("paragraph", "Explore React Router for navigation"),
        createBlock(
          "paragraph",
          "Understand state management with Redux or Context API"
        ),
        createBlock("paragraph", "Learn about testing React components"),
        createBlock("paragraph", "Explore performance optimization techniques"),
      ],
    }),

    createBlock("heading2", "Conclusion"),
    createBlock(
      "paragraph",
      "React is a powerful and flexible library that makes building user interfaces enjoyable and efficient. Start with these basics, practice building small projects, and gradually explore more advanced concepts as you become comfortable with the fundamentals."
    ),

    createBlock(
      "callout",
      "Remember: The best way to learn React is by building projects. Start small and gradually increase complexity as you become more comfortable with the concepts.",
      { icon: "?" }
    ),
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/docs"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <FaArrowLeft className="text-sm" />
                <span>Back to Docs</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                  <FaCode className="text-blue-600 text-xs" />
                </div>
                <span className="text-sm text-gray-600">Programming</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  isLiked
                    ? "bg-red-50 text-red-600 border border-red-200"
                    : "border border-gray-300 hover:bg-gray-50"
                }`}
              >
                <FaHeart
                  className={`text-sm ${isLiked ? "fill-current" : ""}`}
                />
                <span className="text-sm">89</span>
              </button>

              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-2 rounded-lg transition-colors ${
                  isBookmarked
                    ? "bg-blue-50 text-blue-600 border border-blue-200"
                    : "border border-gray-300 hover:bg-gray-50"
                }`}
              >
                <FaBookmark
                  className={`text-sm ${isBookmarked ? "fill-current" : ""}`}
                />
              </button>

              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <FaShare className="text-sm text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Document Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-2">
              <FaUser className="text-xs" />
              <span>By John Doe</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-2">
              <FaCalendar className="text-xs" />
              <span>January 15, 2025</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-2">
              <FaEye className="text-xs" />
              <span>1,250 views</span>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-800 text-sm">
              <strong>About this guide:</strong> This is a beginner-friendly
              introduction to React. No prior React experience required, but
              basic JavaScript knowledge is helpful.
            </p>
          </div>
        </div>

        {/* Document Content */}
        <div className="bg-white border border-gray-200 rounded-lg p-8">
          <div className="prose max-w-none">
            <BlockRenderer blocks={sampleBlocks} />
          </div>
        </div>

        {/* Document Footer */}
        <div className="mt-8 bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Was this helpful?
              </h3>
              <p className="text-sm text-gray-600">
                Let us know if this documentation helped you understand React
                better.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
                👍 Yes
              </button>
              <button className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition-colors">
                👎 No
              </button>
            </div>
          </div>
        </div>

        {/* Related Documentation */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Related Documentation
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/docs/sample"
              className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <FaCode className="text-green-600 text-sm" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">
                    React Hooks Deep Dive
                  </h4>
                  <p className="text-sm text-gray-600">
                    Learn about useState, useEffect, and more
                  </p>
                </div>
              </div>
            </Link>

            <Link
              href="/docs/sample"
              className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <FaCode className="text-purple-600 text-sm" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">
                    React Router Guide
                  </h4>
                  <p className="text-sm text-gray-600">
                    Navigation and routing in React apps
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
