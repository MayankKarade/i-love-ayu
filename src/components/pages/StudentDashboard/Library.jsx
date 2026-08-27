import { useMemo, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import {
  MdBookmark,
  MdFilterList,
  MdOutlineBookmarkBorder,
} from "react-icons/md";

const libraryItems = [
  {
    id: 1,
    type: "e-books",
    title: "Charaka Samhita - Vol 1",
    author: "Dr. Vasant Lad",
    category: "Charaka Samhita",
    badge: "Core Text",
    image: "/images/dashboard/book-1.png",
  },
  {
    id: 2,
    type: "e-books",
    title: "Sushruta Samhita",
    author: "Prof. K. R. Srikantha Murthy",
    category: "Sushruta Samhita",
    badge: "Surgery",
    image: "/images/dashboard/book-2.png",
  },
  {
    id: 3,
    type: "e-books",
    title: "Ayurvedic Anatomy (Rachana Sharir)",
    author: "Dr. Sunil Kumar",
    category: "Ashtanga Hridaya",
    badge: "Anatomy",
    image: "/images/dashboard/book-3.png",
  },
  {
    id: 4,
    type: "e-books",
    title: "Dravyaguna Vijnana",
    author: "Dr. J.L.N. Sastry",
    category: "Materia Medica",
    badge: "Materia Medica",
    image: "/images/dashboard/book-4.png",
  },
  {
    id: 5,
    type: "notes",
    title: "Charaka Samhita Notes",
    author: "Faculty Notes",
    category: "Charaka Samhita",
    badge: "Notes",
    image: "/images/dashboard/book-1.png",
  },
  {
    id: 6,
    type: "notes",
    title: "Sushruta Samhita Notes",
    author: "Faculty Notes",
    category: "Sushruta Samhita",
    badge: "Notes",
    image: "/images/dashboard/book-2.png",
  },
  {
    id: 7,
    type: "anatomy",
    title: "Human Anatomy Diagrams",
    author: "Dr. Sunil Kumar",
    category: "Ashtanga Hridaya",
    badge: "Anatomy",
    image: "/images/dashboard/book-3.png",
  },
];

const libraryTabs = [
  {
    id: "e-books",
    label: "E-Books",
  },
  {
    id: "notes",
    label: "Notes",
  },
  {
    id: "anatomy",
    label: "Anatomy Diagrams",
  },
];

const categories = [
  "All Categories",
  "Sushruta Samhita",
  "Charaka Samhita",
  "Ashtanga Hridaya",
  "Materia Medica",
];

const Library = () => {
  const [activeTab, setActiveTab] = useState("e-books");
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [bookmarkedItems, setBookmarkedItems] = useState([]);

  const filteredItems = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return libraryItems.filter((item) => {
      const matchesTab = item.type === activeTab;

      const matchesCategory =
        activeCategory === "All Categories" || item.category === activeCategory;

      const matchesSearch =
        !normalizedSearch ||
        item.title.toLowerCase().includes(normalizedSearch) ||
        item.author.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch) ||
        item.badge.toLowerCase().includes(normalizedSearch);

      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [activeTab, activeCategory, searchTerm]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setActiveCategory("All Categories");
  };

  const toggleBookmark = (itemId) => {
    setBookmarkedItems((currentItems) => {
      if (currentItems.includes(itemId)) {
        return currentItems.filter((id) => id !== itemId);
      }

      return [...currentItems, itemId];
    });
  };

  return (
    <main className="flex w-full flex-col gap-8 px-20 py-12">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <h1 className="text-[48px] font-bold text-text-primary">
          Digital Library
        </h1>

        {/* Search and filter */}
        <div className="flex flex-row gap-4">
          <div
            className="
              flex flex-1 items-center
              rounded-[12px] bg-bg-whitish px-6
              transition-shadow duration-300
              focus-within:shadow-[0_0_0_2px_rgba(14,135,39,0.15)]
            "
          >
            <AiOutlineSearch className="h-5 w-5 shrink-0 text-placeholder" />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="
                w-full bg-transparent
                px-4 py-[18px]
                text-text-primary outline-none
                placeholder:text-placeholder
              "
              placeholder="Search books, authors, or topics..."
              aria-label="Search library"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((currentValue) => !currentValue)}
            aria-expanded={showFilters}
            className={`
              flex shrink-0 items-center justify-center
              gap-2 rounded-[12px] px-6
              text-sm font-semibold text-text-primary
              outline-none
              transition-all duration-300
              focus-visible:ring-2 focus-visible:ring-bg-primary/30
              ${
                showFilters ? "bg-[#DDE5D7]" : "bg-[#E4EADE] hover:bg-[#DDE5D7]"
              }
            `}
          >
            <MdFilterList className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Resource-type tabs */}
      <div
        className="
          flex w-full flex-row gap-2
          border-b-2 border-bg-third/30 pb-2
        "
        role="tablist"
        aria-label="Library resource types"
      >
        {libraryTabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`
                rounded-full px-6 py-2
                text-[14px] font-bold
                outline-none
                transition-all duration-300
                focus-visible:ring-2 focus-visible:ring-bg-primary/30
                ${
                  isActive
                    ? "bg-success-subtle text-text-forth"
                    : "text-text-secondary hover:bg-success-subtle/50"
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Category filters */}
      <div
        className={`
          grid transition-all duration-300 ease-out
          ${
            showFilters
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }
        `}
      >
        <div className="overflow-hidden">
          <div className="flex w-full flex-row gap-3 overflow-x-auto pb-1">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`
                    shrink-0 rounded-full
                    border-[1.5px] px-4 py-[5px]
                    text-xs font-medium
                    outline-none
                    transition-all duration-300
                    focus-visible:ring-2 focus-visible:ring-bg-primary/30
                    ${
                      isActive
                        ? "border-bg-forth bg-success-subtle/30 text-text-forth"
                        : "border-bg-third text-text-secondary hover:border-bg-forth hover:text-text-forth"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Library cards */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          {filteredItems.map((item, index) => {
            const isBookmarked = bookmarkedItems.includes(item.id);

            return (
              <article
                key={item.id}
                className="
                  flex min-w-0 flex-col
                  overflow-hidden rounded-[24px]
                  border border-bg-third/30 bg-white
                  p-4
                  opacity-0
                  shadow-[0_5px_16px_rgba(14,135,39,0.03)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_15px_35px_rgba(14,135,39,0.10)]
                  animate-[libraryCardIn_500ms_ease-out_forwards]
                  col-span-1
                "
                style={{
                  animationDelay: `${index * 90}ms`,
                }}
              >
                {/* Book image */}
                <div className="relative h-[218px] w-full overflow-hidden rounded-[14px] bg-bg-whitish">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="
                      block h-full w-full object-cover
                      transition-transform duration-500 ease-out
                      hover:scale-[1.03]
                    "
                    loading="lazy"
                  />

                  <span
                    className="
                      absolute left-1/2 top-4
                      -translate-x-1/2
                      whitespace-nowrap
                      rounded-full bg-success-subtle
                      px-4 py-1
                      text-xs font-semibold text-text-forth
                    "
                  >
                    {item.badge}
                  </span>
                </div>

                {/* Book information */}
                <div className="flex flex-1 flex-col pt-5">
                  <h2
                    className="
                      text-[24px] font-semibold
                      leading-[1.4] text-text-primary
                    "
                  >
                    {item.title}
                  </h2>

                  <p className="mt-1 text-[16px] leading-6 text-text-secondary">
                    {item.author}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-1 pt-8">
                    <button
                      type="button"
                      className="
                        rounded-[8px] bg-bg-primary
                        px-3 py-3
                        text-sm font-bold text-white
                        outline-none
                        transition-all duration-300
                        hover:bg-bg-hover-primary
                        focus-visible:ring-2
                        focus-visible:ring-bg-primary/30
                      "
                    >
                      Read Now
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleBookmark(item.id)}
                      aria-label={
                        isBookmarked
                          ? `Remove ${item.title} from bookmarks`
                          : `Add ${item.title} to bookmarks`
                      }
                      aria-pressed={isBookmarked}
                      className="
                        flex h-10 w-10 items-center justify-center
                        rounded-full text-text-forth
                        outline-none
                        transition-all duration-300
                        hover:bg-success-subtle
                        focus-visible:ring-2
                        focus-visible:ring-bg-primary/30
                      "
                    >
                      {isBookmarked ? (
                        <MdBookmark className="h-6 w-6" />
                      ) : (
                        <MdOutlineBookmarkBorder className="h-6 w-6" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[24px] bg-white px-6 py-14 text-center">
          <p className="text-[18px] font-bold text-text-primary">
            No library resources found
          </p>

          <p className="mt-2 text-sm text-text-secondary">
            Try another search term, resource type, or category.
          </p>
        </div>
      )}

      {/* Card entrance animation */}
      <style>
        {`
          @keyframes libraryCardIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </main>
  );
};

export default Library;
