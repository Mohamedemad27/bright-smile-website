import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

import { Card } from "@/shared/ui";

export interface MenuItemData {
  icon: ReactNode;
  label: string;
  right?: ReactNode;
  onClick?: () => void;
  to?: string;
  disabled?: boolean;
}

interface MenuGroupProps {
  title: string;
  items: MenuItemData[];
}

function MenuItemRow({ item }: { item: MenuItemData }) {
  const content = (
    <div
      className={[
        "flex items-center gap-3 px-4 py-3.5",
        item.disabled ? "opacity-50 pointer-events-none" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary-50 text-primary shrink-0">
        {item.icon}
      </div>
      <span className="flex-1 text-sm font-medium text-text-primary min-w-0 truncate">
        {item.label}
      </span>
      {item.right ?? (
        <ChevronRight size={18} className="text-muted-foreground shrink-0" />
      )}
    </div>
  );

  if (item.to && !item.disabled) {
    return (
      <Link to={item.to} className="block hover:bg-muted/50 transition-colors rounded-xl">
        {content}
      </Link>
    );
  }

  if (item.onClick && !item.disabled) {
    return (
      <button
        onClick={item.onClick}
        className="w-full text-start hover:bg-muted/50 transition-colors rounded-xl cursor-pointer"
      >
        {content}
      </button>
    );
  }

  return <div className="rounded-xl">{content}</div>;
}

export function MenuGroup({ title, items }: MenuGroupProps) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider px-1">
        {title}
      </h3>
      <Card padding="p-1" className="flex flex-col divide-y divide-border-default/50">
        {items.map((item, i) => (
          <MenuItemRow key={i} item={item} />
        ))}
      </Card>
    </div>
  );
}
