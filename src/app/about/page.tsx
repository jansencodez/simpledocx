import Link from "next/link";
import {
  FaBook,
  FaUsers,
  FaLightbulb,
  FaHeart,
  FaCode,
  FaRocket,
} from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <FaBook className="text-white text-sm" />
              </div>
              <h1 className="text-xl font-semibold text-gray-800">
                Simple Docx
              </h1>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/docs"
                className="text-gray-600 hover:text-gray-800 transition-colors"
              >
                Browse Docs
              </Link>
              <Link
                href="/create"
                className="text-gray-600 hover:text-gray-800 transition-colors"
              >
                Create Doc
              </Link>
              <Link href="/about" className="text-blue-600 font-medium">
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            About Simple Docx
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We believe that great documentation should be simple, clear, and
            accessible to everyone. No matter your technical background, you
            should be able to understand and create documentation.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FaRocket className="text-blue-600 text-xl" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Our Mission
              </h2>
              <p className="text-gray-600 text-lg">
                To democratize knowledge sharing by making documentation
                creation simple, intuitive, and accessible to everyone.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                The Problem
              </h3>
              <p className="text-gray-600">
                Traditional documentation is often complex, overwhelming, and
                written in technical jargon that excludes many people. This
                creates barriers to learning and knowledge sharing.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Our Solution
              </h3>
              <p className="text-gray-600">
                Simple Docx provides an intuitive platform where anyone can
                create clear, well-structured documentation using our
                block-based editor, making knowledge accessible to all.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FaLightbulb className="text-green-600 text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Simplicity
              </h3>
              <p className="text-gray-600">
                We believe in the power of simple, clear communication that
                everyone can understand.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-purple-600 text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Community
              </h3>
              <p className="text-gray-600">
                Knowledge sharing is a collaborative effort. We foster a
                supportive community of learners and teachers.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FaHeart className="text-orange-600 text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Accessibility
              </h3>
              <p className="text-gray-600">
                Everyone deserves access to quality documentation, regardless of
                their technical background or experience level.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What Makes Us Different
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FaCode className="text-blue-600 text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Block-Based Editor
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Create rich documentation using our intuitive block-based
                    editor with support for text, code, images, and more.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FaBook className="text-green-600 text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Organized Categories
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Find and organize documentation by categories like
                    Programming, Design, DevOps, and more.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FaUsers className="text-purple-600 text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Community Driven
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Built by the community, for the community. Share your
                    knowledge and help others learn.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FaLightbulb className="text-orange-600 text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Beginner Friendly
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Designed with beginners in mind. No technical jargon, just
                    clear explanations and practical examples.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Our Story
          </h2>
          <div className="prose max-w-none text-gray-600">
            <p className="text-lg mb-4">
              Simple Docx was born out of frustration with overly complex
              documentation. As developers and learners ourselves, we've
              experienced the pain of trying to understand tools and
              technologies through poorly written, jargon-heavy documentation.
            </p>
            <p className="text-lg mb-4">
              We realized that the problem wasn't just with individual
              documentation pieces, but with the tools and platforms available
              for creating documentation. Most were either too complex for
              beginners or too simplistic for advanced users.
            </p>
            <p className="text-lg">
              So we built Simple Docx - a platform that makes it easy for anyone
              to create clear, well-structured documentation that actually helps
              people learn and understand. Whether you're documenting a new
              programming language, explaining a design tool, or sharing tips
              about your favorite productivity app, Simple Docx gives you the
              tools to create documentation that makes a difference.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-blue-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Start creating documentation today and help make knowledge more
            accessible to everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/create"
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              Create Your First Doc
            </Link>
            <Link
              href="/docs"
              className="px-6 py-3 border border-blue-400 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Browse Documentation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

