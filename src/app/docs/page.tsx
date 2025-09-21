import Link from "next/link";
import {
  FaSearch,
  FaCode,
  FaPalette,
  FaServer,
  FaChartBar,
  FaWrench,
  FaBook,
} from "react-icons/fa";

// Mock data for demonstration
const mockDocs = [
  {
    id: "sample",
    title: "Getting Started with React",
    description:
      "A beginner-friendly guide to React development with practical examples and best practices.",
    category: "programming",
    author: "John Doe",
    createdAt: "2025-01-15",
    views: 1250,
    likes: 89,
  },
  {
    id: 2,
    title: "CSS Grid Layout Guide",
    description:
      "Master CSS Grid with this comprehensive guide covering all the essential concepts and real-world examples.",
    category: "design",
    author: "Jane Smith",
    createdAt: "2025-01-14",
    views: 980,
    likes: 67,
  },
  {
    id: 3,
    title: "Docker for Beginners",
    description:
      "Learn Docker from scratch with step-by-step tutorials and practical containerization examples.",
    category: "devops",
    author: "Mike Johnson",
    createdAt: "2025-01-13",
    views: 2100,
    likes: 156,
  },
  {
    id: 4,
    title: "Python Data Analysis with Pandas",
    description:
      "Complete guide to data manipulation and analysis using Python's Pandas library.",
    category: "data",
    author: "Sarah Wilson",
    createdAt: "2025-01-12",
    views: 1800,
    likes: 134,
  },
  {
    id: 5,
    title: "VS Code Productivity Tips",
    description:
      "Boost your coding productivity with these essential VS Code shortcuts, extensions, and workflows.",
    category: "tools",
    author: "Alex Chen",
    createdAt: "2025-01-11",
    views: 3200,
    likes: 245,
  },
  {
    id: 6,
    title: "Git Workflow Best Practices",
    description:
      "Learn professional Git workflows including branching strategies, commit conventions, and collaboration patterns.",
    category: "programming",
    author: "David Brown",
    createdAt: "2025-01-10",
    views: 1500,
    likes: 112,
  },
];

const categories = [
  { id: "programming", name: "Programming", icon: FaCode, color: "blue" },
  { id: "design", name: "Design", icon: FaPalette, color: "green" },
  { id: "devops", name: "DevOps", icon: FaServer, color: "purple" },
  { id: "data", name: "Data Science", icon: FaChartBar, color: "orange" },
  { id: "tools", name: "Tools", icon: FaWrench, color: "gray" },
];

const getCategoryIcon = (category: string) => {
  const cat = categories.find((c) => c.id === category);
  return cat ? cat.icon : FaBook;
};

const getCategoryColor = (category: string) => {
  const cat = categories.find((c) => c.id === category);
  return cat ? cat.color : "gray";
};

export default function DocsPage() {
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
              <Link href="/docs" className="text-blue-600 font-medium">
                Browse Docs
              </Link>
              <Link
                href="/create"
                className="text-gray-600 hover:text-gray-800 transition-colors"
              >
                Create Doc
              </Link>
              <Link
                href="/about"
                className="text-gray-600 hover:text-gray-800 transition-colors"
              >
                About
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Browse Documentation
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Discover simplified documentation for tools and technologies
          </p>

          {/* Search Bar */}
          <div className="relative max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search documentation..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Categories
              </h2>
              <div className="space-y-2">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  const count = mockDocs.filter(
                    (doc) => doc.category === category.id
                  ).length;

                  return (
                    <Link
                      key={category.id}
                      href={`/docs/category/${category.id}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div
                        className={`w-8 h-8 bg-${category.color}-100 rounded-lg flex items-center justify-center group-hover:bg-${category.color}-200 transition-colors`}
                      >
                        <IconComponent
                          className={`text-${category.color}-600 text-sm`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">
                          {category.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {count} docs
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content - Documentation List */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                All Documentation
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="newest">Newest</option>
                  <option value="popular">Most Popular</option>
                  <option value="liked">Most Liked</option>
                </select>
              </div>
            </div>

            <div className="grid gap-6">
              {mockDocs.map((doc) => {
                const IconComponent = getCategoryIcon(doc.category);
                const color = getCategoryColor(doc.category);

                return (
                  <Link
                    key={doc.id}
                    href={`/docs/${doc.id}`}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors group"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center group-hover:bg-${color}-200 transition-colors`}
                      >
                        <IconComponent
                          className={`text-${color}-600 text-lg`}
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {doc.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {doc.description}
                        </p>

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>By {doc.author}</span>
                          <span>•</span>
                          <span>
                            {new Date(doc.createdAt).toLocaleDateString()}
                          </span>
                          <span>•</span>
                          <span>{doc.views} views</span>
                          <span>•</span>
                          <span>{doc.likes} likes</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-8">
              <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Load More Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
