"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Archive,
  Boxes,
  ChevronDown,
  Clock3,
  File,
  Inbox,
  LayoutGrid,
  List,
  PanelLeft,
  Pin,
  Plus,
  Search,
  Sparkles,
  Star,
  X,
  type LucideIcon,
} from "lucide-react";
import { Dialog } from "radix-ui";
import Link from "next/link";
import { CURRENT_USER } from "@/lib/mock-data";
import type { getCollections } from "@/lib/db/collections";
import type { getSystemItemTypes } from "@/lib/db/items";
import type { DashboardItem } from "@/types/items";
import {
  getItemTypeSlug,
  TYPE_COLORS,
  TYPE_ICONS,
} from "@/components/dashboard/item-type-presentation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Collections = Awaited<ReturnType<typeof getCollections>>;
type SystemItemTypes = Awaited<ReturnType<typeof getSystemItemTypes>>;

interface NavigationEntry {
  id: string;
  name: string;
  icon?: LucideIcon;
  color?: string;
  count?: number;
  href?: string;
  showProBadge?: boolean;
}

interface SidebarProps {
  filter: string;
  onSelect: (filter: string) => void;
  groups: Record<
    "workspace" | "favorites" | "recent" | "types",
    NavigationEntry[]
  >;
}

function Sidebar({ filter, onSelect, groups }: SidebarProps) {
  function renderGroup(entries: NavigationEntry[], title?: string) {
    return (
      <div>
        {title && (
          <h2 className="mb-2 px-3 text-[10px] tracking-widest text-muted-foreground uppercase">
            {title}
          </h2>
        )}
        <div className="space-y-1">
          {entries.map((entry) => {
            const className = `flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-left text-xs transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-ring ${filter === entry.id ? "bg-white/8 text-white" : "text-muted-foreground"}`;
            const color = TYPE_COLORS[entry.color?.toLowerCase() ?? ""] ?? "";
            const content = (
              <>
                {entry.icon ? (
                  <entry.icon
                    aria-hidden="true"
                    className={`size-4 shrink-0 ${color}`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`grid size-4 shrink-0 place-items-center ${color || "text-muted-foreground"}`}
                  >
                    <span className="size-2 rounded-full bg-current" />
                  </span>
                )}
                {entry.showProBadge ? (
                  <span className="flex min-w-0 flex-1 items-center gap-2">
                    <span className="truncate">{entry.name}</span>
                    <Badge variant="outline" className="h-4 px-1.5 text-[9px] text-muted-foreground">
                      PRO
                    </Badge>
                  </span>
                ) : (
                  <span className="flex-1 truncate">{entry.name}</span>
                )}
                {entry.count !== undefined && (
                  <span className="text-[10px] text-muted-foreground">
                    {entry.count}
                  </span>
                )}
              </>
            );
            return entry.href ? (
              <Link
                key={entry.id}
                href={entry.href}
                aria-current={filter === entry.id ? "page" : undefined}
                className={className}
              >
                {content}
              </Link>
            ) : (
              <button
                key={entry.id}
                onClick={() => onSelect(entry.id)}
                aria-current={filter === entry.id ? "page" : undefined}
                className={className}
              >
                {content}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <Link
        href="/dashboard"
        className="flex h-16 shrink-0 items-center gap-3 border-b px-5 text-sm font-semibold"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary">
          <Archive className="size-4" />
        </span>
        DevStash
      </Link>
      <nav
        aria-label="Workspace navigation"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-4"
      >
        {renderGroup(groups.workspace)}
        <details open className="group">
          <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between rounded-lg px-3 text-xs font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            Collections
            <ChevronDown
              aria-hidden="true"
              className="size-4 group-open:rotate-180"
            />
          </summary>
          <div className="mt-2 space-y-3">
            {groups.favorites.length > 0 &&
              renderGroup(groups.favorites, "Favorite collections")}
            {groups.recent.length > 0 &&
              renderGroup(groups.recent, "Recent collections")}
            <Link
              href="/collections"
              className="flex min-h-10 items-center rounded-lg px-3 text-xs text-muted-foreground hover:bg-white/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              View all collections
            </Link>
          </div>
        </details>
        {renderGroup(groups.types, "Types")}
      </nav>
      <div className="flex items-center gap-3 border-t p-4">
        <Avatar />
        <div>
          <p className="text-xs font-medium">{CURRENT_USER.name}</p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            {CURRENT_USER.plan === "pro" ? "Pro" : "Free"} workspace
          </p>
        </div>
      </div>
    </div>
  );
}
function Avatar() {
  return (
    <span
      aria-label={CURRENT_USER.name}
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-[10px] font-semibold"
    >
      {CURRENT_USER.initials}
    </span>
  );
}

interface ItemCardProps {
  item: DashboardItem;
}
function ItemCard({ item }: ItemCardProps) {
  const Icon = TYPE_ICONS[item.type?.icon ?? ""] ?? File;
  const color =
    TYPE_COLORS[item.type?.color?.toLowerCase() ?? ""] ??
    "border-border text-muted-foreground";
  return (
    <article
      className={`flex min-h-44 flex-col rounded-xl border bg-white/3 p-4 ${color}`}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-lg bg-current/10 p-2">
          <Icon className="size-4" />
        </span>
        <span className="flex items-center gap-2">
          {item.isPinned && (
            <Pin aria-label="Pinned" className="size-3 text-muted-foreground" />
          )}
          <span aria-label={item.isFavorite ? "Favorite" : "Not a favorite"}>
            <Star
              className={`size-4 ${item.isFavorite ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/40"}`}
            />
          </span>
        </span>
      </div>
      <h3 className="mt-4 text-xs font-semibold break-words text-foreground">
        {item.title}
      </h3>
      <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
        {item.description}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <div className="flex min-w-0 flex-wrap gap-1">
          {item.type && (
            <span className="rounded-md bg-white/5 px-2 py-1 text-[9px]">
              {item.type.name}
            </span>
          )}
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="max-w-full rounded-md bg-white/5 px-2 py-1 text-[9px] break-words text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <time
          dateTime={item.updatedAt}
          className="text-[9px] text-muted-foreground"
        >
          {item.updatedAt.slice(0, 10)}
        </time>
      </div>
    </article>
  );
}

interface DashboardProps {
  initialFilter?: string;
  items: DashboardItem[];
  itemTypes: SystemItemTypes;
  collections: Collections;
  collectionSection: ReactNode;
}

export function Dashboard({
  initialFilter = "all",
  items,
  itemTypes,
  collections,
  collectionSection,
}: DashboardProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(initialFilter);
  const [list, setList] = useState(false);
  const [sort, setSort] = useState("updated");
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeDrawer = () => {
      if (desktop.matches) setMobileOpen(false);
    };
    desktop.addEventListener("change", closeDrawer);
    return () => desktop.removeEventListener("change", closeDrawer);
  }, []);
  const select = (value: string) => {
    setFilter(value);
    setMobileOpen(false);
  };
  const favoriteItems = items.filter((item) => item.isFavorite).length;
  const favoriteCollections = collections.filter(
    (collection) => collection.isFavorite,
  );
  const typeCounts = new Map<string, number>();
  for (const item of items) {
    typeCounts.set(item.typeId, (typeCounts.get(item.typeId) ?? 0) + 1);
  }
  const groups: SidebarProps["groups"] = {
    workspace: [
      { id: "all", name: "All items", icon: Boxes, count: items.length },
      {
        id: "inbox",
        name: "Inbox",
        icon: Inbox,
        count: items.filter((item) => !item.collectionId).length,
      },
      { id: "favorites", name: "Favorites", icon: Star, count: favoriteItems },
      { id: "recent", name: "Recently used", icon: Clock3 },
    ],
    favorites: favoriteCollections.map(({ id, name }) => ({
      id,
      name,
      icon: Star,
    })),
    recent: collections
      .slice(0, 6)
      .map(({ id, name, itemCount, contentTypes }) => ({
        id,
        name,
        count: itemCount,
        color: contentTypes[0]?.color ?? undefined,
      })),
    types: itemTypes.map(({ id, name, icon, color }) => {
      const slug = getItemTypeSlug(name);
      return {
        id,
        name: `${name.charAt(0).toUpperCase()}${name.slice(1)}s`,
        icon: TYPE_ICONS[icon ?? ""] ?? File,
        color: color ?? undefined,
        href: `/items/${slug}`,
        count: typeCounts.get(id) ?? 0,
        showProBadge: slug === "files" || slug === "images",
      };
    }),
  };
  const visible = items
    .filter((item) => {
      const matches =
        filter === "all" ||
        (filter === "inbox" && !item.collectionId) ||
        (filter === "favorites" && item.isFavorite) ||
        (filter === "recent" && item.lastUsedAt) ||
        item.typeId === filter ||
        item.collectionId === filter;
      return (
        matches &&
        [
          item.title,
          item.description,
          item.content,
          item.type?.name,
          ...item.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())
      );
    })
    .sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title)
        : (filter === "recent"
            ? (b.lastUsedAt ?? "")
            : b.updatedAt
          ).localeCompare(
            filter === "recent" ? (a.lastUsedAt ?? "") : a.updatedAt,
          ),
    );
  const heading =
    Object.values(groups)
      .flat()
      .find((entry) => entry.id === filter)?.name ?? "All items";
  const overview = filter === "all" && !query.trim();
  const pinned = visible.filter((item) => item.isPinned);
  const displayed = overview
    ? [...visible]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 10)
    : visible;
  if (overview && sort === "title")
    displayed.sort((a, b) => a.title.localeCompare(b.title));
  const itemGrid = list
    ? "grid gap-3"
    : "grid gap-3 lg:grid-cols-2 xl:grid-cols-3";
  const stats = [
    {
      label: "Total items",
      value: items.length,
      icon: Boxes,
      caption: "In your workspace",
    },
    {
      label: "Collections",
      value: collections.length,
      icon: Archive,
      caption: "Ideas, organized",
    },
    {
      label: "Favorite items",
      value: favoriteItems,
      icon: Star,
      caption: "Always close at hand",
    },
    {
      label: "Favorite collections",
      value: favoriteCollections.length,
      icon: Star,
      caption: "Your go-to collections",
    },
  ];
  return (
    <div className="flex min-h-dvh w-full min-w-0">
      <a
        href="#main-content"
        className="sr-only z-50 rounded bg-primary p-3 focus:not-sr-only focus:fixed"
      >
        Skip to main content
      </a>
      {!collapsed && (
        <aside
          id="desktop-sidebar"
          className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r bg-sidebar md:block"
        >
          <Sidebar filter={filter} onSelect={select} groups={groups} />
        </aside>
      )}
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center gap-3 border-b px-4 sm:px-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            aria-controls={collapsed ? undefined : "desktop-sidebar"}
            className="hidden text-muted-foreground md:inline-flex"
          >
            <PanelLeft />
          </Button>
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation"
                className="md:hidden"
              >
                <PanelLeft />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70 md:hidden" />
              <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-72 max-w-[calc(100%-2rem)] border-r bg-sidebar md:hidden">
                <Dialog.Title className="sr-only">
                  Workspace navigation
                </Dialog.Title>
                <Dialog.Description className="sr-only">
                  Browse items, collections, and types.
                </Dialog.Description>
                <Dialog.Close asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close navigation"
                    className="absolute top-4 right-3"
                  >
                    <X />
                  </Button>
                </Dialog.Close>
                <Sidebar filter={filter} onSelect={select} groups={groups} />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          <div className="relative max-w-md min-w-0 flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              ref={searchRef}
              type="search"
              placeholder="Search your stash..."
              aria-label="Search your stash"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-10 bg-white/3 pl-9 sm:pr-24"
            />
            <kbd className="pointer-events-none absolute top-3 right-3 hidden rounded border px-1 text-[10px] text-muted-foreground sm:block">
              Ctrl / ⌘ K
            </kbd>
          </div>
          <div className="ml-auto">
            <Avatar />
          </div>
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto max-w-7xl px-5 py-9 outline-none sm:px-8 lg:px-12 lg:py-12"
        >
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-[10px] font-medium tracking-[0.2em] text-violet-400 uppercase">
                Your workspace
              </p>
              <h1 className="text-2xl font-semibold tracking-tight">
                Welcome back, {CURRENT_USER.name.split(" ")[0]}.
              </h1>
              <p className="mt-2 text-xs text-muted-foreground">
                Keep your best ideas close at hand.
              </p>
            </div>
            <Button disabled title="Item creation is coming in a later phase">
              <Plus />
              New item
            </Button>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border bg-sidebar p-4"
              >
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  {stat.label}
                  <stat.icon className="size-4" />
                </div>
                <p className="mt-4 text-xl font-semibold">{stat.value}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {stat.caption}
                </p>
              </div>
            ))}
          </div>
          {overview && (
            <>
              {collectionSection}
              {pinned.length > 0 && (
                <section className="mt-9" aria-labelledby="pinned-heading">
                  <h2
                    id="pinned-heading"
                    className="mb-4 flex items-center gap-2 text-sm font-semibold"
                  >
                    <Pin
                      aria-hidden="true"
                      className="size-4 text-violet-400"
                    />
                    Pinned items
                  </h2>
                  <div className={itemGrid}>
                    {pinned.map((item) => (
                      <ItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
          <section className="mt-9" aria-labelledby="items-heading">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 id="items-heading" className="text-sm font-semibold">
                  {overview ? "Recent items" : heading}
                </h2>
                <p
                  aria-live="polite"
                  className="mt-1 text-[11px] text-muted-foreground"
                >
                  {displayed.length} {displayed.length === 1 ? "item" : "items"}
                  {overview
                    ? " - Most recently updated, up to 10"
                    : " in your workspace"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label="Sort items"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="h-8 rounded-lg border bg-sidebar px-2 text-[11px] text-muted-foreground"
                >
                  <option value="updated">Recently updated</option>
                  <option value="title">Title A–Z</option>
                </select>
                <div className="flex rounded-lg border p-0.5">
                  <Button
                    variant={list ? "ghost" : "secondary"}
                    size="icon-sm"
                    aria-label="Grid view"
                    aria-pressed={!list}
                    onClick={() => setList(false)}
                  >
                    <LayoutGrid />
                  </Button>
                  <Button
                    variant={list ? "secondary" : "ghost"}
                    size="icon-sm"
                    aria-label="List view"
                    aria-pressed={list}
                    onClick={() => setList(true)}
                  >
                    <List />
                  </Button>
                </div>
              </div>
            </div>
            <div className={itemGrid}>
              {displayed.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
            {!visible.length && (
              <div className="rounded-xl border border-dashed py-16 text-center">
                <Search className="mx-auto mb-3 size-6 text-muted-foreground" />
                <h3 className="text-sm font-medium">No items found</h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  Try another search or choose a different collection.
                </p>
              </div>
            )}
          </section>
          <div className="mt-8 flex items-center gap-4 rounded-xl border border-violet-400/20 bg-violet-400/5 p-5">
            <Sparkles className="size-5 shrink-0 text-violet-400" />
            <div>
              <h2 className="text-xs font-semibold">
                Make your stash work for you
              </h2>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Save a snippet, prompt, or note to start building your personal
                knowledge hub.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
