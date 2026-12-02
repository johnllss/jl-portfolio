import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { Icon } from "./icons";
import type { IconName } from "./icons";

export interface MorphMenuItem {
  id: string;
  label: string;
  icon: IconName;
  shortcut?: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  onSelect?: () => string | void | Promise<string | void>;
  separatorBefore?: boolean;
}

interface Props {
  label: string;
  icon: IconName;
  items: MorphMenuItem[];
}

const OPEN_WIDTH = 252;
const HEAD_PAD = 14; // keep in sync with .morph-head padding

/**
 * A compact pill that grows in place into a menu.
 * Keys: Enter/Space/ArrowDown open · Arrow keys, Home, End move · Esc closes
 * and returns focus · a shortcut letter runs its item · Tab closes.
 */
export function MorphMenu({ label, icon, items }: Props) {
  const [open, setOpen] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const [closedWidth, setClosedWidth] = useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const focusOnOpen = useRef(false);
  const flashTimer = useRef<number | undefined>(undefined);
  const uid = useId();

  useLayoutEffect(() => {
    const ghost = ghostRef.current;
    if (!ghost) throw new Error("MorphMenu: measuring element missing");
    const measure = () => setClosedWidth(Math.ceil(ghost.offsetWidth) + HEAD_PAD * 2 + 2);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(ghost);
    return () => ro.disconnect();
  }, [flash, label]);

  useEffect(() => () => window.clearTimeout(flashTimer.current), []);

  useEffect(() => {
    if (!open) return;
    if (focusOnOpen.current) itemRefs.current[0]?.focus();
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function close(returnFocus: boolean) {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }

  function showFlash(msg: string) {
    setFlash(msg);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 1800);
  }

  async function run(item: MorphMenuItem) {
    close(!item.href);
    if (!item.onSelect) return;
    const msg = await item.onSelect();
    if (msg) showFlash(msg);
  }

  function onTriggerKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowDown" && !open) {
      e.preventDefault();
      focusOnOpen.current = true;
      setOpen(true);
    }
  }

  function onListKeyDown(e: KeyboardEvent) {
    const els = itemRefs.current.filter((el): el is HTMLElement => el !== null);
    const i = els.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      els[(n + els.length) % els.length]?.focus();
    };
    if (e.key === "ArrowDown") return go(i + 1);
    if (e.key === "ArrowUp") return go(i - 1);
    if (e.key === "Home") return go(0);
    if (e.key === "End") return go(els.length - 1);
    if (e.key === "Escape") {
      e.preventDefault();
      return close(true);
    }
    if (e.key === "Tab") return close(false);
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const hit = items.find((it) => it.shortcut?.toLowerCase() === e.key.toLowerCase());
      if (hit) {
        e.preventDefault();
        if (hit.href) itemRefs.current[items.indexOf(hit)]?.click();
        else void run(hit);
      }
    }
  }

  const triggerId = `${uid}-trigger`;
  const listId = `${uid}-list`;
  const text = flash ?? label;
  const style = {
    "--w-closed": closedWidth ? `${closedWidth}px` : undefined,
    "--w-open": `${OPEN_WIDTH}px`,
  } as CSSProperties;

  const headInner = (
    <>
      <span className="morph-lead">
        <Icon name={flash ? "check" : icon} />
        <span>{text}</span>
      </span>
      <Icon name="chevron-down" className="morph-chev" size={16} />
    </>
  );

  return (
    <div className="morph" ref={rootRef} data-open={open} style={style}>
      <div className="morph-panel">
        <button
          ref={triggerRef}
          id={triggerId}
          type="button"
          className="morph-head"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={listId}
          onClick={(e) => {
            focusOnOpen.current = e.detail === 0; // Enter/Space, not a mouse click
            setOpen((o) => !o);
          }}
          onKeyDown={onTriggerKeyDown}
        >
          <span className="morph-head-inner">{headInner}</span>
        </button>

        <div className="morph-list-wrap" inert={!open}>
          <ul id={listId} role="menu" aria-labelledby={triggerId} className="morph-list" onKeyDown={onListKeyDown}>
            {items.map((it, idx) => {
              const content = (
                <>
                  <Icon name={it.icon} size={18} />
                  <span className="morph-item-label">{it.label}</span>
                  {it.shortcut && <kbd>{it.shortcut.toUpperCase()}</kbd>}
                </>
              );
              const common = {
                role: "menuitem",
                tabIndex: -1,
                className: "morph-item",
                "aria-keyshortcuts": it.shortcut?.toUpperCase(),
                ref: (el: HTMLElement | null) => {
                  itemRefs.current[idx] = el;
                },
              };
              return (
                <li key={it.id} role="none" className={it.separatorBefore ? "morph-sep" : undefined}>
                  {it.href ? (
                    <a
                      {...common}
                      href={it.href}
                      download={it.download || undefined}
                      target={it.external ? "_blank" : undefined}
                      rel={it.external ? "noreferrer" : undefined}
                      onClick={() => close(false)}
                    >
                      {content}
                    </a>
                  ) : (
                    <button {...common} type="button" onClick={() => void run(it)}>
                      {content}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* hidden copy of the pill, measured to size the closed state */}
      <span className="morph-head-inner morph-ghost" ref={ghostRef} aria-hidden="true">
        {headInner}
      </span>
      <span className="sr-only" role="status">{flash}</span>
    </div>
  );
}
